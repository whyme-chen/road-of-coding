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

1. 构成
   * **topic**，表示要发送的消息的主题。
   * **body** 表示消息的存储内容
   * **properties** 表示消息属性
   * **transactionId** 会在事务消息中使用。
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

* **拉模式 (Pull)**：消费者主动向 Broker 发起请求拉取消息。简单但实时性差（需要轮询）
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

## 架构设计