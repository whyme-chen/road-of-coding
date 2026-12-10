---
title: 专题-JVM 与并发面试准备
category:
  - 职业发展
tag:
  - 职业发展
  - 专题-JVM 与并发面试准备
---

# JVM 与并发面试准备

基于你的简历（熟悉 JVM、JUC、集合框架），整理以下面试重点。

---

## 一、JVM 内存模型

### 1. 内存区域划分（必考）

```
┌─────────────────────────────────────┐
│          JVM 内存结构                │
├─────────────────────────────────────┤
│  堆（Heap）                          │
│  ├── 新生代（Eden + Survivor）       │
│  └── 老年代（Old Gen）               │
├─────────────────────────────────────┤
│  方法区（Method Area / Metaspace）   │
├─────────────────────────────────────┤
│  虚拟机栈（VM Stack）                │
│  本地方法栈（Native Stack）          │
│  程序计数器（PC Register）           │
└─────────────────────────────────────┘
```

**高频问题：**
- 堆和栈的区别？
- 对象一定在堆上吗？（逃逸分析 → 栈上分配）
- 方法区存什么？（类信息、常量、静态变量）
- 字符串常量池在哪里？（JDK7+ 在堆中）

---

### 2. 垃圾回收（GC）

**判断对象存活：**
- 引用计数法（有循环引用问题）
- 可达性分析（GC Roots）

**GC Roots 包括：**
- 虚拟机栈引用的对象
- 静态属性引用的对象
- 常量引用的对象
- 本地方法栈 JNI 引用的对象

**垃圾回收算法：**
| 算法 | 优点 | 缺点 | 适用场景 |
|------|------|------|---------|
| 标记 - 清除 | 简单 | 碎片多 | 老年代 |
| 标记 - 复制 | 无碎片 | 空间利用率低 | 新生代 |
| 标记 - 整理 | 无碎片 | 移动对象成本高 | 老年代 |

---

### 3. 垃圾收集器（重点）

**你简历提到熟悉 JVM，准备一个调优案例：**

**常见收集器：**
- **Serial**：单线程，简单高效（客户端模式）
- **ParNew**：Serial 多线程版（配合 CMS）
- **Parallel Scavenge**：关注吞吐量（JDK8 默认）
- **CMS**：低延迟，标记 - 清除（JDK8 常用）
- **G1**：可预测停顿，分区管理（JDK9+ 默认）
- **ZGC**：超低停顿（<10ms），JDK11+

**你项目中的调优案例：**
> 数据同步系统，7000 万级数据处理
> - 初始配置：默认 GC，频繁 Full GC
> - 优化：-Xms4g -Xmx4g -XX:+UseG1GC
> - 效果：GC 停顿从 500ms 降至 50ms

---

### 4. JVM 调优实战

**常用参数：**
```bash
# 堆大小
-Xms2g -Xmx2g

# 新生代比例
-XX:NewRatio=2  # 老年代：新生代 = 2:1

# GC 日志
-XX:+PrintGCDetails -Xloggc:/path/gc.log

# OOM 时 dump
-XX:+HeapDumpOnOutOfMemoryError
-XX:HeapDumpPath=/path/dump.hprof

# G1 调优
-XX:MaxGCPauseMillis=200
```

**调优步骤：**
1. 监控 GC 日志（GC 频率、停顿时间）
2. 分析 Heap Dump（MAT 工具）
3. 定位内存泄漏/大对象
4. 调整参数 + 验证

**工具：**
- jstat：GC 统计
- jmap：内存 dump
- jstack：线程 dump
- VisualVM：可视化分析
- MAT：内存分析

---

## 二、类加载机制

### 1. 类加载过程

```
加载 → 验证 → 准备 → 解析 → 初始化 → 使用 → 卸载
```

**高频问题：**
- 类加载器有哪些？（Bootstrap、Extension、App、Custom）
- 双亲委派模型？好处？（安全、避免重复加载）
- 如何打破双亲委派？（SPI、Tomcat、热部署）

---

### 2. 类加载器

```
Bootstrap ClassLoader（启动类加载器）
        ↑
Extension ClassLoader（扩展类加载器）
        ↑
Application ClassLoader（应用类加载器）
        ↑
Custom ClassLoader（自定义类加载器）
```

**实战场景：**
- JDBC SPI：Thread.currentThread().getContextClassLoader()
- Tomcat：每个 WebApp 独立 ClassLoader，实现隔离
- 热部署：自定义 ClassLoader，卸载旧版本

---

## 三、Java 集合框架

### 1. ArrayList vs LinkedList

| 特性 | ArrayList | LinkedList |
|------|-----------|------------|
| 底层 | 动态数组 | 双向链表 |
| 随机访问 | O(1) | O(n) |
| 插入/删除 | O(n) | O(1)（已知位置） |
| 内存占用 | 低 | 高（节点指针） |

**扩容机制：**
- ArrayList：1.5 倍扩容（Arrays.copyOf）
- 什么时候扩容？（size + 1 > elementData.length）

---

### 2. HashMap（必考）

**JDK7 vs JDK8：**
| 特性 | JDK7 | JDK8 |
|------|------|------|
| 数据结构 | 数组 + 链表 | 数组 + 链表 + 红黑树 |
| 插入方式 | 头插法 | 尾插法 |
| 扩容 | 重新 hash | 优化（2 的幂次） |
| 树化阈值 | - | 链表长度>8 且数组>64 |

**高频问题：**
- HashMap 为什么线程不安全？
- ConcurrentHashMap 如何保证线程安全？
- hash 冲突怎么解决？（链地址法）
- 为什么容量是 2 的幂次？（位运算优化）

---

### 3. ConcurrentHashMap

**JDK7：**
- Segment 分段锁（ReentrantLock）
- 锁粒度：Segment

**JDK8：**
- CAS + synchronized
- 锁粒度：数组桶头节点
- 支持并发扩容

**代码示例：**
```java
ConcurrentHashMap<String, Integer> map = new ConcurrentHashMap<>();
map.computeIfAbsent("key", k -> 0);  // 原子操作
map.merge("key", 1, Integer::sum);   // 原子累加
```

---

### 4. 其他集合

**HashSet：** 基于 HashMap 实现（value 为 PRESENT）
**TreeMap：** 红黑树，支持排序
**LinkedHashMap：** 双向链表，支持 LRU

**LRU 缓存实现：**
```java
class LRUCache<K,V> extends LinkedHashMap<K,V> {
    private final int capacity;
    
    @Override
    protected boolean removeEldestEntry(Map.Entry<K,V> eldest) {
        return size() > capacity;
    }
}
```

---

## 四、JUC 并发工具

### 1. volatile 关键字

**作用：**
- 保证可见性（内存屏障）
- 保证有序性（禁止指令重排）
- 不保证原子性

**适用场景：**
- 状态标记（`volatile boolean running`）
- 单例模式双重检查锁（DCL）

**不适用场景：**
- 计数器（`i++` 不是原子操作）

---

### 2. synchronized

**锁升级过程：**
```
无锁 → 偏向锁 → 轻量级锁（自旋） → 重量级锁
```

**高频问题：**
- synchronized 和 ReentrantLock 的区别？
- 锁消除、锁粗化（JIT 优化）
- synchronized 如何保证原子性、可见性、有序性？

---

### 3. ReentrantLock

**核心特性：**
- 可中断（lockInterruptibly）
- 可超时（tryLock(timeout)）
- 公平锁/非公平锁
- 条件变量（Condition）

**代码示例：**
```java
ReentrantLock lock = new ReentrantLock();
Condition condition = lock.newCondition();

lock.lock();
try {
    while (!condition) {
        condition.await();
    }
    // 业务逻辑
} finally {
    lock.unlock();
}
```

---

### 4. AQS（AbstractQueuedSynchronizer）

**核心原理：**
- state 变量（锁状态）
- CLH 队列（等待线程）
- CAS 操作（Unsafe）

**基于 AQS 的工具：**
- ReentrantLock
- CountDownLatch
- CyclicBarrier
- Semaphore
- ReentrantReadWriteLock

---

### 5. 原子类

**基础类型：**
- AtomicInteger、AtomicLong、AtomicBoolean

**数组类型：**
- AtomicIntegerArray、AtomicLongArray

**引用类型：**
- AtomicReference、AtomicStampedReference（解决 ABA）

**CAS 原理：**
```java
AtomicInteger atomic = new AtomicInteger(0);
atomic.incrementAndGet();  // CAS + 自旋
```

**ABA 问题：**
- 问题：线程 1 看到 A，线程 2 改成 B 又改回 A，线程 1 以为没变
- 解决：AtomicStampedReference（版本号）

---

### 6. 并发工具类

**CountDownLatch：** 倒计时门闩
```java
CountDownLatch latch = new CountDownLatch(3);
// 3 个任务完成后，主线程继续
latch.await();
```

**CyclicBarrier：** 循环屏障
```java
CyclicBarrier barrier = new CyclicBarrier(3);
// 3 个线程到达后，一起执行
barrier.await();
```

**Semaphore：** 信号量（限流）
```java
Semaphore semaphore = new Semaphore(10);
semaphore.acquire();  // 获取许可
// 业务逻辑
semaphore.release();  // 释放许可
```

---

## 五、线程池（重点）

### 1. 线程池参数

```java
ThreadPoolExecutor executor = new ThreadPoolExecutor(
    8,              // corePoolSize：核心线程数
    16,             // maximumPoolSize：最大线程数
    60L,            // keepAliveTime：空闲时间
    TimeUnit.SECONDS,
    new ArrayBlockingQueue<>(100),  // workQueue：任务队列
    new ThreadPoolExecutor.CallerRunsPolicy()  // handler：拒绝策略
);
```

**执行流程：**
```
1. 核心线程数未满 → 创建核心线程
2. 核心线程已满 → 加入队列
3. 队列已满 → 创建非核心线程
4. 最大线程已满 → 执行拒绝策略
```

**拒绝策略：**
- AbortPolicy：抛异常（默认）
- CallerRunsPolicy：调用者线程执行
- DiscardPolicy：直接丢弃
- DiscardOldestPolicy：丢弃最老任务

---

### 2. 线程池调优

**CPU 密集型：**
```
核心线程数 = CPU 核数 + 1
```

**IO 密集型：**
```
核心线程数 = CPU 核数 * 2  或  CPU 核数 / (1 - 阻塞系数)
```

**你项目中的配置：**
> 数据同步系统，7000 万级数据处理
> - 核心线程：16
> - 最大线程：32
> - 队列：LinkedBlockingQueue(1000)
> - 拒绝策略：CallerRunsPolicy（保证不丢数据）

---

### 3. 线程池监控

**监控指标：**
- 活跃线程数（getActiveCount）
- 队列大小（getQueue().size）
- 完成任务数（getCompletedTaskCount）
- 拒绝次数（自定义计数器）

**结合 Spring Boot：**
```java
@Bean
public ThreadPoolTaskExecutor taskExecutor() {
    ThreadPoolTaskExecutor executor = new ThreadPoolTaskExecutor();
    executor.setCorePoolSize(8);
    executor.setMaxPoolSize(16);
    executor.setQueueCapacity(100);
    executor.setRejectedExecutionHandler(new ThreadPoolExecutor.CallerRunsPolicy());
    return executor;
}
```

---

## 六、并发实战问题

### 1. 线程安全问题分析

**常见问题：**
- 可见性问题（volatile、synchronized）
- 原子性问题（Atomic、锁）
- 有序性问题（volatile、内存屏障）

**你项目中的案例：**
> 新手指引系统，Redis 分布式锁防止多端并发提交
> 
> 如果不用 Redis，数据库层面如何解决？
> - 悲观锁：`SELECT ... FOR UPDATE`
> - 乐观锁：`version` 字段 + CAS
> - 唯一索引：数据库层面防重

---

### 2. 死锁排查

**死锁条件：**
1. 互斥条件
2. 请求与保持
3. 不剥夺
4. 循环等待

**排查方法：**
```bash
jstack <pid> > thread_dump.txt
# 查找 "Found one Java-level deadlock"
```

**预防方法：**
- 固定顺序获取锁
- 使用 tryLock（超时）
- 避免嵌套锁

---

### 3. ThreadLocal

**原理：**
- 每个线程有独立的 ThreadLocalMap
- key 是 ThreadLocal 实例（弱引用）
- value 是存储的值（强引用）

**内存泄漏问题：**
- 原因：key 是弱引用，value 是强引用
- 解决：使用完调用 remove()

**使用场景：**
- 用户上下文（UserContext）
- 数据库连接（Connection）
- 事务管理（Transaction）

---

## 七、模拟面试题

### JVM
1. JVM 内存区域划分？
2. 如何判断对象可以回收？
3. G1 收集器的特点？
4. 如何排查 OOM 问题？
5. 类加载双亲委派模型？如何打破？

### 集合
1. HashMap 底层原理？JDK7 和 JDK8 的区别？
2. ConcurrentHashMap 如何保证线程安全？
3. ArrayList 扩容机制？
4. 如何设计一个 LRU 缓存？

### 并发
1. volatile 和 synchronized 的区别？
2. ReentrantLock 和 synchronized 怎么选？
3. 线程池参数如何配置？
4. AQS 原理是什么？
5. 如何排查死锁问题？
6. ThreadLocal 内存泄漏问题？

### 实战
1. 线上 CPU 100%，如何排查？
2. 内存泄漏如何定位？
3. 高并发场景下，如何保证数据一致性？
4. 你项目中用到了哪些并发工具？为什么选它？

---

## 八、排查命令速查

```bash
# JVM 信息
jps -lvm
java -version

# GC 统计
jstat -gc <pid> 1000 10

# 线程 dump
jstack <pid> > thread_dump.txt

# 内存 dump
jmap -dump:format=b,file=heap.hprof <pid>

# 查看堆信息
jmap -heap <pid>

# 查看类加载
jmap -clstats <pid>
```

---

**最后建议：**
- JVM 调优案例准备一个（你有数据同步经验）
- 并发工具结合项目说（Redis 分布式锁、线程池配置）
- 集合框架理解原理，不用死记硬背

加油！有问题随时找我 🤖
