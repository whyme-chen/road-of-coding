---
title: Maven-SNAPSHOT
category:
  - 项目与实践
tag:
  - 项目实践
  - Maven-SNAPSHOT
---

# Maven SNAPSHOT 完整笔记

> 适用场景：本地仓库缓存、IDEA 依赖指向旧快照、离线构建、多仓库元数据排查。
> 关键词：SNAPSHOT、updatePolicy、-U、offline、maven-metadata、_remote.repositories

---

## 1. 什么是 SNAPSHOT

SNAPSHOT 是 Maven 的"开发期不稳定版本"标记。版本号带 `-SNAPSHOT`（如 `1.0.0-SNAPSHOT`）表示：
**这是一个仍在开发中的版本，每次构建/部署都可能变化，消费者随时可能拿到更新的内容。**

与之相对的是"发布版本"（RELEASE，如 `1.0.0`），发布版本一旦发布就**不可变**，永远对应同一份内容。

---

## 2. 版本约定

| 写法 | 含义 |
|------|------|
| `1.0.0-SNAPSHOT` | 开发快照，可随时更新 |
| `1.0.0` | 正式发布，不可变 |
| `1.0.0-20260509.030359-2837` | 某个快照的**具体时间戳副本**（用户不直接引用，由 Maven 自动解析） |

时间戳格式：`yyyyMMdd.HHmmss-构建号`，例如 `20260509.030359-2837` = 2026-05-09 03:03:59 第 2837 次构建。

---

## 3. 仓库里的存储形态（本地 + 远程一致）

SNAPSHOT **不是"一个会变内容的文件"**，而是"一堆带时间戳的副本 + 一份指向最新者的索引"。

以 `com.example:foo:1.0-SNAPSHOT` 为例，`~/.m2/repository/com/example/foo/1.0-SNAPSHOT/` 下实际是：

```
foo-1.0-20230403.075253-5.jar      <- 第一次部署的时间戳副本
foo-1.0-20260509.030359-2837.jar   <- 新部署的另一份副本（旧的不会被自动删除）
foo-1.0-SNAPSHOT.jar               <- 指向"当前最新那份"的别名/软链
maven-metadata-local.xml           <- 本地：记录哪个时间戳是最新
maven-metadata-<repoId>.xml        <- 每个远程仓库的元数据缓存
_remote.repositories               <- 记录每个文件从哪个仓库来
resolver-status.properties         <- 解析器状态缓存（上次检查时间等）
```

要点：
- **旧的时间戳副本默认不会删除**，所以目录里会堆积很多历史版本。
- `foo-1.0-SNAPSHOT.jar` 只是别名，真正的内容在带时间戳的文件里。

---

## 4. 目录里那些文件都是什么

结合截图（`zhxkj-common/1.0.0-SNAPSHOT/`）讲解：

| 文件 | 作用 |
|------|------|
| `zhxkj-common-1.0.0-20260509.030359-2837.pom` | 某次部署的时间戳副本（pom 或 jar） |
| `*.sha1` | 对应文件的校验和，Maven 用来验证下载完整性 |
| `maven-metadata-local.xml` | 本机维护，记录本地"最新"指向哪个时间戳 |
| `maven-metadata-dev.xml` | 来自远程仓库 ID 为 `dev` 的元数据缓存 |
| `maven-metadata-test.xml` | 来自远程仓库 ID 为 `test` 的元数据缓存 |
| `maven-metadata-zhxkj-snapshots.xml` | 来自 `zhxkj-snapshots`（snapshots 仓库）的元数据 |
| `_remote.repositories` | 记录每个文件由哪个仓库提供（离线 / 重新解析时用到） |
| `resolver-status.properties` | 记录各文件上次远程检查时间，供 `updatePolicy` 判断是否该再查 |

`resolver-status.properties` 大致内容（示意）：
```
#NOTE: This is a Maven Resolver status file
zhxkj-common-1.0.0-SNAPSHOT.pom>zhxkj-snapshots=2026-10-27T15:03:00+0800
```
`_remote.repositories` 大致内容（示意）：
```
#NOTE: This is a Maven Resolver internal implementation file...
zhxkj-common-1.0.0-20260509.030359-2837.pom>zhxkj-snapshots=
zhxkj-common-1.0.0-SNAPSHOT.pom>zhxkj-snapshots=
```

---

## 5. 为什么目录里只有 .pom 没有 .jar（截图现象）

核心机制：**Maven 对 POM 急切下载，对 JAR 惰性下载。**

- 解析任何依赖时，Maven **一定先下载 `.pom`**（要读坐标、依赖、属性）。
- 只有该依赖**真的要进 classpath**（compile/runtime scope 的普通 jar 依赖）时，才下载 `.jar`。

"只有 .pom"只有两种可能：

- **A. 该模块本身是 `packaging=pom`**（父 POM / BOM 聚合模块）。发布时仓库里**本来就没有 .jar**，每次 deploy 只产生带时间戳的 `.pom` —— 与"一堆时间戳 .pom、零 .jar"完全吻合，最可能。
- **B. 它是普通 jar 模块，但工程只以 `<type>pom</type>` 引用它**（如作为 BOM 用 `<scope>import</scope>` 引入 `<dependencyManagement>`，或作为 parent）。此时只需要 pom，jar 永不被拉取。

**区分方法**：打开任一个 `zhxkj-common-*.pom`，看是否有 `<packaging>pom</packaging>`：
- 有 → 情况 A（仓库里压根没 jar）。
- 没有（默认 jar）→ 情况 B，或这台机器还没跑过需要该 jar 的构建，联网 `mvn compile` 一次就会补下 `.jar`。

---

## 6. 刷新机制：updatePolicy 与 -U

`updatePolicy` 决定 Maven **解析时多久去远程核对一次**有没有更新的快照。写在 `<repositories>` / `<pluginRepositories>` 或 `settings.xml`。它配合 `maven-metadata-*.xml` 里的 `<lastUpdated>` 工作：到了周期才去远程比对时间戳，发现更新才下载新副本并更新 `maven-metadata-local.xml` 的指向。

| 值 | 含义 |
|----|------|
| `always` | 每次构建都检查（联调最省心） |
| `daily`（默认） | 一天最多检查一次 |
| `interval:X` | 每 X 分钟检查一次 |
| `never` | 永远不检查，纯本地 |
| `default` | 等同 `daily` |

相关：`checksumPolicy` 控制校验和失败时的行为（`warn` / `fail` / `ignore`）。

命令行 `-U` / `--update-snapshots` = 临时把这次构建的 `updatePolicy` 强制为 `always`。

---

## 7. 离线模式（offline）与刷新的关系

**离线模式下，`updatePolicy` 整个机制被"熔断"，不参与判断。**

- offline = 不连远程，Maven 只看 `.m2` 里 `maven-metadata-local.xml` 当前指向哪个时间戳副本。
- 因此 offline 下"用旧包"**不是** updatePolicy 拦住了刷新，而是：本地元数据当时指向谁，就一直用谁。
- `-U` 在 offline 下无意义（没有远程可查）。
- 离线模式适合：无网/弱网构建、锁定构建稳定性（避免远程依赖漂移）、加速构建（跳过所有网络检查）、满足"构建不能外联"的安全要求。
- 经典组合：`mvn dependency:go-offline` 先把所有依赖（含插件）预下载到本地，之后切 offline 即可在隔离环境稳定构建。

---

## 8. 为什么"本地仓已是新版，IDEA Libraries 还指向旧快照"

核心结论：**IDEA 的依赖世界和 `.m2` 物理文件是两份互相独立的缓存，光往 `.m2` 里塞新 jar，IDEA 不会自动感知。**

`Project Structure > Libraries` 显示的是 IDEA 在**上次 re-import 时写死的记录**。分三层：

1. **`.idea/libraries/*.xml` + 模块 `.iml`**：IDEA 把"这个坐标解析到了哪个**绝对路径**的 jar"记死。当时解析成 `...-011200-1.jar`，后来 `.m2` 多了 `...-021139-3.jar`，这个指针也不会自己改。
2. **IDEA 的 Maven 项目模型**：只有执行 **Reimport / Reload All Maven Projects**，IDEA 才重新跑 Maven 解析，更新上面的指针。
3. **IDEA 索引缓存（`system/caches`）**：即便指针改对，IDEA 之前已把旧 jar 的 class 索引进缓存，编译/补全可能仍命中旧索引。

所以"本地仓新版 / IDEA 旧版"并存 = 你刷新了 Maven 那一端，但没同步进 IDEA 这一端；而旧时间戳副本还躺在 `.m2`，IDEA 旧指针指向它依然"有效"（文件存在、不报错），于是安静用着旧包。

---

## 9. 排查与修复 checklist（从轻到重）

1. **Reimport**：Maven 工具窗口 → 右键模块 / 顶部 "Reload All Maven Projects"。让 IDEA 重新解析，更新 `.idea/libraries` 指针。通常这就够了。
2. **确保本地元数据正确**：终端跑 `mvn -U dependency:resolve`，或删掉 `.m2/.../1.0-SNAPSHOT/` 整目录，联网重新拉一次，再 Reimport。
3. **清掉盘上残留旧副本**（避免误指）：
   ```
   mvn dependency:purge-local-repository -DsnapshotsOnly=true
   ```
   或手动删除 `1.0-SNAPSHOT` 目录下旧的 `*-旧时间戳-*.jar`。
4. **Invalidate Caches**：`File > Invalidate Caches / Restart`，清 IDEA 索引缓存（最终兜底）。
5. **长效配置**：联调频繁发快照时，在 `Settings > Build > Maven > Repositories` 对所用仓库设 `Always update snapshots`，或命令行习惯带 `-U`；CI 里反之用 offline 锁死，保证"依赖必须预先就位"。

---

## 10. 常用命令速查

| 命令 | 作用 |
|------|------|
| `mvn -o compile` | 离线模式构建 |
| `mvn -U compile` | 强制刷新所有快照 |
| `mvn dependency:resolve -U` | 解析依赖并刷新快照 |
| `mvn dependency:go-offline` | 预下载全部依赖（含插件）以便离线 |
| `mvn dependency:purge-local-repository` | 清除本地仓库中的依赖副本 |
| `mvn dependency:purge-local-repository -DsnapshotsOnly=true` | 只清快照副本 |
| `mvn help:effective-pom` | 查看最终生效的 POM（含继承与 profile） |

---

## 11. 一句话总结

- SNAPSHOT = 开发期可变版本，仓库里以"时间戳副本 + 元数据索引"形式存在，旧副本默认不清理。
- `updatePolicy` 控制"多久去远程核对一次新快照"，`-U` 临时强制每次核对。
- **离线模式让 `updatePolicy` 失效、纯靠本地元数据**；此时"用旧包"是本地元数据指向问题，不是远程检查问题。
- "本地仓已更新但 IDEA 还是旧快照" 发生在 updatePolicy 之后：**IDEA 的库指针和索引是另一套缓存**，必须用 Reimport / Invalidate Caches 主动同步，光更新 `.m2` 不够。
- 目录里只有 `.pom` 没有 `.jar`：要么该模块是 `packaging=pom`（本就没 jar），要么工程只以 `type=pom` 引用它（jar 从不需要被下载）。
