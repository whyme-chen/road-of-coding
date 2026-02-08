---
title: RocketMQ源码解析
icon: rocket
category: 
  - MQ
  - 源码
tag: 
  - RocketMQ
  - 源码解析
---
## 准备工作

1. 环境配置（以本地调试为例） 
	- 确保 JDK 版本为 8 及以上 
	- 配置 ROCKETMQ_HOME 环境变量，指向源码目录 
	- 推荐使用 IntelliJ IDEA 作为开发工具，便于查看源码和调试
2. 克隆源码
```shell
git clone https://github.com/apache/rocketmq.git 
cd rocketmq
```
3. 编译源码
```shell
# 编译并跳过测试
mvn -Prelease-all -DskipTests clean install -U
```

## 整体架构

RocketMQ 架构主要包含四个核心组件： 
* Producer：消息生产者，负责发送消息 
* Consumer：消息消费者，负责接收和处理消息 
* NameServer：路由注册中心，管理 Broker 信息和路由配置 
* Broker：消息服务器，负责消息的存储、投递和查询
![](./assets/RocketMQ.assets/rocketmq_architecture_3.png)

## 核心流程分析

### 组件启动流程

### 消息发送流程

### 消息消费流程

## 核心特性分析

### 消息持久化机制

### 路由动态维护机制

### 负载均衡机制

## 相关资源