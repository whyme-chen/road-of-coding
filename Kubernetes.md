# 简介

1. kubernetes
   * 一款现代化的容器编排平台，不仅能够实现容器的自动化部署、扩展和管理，还能提供强大的负载均衡功能。
2. 作用（解决的问题）
3. 核心概念
   * Pod
   * Controller
   * Service
   * Ingress
   * Helm
4. kubernetes 架构
5. kubernetes 组件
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

# 负载均衡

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

# 相关资源

1. 前置知识：Linux，Dokcer 
2. 核心概念
3. 搭建k8s集群
4. 搭建集权监控平台系统
5. 集群环境下项目部署