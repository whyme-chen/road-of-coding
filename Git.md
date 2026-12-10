---
title: Git
category:
  - 云原生与运维
tag:
  - 云原生运维
  - Git
---

# Git

## Git&Github

参考链接：

* https://www.cnblogs.com/syp172654682/p/7689328.html
* https://hx.dcloud.net.cn/Tutorial/SourceControl/Git/README
* https://git-scm.com/book/zh/v2/Git-%E5%88%86%E6%94%AF-%E5%88%86%E6%94%AF%E7%AE%80%E4%BB%8B
* https://zhuanlan.zhihu.com/p/648287897

### 版本控制

版本控制（Revision control）是一种在开发的过程中用于管理我们对文件、目录或工程等内容的修改历史，方便查看更改历史记录，备份以便恢复以前的版本的软件工程技术。

#### 功能

* 协同修改
* 数据备份
* 版本管理
* 权限控制
* 历史记录
* 分支管理

#### 常见的版本控制工具

* GIt
* SVN(Subversion)
* CVS(Concurrent Version System)
* VSS(Micorosoft Visual SourceSafe)
* TFS(Team Fundation Server)
* Visual Studio Online

> **git和SVN的最主要区别**
>
> SVN是集中式版本控制系统，版本库是集中放在中央服务器的，而工作的时候，用的都是自己的电脑，所以首先要从中央服务器得到最新的版本，然后工作，完成工作后，需要把自己做完的活推送到中央服务器。集中式版本控制系统是必须联网才能工作，对网络带宽要求较高。
>
> Git是分布式版本控制系统，没有中央服务器，每个人的电脑就是一个完整的版本库，工作的时候不需要联网了，因为版本都在自己电脑上。协同的方法是这样的：比如说自己在电脑上改了文件A，其他人也在电脑上改了文件A，这时，你们两之间只需把各自的修改推送给对方，就可以互相看到对方的修改了。

#### 版本控制分类

* 本地版本控制
* 集中版本控制
* 分布式版本控制

### git安装与配置

官网：https://git-scm.com/

源码：https://github.com/git/git/

### 常用的Linux命令（bash基本操作命令）

> 1. cd 进入一个目录
> 2. cd.. 退出一个目录
> 3. pwd 显示当前所在目录
> 4. ls 列出当前目录下的所有文件
> 5. touch 新建一个文件
> 6. rm 删除一个文件    rm -r 删除一个文件夹
> 7. mkdir 创建一个目录
> 8. mv 移动文件
> 9. reset 重新初始化终端/清屏
> 10. clear 清屏
> 11. history 查看命令历史
> 12. help 帮助
> 13. exit 退出
> 14. \# 表示注释

### 配置-git config

1. 查看配置

   * git config -l：查看当前git环境详细配置

   * 查看不同级别的配置文件

     > * git config --system --list：查看系统配置
     > * git config ---global --list：查看当前用户配置
     > * git config --local --list：查看当前仓库配置

2. git配置文件

   > 在Windows系统中，Git在$HOME目录中查找.gitconfig文件（一般位于C:\Documents and Settings\$USER下）
   >
   > **Git相关的配置文件有三个：**
   >
   > 1）、 /etc/gitconfig：包含了适用于系统所有用户和所有项目的值。(Win：C:\Program Files\Git\mingw64\etc\gitconfig) --system 系统级
   >
   > ![img](https://images2017.cnblogs.com/blog/63651/201709/63651-20170905155620835-541203307.png)
   >
   > 2）、~/.gitconfig：只适用于当前登录用户的配置。(Win：C:\Users\Administrator\.gitconfig)  --global 全局
   >
   > ![img](https://images2017.cnblogs.com/blog/63651/201709/63651-20170905112611116-974195699.png)
   >
   > 3）、位于git项目目录中的.git/config：适用于特定git项目的配置。(Win：C:\gitProject) --local当前项目
   >
   > 注意：对于同一配置项，三个配置文件的优先级是1<2<3
   >
   > 这里可以直接编辑配置文件，通过命令设置后会响应到这里。

3. 配置用户名与邮箱

   > * 项目级别/仓库级别：仅在当前本地库范围有效
   >
   >   * git config user.name 用户名
   >   * git config user.email 邮箱名
   >
   > * 系统用户级别：登录当前操作系统的用户范围
   >
   >   * git config --global user.name 用户名
   >   * git config --global user.email 邮箱名
   >
   > * 注意：信息保存在.git/config中

4. 添加或删除配置

   > * 添加配置项
   >
   >   git config [--local|--global|--system]  section.key value
   >   [--local|--global|--system]  #可选的，对应本地，全局，系统不同级别的设置
   >   section.key #区域下的键
   >   value #对应的值
   >
   > * 删除配置项
   >
   >   git config [--local|--global|--system] --unset section.key

5. 其他配置

   > git config --global color.ui true   #打开所有的默认终端着色
   > git config --global alias.ci commit   #别名 ci 是commit的别名
   > [alias]  
   > co = checkout  
   > ci = commit  
   > st = status  
   > pl = pull  
   > ps = push  
   > dt = difftool  
   > l = log --stat  
   > cp = cherry-pick  
   > ca = commit -a  
   > b = branch 
   >
   > user.name  #用户名
   > user.email  #邮箱
   > core.editor  #文本编辑器  
   > merge.tool  #差异分析工具  
   > core.paper "less -N"  #配置显示方式  
   > color.diff true  #diff颜色配置  
   > alias.co checkout  #设置别名
   > git config user.name  #获得用户名
   > git config core.filemode false  #忽略修改权限的文件

6. 解决gitbash乱码问题

   > * git config --global core.quotepath false
   >
   > * ${git_home}/etc/bash.bashrc文件最后两行加入
   >
   >   export LANG=''zh_CN.UTF-8'
   >
   >   export LC_ALL=''zh_CN.UTF-8'

### git结构和基本原理

![image-20211121161141743](https://cdn.jsdelivr.net/gh/whyme-chen/Image/imgimage-20211121161141743.png)

git管理的文件有三种状态：已修改（modified）,已暂存（staged）,已提交(committed)

![img](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/63651-20170905201033647-1915833066.png)

![img](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/63651-20170909091456335-1787774607.jpg)

![img](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/201751509379751.png)

### 常用操作

1. 本地库初始化
   * git init：现有目录创建仓库 
   * git clone 【url】;从远程库克隆
2. 基本操作

![image-20211121163820648](https://cdn.jsdelivr.net/gh/whyme-chen/Image/imgimage-20211121163820648.png)

* 查看工作区、暂存区状态：git status（可以git status -s或git status --short用于查看简化后的信息）

* 查看暂存区与工作区具体修改内容：git diff
	* 比较暂存区的文件与之前已经提交过的文件：git diff --cached
	* 比较repo与工作空间中的文件差异：git diff HEAD~n

* 将工作区的新建/修改添加到暂存区：git add 【file name】或者使用git add .

* git clean [options]：移除所有未跟踪文件，一般会加上参数-df，-d表示包含目录，-f表示强制清除

* git mv &lt;oldName&gt; &lt;newName&gt;：给文件改名

* git checkout

  > * 当执行 “git checkout .” 或者 “git checkout — &lt;file&gt;” 命令时，会用暂存区全部或指定的文件替换工作区的文件。这个操作很危险，会清除工作区中未添加到暂存区的改动。
  > * 当执行 “git checkout HEAD .” 或者 “git checkout HEAD &lt;file&gt;” 命令时，会用 HEAD 指向的 master 分支中的全部或者部分文件替换暂存区和以及工作区中的文件。这个命令也是极具危险性的，因为不但会清除工作区中未提交的改动，也会清除暂存区中未提交的改 动。
  >
  > $ git checkout branch
  > #检出branch分支。要完成图中的三个步骤，更新HEAD以指向branch分支，以及用branch  指向的树更新暂存区和工作区。
  >
  > $ git checkout
  > #汇总显示工作区、暂存区与HEAD的差异。
  >
  > $ git checkout HEAD
  > #同上
  >
  > $ git checkout -- filename
  > #用暂存区中filename文件来覆盖工作区中的filename文件。相当于取消自上次执行git add filename以来（如果执行过）的本地修改。
  >
  > $ git checkout branch -- filename
  > #维持HEAD的指向不变。用branch所指向的提交中filename替换暂存区和工作区中相   应的文件。注意会将暂存区和工作区中的filename文件直接覆盖。
  >
  > $ git checkout -- . 或写作 git checkout .
  > #注意git checkout 命令后的参数为一个点（“.”）。这条命令最危险！会取消所有本地的  #修改（相对于暂存区）。相当于用暂存区的所有文件直接覆盖本地文件，不给用户任何确认的机会！
  >
  > $ git checkout commit_id -- file_name
  > #如果不加commit_id，那么git checkout -- file_name 表示恢复文件到本地版本库中最新的状态。

* 提交操作

  * 提交到本地仓库：git commit -m "commit message " 【file name】
  * 跳过git add步骤提交到本地仓库：git commit -a -m "commit message " 【file name】
  * git commit --amend：将暂存区的文件提交，若上次提交后还未做任何修改，那么快照加将保持不变

* 查看提交日志：git log [option]

  * options
    * --all：显示所有分支
    * --pretty=oneline：将提交信息显示为一行
    * --abbrev-commit：使得输出的comitid更简短
    * --graph：以图的形式显示
    * --stat：显示每次提交的简略统计信息

* 版本回退：git reset --hard commitID

  * 查看已删除的记录
    * git reflog：查看已删除的提交记录

* 忽略文件

  > 创建文件.gitignore，在文件中列出忽略文件的模式

* 移除文件：git rm

  * 从仓库移除文件：git rm --cached

* 移动文件

  > 对文件改名：git mv


#### 分支

1. 简介

2. 常用命令

   * 新建分支
   * 删除分支
   * 查看分支
   * 切换分支
   * 合并分支
     * merage：保持修改内容的历史记录，但是历史记录会很复杂。
     * rebase：历史记录简单，是在原有提交的基础上将差异内容反映进去。因此，可能导致原本的提交内容无法正常运行。

~~~
# 新建一个分支，但依然停留在当前分支
$ git branch [branch-name]

# 新建一个分支，并切换到该分支
$ git checkout -b [branch]

# 新建一个分支，指向指定commit
$ git branch [branch] [commit]

# 新建一个分支，与指定的远程分支建立追踪关系
$ git branch --track [branch] [remote-branch]

# 列出所有本地分支
$ git branch

# 列出所有远程分支
$ git branch -r

# 列出所有本地分支和远程分支
$ git branch -a

# 切换到指定分支，并更新工作区
$ git checkout [branch-name]

# 切换到上一个分支
$ git checkout -

# 建立追踪关系，在现有分支与指定的远程分支之间
$ git branch --set-upstream [branch] [remote-branch]

# 合并指定分支到当前分支
$ git merge [branch]

# 选择一个commit，合并进当前分支
$ git cherry-pick [commit]

# 删除分支
$ git branch -d [branch-name]

# 删除远程分支
$ git push origin --delete [branch-name]
$ git branch -dr [remote/branch]
~~~

#### 标签

1. 简介：

   * 标签是为了更方便地参考提交而给它标上易懂的名称。

   * 打上的标签是固定的，不能像分支那样可以移动位置。

   * 主要用于标记重要的项目里程碑，比如发布版本（v1.0, v2.1.3 等）。

   * **创建标签是本地操作**。默认情况下，git push 不会推送标签到远程仓库，需要显式地推送。

     ~~~shell
     # 推送单个标签到远程
     git push origin v1.0.0
     
     # 推送所有本地标签到远程
     git push origin --tags
     ~~~

2. 类型

   * 轻标签：轻量标签只是一个指向特定提交的指针，不包含任何其他信息。它更像是一个不会改变的分支引用。适用于临时或内部使用的标签。

   * 注解（附注）标签：附注标签是完整的 Git 对象，包含标签名、标签版本、标签创建者、打标签时间、标签说明信息，并且可以被 GPG 签名。这是**最常用的标签类型，强烈推荐用于发布版本**。

3. 常用操作

   ~~~shell
   # 添加轻标签
   git tag &lt;tagname&gt;
   git tag v1.0.0-light
   
   # 添加注解标签
   git tag -a &lt;tagname&gt; -m &lt;tagmessage&gt;
   git tag -a v1.0.0 -m "Release version 1.0.0"
   
   # 为特定的提交打附注标签
   git tag -a v1.0.0-rc1 -m "Release candidate 1" a1b2c3d
   
   # 为特定的提交打轻量标签
   git tag v1.0.0-beta a1b2c3d
   
   # 列出所有标签
   git tag
   
   # 按字母顺序列出标签（常用）
   git tag -l
   
   # 按版本号排序列出标签（v1.0.1, v1.0.10, v1.0.2 -> v1.0.1, v1.0.2, v1.0.10）
   git tag -l --sort=-version:refname
   
   # 搜索标签（例如，查找所有 v1 开头的标签）
   git tag -l "v1.*"
   
   # 查看附注标签的完整信息（包含作者、日期、消息）
   git show v1.0.0
   
   # 删除标签
   git tag -d &lt;tagname&gt;
   ~~~

#### 合并

可以通过 `.gitattributes` 文件来指定哪些文件不参与合并。`.gitattributes` 文件允许您为特定的文件或文件类型定义合并策略。

   ~~~
path/to/file merge=ours // path/to/file 是要排除的文件的相对路径
   ~~~

#### 代码冲突处理

### 远程仓库

#### 常用的托管服务（远程仓库）

* 局域网环境下
  * GitLab
* 外网环境下
  * GitHub
  * 码云(Gitee)

#### 常用操作

1. 查看远程仓库：git remote

2. 添加远程仓库：git remote add &lt;shortname&gt; &lt;url&gt;

3. 从远程仓库抓取与拉取

   >  git fetch [remote-name]：这个命令会访问远程仓库，从中拉取所有你还没有的数据。 执行完成后，你将会拥有那个远程仓库中所有分支 的引用，可以随时合并或查看。 必须注意 git fetch 命令会将数据拉取到你的本地仓库——它并不会自动合并或修改你当前的工作。 当准备好时你必须手动将其合并入你的工作。
   >
   >  运行 git pull 通常会从最初克隆的服务器上抓取数据并自动尝试合并到当前所在的分支。

4. 推送到远程仓库：git push [remote-name] [branch name]

5. 查看某个远程仓库：git remote show [remote-name]

> 注意：如果当前本地仓库不是从远程仓库克隆，而是本地创建的仓库，并且仓库中存在文件，此时再从远程仓库拉取文件的时候会报错(fatal: refusing to merge unrelated histories )解决此问题可以在git pull命令后加入参数--allow-unrelated-histories

### .gitKeep

.gitkeep 是一个约定俗成的占位文件，它本身没有任何内容、也没有特殊语法。文件名是任意的，叫 `.gitkeep` 只是社区习惯，不是 Git 的保留名。

唯一作用就是：让 Git 能够跟踪（保存）一个原本为空的目录。
