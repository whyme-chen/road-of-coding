# Docker

官网：https://www.docker.com

视频：https://www.bilibili.com/video/BV1CJ411T7BK?p=1

文档：

* https://pdai.tech/md/devops/docker/docker-00-overview.html
* [Docker 教程 | 菜鸟教程](https://www.runoob.com/docker/docker-tutorial.html)
* [Docker中文网](https://docker.github.net.cn/)

## 简介

1. 虚拟化技术

2. 容器：

   * **解决软件跨环境迁移问题**
   * 完全使用沙箱机制，相互隔离
   * 性能开销极低

3. Docker：一个开源的应用容器引擎

   * 诞生于2013年初,基于Go语言实现，dotCloud 公司出品(后改名为Docker Inc)
   * Docker可以让开发者打包他们的应用以及依赖包到一个轻量级、可移植的容器中，然后发布到任何流行的Linux机器上。
   * Docker从17.03版本之后分为CE (Community Edition:社区版)和EE (Enterprise Edition:企业版)

4. docker架构

   ![Docker架构图](https://docker.github.net.cn/get-started/images/docker-architecture.webp)

   ![image-20230311195708638](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202303111957973.png)

5. 配置镜像加速器

   * 阿里云：https://cr.console.aliyun.com/cn-heyuan/instances/mirrors
   * 网易加速器：http://hub-mirror.c.163.com
   * Docker官方中国加速器：https://registry.docker-cn.com
   * ustc 的镜像：https://docker.mirrors.ustc.edu.cn
   * daocloud：https://www.daocloud.io/mirror#accelerator-doc（注册后使用）

6. docker容器虚拟化和传统虚拟机虚拟化的比较

   ![image-20230311230728514](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202303112307226.png)

7. 重要概念（Docker对象）

   * images：相当于是一个 root 文件系统
   * container：images的运行实例
   * volume

## 快速使用

> 以运行mysql容器为例说明如何获取一个镜像以及获取后如何快速使用，比如怎么知道其容器内挂载目录，容器内设置的默认端口，是否需要设置环境变量等信息

1. **拉取镜像**：

   ```bash
   docker pull mysql:latest
   ```

2. **查看镜像默认配置**：

   镜像的挂载目录、默认端口、环境变量等配置，通常定义在构建镜像的**Dockerfile**中。可通过以下方式查看：

   ```bash
   # 方式一：docker inspect [镜像名:标签]
   docker inspect mysql:latest
   
   # 方式二：查看镜像官方文档
   
   # 方式三：查看容器运行时的详细信息
   docker inspect [容器名/容器ID]
   docker port [容器名/容器ID]
   ```

   重点关注以下字段：

   - **`ExposedPorts`**：镜像暴露的默认端口（如 MySQL 的`3306/tcp`）；
   - **`Volumes`**：镜像定义的默认挂载目录（如 MySQL 的`/var/lib/mysql`）；
   - **`Env`**：镜像的默认环境变量（如 MySQL 的`MYSQL_MAJOR=8.0`，必要环境变量：`MYSQL_ROOT_PASSWORD`）；
   - **`WorkingDir`**：容器的默认工作目录。

3. **启动容器并挂载目录、映射端口**：

   ```bash
   docker run --name mysql-demo -e MYSQL_ROOT_PASSWORD=123456 -p 3306:3306 -v mysql-data:/var/lib/mysql -d mysql:latest
   ```

4. **验证容器配置**：

   ```bash
   docker port mysql-demo  # 查看端口映射
   docker inspect mysql-demo | grep Mounts -A 20  # 查看挂载目录
   ```

## 常用命令

1. 服务相关

   ~~~shell
   启动docker服务：system start docker
   
   停止docker服务：system stop docker
   
   重启docker服务：system restart docker
   
   查看docker服务状态：system status docker
   
   开机启动docker服务：system enable docker
   ~~~

2. 镜像相关命令

   官方镜像仓库：镜像地址：https://hub.docker.com/

   ~~~shell
   查看镜像：docker images
   
   搜索镜像：docker search
   
   拉取镜像：docker pull
   
   删除镜像：docker rmi
   ~~~

3. 容器相关命令

   ~~~shell
   查看正在运行的容器：docker ps
   -a：表示查看所有容器
   
   创建容器：docker run 
   -i：保持容器运行。通常与-t同时使用。加入it这两个参数后,容器创建后自动进入容器中，退出容器后，容器自动关闭。
   -t: 为容器重新分配一个伪输入终端，通常与-i同时使用。
   -d:以守护(后台)模式运行容器。创建一个容器在后台运行， 需要使用dockerexec进入容器。退出后，容器不会关闭。
   -it创建的容器-般称为交互式容器， -id 创建的容器一般称为守护式容器
   --name:为创建的容器命名。
   进入容器：docker exec
   启动容器：docker start
   停止容器：docker stop
   删除容器：docker rm
   查看容器信息：docker inspect
   ~~~

## 容器数据卷

1. 数据卷：数据卷是**宿主机中的一个目录或文件**

   * 当容器目录和数据卷目录绑定后，对方的修改会立即同步
   * 一个数据卷可以被多个容器同时挂载
   * 一个容器也可以被挂载多个数据卷

2. 作用

   * 容器数据持久化
   * 外部机器和容器间接通信
   * 容器之间数据交换

3. 配置数据卷

   > docker run ... -v 宿主机目录(文件) :容器内目录(文件)
   >
   > 注意事项：
   >
   > * 目录必须是绝对路径
   > * 如果目录不存在,会自动创建
   > * 可以挂载多个数据卷

4. 数据卷容器

   ![image-20230311213730377](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202303112137385.png)

## 镜像制作（Dockerfile）

### 镜像原理

docker镜像原理：**docker镜像的本质是一个分层文件系统**

![image-20230311215746393](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202303112157213.png)

### 镜像制作

#### 基于容器制作

![image-20230311220359398](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202303112204252.png)

#### 基于dockerfile文件制作

1. 简介

   * Dockerfile是一个文本文件
   * 包含了一条条的指令，每一条指令构建一层,基于基础镜像，最终构建出一一个新的镜像
   * 对于开发人员:可以为开发团队提供一个完全一致的开发环境
   * 对于测试人员:可以直接拿开发时所构建的镜像或者通过Dockerfile文件构建一个新的镜像开始工作
   * 对于运维人员:在部署时，可以实现应用的无缝移植

2. 常见关键字

   | 关键字      | 作用                     | 备注                                                         |
   | ----------- | ------------------------ | ------------------------------------------------------------ |
   | FROM        | 指定父镜像               | 指定dockerfile基于那个image构建                              |
   | MAINTAINER  | 作者信息                 | 用来标明这个dockerfile谁写的                                 |
   | LABEL       | 标签                     | 用来标明dockerfile的标签 可以使用Label代替Maintainer 最终都是在docker image基本信息中可以查看 |
   | RUN         | 执行命令                 | 执行一段命令 默认是/bin/sh 格式: RUN command 或者 RUN ["command" , "param1","param2"] |
   | CMD         | 容器启动命令             | 提供启动容器时候的默认命令 和ENTRYPOINT配合使用.格式 CMD command param1 param2 或者 CMD ["command" , "param1","param2"] |
   | ENTRYPOINT  | 入口                     | 一般在制作一些执行就关闭的容器中会使用                       |
   | COPY        | 复制文件                 | build的时候复制文件到image中                                 |
   | ADD         | 添加文件                 | build的时候添加文件到image中 不仅仅局限于当前build上下文 可以来源于远程服务 |
   | ENV         | 环境变量                 | 指定build时候的环境变量 可以在启动的容器的时候 通过-e覆盖 格式ENV name=value |
   | ARG         | 构建参数                 | 构建参数 只在构建的时候使用的参数 如果有ENV 那么ENV的相同名字的值始终覆盖arg的参数 |
   | VOLUME      | 定义外部可以挂载的数据卷 | 指定build的image那些目录可以启动的时候挂载到文件系统中 启动容器的时候使用 -v 绑定 格式 VOLUME ["目录"] |
   | EXPOSE      | 暴露端口                 | 定义容器运行的时候监听的端口 启动容器的使用-p来绑定暴露端口 格式: EXPOSE 8080 或者 EXPOSE 8080/udp |
   | WORKDIR     | 工作目录                 | 指定容器内部的工作目录 如果没有创建则自动创建 如果指定/ 使用的是绝对地址 如果不是/开头那么是在上一条workdir的路径的相对路径 |
   | USER        | 指定执行用户             | 指定build或者启动的时候 用户 在RUN CMD ENTRYPONT执行的时候的用户 |
   | HEALTHCHECK | 健康检查                 | 指定监测当前容器的健康监测的命令 基本上没用 因为很多时候 应用本身有健康监测机制 |
   | ONBUILD     | 触发器                   | 当存在ONBUILD关键字的镜像作为基础镜像的时候 当执行FROM完成之后 会执行 ONBUILD的命令 但是不影响当前镜像 用处也不怎么大 |
   | STOPSIGNAL  | 发送信号量到宿主机       | 该STOPSIGNAL指令设置将发送到容器的系统调用信号以退出。       |
   | SHELL       | 指定执行脚本的shell      | 指定RUN CMD ENTRYPOINT 执行命令的时候 使用的shell            |

## 容器网络

1. 核心概念

   * **网络命名空间（Network Namespace）**

     Docker 为每个容器创建独立的网络命名空间，实现容器网络隔离（如独立的 IP、端口、路由表），默认情况下容器间无法直接通信。

   * **Docker 网络驱动（Driver）**：Docker 内置多种网络驱动，适配不同场景：

     - **bridge**：默认驱动，创建桥接网络，容器通过宿主机网卡 NAT 访问外部；
     - **host**：容器共享宿主机网络命名空间，直接使用宿主机 IP 和端口；
     - **none**：禁用容器网络，仅保留 lo 回环接口；
     - **overlay**：跨主机容器通信（Swarm 集群场景）；
     - **macvlan**：为容器分配 MAC 地址，使其成为物理网络中的独立设备。

2. 常用命令

   ~~~shell
   # 查看所有网络
   docker network ls
   
   # 查看网络详情（含容器、网段等）
   docker network inspect my-net
   
   # 容器连接/断开网络
   docker network connect my-net nginx3  # 容器加入网络
   docker network disconnect my-net nginx3  # 容器断开网络
   
   # 删除网络（需先断开所有容器）
   docker network rm my-net
   ~~~

   

## Docker Compose

Docker Compose是一个编排多容器分布式部署的工具，提供命令集管理容器化应用的完整开发周期，包括服务构建启动和停止。使用步骤:

* 利用 Dockerfile定义运行环境镜像
* 使用docker-compose.yml定义组成应用的各服务
* 运行 docker-composeup 启动应用

![image-20230311230230122](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202303112302382.png)

## Portainer

可视化容器管理平台

## 私有镜像仓库

Docker 私有仓库（Private Registry）是用于存储和管理 Docker 镜像的私有服务器，与 Docker 官方的公共仓库（Docker Hub）不同，它仅对特定团队或企业内部开放，用于存放内部构建的镜像，避免敏感镜像暴露，同时提升镜像拉取 / 推送的速度（内网环境）。

常见docker私有仓库方案如下：

1. Docker 官方 Registry（Docker Registry）
  Docker 官方提供的开源仓库工具，是最基础的私有仓库实现。
  特点：
  轻量简洁：核心功能仅包含镜像存储、推送 / 拉取，无额外复杂功能；
  开源免费：基于 Apache 2.0 协议，无商业授权成本；
  扩展性弱：原生不支持 UI 界面、权限管理（需手动配置）、镜像扫描等高级功能；
  部署简单：可通过 Docker 容器快速启动（如docker run -d -p 5000:5000 registry:2）；
  适合场景：小型团队、测试环境或对功能要求简单的场景。
  局限性：需自行搭建 HTTPS、权限控制等配套功能，生产环境需额外扩展。

2. Harbor
  由 VMware 开源的企业级私有仓库解决方案，基于 Docker Registry 增强扩展。
  特点：
  功能全面：内置 UI 界面、RBAC 权限管理（用户 / 角色 / 项目）、镜像仓库管理、镜像扫描（集成 Clair）、漏洞检测、LDAP/AD 集成、镜像复制（多仓库同步）；
  安全可靠：支持 HTTPS、镜像签名验证、审计日志；
  高可用：支持集群部署，适配生产环境；
  开源免费：企业级功能无商业限制，社区版足够满足大部分需求；
  适合场景：中大型企业、生产环境、对安全性和管理性要求高的场景。
  局限性：部署和配置相对复杂（需依赖 PostgreSQL、Redis 等组件）。

3. Nexus Repository OSS
  由 Sonatype 开发的仓库管理工具，不仅支持 Docker 镜像，还兼容 Maven、npm、NuGet 等包管理，是一站式私有仓库。
  特点：
  多类型支持：统一管理 Docker 镜像、Maven 包、npm 包等，无需单独部署多个仓库；
  强大的权限控制：细粒度的用户 / 角色权限，支持 LDAP/AD 集成；
  缓存功能：可缓存公共仓库（如 Docker Hub）的镜像，提升拉取速度；
  开源免费（OSS 版）：企业版需付费；
  适合场景：需要统一管理多种包类型的企业，DevOps 全流程整合场景。
  局限性：Docker 镜像管理仅为其功能之一，针对性优化不如 Harbor；界面相对复杂。

4. GitLab Container Registry
  GitLab 内置的容器仓库功能，与 GitLab 代码仓库深度集成。
  特点：
  无缝集成 GitLab：镜像与代码仓库、CI/CD 流水线联动（如 GitLab CI 自动构建并推送镜像）；
  权限联动：直接复用 GitLab 的用户和项目权限，无需单独配置；
  内置功能：支持镜像标签管理、过期镜像清理；
  适合场景：已使用 GitLab 作为代码仓库的团队，DevOps 一体化流程场景。
  局限性：需依赖 GitLab 部署，单独使用成本较高；功能不如 Harbor 专注于容器管理。

5. AWS ECR / Azure Container Registry (ACR) / Google GCR
  云厂商提供的托管式私有仓库服务，无需自行部署和维护服务器。
  特点：
  托管式服务：无需关注底层基础设施，开箱即用；
  高可用高扩展：云厂商保障可靠性和弹性；
  与云服务集成：无缝对接云厂商的容器服务（如 ECS、AKS）、IAM 权限管理；
  按需付费：按存储和流量计费；
  适合场景：使用云原生架构的企业，不想维护自建仓库的团队。
  局限性：依赖特定云厂商，迁移成本高；存在云服务费用。

6. | 方案            | 核心优势                       | 主要局限                | 适用场景                   |
  | --------------- | ------------------------------ | ----------------------- | -------------------------- |
  | Docker Registry | 轻量、部署简单、开源免费       | 功能简陋、无高级管理    | 小型团队、测试环境         |
  | Harbor          | 企业级功能、安全可靠、专注容器 | 部署复杂                | 中大型企业、生产环境       |
  | Nexus OSS       | 多类型包管理、一站式仓库       | Docker 功能针对性弱     | 多包类型统一管理场景       |
  | GitLab Registry | 与 GitLab/CI 深度集成          | 依赖 GitLab、功能较基础 | GitLab 用户、DevOps 一体化 |
  | 云厂商托管仓库  | 托管式、高可用、云服务集成     | 厂商锁定、付费          | 云原生架构、无自建维护需求 |