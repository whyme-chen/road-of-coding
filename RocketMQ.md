---
title: RocketMQ
category:
  - 框架与中间件
tag:
  - 框架中间件
  - RocketMQ
---

# RocketMQ

官网：https://rocketmq.apache.org/zh/

参考资料：

* https://www.bilibili.com/video/BV1L4411y7mn/?spm_id_from=333.337.search-card.all.click&vd_source=fabefd3fabfadb9324761989b55c26ea
* [RocketMq快速实战以及集群架构原理详解 - 掘金 (juejin.cn)](https://juejin.cn/post/7308909489154899983)
* [RocketMQ消费逻辑](https://zhuanlan.zhihu.com/p/634917033)
* [Rocket MQ（三）消费模式和消费策略详解_mq消费模式-CSDN博客](https://blog.csdn.net/fedorafrog/article/details/115469218)

## 简介

RocketMQ是由阿里捐赠给Apache的一款低延迟、高并发、高可用、高可靠的分布式消息中间件。

1. 领域模型

   ![RocketMQ基本模型](https://rocketmq.apache.org/zh/assets/images/RocketMQ%E5%9F%BA%E6%9C%AC%E6%A8%A1%E5%9E%8B-ebcf3458d04b36f47f4c9633c1e36bf7.png)

2. 核心概念

   - **Topic**：消息传输和存储的顶层容器，**用于标识同一类业务逻辑的消息**。主题通过TopicName来做唯一标识和区分。
   - **Message Queue**：Apache RocketMQ 中消息存储和传输的实际容器，也是消息的**最小存储单元**。
   - **Message**：生产者向Topic发送并最终传送给消费者的数据消息的载体。消息是 Apache RocketMQ 中的**最小数据传输单元**。按照消息传输特性的不同而定义的分类，用于类型管理和安全校验。 Apache RocketMQ 支持的消息类型（**Message Type**）有：
     - 普通消息
     - 顺序消息
     - 事务消息
     - 定时/延时消息
   - **消息属性**：生产者可以为消息定义的属性，包含Message Key和Tag。
   - **Message Key**：消息的业务标识，由消息生产者（Producer）设置，唯一标识某个业务逻辑。
   - **Message ID**：消息的全局唯一标识，由消息队列RocketMQ系统自动生成，唯一标识某条消息。
   - **Message Tag**：消息标签，二级消息类型，用来**进一步区分某个Topic下的消息分类**。
   - **Producer**：也称为消息发布者，负责生产并发送消息至Topic。
   - **Consumer**：也称为消息订阅者，负责从Topic接收并消费消息。
   - **Broker**：暂存和传输消息
   - **NameServer**：管理Broker
   - **分区**：即Topic Partition，物理上的概念。每个Topic包含一个或多个分区。
   - **消费位点**：每个Topic会有多个分区，每个分区会统计当前消息的总条数，这个称为最大位点MaxOffset；分区的起始位置对应的位置叫做起始位点MinOffset。
   - **Group**：一类生产者或消费者，这类生产者或消费者通常生产或消费同一类消息，且消息发布或订阅的逻辑一致。
   - **Group ID**：Group的标识。
   - **队列**：个Topic下会由一到多个队列来存储消息。
   - **Exactly-Once投递语义**：Exactly-Once投递语义是指发送到消息系统的消息只能被Consumer处理且仅处理一次，即使Producer重试消息发送导致某消息重复投递，该消息在Consumer也只被消费一次。
   - **集群消费**：一个Group ID所标识的所有Consumer平均分摊消费消息。例如某个Topic有9条消息，一个Group ID有3个Consumer实例，那么在集群消费模式下每个实例平均分摊，只消费其中的3条消息。
   - **广播消费**：一个Group ID所标识的所有Consumer都会各自消费某条消息一次。例如某个Topic有9条消息，一个Group ID有3个Consumer实例，那么在广播消费模式下每个实例都会各自消费9条消息。
   - **定时消息**：Producer将消息发送到消息队列RocketMQ服务端，但并不期望这条消息立马投递，而是推迟到在当前时间点之后的某一个时间投递到Consumer进行消费，该消息即定时消息。
   - **延时消息**：Producer将消息发送到消息队列RocketMQ服务端，但并不期望这条消息立马投递，而是延迟一定时间后才投递到Consumer进行消费，该消息即延时消息。
   - **事务消息**：RocketMQ提供类似X/Open XA的分布事务功能，通过消息队列RocketMQ的事务消息能达到分布式事务的最终一致。
   - **顺序消息**：RocketMQ提供的一种按照顺序进行发布和消费的消息类型，分为全局顺序消息和分区顺序消息。
   - **全局顺序消息**：对于指定的一个Topic，所有消息按照严格的先入先出（FIFO）的顺序进行发布和消费。
   - **分区顺序消息**：对于指定的一个Topic，所有消息根据Sharding Key进行区块分区。同一个分区内的消息按照严格的FIFO顺序进行发布和消费。Sharding Key是顺序消息中用来区分不同分区的关键字段，和普通消息的Message Key是完全不同的概念。
   - **消息堆积**：Producer已经将消息发送到消息队列RocketMQ的服务端，但由于Consumer消费能力有限，未能在短时间内将所有消息正确消费掉，此时在消息队列RocketMQ的服务端保存着未被消费的消息，该状态即消息堆积。
   - **消息过滤**：Consumer可以根据消息标签（Tag）对消息进行过滤，确保Consumer最终只接收被过滤后的消息类型。消息过滤在消息队列RocketMQ的服务端完成。
   - **消息轨迹**：在一条消息从Producer发出到Consumer消费处理过程中，由各个相关节点的时间、地点等数据汇聚而成的完整链路信息。通过消息轨迹，您能清晰定位消息从Producer发出，经由消息队列RocketMQ服务端，投递给Consumer的完整链路，方便定位排查问题。
   - **重置消费位点**：以时间轴为坐标，在消息持久化存储的时间范围内（默认3天），重新设置Consumer对已订阅的Topic的消费进度，设置完成后Consumer将接收设定时间点之后由Producer发送到消息队列RocketMQ服务端的消息。
   - **死信队列**：死信队列用于处理无法被正常消费的消息。当一条消息初次消费失败，消息队列RocketMQ会自动进行消息重试；达到最大重试次数后，若消费依然失败，则表明Consumer在正常情况下无法正确地消费该消息。此时，消息队列RocketMQ不会立刻将消息丢弃，而是将这条消息发送到该Consumer对应的特殊队列中。  消息队列RocketMQ将这种正常情况下无法被消费的消息称为死信消息（Dead-Letter Message），将存储死信消息的特殊队列称为死信队列（Dead-Letter Queue）。

## 快速入门

参考：[快速开始](https://rocketmq.apache.org/zh/docs/quickStart/01quickstart)

1. 组件
   * Broker
     * Broker是RocketMQ中的核心组件，**负责存储和处理消息**。
     * 在RocketMQ中，通常会有多个Broker组成一个Broker集群（Cluster），每个Broker负责存储一部分消息数据。
     * Broker之间通过主从复制（Master-Slave）来实现数据的高可用性和容错性。
     * 在 Master-Slave 架构中，Broker 分为 Master 与 Slave。一个Master可以对应多个Slave，但是一个Slave只能对应一个Master。Master 与 Slave 的对应关系通过指定相同的BrokerName，不同的BrokerId 来定义，BrokerId为0表示Master，非0表示Slave。Master也可以部署多个。
   * Nameserver
     * Nameserver负责**管理整个RocketMQ集群的路由信息**。
     * 客户端通过Nameserver来发现和获取消息Broker的信息，包括Topic的路由信息和各个Broker的地址。
     * Nameserver本身是一个轻量级的组件，不参与实际的消息存储和传输。
     * NameServer通常会有多个实例部署，各实例间相互不进行信息通讯。
   * Proxy
     * Proxy充当了消息生产者和消费者与Broker之间的中间层。
     * Proxy可以理解为消息的网关，负责转发消息请求、负载均衡、流量控制等。
     * 在某些场景下，Proxy还可以用于对消息进行加速、过滤或者安全验证等操作。
2. 运行模式
   * **Local模式**：在RocketMQ的Local模式中，所有的Broker、Nameserver和Proxy都运行在同一个进程内，通常用于开发和测试环境，以简化部署和配置。
   * **Cluster模式**：在生产环境中，通常会使用RocketMQ的Cluster模式。在Cluster模式下，Broker、Nameserver和Proxy各自运行在不同的物理机器或者虚拟机上，通过网络连接进行通信和协作，以实现高可用性、容错性和水平扩展能力。

### 集群搭建

docker部署rocket参考：https://blog.csdn.net/weixin_44606481/article/details/129780540

![RocketMQ角色](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/RocketMQ%E8%A7%92%E8%89%B2-1690212428594.jpg)

1. 特点
   * NameServer是一个几乎无状态节点，可集群部署，节点之间无任何信息同步。
   * Broker部署相对复杂，Broker分为Master与Slave，一个Master可以对应多个Slave，但是一个Slave只能对应一个Master，Master与Slave的对应关系通过指定相同的BrokerName，不同的BrokerId来定义，BrokerId为0表示Master，非0表示Slave。Master也可以部署多个。每个Broker与NameServer集群中的所有节点建立长连接，定时注册Topic信息到所有NameServer。
   * Producer与NameServer集群中的其中一个节点（随机选择）建立长连接，定期从NameServer取Topic路由信息，并向提供Topic服务的Master建立长连接，且定时向Master发送心跳。Producer完全无状态，可集群部署。
   * Consumer与NameServer集群中的其中一个节点（随机选择）建立长连接，定期从NameServer取Topic路由信息，并向提供Topic服务的Master、Slave建立长连接，且定时向Master、Slave发送心跳。Consumer既可以从Master订阅消息，也可以从Slave订阅消息，订阅规则由Broker配置决定。
2. 集群模式
   * 单Master模式：这种方式风险较大，一旦Broker重启或者宕机时，会导致整个服务不可用。不建议线上环境使用,可以用于本地测试。
   * 多Master模式：一个集群无Slave，全是Master，例如2个Master或者3个Master，这种模式的优点是配置简单，单个Master宕机或重启维护对应用无影响，在磁盘配置为RAID10时，即使机器宕机不可恢复情况下，由于RAID10磁盘非常可靠，消息也不会丢（异步刷盘丢失少量消息，同步刷盘一条不丢），性能最高；缺点是单台机器宕机期间，这台机器上未被消费的消息在机器恢复之前不可订阅，消息实时性会受到影响。
   * 多Master多Slave模式（异步）：每个Master配置一个Slave，有多对Master-Slave，HA采用异步复制方式，主备有短暂消息延迟（毫秒级），这种模式的优点是即使磁盘损坏，消息丢失的非常少，且消息实时性不会受影响，同时Master宕机后，消费者仍然可以从Slave消费，而且此过程对应用透明，不需要人工干预，性能同多Master模式几乎一样；缺点是Master宕机，磁盘损坏情况下会丢失少量消息。
   * 多Master多Slave模式（同步）：每个Master配置一个Slave，有多对Master-Slave，HA采用同步双写方式，即只有主备都写成功，才向应用返回成功，这种模式的优点是数据与服务都无单点故障，Master宕机情况下，消息无延迟，服务可用性与数据可用性都非常高；缺点是性能比异步复制模式略低（大约低10%左右），发送单个消息的RT会略高，且目前版本在主节点宕机后，备机不能自动切换为主机。

### 消息

1. 构成（org.apache.rocketmq.common.message.Message）
   * `topic`，表示要发送的消息的主题。
   * `tags`：消息标签，多个用`||`分隔
   * `keys`：消息唯一标识（建议设置，用于消息查询、追溯，如订单 ID）
   * `body` 表示消息的存储内容
   * `properties` 表示消息属性
   * `waitStoreMsgOK`：是否等待消息刷盘成功后再返回（默认 true，保证消息不丢失）
   * `delayTimeLevel`：延迟消息级别（如 1=1s，2=5s，默认 18 个级别，可自定义）
   * `transactionId` 会在事务消息中使用。
2. 类型
   * 普通消息
   * 顺序消息
   * 事务消息
   * 定时/延时消息

### 消费者

#### 消费模式

Apache RocketMQ 中的 **“推/拉模式”**（Push/Pull）和 **“集群/广播模式”**（Clustering/Broadcasting）是两个**正交的、不同维度的概念**，它们在实际生产中可以灵活组合，共同决定消息如何被消费。**集群/广播** 决定了**消息的分发范围**（一个消费者 vs 所有消费者）。**推/拉**（实际是长轮询）决定了**消息的传输效率和实时性**。

消费模式 (Consumption Mode)：集群 vs 广播这决定了同一个 Consumer Group 内的消息分发策略。

* **集群模式CLUSTERING**：同一个 Consumer Group 内的多个消费者**分摊消费**消息。每条消息只会被 Group 内的一个消费者消费。适用于负载均衡、提高吞吐量。
* **广播模式BROADCASTING**：同一个 Consumer Group 内的每个消费者都会收到**所有消息**。每条消息会被 Group 内的每一个消费者消费。适用于配置同步、本地缓存更新等场景。

拉取机制 (Pull Mechanism)：推 vs 拉 (基于长轮询)描述了 Broker 如何将消息“推送”给消费者。

* **拉模式 (Pull)**：消费者主动向 Broker 发起请求拉取消息。简单但实时性差（需要轮询可能导致cpu跑满、需要客户端自己管理offset）
* **推模式 (Push - 基于长轮询)**：RocketMQ 的“推”实际上是 长轮询 (Long Polling) 实现的伪推送。 1. 消费者发起拉取请求。 2. 如果 Broker 有消息，立即返回。 3. 如果没有消息，Broker hold 住请求（最长 15-30s）。 4. 期间如果有新消息到达，立即返回。 5. 超时后无消息，返回空结果，消费者立即发起下一次请求。 效果上像“推送”，实则是智能拉取。

在实际生产中，可以任意组合这两个维度：

| 组合                           | 典型应用场景                                                 |
| ------------------------------ | ------------------------------------------------------------ |
| **集群模式 + 推模式 (长轮询)** | ✅ **最常见、最推荐的组合，兼顾了性能、可靠性和易用性**。用于绝大多数业务场景，如订单处理、支付通知、日志分析等。 |
| **广播模式 + 推模式 (长轮询)** | 用于需要所有实例都执行相同操作的场景，如： - 配置中心通知所有服务实例刷新配置 - 缓存失效通知，让所有节点清除本地缓存 - 灰度发布开关通知 |

> ⚠️ 注意：**纯拉模式 (Pull)** 在生产中很少直接使用，因为实时性太差。RocketMQ 的 **DefaultMQPushConsumer** 底层就是基于长轮询的“推”模式，而 **DefaultMQPullConsumer** 才是手动控制的拉模式，需要开发者自己管理 offset 和拉取频率，复杂度高。广播模式要慎用，因为它会显著增加 Broker 的网络和 I/O 压力（一条消息发 N 次）。

#### 消费顺序

消息监听器类结构

![](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/RocketMQ_MessageListener.png)

#### 消息过滤

支持的过滤类型

* Tag filtering
* SQL92 filtering

#### 消息重试和死信

消息重试机制只针对集群模式有效。

~~~java
// 设置最大重试次数
consumer.setMaxReconsumeTimes(10);

// 设置重试间隔
consumer.setSuspendCurrentQueueTimeMillis(5000);
~~~

### Java客户端

官网示例：https://rocketmq.apache.org/zh/docs/sdk/02java

引入依赖

~~~xml
<!-- RocketMQ核心依赖 -->
&lt;dependency&gt;
    <groupId>org.apache.rocketmq</groupId>
    <artifactId>rocketmq-client</artifactId>
    <version>4.9.4</version> <!-- 推荐稳定版本 -->
&lt;dependency&gt;
~~~

 生产者核心配置（Java）

```java
// 1. 创建生产者实例，指定生产者组
DefaultMQProducer producer = new DefaultMQProducer("producer-group-01");
// 2. 设置NameServer地址
producer.setNamesrvAddr("127.0.0.1:9876");
// 3. 核心配置
producer.setRetryTimesWhenSendFailed(3); // 发送失败重试次数
producer.setFlushDiskType(FlushDiskType.SYNC_FLUSH); // 同步刷盘（需Broker配置）
producer.setSendMsgTimeout(3000); // 发送超时时间
// 4. 启动生产者
producer.start();
// 5. 发送消息
Message msg = new Message("Topic-Test", "Tag-01", "Order-123", "Hello RocketMQ".getBytes(StandardCharsets.UTF_8));
SendResult sendResult = producer.send(msg);
// 6. 关闭生产者（项目关闭时）
// producer.shutdown();
```

消费者核心配置（Java）

```
// 1. 创建消费者实例，指定消费者组
DefaultMQPushConsumer consumer = new DefaultMQPushConsumer("consumer-group-01");
// 2. 设置NameServer地址
consumer.setNamesrvAddr("127.0.0.1:9876");
// 3. 核心配置
consumer.setMessageModel(MessageModel.CLUSTERING); // 集群消费
consumer.setConsumeThreadMax(20); // 最大消费线程数
consumer.setMaxReconsumeTimes(5); // 最大重试次数
consumer.setConsumeTimeout(60); // 消费超时时间（秒）
// 4. 订阅Topic和Tag（*表示所有Tag）
consumer.subscribe("Topic-Test", "Tag-01 || Tag-02");
// 5. 设置消费监听器
consumer.registerMessageListener((MessageListenerConcurrently) (msgs, context) -> {
    try {
        for (Message msg : msgs) {
            String body = new String(msg.getBody(), StandardCharsets.UTF_8);
            String key = msg.getKeys();
            // 业务逻辑处理（需保证幂等）
            System.out.println("消费消息：key=" + key + ", body=" + body);
        }
        // 返回消费成功
        return ConsumeConcurrentlyStatus.CONSUME_SUCCESS;
    } catch (Exception e) {
        // 返回消费失败，触发重试
        return ConsumeConcurrentlyStatus.RECONSUME_LATER;
    }
});
// 6. 启动消费者
consumer.start();
```

开发注意事项

1. 生产者组 / 消费者组名**不可随意修改**，否则会导致负载均衡、Offset 管理异常；
2. 消息的`keys`**必须设置**，用于消息查询、追溯、去重；
3. 消息体大小**不宜过大**（默认最大 4M，可配置），否则会降低吞吐，建议拆分大消息；
4. 生产者 / 消费者启动后，**不可频繁创建 / 关闭**，建议单例模式（Spring 中用`@Bean`注解，单例）；
5. 消费逻辑中**禁止做耗时操作**，避免消费阻塞和堆积；
6. 核心业务必须**保证幂等性**，这是解决重复消费的根本方案。

#### 发送普通消息

同步消息

~~~java
package com.whymechen.demorocket.common;

import org.apache.rocketmq.client.exception.MQBrokerException;
import org.apache.rocketmq.client.exception.MQClientException;
import org.apache.rocketmq.client.producer.DefaultMQProducer;
import org.apache.rocketmq.client.producer.SendResult;
import org.apache.rocketmq.common.message.Message;
import org.apache.rocketmq.remoting.exception.RemotingException;

import java.nio.charset.StandardCharsets;

/**
 * @author： chenwenjian
 * @date： 2023/7/26 11:01
 * @description： 同步发送普通消息
 * @modifiedBy：
 * @version: 1.0
 */
public class SyncCommonMessage {
    public static void main(String[] args) {
        // 创建生产者并设置生产组
        DefaultMQProducer commonMessage = new DefaultMQProducer("COMMON_MESSAGE");
        // 设置nameserver地址
        commonMessage.setNamesrvAddr("localhost:9876");
        try {
            // 启动producer
            commonMessage.start();
        } catch (MQClientException e) {
            throw new RuntimeException(e);
        }
        // 构建消息，指定topic、tag、body等信息
        for (int i = 0; i < 10; i++) {
            String msg = "msg"+i+"：Hello Rocket";
            Message message = new Message("commonMsg", "tag1", msg.getBytes(StandardCharsets.UTF_8));
            SendResult send;
            try {
                // 发送消息
                send = commonMessage.send(message);
            } catch (MQClientException | RemotingException | MQBrokerException | InterruptedException e) {
                throw new RuntimeException(e);
            }
            System.out.println("msg"+i+"：发送成功！msgId为"+send.getMsgId());
        }
        // 关闭producer
        commonMessage.shutdown();
    }
}

~~~

异步消息

~~~java
package com.whymechen.demorocket.common;

import org.apache.rocketmq.client.exception.MQClientException;
import org.apache.rocketmq.client.producer.DefaultMQProducer;
import org.apache.rocketmq.client.producer.SendCallback;
import org.apache.rocketmq.client.producer.SendResult;
import org.apache.rocketmq.common.message.Message;
import org.apache.rocketmq.remoting.exception.RemotingException;

import java.nio.charset.StandardCharsets;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;

/**
 * @author： chenwenjian
 * @date： 2023/7/26 12:53
 * @description： 异步发送普通消息，异步发送一般用于链路耗时较长，对响应时间较为敏感的业务场景。例如，视频上传后通知启动转码服务，转码完成后通知推送转码结果等。
 * @modifiedBy：
 * @version: 1.0
 */
public class AsyncCommonMessage {
    public static void main(String[] args) throws InterruptedException {
        DefaultMQProducer commonMessage = new DefaultMQProducer("COMMON_MESSAGE");
        commonMessage.setNamesrvAddr("localhost:9876");
        try {
            commonMessage.start();
            commonMessage.setRetryTimesWhenSendAsyncFailed(0);
        } catch (MQClientException e) {
            throw new RuntimeException(e);
        }
        int count = 10;
        final CountDownLatch countDownLatch = new CountDownLatch(count);
        for (int i = 0; i < count; i++) {
            String msg = "async msg"+i+"hello RocketMQ";
            Message message = new Message("commonMsg", "tag2", msg.getBytes(StandardCharsets.UTF_8));
            try {
                commonMessage.send(message, new SendCallback() {
                    @Override
                    public void onSuccess(SendResult sendResult) {
                        System.out.println("消息发送成功!msgId为"+sendResult.getMsgId());
                        countDownLatch.countDown();

                    }

                    @Override
                    public void onException(Throwable throwable) {
                        System.out.println("消息发送失败!失败原因为"+throwable.getMessage());
                        countDownLatch.countDown();
                    }
                });
            } catch (MQClientException | RemotingException | InterruptedException e) {
                throw new RuntimeException(e);
            }
        }
        //异步发送，如果要求可靠传输，必须要等回调接口返回明确结果后才能结束逻辑，否则立即关闭Producer可能导致部分消息尚未传输成功
        countDownLatch.await(5, TimeUnit.SECONDS);
        commonMessage.shutdown();
    }
}

~~~

单向模式

```java
package com.whymechen.demorocket.common;

import org.apache.rocketmq.client.exception.MQClientException;
import org.apache.rocketmq.client.producer.DefaultMQProducer;
import org.apache.rocketmq.common.message.Message;
import org.apache.rocketmq.remoting.exception.RemotingException;

import java.nio.charset.StandardCharsets;

/**
 * @author： chenwenjian
 * @date： 2023/7/26 13:53
 * @description： 单向模式发送普通消息，此方式发送消息的过程耗时非常短，一般在微秒级别。适用于某些耗时非常短，但对可靠性要求并不高的场景，例如日志收集。
 * @modifiedBy：
 * @version: 1.0
 */
public class OneWayCommonMessage {
    public static void main(String[] args) throws MQClientException, RemotingException, InterruptedException {
        DefaultMQProducer commonMessage = new DefaultMQProducer("COMMON_MESSAGE");
        commonMessage.setNamesrvAddr("localhost:9876");
        commonMessage.start();
        for (int i = 0; i < 5; i++) {
            Message message = new Message("commonMsg", "tag3", ("one wag message" + i).getBytes(StandardCharsets.UTF_8));
            commonMessage.sendOneway(message);
        }

        commonMessage.shutdown();
    }
}
```

#### 发送顺序消息

```java
package com.whymechen.demorocket.sequence;

import org.apache.rocketmq.client.exception.MQBrokerException;
import org.apache.rocketmq.client.exception.MQClientException;
import org.apache.rocketmq.client.producer.DefaultMQProducer;
import org.apache.rocketmq.client.producer.SendResult;
import org.apache.rocketmq.common.message.Message;
import org.apache.rocketmq.remoting.common.RemotingHelper;
import org.apache.rocketmq.remoting.exception.RemotingException;

import java.io.UnsupportedEncodingException;

/**
 * @author： chenwenjian
 * @date： 2023/7/26 14:13
 * @description：
 * @modifiedBy：
 * @version: 1.0
 */
public class SequenceMessage {
    public static void main(String[] args) throws UnsupportedEncodingException {
        DefaultMQProducer producer = null;
        try {
            producer = new DefaultMQProducer("SEQUENCE_MESSAGE");
            producer.setNamesrvAddr("localhost:9876");
            producer.start();

            String[] tags = new String[]{"TagA", "TagB", "TagC", "TagD", "TagE"};
            for (int i = 0; i < 50; i++) {
                int orderId = i % 10;
                Message msg = new Message("secquenceMsg", tags[i % tags.length], "KEY" + i,
                                ("Hello RocketMQ " + i).getBytes(RemotingHelper.DEFAULT_CHARSET));
                SendResult sendResult = producer.send(msg, (mqs, msg1, arg) -> {
                    Integer id = (Integer) arg;
                    int index = id % mqs.size();
                    return mqs.get(index);
                }, orderId);

                System.out.printf("%s%n", sendResult);
            }
        } catch (MQClientException | RemotingException | MQBrokerException | InterruptedException e) {
            e.printStackTrace();
        }finally {
           if (producer!=null){
               producer.shutdown();
           }
        }
    }
}
```

MessageQueueSelector的接口如下：

```java
public interface MessageQueueSelector {
    MessageQueue select(final List<MessageQueue> mqs, final Message msg, final Object arg);
}
```

其中 mqs 是可以发送的队列，msg是消息，arg是上述send接口中传入的Object对象，返回的是该消息需要发送到的队列。上述例子里，是以orderId作为分区分类标准，对所有队列个数取余，来对将相同orderId的消息发送到同一个队列中。

生产环境中建议选择最细粒度的分区键进行拆分，例如，将订单ID、用户ID作为分区键关键字，可实现同一终端用户的消息按照顺序处理，不同用户的消息无需保证顺序。

## 架构设计与原理

主要包含消息发送机制、消息的存储与刷盘机制、消息消费机制以及基于此实现的四类核心消息和高可用、高吞吐能力。

### 整体架构

1. 核心组件
   * **NameServer**：轻量级注册中心，无状态、去中心化，存储 Broker 路由信息，提供心跳检测和路由发现，Java 开发中客户端通过 NameServer 获取 Broker 地址。
   * **Broker**：核心服务节点，负责消息的存储、接收、投递，分**Master/Slave**，Master 写读，Slave 仅读（主从同步保证高可用），一个 Broker 可包含多个 Topic。
   * **Producer**：消息生产者，Java 中通过`DefaultMQProducer`实现，支持**集群 / 广播**发送，可指定消息发送到的 Topic、Tag、MessageQueue。
   * **Consumer**：消息消费者，分**PushConsumer**（主流，Broker 推消息到消费端，Java 常用`DefaultMQPushConsumer`）和**PullConsumer**（消费端主动拉取，适合定制化消费），支持集群消费（一条消息仅被集群中一个消费者消费）、广播消费（一条消息被所有消费者消费）。
   * **Topic**：消息主题，逻辑上的消息分类，是生产者发送、消费者订阅的基本单位。
   * **MessageQueue**：Topic 的物理分区，一个 Topic 对应多个 MessageQueue，**实现负载均衡和水平扩展**，生产者会将消息轮询 / 哈希发送到不同 Queue，消费者按 Queue 分配消费任务。
   * **Tag**：消息标签，对 Topic 的进一步细分，实现**精细化订阅**（如一个 Topic 下的订单支付、订单取消消息用不同 Tag），减少无用消息传输。
   * **Group**：生产者组 / 消费者组，标识一组生产 / 消费实例，**消费者组是实现集群消费的核心**，同一组的消费者共同消费一个 Topic 的消息，且消费进度共享。
2. 核心交互流程
   * Broker 启动后向所有 NameServer 注册路由信息（Topic-Queue-Broker 映射）；
   * Producer 启动时向 NameServer 获取最新路由，缓存到本地，定时更新；
   * Producer 根据负载均衡策略将消息发送到指定 Broker 的 MessageQueue；
   * Consumer 启动时向 NameServer 获取路由，向 Broker 发送订阅请求
   * Broker 将消息推送给 Consumer（Push 模式）；
   * Consumer 消费后向 Broker 返回 ACK，Broker 记录消费进度（Offset）。

### 负载均衡机制

#### 生产者对Queue 的负载均衡

RocketMQ支持以下三种消息发送方式

| 发送方式 |              核心 API              |                          适用场景                          |               优缺点               |
| :------: | :--------------------------------: | :--------------------------------------------------------: | :--------------------------------: |
| 同步发送 |        `producer.send(msg)`        |     关键业务（订单创建、支付结果），需确认消息发送成功     |       可靠，有阻塞，吞吐中等       |
| 异步发送 | `producer.send(msg, sendCallback)` | 非核心但高吞吐场景（日志采集、消息通知），无需同步等待结果 |   吞吐高，无阻塞，需处理回调异常   |
| 单向发送 |     `producer.sendOneway(msg)`     |        极致吞吐、允许少量丢失场景（日志打点、埋点）        | 吞吐最高，无阻塞，无确认，可能丢失 |

发送时生产者根据负载均衡配置，将消息分发到 Topic 的多个 MessageQueue，

* 轮询策略（RR）：默认策略

- 随机策略：随机选择 Queue，适合 Queue 数量少的场景；
- 哈希策略：根据`msg.getKey()`哈希取模，**实现同 Key 消息发送到同一 Queue（为顺序消息做基础）**；
- 自定义策略：实现`MessageQueueSelector`接口，重写`select`方法。

特别注意：负载均衡的粒度是MessageQueue，而非 Broker，保证单个 Topic 的负载均衡。

#### 消费者对 Queue 的负载均衡

支持两种消费模式，可通过以下Java代码进行配置，

~~~java
consumer.setMessageModel(MessageModel.CLUSTERING/BROADCASTING)
~~~

|    特性     |                   集群消费（默认）                    |                     广播消费                     |
| :---------: | :---------------------------------------------------: | :----------------------------------------------: |
|  消费范围   | 同一消费者组的多个实例共同消费，一条消息仅被消费一次  |      同一消费者组的所有实例都消费同一条消息      |
| Offset 存储 | Broker 端存储（每个消费者组 - Queue 对应一个 Offset） |    消费端本地存储（每个实例自己记录 Offset）     |
|  重试机制   |          支持（Broker 端重推未 ACK 的消息）           |   不支持（消费失败则永久丢失，需自己实现重试）   |
|  适用场景   |    大部分业务（订单消费、支付回调），避免重复消费     | 配置推送、日志广播、通知类业务，需所有实例都接收 |

消费者组的多个消费者实例根据负载均衡策略（Push 模式）分配 Topic 的 MessageQueue，保证**一个 Queue 同一时间仅被一个消费者实例消费**（核心原则，避免重复消费）

* 平均分配策略：默认策略

- 轮询分配策略：按消费者实例顺序轮询分配 Queue；
- 一致性哈希策略：根据消费者实例 ID 哈希，保证实例上下线时仅少量 Queue 重分配，减少抖动；
- 自定义策略：实现`AllocateMessageQueueStrategy`接口。

负载均衡的触发时机：消费者实例上下线、Topic 的 Queue 数量变化、消费者心跳超时（默认 30s）。

### 消息可靠性保障

支持同步刷盘、异步刷盘，主从同步，消息重试

#### 消息存储结构

Broker 的消息存储基于**文件系统**，核心文件：

- **CommitLog**：全局日志文件，所有 Topic 的消息都写入同一组 CommitLog，按文件大小切分（默认 1G / 个），实现**顺序写**（保证高吞吐，机械盘也能高效写入）；
- **ConsumeQueue**：消息消费队列，每个 Topic 的每个 MessageQueue 对应一个 ConsumeQueue，是 CommitLog 的**索引文件**，存储消息在 CommitLog 中的偏移量、消息大小、Tag 哈希值，实现**随机读**（消费者快速找到消息）；
- **IndexFile**：消息索引文件，根据`msg.getKey()`建立索引，支持按 Key 快速查询消息。

**核心设计**：**顺序写 CommitLog，随机读 ConsumeQueue**，兼顾吞吐和查询效率，是 RocketMQ 高吞吐的核心原因之一。

#### 刷盘机制（同步 + 异步，保证消息可靠性）

消息写入 CommitLog 后，需要刷盘到磁盘才真正持久化，分两种：

- **同步刷盘**：消息写入内存后，等待刷盘成功再向生产者返回成功，**不丢消息（除非磁盘损坏）**，性能略低，适合金融、交易等核心业务；
- **异步刷盘**：消息写入内存后立即返回成功，由后台线程定时刷盘（默认每隔 500ms，或累计达到一定字节数），性能高，**极端情况（如 Broker 宕机）可能丢失少量内存中的消息**，适合非核心业务。

**核心点**：Java 生产者可通过`setFlushDiskType(FlushDiskType.SYNC_FLUSH/ASYNC_FLUSH)`指定 Broker 刷盘方式（需 Broker 配置匹配）。

#### 主从同步机制

Master 将 CommitLog 同步到 Slave，分两种：

- **同步复制**：Master 写入消息后，等待 Slave 同步成功再返回，**主从双写，完全不丢消息**，性能低；
- **异步复制**：Master 写入后立即返回，后台线程同步到 Slave，性能高，Master 宕机可能丢失未同步的消息。

**高可用设计**：Master 宕机后，消费者可切换到 Slave 读消息，保证消费不中断；Master 恢复后，Slave 将未同步的消息补全。

#### ACK 机制与消费重试

##### 正常 ACK 流程（Push 模式）

Java 中 Consumer 消费消息时，**无需手动返回 ACK**，满足以下条件则自动返回成功，Broker 更新 Offset：

- 消费方法`consumeMessage`正常执行，无异常；
- 消费方法在**超时时间内**执行完成（默认 30s，可通过`setConsumeTimeout`配置）。

##### 消费失败与重试机制

消费方法抛出异常 / 执行超时 → Broker 判定消费失败 → 消息重新入队，**延迟重推给消费者**，核心规则：

- 重试次数：默认 16 次，每次重试的延迟时间递增（1s→5s→10s→30s→1m→2m→...→2h）；
- 重试队列：失败的消息不会回到原 Queue，而是进入**重试队列**（命名为`%RETRY%消费者组名`），Broker 从重试队列中重推；
- 死信队列：重试 16 次仍失败 → 消息进入**死信队列**（命名为`%DLQ%消费者组名`），不再重推，需人工介入处理（查询、重发）。

Java 配置：修改重试次数`consumer.setMaxReconsumeTimes(5)`（建议根据业务调整，避免无意义重试）。

##### 重复消费问题

**产生原因**：

1. 消费者消费成功后，ACK 未发送到 Broker，Broker 重启 / 网络抖动 → Broker 重推消息；
2. 生产者重发：消息发送后，生产者未收到 Broker 响应，触发重发；
3. 主从切换：Slave 上的消费进度与 Master 不一致，切换后重复消费。

**解决方案**：

1. 业务层幂等性

   （核心）：是解决重复消费的根本方案，常用方式：

   - 基于唯一键：如订单 ID、消息 Key，数据库唯一索引 / Redis Set 判断是否已处理；
   - 基于状态机：如订单状态从 “待支付”→“已支付”，状态变更时校验前置状态。

2. 优化 ACK 机制：缩短消费超时时间，避免消费慢导致的超时重推；

3. 生产者开启幂等：设置消息唯一 Key，Broker 端去重（RocketMQ 支持基于 Key 的去重）。

### 顺序消息实现

RocketMQ 作为阿里自研的分布式消息中间件，对消息顺序性做了原生设计优化，是三款主流 MQ（RabbitMQ/Kafka/RocketMQ）中顺序性支持最贴合生产场景的，其核心**依托队列（Queue）的 FIFO 特性+生产者指定分区策略+消费者串行消费**实现，同时提供「普通顺序消息」和「严格顺序消息」两种方案，兼顾吞吐量和强顺序性。

**RocketMQ 的 Topic 下会拆分多个物理 Queue，单个 Queue 内的消息天然严格 FIFO，多 Queue 之间并行无序**；顺序性错乱的根源和其他 MQ 一致——消息被分发到多 Queue**或**单 Queue 被多线程并发消费，RocketMQ 的所有顺序方案都是围绕「让有依赖的消息进入同一个 Queue + 单 Queue 串行处理」设计。

#### 普通顺序消息

1. 核心原理：基于 **「相同业务标识的消息路由到同一个 Queue」+「消费者单线程消费单个 Queue」**实现，利用 RocketMQ 原生的队列分区策略，在**保证局部（单 Queue）顺序 ** 的同时，通过多 Queue 实现全局并行，平衡顺序性和吞吐量，完美解决 binlog 同步、订单流程等绝大多数顺序场景。

2. 实现步骤

   「生产端」：生产者发送消息时，通过指定**分区键hashKey**（如订单 ID、用户 ID、binlog 的表名 + 主键），RocketMQ 会根据`hash(hashKey) % Topic的Queue数`计算出唯一的 QueueID，将该消息发送到对应 Queue，**保证相同 hashKey 的消息一定进入同一个 Queue，且 Queue 内 FIFO**。

   - 核心 API：`send(Message msg, MessageQueueSelector selector, Object arg)`
     - `MessageQueueSelector`：队列选择器，RocketMQ 提供默认实现（按 hashKey 哈希），也可自定义（如按业务规则指定 Queue）；
     - `arg`：传入的 hashKey（如订单 ID），作为队列选择的依据。
   - 关键特性：生产者**异步发送 + 重试**不会破坏单 Queue 内的顺序，RocketMQ 会保证重试消息仍进入原 Queue，且排在原消息之后。

   「消费端」：**单线程消费单个 Queue**（RocketMQ 消费者原生支持，无需额外开发）。RocketMQ 的消费者（PushConsumer）采用 **「一个消费线程对应一个 Queue」** 的原生设计（核心区别于 RabbitMQ/Kafka），无需像其他 MQ 那样手动拆分队列或维护内存队列，**消费线程数默认等于 Topic 的 Queue 数**，天然保证：每个 Queue 只会被一个消费线程消费，**单 Queue 内串行处理，保证顺序**；多个 Queue 被多个消费线程并行处理，**全局提升吞吐量**。

   - 核心特性：消费端无需做任何二次分发，RocketMQ 底层已做了队列和线程的绑定，开发成本极低，这是 RocketMQ 顺序消息的最大优势。

3. 适用场景

   99% 的生产场景，如**mysql binlog 同步、订单创建 - 支付 - 发货、物流轨迹、账户流水**等，要求「局部顺序 + 高吞吐」，是 RocketMQ 的默认推荐方案。

4. 优缺点

   * 优点：高吞吐（可通过增加 Topic 的 Queue 数水平扩展）、开发成本低、原生支持重试不丢序、兼顾顺序和并行；
   * 缺点：仅保证**单 Queue 内顺序**，若 Topic 的 Queue 数发生变更（如扩容），hashKey 的路由结果会变化，可能导致少量消息跨 Queue（可通过提前规划 Queue 数避免）。

#### 严格顺序消息（全局顺序消息）

1. 核心原理：让**整个 Topic 只有一个 Queue**，生产者所有消息都发送到这个唯一的 Queue，消费者仅用**一个线程串行消费**该 Queue，实现**全局严格 FIFO**，适用于对顺序性要求极致的场景。

2. 实现步骤

   * 创建 Topic 时指定 Queue 数 = 1：通过 RocketMQ 控制台或命令行创建 Topic，将队列数设置为 1，保证所有消息进入同一个 Queue；
   * 生产端：无需指定 hashKey，直接发送消息即可，所有消息天然进入唯一的 Queue，且 FIFO；
   * 消费端：无需配置消费线程数，RocketMQ 会自动用 1 个线程消费唯一的 Queue，串行处理。

3. 适用场景

   极少数极致顺序场景，如金融交易的清算对账、证券交易指令、全局唯一的流水生成等，要求「全局消息严格按发送顺序处理」，无任何并行可能。

4. 优缺点

   - 优点：全局严格顺序，实现极简，无任何路由风险；
   - 缺点：吞吐量极低（单 Queue 的 TPS 约几千），无法水平扩展，Topic 的 Queue 数不可变更，消费端单点故障会导致整个业务阻塞。

#### 异常兜底

和 RabbitMQ/Kafka 相比，RocketMQ 针对顺序消息做了**原生的异常容错设计**，避免生产 / 消费过程中的异常打破顺序性。

1. 生产者重试不丢序

   生产者发送消息失败（如网络波动、MQ 节点故障）触发重试时，RocketMQ 会保证重试消息仍路由到原 Queue，且排在原消息之后，不会出现「后发消息先到 Queue」的情况，从生产端杜绝乱序。

2. 消费端「失败重试 + 挂起队列」保证顺序

   消费端处理某条消息失败时，RocketMQ 会做有限次数的本地重试（默认 3 次），若重试仍失败：

   - 不会将消息丢到死信队列后继续消费下一条（避免后续消息先处理）；
   - 会挂起当前 Queue 的消费，等待人工排查后手动重试，保证失败消息处理完成前，后续消息不会被消费，彻底杜绝消费端的顺序错乱。

3. 队列负载均衡不破坏顺序

   RocketMQ 的消费者集群做负载均衡时（如新增消费者、消费者宕机），会将整个 Queue 分配给新的消费者，而非拆分 Queue，保证一个 Queue 始终只被一个消费者的一个线程消费，负载均衡过程中不会出现单 Queue 被多线程消费的情况。

4. 支持自定义队列选择器

   若默认的`hash(hashKey) % Queue数`路由策略不满足业务（如需要按地区、按业务类型指定 Queue），可自定义`MessageQueueSelector`，实现按业务规则精准路由消息到指定 Queue，灵活适配复杂的顺序场景。

#### 最佳实践

1. 提前规划 Topic 的 Queue 数

   Queue 数决定了顺序消息的最大吞吐量（消费线程数 = Queue 数），需根据业务的**峰值 TPS**规划，公式：`Queue数 = 峰值TPS / 单Queue处理TPS`（单 Queue 处理 TPS 约 500-1000），且**Queue 数一旦确定，尽量不扩容**（避免 hash 路由变化）。

2. 选择合适的 hashKey（最小粒度）

   hashKey 需选择**业务上的最小顺序标识**，比如「订单 ID」而非「用户 ID」，原因：一个用户的多个订单无顺序依赖，可并行处理，仅同一个订单的流程（创建 - 支付 - 发货）需要串行，最小化串行范围，最大化并行吞吐量。

3. 配合幂等性设计

   顺序消息的重试必然导致**重复消息**，需在消费端实现**幂等性**，避免重复处理导致数据错误：

   - 核心方案：以「hashKey + 消息序列号」作为唯一键，通过**数据库唯一索引**或**Redis 分布式锁**判重；
   - RocketMQ 原生为每条消息生成**全局唯一的 msgId**，也可在生产端自定义**业务序列号**（如 binlog 的偏移量）。

4. 合理设置消费重试参数

   - 关闭「死信队列自动投递」：避免失败消息被丢到死信队列后，后续消息继续消费导致乱序；
   - 设置**本地重试次数 = 3-5 次**：短时间的业务异常（如数据库连接池满）可通过本地重试解决，无需挂起队列；
   - 开启**队列挂起机制**：本地重试失败后，挂起当前 Queue，人工排查后手动重试，保证顺序。

### 延迟消息实现

1. 定义：生产者发送消息后，消费者不立即消费，而是等待指定延迟时间后再消费（如订单超时未支付关闭、定时任务）。
2. 实现原理
   * RocketMQ**不支持任意时间延迟**，而是基于**延迟级别**实现
   * 生产者设置`msg.setDelayTimeLevel(level)`（默认 1-18 级，对应延迟时间可在 Broker 配置文件中修改）；
   * 发送后，消息先进入**延迟队列**（内部 Topic：`SCHEDULE_TOPIC_XXXX`）；
   * Broker 后台有定时任务，轮询延迟队列，当消息达到延迟时间，将其转发到目标 Topic 的 Queue，消费者开始消费。
   * Java 实现：`Message msg = new Message("Topic", "Tag", "Key", "Body".getBytes()); msg.setDelayTimeLevel(3); // 对应10s延迟`。
   * 延迟级别需提前规划，不支持动态修改；延迟消息的精度受 Broker 定时任务影响（毫秒级误差）。

### 事务消息实现

1. 定义：解决分布式事务问题（如跨服务 / 跨库的事务，保证最终一致性），基于两阶段提交（2PC）+ 消息重试实现，RocketMQ 提供半事务消息机制，避免消息丢失或重复。
2. 适用场景：跨服务事务（如电商：订单服务创建订单 → 库存服务扣减库存，保证两者要么都成功，要么都失败）。
3. 核心概念：
   * 半事务消息：生产者发送的未确认的消息，Broker 接收后标记为 “待确认”，消费者暂时无法消费；
   * 本地事务：生产者端的数据库事务（如订单服务创建订单）；
   * 事务回查：Broker 在规定时间内未收到生产者的事务确认，主动向生产者查询本地事务状态。
4. 实现原理：
   * 第一步：发送半事务消息：生产者向 Broker 发送半事务消息，Broker 接收成功后返回 ACK，此时消息为 “待确认”，消费者不可见；
   * 第二步：执行本地事务：生产者执行本地数据库事务（如创建订单），根据执行结果分为提交/回滚/未知；
   * 第三步：事务确认与回查：
     - 若本地事务成功：生产者向 Broker 发送提交指令，Broker 将半事务消息标记为 “可消费”，推送给消费者；
     - 若本地事务失败：生产者向 Broker 发送回滚指令，Broker 删除半事务消息，消费者无法消费；
     - 若本地事务结果未知（如网络抖动、生产者宕机）：Broker 启动事务回查（默认每隔 1 分钟，最多回查 15 次），生产者接收到回查请求后，重新查询本地事务状态，再向 Broker 发送确认指令；
     - 回查 15 次仍未知：Broker 默认回滚消息。
5. Java 实现：
   * 生产者使用`TransactionMQProducer`，设置事务监听器`TransactionListener`，实现两个方法：
     - `executeLocalTransaction`：执行本地事务，返回`LocalTransactionState.COMMIT_MESSAGE/ROLLBACK_MESSAGE/UNKNOW`；
     - `checkLocalTransaction`：处理 Broker 的事务回查，返回上述状态。
   * 消费者正常消费，消费成功后执行自身业务（如扣减库存），并保证业务层幂等。
6. 注意事项：
   * 事务消息仅支持集群消费，不支持广播消费；
   * 生产者必须实现事务回查接口，否则会导致未知状态的消息被回滚；
   * 消费者消费成功后，若自身业务失败，需通过重试机制保证，最终一致性由业务层和重试机制共同保证。

### 消费进度管理

Offset 即消息在 MessageQueue 中的偏移量，标识消费者的消费进度，分两种存储方式：

- **集群消费**：Offset 存储在**Broker 端**的`consumer_offset`主题中，由 Broker 统一管理，消费者组共享，重启后从 Broker 获取最新 Offset，避免重复消费 / 漏消费；
- **广播消费**：Offset 存储在**消费者本地**（默认在用户目录的`~/.rocketmq_consumer/store`），每个实例自己管理，重启后从本地获取。

消费失败后，需要重新消费历史消息，可通过代码 / 控制台重置 Offset：

1. 控制台方式（常用）：RocketMQ Console 中找到对应 Topic - 消费者组，选择重置方式（如按时间、按 Offset、重置到开始 / 末尾）；
2. 代码方式（Java）：调用`consumer.resetOffsetToTime(topic, queue, timestamp)`，按时间戳重置。

## 问题排查与处理

### 消息丢失处理

1. 可能原因（从生产→存储→消费全链路分析）：
   * 生产者端：异步发送 / 单向发送，Broker 宕机导致消息未持久化；生产者发送后未处理异常，重发失败；
   * Broker 端：异步刷盘，Broker 宕机导致内存中的消息未刷盘；主从异步复制，Master 宕机导致未同步到 Slave；
   * 消费端：消费成功后，ACK 未发送到 Broker，消费者宕机，Broker 重推，但消费端未做幂等，误认为丢失（实际是重复消费）。
2. 排查工具：
   * RocketMQ Console：查询消息轨迹（是否发送到 Broker、是否被消费）、消息状态（待消费 / 已消费 / 死信）；
   * Broker 日志：`$ROCKETMQ_HOME/logs/broker.log`，查看刷盘、主从同步是否有异常；
   * 生产者日志：查看发送是否有异常、是否收到 Broker 响应。
3. 解决方案（全链路可靠性保障）：
   * 生产者端：核心业务使用同步发送，并处理发送异常（如重试）；设置`waitStoreMsgOK=true`，等待 Broker 刷盘成功；
   * Broker 端：核心业务开启同步刷盘 + 同步复制，保证消息持久化和主从双写；
   * 消费端：保证消费幂等，避免将重复消费误认为消息丢失；
   * 全局：开启消息轨迹，方便问题排查；定期监控 Broker 状态（主从同步、刷盘进度）。

### 消息堆积处理

参考：

* [凌晨2点报警群炸了：MQ积压了 800W条，搞定之后，我总结了一套牛逼的通用方案](https://mp.weixin.qq.com/s/3HFoQ1cUPpa4Cr4MaOrKRA)

1. 定位问题：偶发性还是持续性的问题。通常是消费者侧问题，导致消息生产速度远大于消息消费速度。
   * 生产侧：业务高峰（如秒杀、大促）、补偿机制重发、生产端线程池失控等导致的瞬时流量冲击
   * Broker侧：
     * 磁盘IO瓶颈（PageCache刷盘慢）；
     * 主从同步延迟；
     * 网络分区或资源限制。
   * 消费者侧：
     * 性能瓶颈：
       - Consumer陷入死循环，导致卡死；
       - 业务逻辑复杂（如慢SQL、外部API调用、高耗时计算）；
       - 单条消息处理时间过长（超过100ms需警惕）。
     * 资源不足：
       - 消费者实例数量不足（未随流量动态扩容）；
       - 消费者宕机或线程阻塞（如GC停顿、死锁）。
     * 配置缺陷：
       - 顺序消费中单条消息卡住会阻塞整个队列（顺序消息会持续重试，普通消息仅重试16次）；
       - 广播模式下重复处理导致效率低下。
2. 临时处理方案：
   * 生产者限流、降级
     * 根据业务重要程度看是否可以进行一定程度的限流，减小消息产生速度
   * 消费者扩容，通常可以分为两种
     * 临时扩容消费者实例
       * RocketMQ的Consumer无状态，理论上可无限扩容，但是需要注意扩容数量不超过队列总数
     * 开启批量消费
       * RocketMQ支持批量消费，默认每次拉取1条消息（参数`consumeMessageBatchMaxSize`默认值为1）。若业务允许，可改为一次拉取10-32条，减少网络交互，提升吞吐量。
       * 需要注意业务代码是否支持幂等，防止重复消费产生错误。
       * 参数不应设置过大，避免消费者实例内存压力过大
     * 重置 Offset，跳过堆积的非核心消息（仅适用于允许丢失的场景）
   * 消息转储，扩容队列和消费者实例
     * 若前期MQ数量不足（如仅4个MQ且已分配4个Consumer），则单纯临时扩容Consumer 意义不大，可按以下步骤处理：
       * 临时转储队列 ：  创建原队列数10倍（或N倍）的新Topic ,  也就是  临时转储队列；
       * 消息转储 ： 开发临时转发程序，将积压消息均匀分发至新Topic的队列中；
       * 消费者更大规模扩容：  对应扩容Consumer（10倍），每个Consumer消费一个临时队列，同时扩容依赖的业务服务（如缓存、数据库）；
       * 消费完成后恢复原有架构，避免资源浪费。
3. 长期处理方案：升级架构+建立应急预案
   * 生产端：集成Broker堆积监控，实现动态限流；消息体设计优化只发送核心字段，减少网络传输和存储压力。
   * 消费端：合理拆分topic，优化消费处理逻辑，做好幂等设计，适当使用并行和批量化处理。
   * Broker端：
     * 优化硬件与存储资源
     * 集群扩容与负载均衡
       * 集群规模：按 “生产 TPS×2” 配置 Broker 节点（如预估生产端 50 万 TPS，集群部署 10 个 Broker 节点，单节点承载 5 万 TPS）；
       * 队列均衡：每个 Topic 的队列数 = Broker 节点数 ×8（如 10 个 Broker→80 个队列），确保队列均匀分布在各 Broker（避免某台 Broker 负载过高）；
       * 主从架构：每个 Broker 配置 1 个从节点，主节点故障时自动切换（RocketMQ 支持主从自动切换，切换时间＜30 秒）。
     * 刷盘与清理策略优化
       * 刷盘策略：高吞吐场景用`ASYNC_FLUSH`（异步刷盘，写入 PageCache 即返回成功，由后台线程定时刷盘），牺牲部分一致性换性能；
       * 消息清理：设置合理的`fileReservedTime`（消息保留时间），非核心消息保留 24 小时，核心消息保留 7 天（避免旧消息占用磁盘空间）。

