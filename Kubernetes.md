---
title: Kubernetes
category:
  - 云原生与运维
tag:
  - Kubernetes
  - K8s
  - 云原生
---

# Kubernetes

官网：[Kubernetes](https://kubernetes.io/zh-cn/)

参考：

* [云原生Java架构师的第一课K8s+Docker+KubeSphere+DevOps](https://www.bilibili.com/video/BV13Q4y1C7hS)
* [【尚硅谷】Kubernetes（k8s）入门到实战教程丨全新升级完整版
  ￼](https://www.bilibili.com/video/BV1GT4y1A756)

> 前置知识：Linux，Dokcer 

## 简介

1. kubernetes
   
   * 一款现代化的**容器编排平台**，不仅能够实现容器的自动化部署、扩展和管理，还能提供强大的负载均衡功能。
   
   ![image.png](https://cdn.nlark.com/yuque/0/2021/png/1613913/1625452569657-833e64b2-1403-4fb6-9ee3-1e166504ccf0.png)
   
2. 作用（解决的问题）

3. 架构
   
   * Cluster=N Master Node+ N Worker Node（N>=1）
   * 组件
     * kube-apiserver: kubernetes 的核心组件，提供 RESTful API，负责集群的配置管理、资源调度、集群状态维护。
     * kube-controller-manager: kubernetes 的核心组件，负责集群的运行维护，比如节点管理、服务发现、自动扩展、滚动升级等。
     * kube-scheduler: kubernetes 的核心组件，负责资源调度，将用户提交的 Pod 分配到节点上运行。
     * etcd: 分布式键值存储系统，存储集群的配置信息和状态数据。
     * kubelet: 运行在每个节点上的代理，负责管理节点上的容器，确保容器按照预期运行。
     * kube-proxy: 运行在每个节点上的网络代理，负责实现服务的负载均衡和网络代理。
     * cloud-controller-manager: 运行在云服务商的节点上，负责实现云服务商的资源管理，比如自动创建和删除节点、自动创建和删除负载均衡等。
     * coredns: 运行在集群中的 DNS 服务器，负责实现服务发现和域名解析。
     * flannel: 运行在集群中的网络插件，负责实现容器之间的网络通信。
     * calico: 运行在集群中的网络插件，负责实现容器之间的网络通信。
   * 客户端工具
     * kubeadm：集群部署 / 初始化专用工具。集群安装运维临时执行的工具程序。
     * kubectl：K8s 标准运维命令行客户端。临时执行的客户端工具，不是集群后台服务。人类操作集群的唯一入口，发送资源 CRUD 请求。
   
   ![img](https://cdn.nlark.com/yuque/0/2021/png/1613913/1625452728905-e72041a2-cf1b-4b24-a327-7f0c3974a931.png)
   
4. 核心概念

   * NameSpace：命名空间，用来对集群资源进行隔离划分。默认值隔离资源不隔离网络。

   * 工作负载：各类资源，通常通过各类资源控制pod
     * Pod：运行中的一组容器，Pod是kubernetes中应用的最小单位
     * Deployment：控制Pod，使Pod拥有多副本，适用无状态应用部署（如微服务）
       * 自愈&故障转移
       * 扩缩容
       * 滚动更新
       * 版本回退
     * StatefulSet：有状态应用部署（如redis，数据需要还原）
     * DaemonSet：守护型应用部署（如日志收集组件，所有机器需要部署）
     * Job/CronJob：定时任务部署（如垃圾清理）
     * Service：将一组Pods公开为网络服务的抽象方法。
     
   * 服务网络
     
     * Ingress：Service的统一网关入口
       
       * 域名映射
       * 流量限制
       
     * 网络模型
     
       ![image-20260718184555693](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/image-20260718184555693.png)
     
   * 存储抽象

     * *PV：持久卷（Persistent Volume），将应用需要持久化的数据保存到指定位置*
     * PVC：持久卷申明（Persistent Volume Claim），申明需要使用的持久卷规格
     * ConfigMap：抽取应用配置，实现自动更新
     * Secret

   * Helm


## 集群搭建&管理

### 搭建

1. kubectl常用操作

   ~~~shell
   ### 集群状态验证
   # 检查kubectl版本与集群连通性
   kubectl version 
   
   # 查看集群信息
   kubectl cluster-info
   
   # 查看集群节点
   kubectl get nodes
   
   # 查看系统组件Pod状态
   kubectl get pods -n kube-system
   
   kubectl get pods -A
   
   # 获取所有命名空间
   kubectl get namespace
   
   
   ### 核心操作
   # 1. 创建Deployment（定义Pod模板与副本数）
   kubectl create deployment nginx --image=nginx:alpine 
   
   # 2. 暴露服务（LoadBalancer类型自动映射到localhost）
   # port类型ClusterIP，NodePort
   kubectl expose deployment nginx --port=80 --type=LoadBalancer 
   
   # 3. 查看Pod与Service状态
   kubectl get pods,svc -o wide 
   
   # 4. 访问服务（浏览器打开http://localhost:80）
   curl http://localhost 
   
   # 5. 扩展副本数（测试多Pod调度）
   kubectl scale deployment nginx --replicas=3 
   
   # 6. 清理资源
   kubectl delete svc nginx
   kubectl delete deployment nginx
   
   # 基于yaml配置
   kubectl apply -f xxxxx.yaml
   
   # 查看具体创建流程信息
   kubectl describe pod 名称
   
   # 查看日志
   kubectl logs pod名称
   ~~~
   
2. nfs存储共享（ebian/Ubuntu 系统为例）

   先更新软件源

   ```
   apt update
   ```

   安装客户端（集群挂载外部 NFS 存储，绝大多数场景）

   ```
   apt install -y nfs-common
   ```

   安装服务端，本机搭建 NFS 服务端供集群使用

   ```
   apt install -y nfs-kernel-server
   ```

   安装完成后验证

   ```bash
   # 查看挂载工具是否存在
   which mount.nfs
   
   # NFS可用性验证，NFS 服务端自检 → 客户端手动挂载测试 → K8s PV/PVC 持久化验证
   
   #====================
   # 检查 NFS 服务是否启动
   # Debian/Ubuntu
   systemctl status nfs-kernel-server
   # 看到 active (running) 代表正常，异常则启动：systemctl start nfs-kernel-server
   
   # 查看共享配置文件
   cat /etc/exports
   # 示例配置（允许所有网段访问 /data/nfs）
   /data/nfs  *(rw,sync,no_subtree_check,no_root_squash)
   
   # 重载exports配置，修改后必执行
   exportfs -r
   # 查看已对外暴露的共享目录
   exportfs -v
   
   # 本机自测挂载
   mkdir -p /tmp/nfs-test
   # 用本机IP挂载共享目录
   mount -t nfs 127.0.0.1:/data/nfs /tmp/nfs-test
   # 测试读写
   echo "test nfs" > /tmp/nfs-test/demo.txt
   cat /tmp/nfs-test/demo.txt
   # 卸载
   umount /tmp/nfs-test
   
   # 端口 / 防火墙检查 NFS 核心端口 2049，依赖 rpcbind 111
   # 查看端口监听
   ss -lnp | grep 2049
   ss -lnp | grep 111
   # 临时关闭防火墙测试
   systemctl stop ufw
   #===================
   # nfs服务端IP替换成你的真实地址
   showmount -e 192.168.1.100
   
   # 创建临时挂载目录
   mkdir -p /tmp/mnt-nfs
   # 执行挂载
   mount -t nfs 192.168.1.100:/data/nfs /tmp/mnt-nfs
   # 写入测试文件
   echo "k8s nfs test" > /tmp/mnt-nfs/test.log
   # 读取验证
   cat /tmp/mnt-nfs/test.log
   # 切换root用户写入（适配k8s pod root权限）
   su root
   echo "root write test" >> /tmp/mnt-nfs/test.log
   # 测试完成卸载
   umount /tmp/mnt-nfs
   
   #===================
   #编写 NFS PV 示例
   apiVersion: v1
   kind: PersistentVolume
   metadata:
     name: nfs-pv
   spec:
     capacity:
       storage: 1Gi
     accessModes:
       - ReadWriteMany
     nfs:
       server: 192.168.1.100 # NFS服务端IP
       path: /data/nfs
   ---
   apiVersion: v1
   kind: PersistentVolumeClaim
   metadata:
     name: nfs-pvc
   spec:
     accessModes:
       - ReadWriteMany
     resources:
       requests:
         storage: 1Gi
         
         
   kubectl apply -f nfs-pv.yaml
   # 查看PVC是否绑定PV（状态Bound为正常）
   kubectl get pv,pvc
   
   # 创建测试pod挂载pvc验证持久化
   apiVersion: v1
   kind: Pod
   metadata:
     name: nfs-test-pod
   spec:
     containers:
     - name: test
       image: busybox
       command: ["sleep","36000"]
       volumeMounts:
       - name: nfs-storage
         mountPath: /data
     volumes:
     - name: nfs-storage
       persistentVolumeClaim:
         claimName: nfs-pvc
       
   kubectl apply -f pod.yaml
   # 进入pod写入文件
   kubectl exec -it nfs-test-pod -- sh
   echo "persistent data" > /data/k8s-test.txt
   exit
   # 删除pod重建，检查文件是否还存在
   kubectl delete pod nfs-test-pod
   kubectl apply -f pod.yaml
   kubectl exec -it nfs-test-pod -- cat /data/k8s-test.txt
   ```

### 管理工具

* [面向云原生应用的容器混合云，支持 Kubernetes 多集群管理的 PaaS 容器云平台解决方案 | KubeSphere](https://kubesphere.io/zh/)
* Rancher

### 集群监控

## 负载均衡

在 Kubernetes 中，负载均衡分为两类：

* 服务内部负载均衡：集群内部，将流量分发到多个Pod 实例。
* 服务外部负载均衡：集群外部，将流量引入到集群内部运行的服务。

1. 负载均衡策略
   * 轮询（Round Robin）：默认策略，将请求平均分配给后端服务。
   * 加权轮询（Weighted Round Robin）：根据后端服务配置的权重，将请求分配给权重更高的服务。
   * 最少连接（Least Connections）：将请求分配给当前连接数最少的后端服务。
   * 源地址哈希（Source IP Hash）：根据请求的源 IP 地址进行负载均衡。
   * 一致性哈希（Consistent Hash）：根据请求的哈希值进行负载均衡。
   * 随机（Random）：随机将请求分配给后端服务。
