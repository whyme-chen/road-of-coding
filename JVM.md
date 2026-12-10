---
title: JVM
category:
  - 编程语言
tag:
  - 编程语言
  - JVM
---

# JVM简介

## 简介

Java是目前应用最为广泛的软件开发平台之一。随着Java以及Java社区的不断壮大，Java也早已不再是简简单单的一门计算机语言，它更是一个平台、一种文化、一个社区。

Java虚拟机是一台**执行Java字节码**的虚拟计算机，它拥有独立的运行机制，其运行的Java字节码也未必由Java语言编译而成。

JVM平台的各种语言可以共享Java虛拟机带来的跨平台性、优秀的垃圾回收器，以及可靠的即时编译器。
Java技术的核心就是Java虚拟机(JVM，Java Virtual Machine)，因为所有的Java程序都运行在Java虚拟机内部。

1. 虚拟机

   * 系统虚拟机：对物理计算机进行仿真，典型代表有：Visual Box，VMWare
   * 程序虚拟机：专门为执行单个计算机程序而设计，典型代表有：JVM
   
2. jvm&jre&jdk

   ![image-20231219204824997](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202312192048550.png)

3. JVM规范

   > JavaSE：https://docs.oracle.com/javase/8/docs/

4. JVM架构模型

   JVM内存整体结构如下：

   ![image-20230903111409485](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202309031114189.png)

   执行引擎有包含以下几部分：

   * 解释器（Interpreter）
   * 即时编译器（JIT Compiler）
   * 垃圾回收（GC）

   Java编译器输入的指令流基本上是一种**基于栈的指令集架构**，另外一种指令集架构则是**基于寄存器的指令集架构**。由于跨平台性设计，Java的指令都是根据栈来设计的。

5. JVM的生命周期

## JVM家族

1. Sun Classic
2. Exact VM
3. **HotSpot VM**
4. **JRockit VM**
5. **IBM J9/Eclipse OpenJ9**
6. **Graal VM**

![image-20231219205628857](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202312192056537.png)

## 编译JDK

参考：

* https://www.cnblogs.com/jhxxb/p/12558970.html
* [Ubuntu 22.04.3 LTS 编译 OpenJDK 12 - Tienz1 - 博客园](https://www.cnblogs.com/tienz1/p/17923453.html)

# 自动内存管理

## JVM内存结构

整体结构（二大子系统，五大区）：

> 下图为JDK1.7的内存结构

![image-20230903111409485](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202309031114189.png)

![](https://pica.zhimg.com/80/v2-d3f3c6d951c82b47ec21a660ea1cc748_1440w.webp)

### 程序计数器

1. 程序计数器（Program  Counter Register）
   * 记录程序执行过程中下一条jvm指令的地址
2. 特点
   * 线程私有的，生命周期与线程一致
   * **不会存在内存溢出**

### 虚拟机栈

1. 虚拟机栈：线程运行需要的内存空间
   * 每个 Java 方法在执行之前会创建一个栈帧，**栈帧随着方法调用而创建，随着方法结束而销毁。无论方法正常完成还是异常完成都算作方法结束**。
   * 栈帧（Frame）：每个方法运行时需要的内存空间
     * 用于存储局部变量表、操作数栈、动态链接、常量池引用、返回值地址等信息
     * 每一个线程只能有一个活动栈帧，对应着当前正在执行的那个方法。
   * 可以通过vm参数：`-Xss`设置栈大小，比如：-Xss256k
2. 特点
* 当栈内存可动态扩展而无法申请到更多内存空间时会出现`OutOfMemoryError`错误
   * 当线程请求栈的深度超过当前 Java 虚拟机栈的最大深度的时候，就抛出 `StackOverFlowError` 错误
3. 栈内存溢出
   * 栈帧过多（比如递归调用，没有出口）
   * 栈帧过大（比如创建一个非常大的数组）

#### 常见问题分析

1. 垃圾回收是否涉及栈内存？

   不涉及，栈内存随着方法运行的结束将自动回收

2. 栈内存分配越大越好？

   否，因为物理内存是固定的，栈内存越大将会导致可用线程数越少

3. 方法内的局部变量是否线程安全？

   如果方法内局部变量没有逃离方法的作用范围，它是线程安全的，因为每个方法对应一个栈帧，不同的线程对应着不同的虚拟机栈，即对应不同虚拟机栈内各自的栈帧，线程间无法共享，所以是线程安全的。

   如果是局部变量引用了对象，并逃离方法的作用范围，需要考虑线程安全。

4. cpu占用过高

   Linux中线程运行诊断：

   定位：

   * 使用top命令定位cpu占用过高的进程
   * 使用ps命令定位cpu占用过高的线程
   * 使用jstack 进程id，然后根据线程id进行一步分析并找到问题代码的源码位置

5. 程序运行很长时间没有结果

### 本地方法栈

1. 本地方法栈：用来支持Java程序调用本地方法（Native Method）的一部分内存区域。
   * 本地方法是指使用其他编程语言（如C、C++）编写的方法，而非纯Java代码。
   * 本地方法栈与Java虚拟机栈（Java Stack）类似，但在功能和作用上有所不同。Java虚拟机栈用于管理Java方法的调用和执行，而本地方法栈则用于管理本地方法的调用和执行。
   * 本地方法栈的结构与Java虚拟机栈类似，由栈帧（Stack Frame）组成。每个栈帧对应一个本地方法的执行，包含了本地方法的局部变量表和操作数栈。与Java虚拟机栈不同的是，本地方法栈中的栈帧不需要进行方法调用和返回的相关操作，因为本地方法的调用是由外部语言（如C、C++）完成的。
   * 本地方法栈的大小可以在Java虚拟机启动时通过参数进行设置，而且它的大小不会受到Java堆大小的限制。如果本地方法栈的空间不足，会抛出StackOverflowError异常。
   * 本地方法栈在Java虚拟机规范中并没有做强制要求，因此不同的JVM实现可能采用不同的策略来支持本地方法的调用和执行。
   * 在 HotSpot 虚拟机中和 Java 虚拟机栈合二为一
2. 作用
   * 行本地方法：当Java程序调用本地方法时，虚拟机会将当前线程切换到本地方法栈，并执行相应的本地方法代码。
   * 传递参数：本地方法栈用于传递参数给本地方法，并保存本地方法的局部变量。
   * 分配和释放本地资源：本地方法栈可以用于分配和释放本地资源，比如文件句柄、数据库连接等。

### 堆

1. 堆（Heap）
   * “几乎”所有的对象都在堆中分配
   * 通过`new`关键字创建对象都会使用堆内存。
   * 可以通过参数`-Xmx`修改堆内存大小
   * 堆可以是连续空间，也可以不连续。
2. 结构
   * 从垃圾回收的角度，由于现在收集器基本都采用分代垃圾收集算法，所以 Java 堆还可以细分为：新生代和老年代
   * 新生代内又可以分为Eden和Survior区域（包含S0和S1）
   * 对象初始分配在Eden区，如果经历一次新生代垃圾回收仍然存活，则年龄加1，进入S0或者S1，直到年龄为15（默认值，可通过参数 `-XX:MaxTenuringThreshold` 设置）进入老年代
   * 因为记录年龄的区域在对象头中，这个区域的大小通常是 4 位。这 4 位可以表示的最大二进制数字是 1111，即十进制的 15。
   * Hotspot 遍历所有对象时，按照年龄从小到大对其所占用的大小进行累加，当累加到某个年龄时，所累加的大小超过了 Survivor 区的一半，则取这个年龄和 `MaxTenuringThreshold` 中更小的一个值，作为新的晋升年龄阈值。
3. 特点
   * 不同于程序计数器、虚拟机栈、本地方法栈是线程私有的，堆是线程共享的，堆中对象都需要考虑线程安全问题。
   * 堆中的内存有垃圾回收机制。
   * 可能出现OOM错误
4. 堆内存诊断
   * 常见OOM场景
     * 内存泄漏：对象用完了但没被释放，比如 static 集合无限增长、 ThreadLocal 没调用 remove() 。
     * 内存膨胀：短时间内创建了太多对象，比如一次性从数据库查了几百万条数据到 List 里，或者直接把一个大文件整个读进内存。

### 方法区

> 特别注意：**方法区是规范，永久代（jdk1.6，占用的是堆内存）和元空间（jdk1.8，占用的是系统内存）只是实现。**

1. 方法区：

   * 主要用于存放已被加载的类信息、常量、静态变量、即时编译器编译后的代码等数据。
   * 静态变量（Static Variables）：自 JDK 7 起，静态变量已从方法区（永久代）移至 Java 堆（Heap）中，与该类的 `java.lang.Class` 对象一起存放。
   * 字符串常量池（String Pool）：同样自 JDK 7 起，字符串常量池也移至 Java 堆中。
   * 即时编译器编译后的代码缓存（JIT Code Cache）：JIT 编译器将热点方法的字节码编译成的本地机器码，存放在一个独立的、名为“Code Cache”的内存区域，而不是方法区本身。这样做是为了实现更高效的执行和内存管理。
   * 元空间可通过VM参数`-XX：MaxMetaspaceSize`设置，默认为 unlimited

2. 组成

   ![image-20231221213046044](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202312212130435.png)

3. 方法区内存溢出

   * 1.8以前会导致永久代内存溢出
   * 1.8以后会导致元空间内存溢出

#### 常量池

1. 常量池：常量池是编译阶段的一部分，是保存在.class文件中的。它包含了类、接口、方法中的**字面量**、**符号引用**等信息。常量池中的数据可以被编译器直接使用，也可以在运行期间被加载到运行时常量池中。可以理解为一张表，虚拟机指令根据这张常量表找到要执行的类名、方法名、参数类型、字面量等信息。
   * 字面量是源代码中的固定值的表示法，即通过字面我们就能知道其值的含义。包括整数、浮点数和字符串字面量。
   * 常见的符号引用包括类符号引用、字段符号引用、方法符号引用、接口方法符号。
2. 运用时常量池：运行时常量池是在类加载过程中被创建的一块内存区域，它是方法区的一部分。运行时常量池是为了支持动态性而设计的，常量池在`*.class`文件中，当该类被加载，它的常量池信息就会放入运行时常量池，并把里面的符号地址变为真实地址。

##### StringTable

### 直接内存

1. 直接内存
   * 直接内存并不是虚拟机运行时数据区的一部分
   * 一种特殊的内存缓冲区，通过 JNI 的方式在本地内存上分配
   * 常见于NIO操作

## 对象管理

### 对象创建过程

> 基于HotSpot探讨

**第一步：类加载检查（创建前的前置校验）**

当程序执行 `new 关键字`（或其他创建对象的方式，如反射、克隆等，核心是 `new`）时，JVM 首先会进行**类加载检查**：

1. JVM 会先去常量池中查找这个对象对应的类的全限定名，判断该类是否已经被加载、链接（验证、准备、解析）、初始化过。
2. 如果该类还未被加载，则 JVM 会先执行**类加载流程**（加载 -> 验证 -> 准备 -> 解析 -> 初始化），将类的 Class 对象加载到方法区中。
3. 如果类已经加载完成，则直接进入下一步内存分配。
   - 核心目的：确保要创建的对象有对应的类模板，能够依据 Class 对象中的信息（属性、方法定义等）创建对象实例。

**第二步：为对象分配内存（划分堆内存空间）**

类加载检查通过后，JVM 会为新对象**在堆内存中分配所需的内存空间**，对象的内存大小在类加载完成后就已经确定（可通过 Class 对象计算），分配的核心是划分出一块连续的堆内存给新对象。

内存分配有两种核心算法，具体使用哪种取决于**堆内存是否规整**（是否存在连续的空闲内存块）：

1. 指针碰撞（Bump The Pointer）
   - 适用场景：堆内存规整（空闲内存和已使用内存各自连续，之间有一个明确的分界指针）。
   - 实现方式：只需将分界指针向空闲内存一侧移动一段与对象大小相等的距离，即可完成内存分配，效率极高。
   - 对应的垃圾收集器：Serial GC、ParNew GC 等（采用标记 - 整理算法的 GC，会在垃圾回收后整理堆内存，保证内存规整）。
2. 空闲列表（Free List）
   - 适用场景：堆内存不规整（已使用内存和空闲内存相互交错，无连续空闲块）。
   - 实现方式：JVM 会维护一个「空闲内存列表」，记录堆中所有可用的空闲内存块，分配时从列表中找到一块足够大的内存块划分给对象，同时更新空闲列表的记录。
   - 对应的垃圾收集器：CMS GC（采用标记 - 清除算法的 GC，垃圾回收后会产生内存碎片，导致内存不规整）。

内存分配的线程安全问题（关键保障机制）

对象创建是高频操作，多线程并发创建对象时，可能出现「同一块内存被多个线程同时分配」的线程安全问题，JVM 提供了两种解决方案：

1. **CAS + 失败重试**：采用乐观锁机制，通过 CAS（Compare and Swap）操作保证内存分配的原子性，若分配失败则重试直到成功，适用于并发量不极高的场景。
2. **TLAB（Thread Local Allocation Buffer）**：JVM 为每个线程在堆的新生代 Eden 区预先分配一块独立的私有内存缓冲区，线程创建对象时优先在自己的 TLAB 中分配内存，无需竞争，只有 TLAB 用完或不足时，才会去堆的公共区域分配（此时可能用到 CAS）。TLAB 是默认开启的（可通过 `-XX:+UseTLAB` 配置），大幅提升了多线程创建对象的效率。

**第三步：初始化分配到的内存（默认零值填充）**

内存分配完成后（无论采用哪种分配算法），JVM 会将分配到的内存空间（对象的实例变量）**全部初始化为默认零值**（不包括对象头）。

- 常见默认零值：`int` 为 0、`boolean` 为 false、`String` 为 null、`long` 为 0L、所有引用类型为 null 等。
- 核心意义：保证对象在被显式初始化（如赋值、调用构造方法）前，其所有实例变量都有一个可预测的初始值，避免出现访问未初始化内存的异常。

**第四步：设置对象头信息（对象的元数据标记）**

默认零值初始化完成后，JVM 会为对象**设置对象头（Object Header）**。

**第五步：执行`<init>`方法（对象的显式初始化，最终完成创建）**

上述四个步骤完成后，JVM 层面的对象创建已经基本完成，但此时对象的实例变量还只是默认零值，尚未达到程序员预期的初始化状态。接下来，JVM 会**执行 `<init>` 方法**，完成对象的显式初始化：

1.  `<init>`方法的来源：它不是程序员手动定义的方法，而是由编译器自动生成的，整合了三部分内容：
   - 对象的实例变量的显式赋值语句（如 `private String name = "Java";`）；
   - 静态代码块之外的实例代码块（`{ }` 包裹的代码）；
   - 对应类的构造方法（`constructor`）中的代码。
2. 执行流程：JVM 会按照代码的编写顺序，依次执行 `<init>` 方法中的内容，将对象的实例变量初始化到程序员预期的值。
3. 核心区别：`<init>` 方法与 `<clinit>` 方法（类的初始化方法）不同，`<clinit>` 用于初始化类的静态变量和静态代码块，只执行一次；`<init>` 用于初始化对象的实例变量，每个对象创建时都会执行一次。
4. 执行完成后：对象的显式初始化完成，此时对象才真正具备了可被程序使用的状态，之后会将对象的引用地址返回给程序中的变量，程序员可以通过该引用操作对象。

### 对象的访问方式

1. 句柄：reference 中存储的就是对象的句柄地址，而句柄中包含了对象实例数据与对象类型数据各自的具体地址信息。
   * 对象在被移动时只会改变句柄中的实例数据指针，而 reference 本身不需要修改
2. 直接指针：reference 中存储的直接就是对象的地址。
   * 可以减少一次指针定位
   * HotSpot 虚拟机主要使用的该方式进行对象定位

### 对象的布局

对象在内存中主要包含三部分：

*  对象头
* 实例数据
* 对齐填充

对象头存储了对象的核心元数据信息，是 JVM 管理对象的关键，主要包含两部分内容（以 HotSpot 虚拟机为例）：

* Mark Word（标记字）：占 32 位（32 位 JVM）或 64 位（64 位 JVM），存储对象的运行时状态信息，如：

  - 对象的哈希码（HashCode）；

  - 垃圾回收的分代年龄；

  - 锁状态标志（偏向锁、轻量级锁、重量级锁等）；

  - 持有锁的线程 ID；

  - 偏向锁的时间戳等。

    Mark Word 采用「动态结构」，会根据对象的运行状态复用存储空间，提高内存利用率。

* 类型指针（Klass Pointer）：指向对象对应的 Class 对象（存储在方法区中）的指针，JVM 通过这个指针可以确定该对象属于哪个类的实例。

  - 注意：如果开启了 JVM 的压缩指针优化（`-XX:+UseCompressedOops`，64 位 JVM 默认开启），类型指针的大小会从 8 字节压缩为 4 字节。

如果对象是数组，对象头还会额外包含「数组长度」字段，用于记录数组的元素个数（因为普通对象的大小可通过 Class 对象确定，数组的大小需动态记录）。

### 对象存活判断

> 对象存活判断主要用于判断对对象可以被回收

1. 引用计数算法
   * 通过为对象自身添加引用计数器实现
   * 该方法很难解决对象循环引用的问题，目前主流虚拟机并没有使用该方法
2. 可达性分析算法
   * Java虚拟机中的垃圾回收器采用可达性分析算法来探索所有存活对象，扫描堆中对象，看是否能够沿着GC Root对象为起点的引用链找到该对象，若找不到则表示该对象不可达，可以回收。
   * 哪些对象可以作为GC Root
     * 虚拟机栈(栈帧中的局部变量表)中引用的对象
     * 本地方法栈(Native 方法)中引用的对象
     * 方法区中类静态属性引用的对象
     * 方法区中常量引用的对象
     * 所有被同步锁持有的对象
     * JNI（Java Native Interface）引用的对象
   * 即使在可达性分析法中不可达的对象，也不一定会立马被回收，一个对象死亡，至少要经历两次标记过程。

### 对象引用类型

在java中对象的引用类型主要用于控制对象的生命周期，帮助优化内存管理和垃圾回收（GC），决定了垃圾回收器对对象的回收策略。从JDK 1.2版本开始，对象的引用被划分为4种级别，从而使程序能更加灵活地控制对象的生命周期，这4种级别由高到低依次为：强引用、软引用、弱引用和虚引用。

1. 强引用

   * 定义：最常见的引用类型，通过 new 创建的对象默认是强引用。

   * 特点： 只要强引用存在，对象就不会被GC回收。即使内存不足时，JVM会抛出OutOfMemoryError，也不会回收强引用对象。

   * 示例： 

     ```java
     Object obj = new Object(); // obj是强引用
     ```

2. 软引用

   * 定义：软引用是一种相对强引用弱化了一些的引用，需要用`java.lang.ref.SoftReference`类来实现。

   * 特点：如果一个对象只存在软引用，那么当内存不足时，GC就会回收这个对象。

   * 示例：

     ~~~jav
     SoftReference<String> softRef=new SoftReference<String>(str);     // 软引用
     ~~~

3. 弱引用

   * 定义：通过WeakReference类实现的引用。

   * 特点： 弱引用对象在下一次GC时会被回收，无论内存是否充足。适用于缓存场景，允许对象在需要时被自动回收。

   * 示例： 

     ```java
     WeakReference<Object> weakRef = new WeakReference<>(new Object());
     ```

4. 虚引用

   * 定义：通过`java.lang.ref.PhantomReference` 来实现的引用

   * 特点：一个对象仅持有虚引用，那么它就和没有任何引用一样，在任何时候都可能被垃圾回收器回收，主要用来跟踪对象被垃圾回收器回收的活动。

   * 示例：

     ~~~java
     A a = new A();
     ReferenceQueue<A> rq = new ReferenceQueue<A>();
     PhantomReference<A> prA = new PhantomReference<A>(a, rq);
     ~~~

| 引用类型 | 回收时机                     | 是否影响GC | 典型应用场景           | 实现类           |
| :------- | :--------------------------- | :--------- | :--------------------- | :--------------- |
| 强引用   | 永不回收（除非显式置为null） | 不回收     | 普通对象               | 默认             |
| 软引用   | 内存不足时回收               | 可能回收   | 缓存（如网页缓存）     | SoftReference    |
| 弱引用   | 每次GC时回收                 | 立即回收   | 缓存、避免内存泄漏     | WeakReference    |
| 虚引用   | 对象回收后加入引用队列       | 跟踪回收   | 资源清理、堆外内存管理 | PhantomReference |

### 类的回收判断

1. 类所有的实例都已经被回收，也就是 Java 堆中不存在该类的任何实例。
2. 加载该类的 `ClassLoader` 已经被回收。
3. 类对应的 `java.lang.Class` 对象没有在任何地方被引用，无法在任何地方通过反射访问该类的方法。

## 垃圾回收算法

1. 引用计数算法（Reference Counting）：

   * 原理：为每个对象维护一个引用计数器，引用增加时计数 + 1，引用失效时计数 - 1，计数为 0 时判定为可回收对象。
   * 优点：实现简单，垃圾回收效率高，无停顿时间。
   * 缺点：无法解决循环引用问题（如对象 A 和 B 互相引用但无其他引用时，计数器始终不为 0），JVM 中极少单独使用。

2. 标记-清除（Mark-Sweep）

   * 原理：
     * 标记阶段：从 GC Roots 出发，标记所有存活对象；
     * 清除阶段：清除未被标记的对象（即垃圾对象）。
   * 优点：实现简单，适用于各种内存布局。
   * 缺点：
     - 内存碎片化严重，产生大量不连续空闲空间；
     - 标记和清除过程效率较低，停顿时间较长。

3. 标记-整理（Mark-Compact）

   * 原理：
     * 标记存活对象；
     * 将存活对象向内存一端移动，然后清除边界外的垃圾对象。
   * 优点：
     - 解决标记 - 清除的碎片化问题，内存利用率高；
     - 比标记 - 复制更适合存活对象较多的场景（如老年代）。
   * 缺点：
     - 移动对象时需要修改引用指针，开销较大；
     - 停顿时间长于标记 - 清除算法。

4. 复制（Mark-Copy）

   * 原理：

     * 将内存分为两块相等区域（From Space 和 To Space），每次只使用一块；

     * 标记存活对象后，将其复制到另一块区域，然后清空原区域。

   * 优点：

     - 无内存碎片化问题，复制后内存连续；
     - 清除效率高，只需整体清理原区域。

   * 缺点：

     * 内存利用率低（仅使用 50% 空间）；
     * 对象复制开销随存活对象增多而增大。

5. 分代收集

   * 原理：根据对象生命周期将内存分为不同代（如新生代、老年代），对不同代采用不同算法：
     - **新生代**：对象存活时间短，采用标记 - 复制算法（效率高，复制开销小）；
       - 
     - **老年代**：对象存活时间长，采用标记 - 清除或标记 - 整理算法（减少复制开销）。
   * 特点：
     - 目前 JVM 主流算法（如 HotSpot VM），通过分代优化提升垃圾回收效率。

| **算法类型**    | **核心步骤**                           | **优点**                     | **缺点**                         | **典型应用场景**                 |
| --------------- | -------------------------------------- | ---------------------------- | -------------------------------- | -------------------------------- |
| 引用计数算法    | 维护对象引用计数，计数为 0 时回收      | 实现简单，无停顿             | 无法处理循环引用，JVM 极少单独用 | 早期语言（如 Python 部分实现）   |
| 标记 - 清除算法 | 标记存活对象→清除未标记对象            | 实现简单，内存利用率高       | 碎片化严重，效率低               | 早期 JVM 或特定场景              |
| 标记 - 复制算法 | 标记存活对象→复制到空白区域→清空原区域 | 无碎片化，清除效率高         | 内存利用率低（50%），复制开销大  | 新生代（如 HotSpot 的 Eden 区）  |
| 标记 - 整理算法 | 标记存活对象→移动对象→清除垃圾         | 无碎片化，内存利用率高       | 移动对象开销大，停顿时间长       | 老年代（如 CMS 后的 Serial Old） |
| 分代收集算法    | 按对象代际采用不同算法                 | 结合各算法优势，优化整体效率 | 分代逻辑复杂，需要调优           | 现代 JVM（如 HotSpot、ZGC 等）   |

## 垃圾收集器

### 类别

| **分类维度**   | **具体类型**                                          | **核心特点**                                                 |
| -------------- | ----------------------------------------------------- | ------------------------------------------------------------ |
| **按线程数**   | 单线程收集器（如 Serial、Serial Old）                 | 仅用一个线程执行垃圾回收，可能导致应用停顿（STW），**适合小内存场景**。 |
|                | 多线程收集器（如 Parallel、CMS、G1、ZGC、Shenandoah） | 利用多个线程并行执行垃圾回收，减少 STW 时间，**适合大内存或高并发场景**。（可细分为吞吐量优先和响应时间优先） |
| **按工作模式** | 独占式收集器（如 Serial、Parallel、Serial Old）       | 回收时暂停所有应用线程（STW），专注于垃圾回收，吞吐量较高但响应性较差。 |
|                | 并发式收集器（如 CMS、G1、ZGC、Shenandoah）           | 回收过程中与应用线程并发执行，大幅降低 STW 时间，响应性优先但可能消耗更多 CPU。 |
| **按分代收集** | 新生代收集器（Serial、ParNew、Parallel Scavenge）     | 仅处理新生代内存（Eden+Survivor），采用复制算法，回收频率高但速度快。 |
|                | 老年代收集器（Serial Old、Parallel Old、CMS）         | 处理老年代内存，根据类型采用标记 - 整理或标记 - 清除算法，回收频率低但耗时较长。 |
|                | 整堆收集器（G1、ZGC、Shenandoah）                     | 无需严格分代，可直接处理整个堆内存，适合大堆场景，追求低停顿时间。 |

### 常见垃圾收集器

1. Serial 收集器
2. ParNew 收集器
3. Parallel Scavenge 收集器
4. Serial old 收集器
5. Parallel old 收集器
6. CMS 收集器
7. G1收集器

| **收集器名称**                   | **适用分代** | **算法类型**           | **线程数** | **JDK 版本支持**   | **典型场景**                                                 | **优缺点**                                                   |
| -------------------------------- | ------------ | ---------------------- | ---------- | ------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ |
| **Serial**                       | 新生代       | 复制算法               | 单线程     | JDK1.0+            | Client 模式、小内存应用（如嵌入式系统）                      | - 简单高效，STW 时间短（因内存小） - 单线程导致应用停顿，不适合高并发。 |
| **Serial Old**                   | 老年代       | 标记 - 整理算法        | 单线程     | JDK1.0+            | 与 Serial 搭配使用，或作为 CMS 的后备收集器（CMS 失败时）    | - 避免内存碎片，但 STW 时间较长 - 单线程性能有限。           |
| **ParNew**                       | 新生代       | 复制算法               | 多线程     | JDK1.3+            | 与 CMS 搭配使用（CMS 需要新生代多线程回收）                  | - 多线程加速回收，降低 STW 时间 - 需配合 CMS 使用，单独使用场景较少。 |
| **Parallel Scavenge**            | 新生代       | 复制算法               | 多线程     | JDK1.4+            | 注重吞吐量的场景（如后台任务、计算密集型应用）               | - 目标是最大化吞吐量（控制 GC 时间占比） - 可自动调整参数（自适应调节策略）。 |
| **Parallel Old**                 | 老年代       | 标记 - 整理算法        | 多线程     | JDK1.6+            | 与 Parallel Scavenge 搭配，形成 “吞吐量优先” 组合            | - 多线程处理老年代，减少 STW 时间 - 适合大内存、对响应性要求不高的场景。 |
| **CMS（Concurrent Mark Sweep）** | 老年代       | 标记 - 清除算法        | 多线程并发 | JDK1.5+            | 响应优先场景（如 Web 服务器、交互系统）                      | - 并发回收，STW 时间短 - 标记 - 清除产生内存碎片，需定期整理 - 可能出现 “浮动垃圾”。 |
| **G1（Garbage-First）**          | 整堆         | 标记 - 整理 + 复制算法 | 多线程并发 | JDK7+（JDK9 默认） | 大堆内存（>4GB）、低停顿时间要求的场景（如微服务、大数据应用） | - 分 Region 管理内存，可预测停顿时间 - 兼顾吞吐量和响应性 - 内存占用和计算开销较大。 |
| **ZGC**                          | 整堆         | 标记 - 复制算法        | 多线程并发 | JDK11+             | 超大堆（TB 级）、超低延迟场景（如金融交易、实时数据处理）    | - 几乎无 STW（停顿时间 < 10ms） - 并发处理能力强，但吞吐量略低于 G1 - 消耗更多 CPU 资源。 |
| **Shenandoah**                   | 整堆         | 标记 - 整理算法        | 多线程并发 | JDK12+             | 与 ZGC 类似，追求低停顿的大堆场景                            | - 与应用线程并发整理内存，避免碎片化 - 开源实现（OpenJDK），生态逐渐完善。 |

### JDK版本支持

JDK7及之前：   

* 新生代+老年代组合：    
  * Serial + Serial Old
  * ParNew + CMS
  * Parallel Scavenge + Parallel Old

JDK8默认：

* Parallel Scavenge（新生代） + Parallel Old（老年代） [吞吐量优先]   

JDK9默认：

* G1收集器（整堆处理） [平衡吞吐量与响应性]

JDK11及之后：

*  推荐ZGC（低延迟）或Shenandoah（低延迟），适用于大堆场景

### G1回收过程

### ZGC回收过程

## 内存分配策略

1. 优先在Eden区域分配对象空间
2. 大对象直接进入老年代
3. 长期存活的对象进入老年代

Minor GC

Full GC

# 类加载机制

参考：

* https://pdai.tech/md/java/jvm/java-jvm-class.html
* [类文件结构详解 | JavaGuide](https://javaguide.cn/java/jvm/class-file-structure.html#class-文件结构总结)
* [JVM类加载机制-哔哩哔哩](https://b23.tv/TNCAEZi)

类加载子系统通过类加载器（引导类加载器、扩展类加载器、系统类加载器）负责从文件系统或网络中加载Class文件，将解析后的信息存放在称为**方法区**（类信息、运行时常量池信息等）的内存空间中。

## 字节码文件（.class）

1. 字节码文件：class文件本质上是一个以8位字节为基础单位的二进制流，各个数据项目严格按照顺序紧凑的排列在class文件中。jvm根据其特定的规则解析该二进制数据，从而得到相关信息。

2. 文件结构属性

   * 可通过IDEA插件`jclasslib`查看相关信息
   * 魔数：每个 Class 文件的头 4 个字节，固定为0xCAFEBABE，用于确定这个文件是否为一个能被虚拟机接收的 Class 文件。
   * 主次版本号：第 5 和第 6 个字节是**次版本号**，第 7 和第 8 个字节是**主版本号**。
   * 常量池
   * 访问标志：两个字节，包含类或接口层次的访问信息，比如： Class 是类还是接口，是否为 `public` 或者 `abstract` 类型，是否声明为 `final` 等等

   ![img](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202212012327723.png)

   ![ClassFile 内容分析](https://oss.javaguide.cn/java-guide-blog/16d5ec47609818fc.jpeg)

## 类加载机制

### 加载流程

1. 类的生命周期

   主要分为7个阶段，其中验证、准备和解析这三个阶段可以统称为连接（Linking）。

   * 加载（Loadiing）：
     * 通过类的全限定名获取定义此类的二进制字节流
     * 将该字节流代表的静态存储结构转化为方法区的运行时数据结构
     * 在内存中生成一个代表这个类的`java.lang.Class`对象作为方法区这个类的各种数据访问入口。
   * 验证（Verification）：**确保 Class 文件的字节流中包含的信息符合《Java 虚拟机规范》的全部约束要求**，主要包含四个阶段：
     * 文件格式验证（Class 文件格式检查）
     * 元数据验证（字节码语义检查）
     * 字节码验证（程序语义检查）
     * 符号引用验证（类的正确性检查）
   * 准备（Preparation）：正式为类变量分配内存并设置类变量初始值的阶段
   * 解析（Resolution）：将常量池内的符号引用替换为直接引用的过程
   * 初始化（Initialization）
   * 使用（Using）
   * 卸载（Loading）：对应的Class对象被GC回收，需要满足以下三个要求：
     * 该类的所有的实例对象都已被 GC，也就是说堆不存在该类的实例对象。
     * 该类没有在其他任何地方被引用
     * 该类的类加载器的实例已被 GC

### 加载器

1. 类加载器

   * `ClassLoader` 是一个抽象类。
   * 主要作用就是动态加载 Java 类的字节码（ `.class` 文件）到 JVM 中（在内存中生成一个代表该类的 `Class` 对象）
   * 也可加载 Java 应用所需的资源如文本、图像、配置文件、视频等等文件资源

2. 加载规则

   * 并不会一次性加载所有的类，而是根据需要去动态加载
   * 相同二进制名称的类只会被加载一次

3. 内置加载器

   * `BootstrapClassLoader`(启动类加载器)：最顶层的加载类，由 C++实现，通常表示为 null，并且没有父级，主要用来加载 JDK 内部的核心类库（ `%JAVA_HOME%/lib`目录下的 `rt.jar`、`resources.jar`、`charsets.jar`等 jar 包和类）以及被 `-Xbootclasspath`参数指定的路径下的所有类。
   * `ExtensionClassLoader`(扩展类加载器)
     * 主要负责加载 `%JRE_HOME%/lib/ext` 目录下的 jar 包和类以及被 `java.ext.dirs` 系统变量所指定的路径下的所有类。
     * Java9引入模块系统后改名为平台类加载器（platform class loader）。除了少数几个关键模块（ `java.base` 等）是由启动类加载器加载之外，其他的模块均由平台类加载器所加载。
   * `AppClassLoader`(应用程序类加载器)：面向我们用户的加载器，负责加载当前应用 classpath 下的所有 jar 包和类。

   ![类加载器层次关系图](https://oss.javaguide.cn/github/javaguide/java/jvm/class-loader-parents-delegation-model.png)

4. 自定义类加载器

### 双亲委派机制

1. 作用：避免类的重复加载和防止核心 API 被篡改
2. 应用
   *  热部署：Tomcat 服务器自定义类加载器 `WebAppClassLoader` 来打破双亲委托机制
   *  SPI 机制：JDBC核心接口由启动类加载器加载，实现类由应用类加载器加载；
   *  自定义类加载器：重写 ClassLoader 的 loadClass() 方法，改变委派顺序。

## SPI机制

参考：

* [Java SPI机制详解](https://javaguide.cn/java/basis/spi.html)
* https://www.cnblogs.com/shijianchuzhenzhi/p/18150751
* https://blog.csdn.net/Treeers/article/details/142902941

1. 简介
   * SPI（Service Provider Interface）：专门提供给服务提供者或者扩展框架功能的开发者去使用的一个接口。
2. 优点
3. 缺点
   * 效率问题，需要遍历加载所有实现类
   * 并发问题，多个ServiceLoader同时进行load
4. `API` vs `SPI`
   * 接口与实现由实现放提供
   * 接口由调用放提供，具体实现由实现方实现。
5. 常见场景
   * SLF4J
   * JDBC
6. `ServiceLoader`
   * JDK中`java.util`包下的一个**加载服务实现**的工具类

# 执行引擎

* **前端编译器（javac）**：将 Java 源码编译为字节码，完成语法解析、常量折叠等基础优化；
*  **JIT 编译器（即时编译器）**：运行时识别热点代码（频繁执行的代码），将其编译为机器码，同时将编译后的机器码存入代码缓冲区。后续再次执行该代码时，无需重复编译，直接从缓冲区读取机器码执行，大幅减少编译开销；其核心优化手段包括方法内联、逃逸分析、标量替换、栈上分配等，其中方法内联是基础优化，支撑后续其他优化的实现。

### JIT编译器

#### 逃逸分析（Escape Analysis）

#### 栈上分配（Stack Allocation）

#### 标量替换（Scalar Replacement）

# JMM模型

1. 定义：JMM是一组规范，用于定义多线程环境下共享变量的访问规则（限制指令重排序、强制内存可见性），解决线程间的可见性、原子性、有序性问题，避免多线程操作引发数据不一致。
2. 作用：通过volatile、synchronized等关键字和happens-before原则，确保多线程程序在不同硬件平台上正确执行。

## happens-before

1. 简介：
   * 判断数据是否存在竞争、线程是否安全的重要依据
   * happens-before 原则表达的意义其实并不是一个操作发生在另外一个操作的前面，虽然这从程序员的角度上来说也并无大碍。更准确地来说，它更想表达的意义是前一个操作的结果对于后一个操作是可见的，无论这两个操作是否在同一个线程里。

## 重排序

源码示例：

~~~java
    public void execute() throws Exception {
        String param = XxlJobHelper.getJobParam();

        if (method.getParameterCount() == 0) {
            method.invoke(bean);
        } else if (method.getParameterCount() == 1 && method.getParameterTypes()[0] == String.class) {
            Object invoke = method.invoke(bean, param);
            if (invoke instanceof ReturnT) {
                ReturnT<?> returnT = (ReturnT<?>) invoke;
                XxlJobHelper.handleResult(returnT.getCode(), returnT.getMsg());
            }else{
                XxlJobHelper.handleFail("Unsupported @XxlJob method signature: " + method);
                throw new RuntimeException("Unsupported @XxlJob method signature: " + method);
            }
        } else {
            XxlJobHelper.handleFail("Unsupported @XxlJob method signature: " + method);
            throw new RuntimeException("Unsupported @XxlJob method signature: " + method);
        }
    }
~~~

编译后字节码示例：

~~~java
    public void execute() throws Exception {
        String param = XxlJobHelper.getJobParam();
        if (this.method.getParameterCount() == 0) {
            this.method.invoke(this.bean);
        } else {
            if (this.method.getParameterCount() != 1 || this.method.getParameterTypes()[0] != String.class) {
                XxlJobHelper.handleFail("Unsupported @XxlJob method signature: " + this.method);
                throw new RuntimeException("Unsupported @XxlJob method signature: " + this.method);
            }

            Object invoke = this.method.invoke(this.bean, param);
            if (!(invoke instanceof ReturnT)) {
                XxlJobHelper.handleFail("Unsupported @XxlJob method signature: " + this.method);
                throw new RuntimeException("Unsupported @XxlJob method signature: " + this.method);
            }

            ReturnT<?> returnT = (ReturnT)invoke;
            XxlJobHelper.handleResult(returnT.getCode(), returnT.getMsg());
        }

    }
~~~

两种代码结构的主要区别：

1. 源码结构：

- 使用了 if-else if-else 的三层结构

- 逻辑判断比较直观，按照参数数量依次判断

- 代码结构更符合人类的阅读习惯

1. 编译后结构：

- 使用了 if-else 的两层结构

- 将原来的 else if 条件转换成了 if 的否定条件

- 代码结构更紧凑，减少了嵌套层级

这种变化是典型的编译器优化，主要目的是：

1. 减少代码分支的嵌套层级，提高代码执行效率

1. 优化控制流结构，使生成的字节码更简洁

1. 通过条件反转来简化逻辑判断

虽然代码结构发生了变化，但功能是完全等价的。编译器在保证语义不变的情况下，对代码结构进行了优化，这是正常的编译优化行为。这种优化不会影响代码的功能，只是改变了代码的组织方式，使其更适合机器执行。

# 调优与排错

JVM 调优的核心是基于底层机制（内存结构、类加载、编译器优化），精准定位并解决类加载异常、GC 频繁、性能瓶颈等常见问题，通过参数调整和代码优化减少 GC 压力、提升应用吞吐量。

## 分析诊断工具

常用的虚拟机内存分析诊断工具：

* `jstack`：它是JDK自带的一款命令行工具，用于生成当前Java进程的线程快照（Thread Dump），并且可以显示每个线程的堆栈信息。通过jstack可以查看线程是否处于死锁、哪些线程占用了过多的CPU资源等问题。
* `jps`：查看当前系统中的java进程
* `jmap`：查看堆内存占用情况
* `jvisualvm`：它是JDK自带的一款GUI工具，可以通过图形化界面实时监控Java应用程序的运行状态，支持线程、内存、CPU占用等方面的监控和分析。在jvisualvm中可以查看线程的状态、堆栈信息、内存使用情况等。
* `JConsole`：它也是JDK自带的一款GUI工具，类似于jvisualvm，可以通过图形化界面实时监控Java应用程序的运行状态，支持线程、内存、CPU占用等方面的监控和分析。在JConsole中可以查看线程数量、线程状态、内存使用情况等。
* `VisualVM`：它是JDK自带的一款扩展性较强的GUI工具，支持Java应用程序监控、性能分析、内存泄漏检测等功能。VisualVM整合了jvisualvm和JConsole的功能，并且支持插件式开发，可以通过安装插件实现更多的监控和分析功能。
* `Arthas`：它是阿里巴巴开源的一款Java诊断工具，支持实时查看Java应用程序的线程、堆栈、方法调用等信息，同时还提供了丰富的命令行工具，可以进行方法耗时统计、内存泄漏检测等操作。Arthas支持非侵入式诊断，无需修改代码或重启应用程序，方便快捷。
* `Jprofile`
* `Memory Analyzer`：Eclipse提供的内存分析工具
  * 官网：https://eclipse.dev/mat/

### Jstack

参考：[给你的Java程序拍个片子吧：jstack命令解析 - Jay_huaxiao - 博客园](https://www.cnblogs.com/jay-huaxiao/p/12865552.html)

1. 简介

2. 基本使用

   * 线程状态：RUNNABLE：正在执行（或可运行）。WAITING：等待唤醒（Object.wait() / LockSupport.park()）。BLOCKED：等待获取锁（竞争 synchronized）。TIMED_WAITING：带超时的等待（如 Thread.sleep()）。
   * 锁信息：locked &lt;xxx&gt;：线程持有该锁。waiting on &lt;xxx&gt;：线程等待该锁（或调用 wait() 释放后等待唤醒）。
   * 常见线程：
     * Finalizer：对象终结线程（finalize()）。
     * Reference Handler：处理弱引用、软引用等。
     * main：主线程。
     * GC 线程：如 GC task thread#0。

3. 示例

   ~~~
   "Finalizer" #3 daemon prio=8 os_prio=1 tid=0x0000029e50f3c800 nid=0x21c0 in Object.wait() [0x000000a0701ff000]
      java.lang.Thread.State: WAITING (on object monitor)
       at java.lang.Object.wait(Native Method)
       - waiting on <0x000000076c808f08> (a java.lang.ref.ReferenceQueue$Lock)
       at java.lang.ref.ReferenceQueue.remove(ReferenceQueue.java:150)
       - locked <0x000000076c808f08> (a java.lang.ref.ReferenceQueue$Lock)
       at java.lang.ref.ReferenceQueue.remove(ReferenceQueue.java:171)
       at java.lang.ref.Finalizer$FinalizerThread.run(Finalizer.java:188)
   ~~~

   * 线程基本信息
     * "Finalizer"：线程名称，表明这是一个负责执行 finalize() 方法的线程（对象终结线程）。
     * \#3：线程 ID，由 JVM 分配。
     * daemon：这是一个 守护线程（不会阻止 JVM 退出）。
     * prio=8：Java 线程优先级（1-10，10 最高）。
     * os_prio=1：操作系统级线程优先级（不同操作系统可能不同）。
     * tid=0x...：线程的唯一 ID（native 线程 ID）。
     * nid=0x21c0：操作系统线程 ID（16进制），可用于 top -H 或 ps -eLf 查看。
     * in Object.wait()：线程当前状态（正在 Object.wait() 等待唤醒）。
     * [0x000000a0701ff000]：线程栈的内存地址范围。
   * 线程状态
     * WAITING 表示线程处于 等待状态（调用了 Object.wait() 或 LockSupport.park()）。
     * (on object monitor) 表示它在等待某个对象的监视器锁（即 synchronized 块的锁）。
   * 调用栈
     * 线程在执行 FinalizerThread.run()，负责处理对象的 finalize() 方法。
     * 调用链： FinalizerThread.run() → 调用 ReferenceQueue.remove()（等待移除引用队列中的对象）。ReferenceQueue.remove() → 获取锁<0x000000076c808f08>（synchronized 代码块）。Object.wait() → 释放锁，并进入 WAITING 状态。线程会 等待被唤醒（通常是 JVM 内部唤醒，当有新的对象需要 finalize() 时）

## 常用VM参数

有三大类：

* 宪法级：如`-version`，`-cp`等可用通过`java -help`命令查看
* 行业潜规则：如`-Xms`，`-xmx`，`-Xmn`等可用通过`java -X`命令查看
* 以`-XX:`开头的不稳定参数：与JDK版本强绑定，如`-XX:SurvivorRatio`等可用通过`java -XX:+PrintFlagsFinal`命令查看

### **内存配置参数**

| **参数类型** | **常用参数**                             | **说明**                                                     | **示例**                    |
| ------------ | ---------------------------------------- | ------------------------------------------------------------ | --------------------------- |
|              | java -XX:+PrintCommandLineFlags -version |                                                              |                             |
| 堆内存设置   | `-Xms`                                   | 初始堆大小，建议与`-Xmx`设为相同值以避免动态扩展开销         | `-Xms2g -Xmx2g`             |
|              | `-Xmx`                                   | 最大堆大小                                                   | `-Xmx4g`                    |
| 新生代设置   | `-Xmn`                                   | 新生代大小（含 Eden 和 Survivor 区），通常设为堆大小的 1/3~1/2 | `-Xmn1g`                    |
|              | `-XX:SurvivorRatio`                      | Eden 区与 Survivor 区的比例（默认 8:1:1，即 Eden 占 80%，每个 Survivor 占 10%） | `-XX:SurvivorRatio=8`       |
| 老年代设置   | `-XX:NewRatio`                           | 新生代与老年代的比例（如`NewRatio=2`表示老年代是新生代的 2 倍） | `-XX:NewRatio=2`            |
| 元空间设置   | `-XX:MetaspaceSize`                      | 元空间初始大小（存储类信息、方法等），超过后动态扩展         | `-XX:MetaspaceSize=256m`    |
|              | `-XX:MaxMetaspaceSize`                   | 元空间最大大小，JDK8 + 取代永久代（PermGen）                 | `-XX:MaxMetaspaceSize=512m` |

### **垃圾回收（GC）参数**

| **参数类型**   | **常用参数**              | **说明**                                                    | **示例**                   |
| -------------- | ------------------------- | ----------------------------------------------------------- | -------------------------- |
| 选择 GC 收集器 | `-XX:+UseSerialGC`        | 启用 Serial 收集器（单线程，适用于 Client 模式）            | `-XX:+UseSerialGC`         |
|                | `-XX:+UseParallelGC`      | 启用 Parallel 收集器（多线程，吞吐量优先）                  | `-XX:+UseParallelGC`       |
|                | `-XX:+UseConcMarkSweepGC` | 启用 CMS 收集器（低停顿，适用于响应优先场景）               | `-XX:+UseConcMarkSweepGC`  |
|                | `-XX:+UseG1GC`            | 启用 G1 收集器（JDK9 默认，适用于大堆内存）                 | `-XX:+UseG1GC`             |
| GC 日志配置    | `-XX:+PrintGC`            | 打印简略 GC 日志                                            | `-XX:+PrintGC`             |
|                | `-XX:+PrintGCDetails`     | 打印详细 GC 日志（含各代内存变化、GC 耗时等）               | `-XX:+PrintGCDetails`      |
|                | `-Xloggc:path/to/gc.log`  | 指定 GC 日志文件路径                                        | `-Xloggc:/data/gc.log`     |
| GC 调优参数    | `-XX:MaxGCPauseMillis`    | 目标最大 GC 停顿时间（毫秒），G1 等收集器会据此调整回收策略 | `-XX:MaxGCPauseMillis=200` |
|                | `-XX:G1HeapRegionSize`    | G1 收集器的堆区域大小（自动调整或指定，建议 2^n 字节）      | `-XX:G1HeapRegionSize=16m` |

### **性能调优与诊断参数**

| **参数类型**      | **常用参数**                      | **说明**                                                     | **示例**                                |
| ----------------- | --------------------------------- | ------------------------------------------------------------ | --------------------------------------- |
| 类加载与 JIT 编译 | `-XX:+TraceClassLoading`          | 跟踪类加载过程                                               | `-XX:+TraceClassLoading`                |
|                   | `-XX:CompileThreshold`            | 方法调用多少次后触发 JIT 编译（默认 10000 次，Client 模式 1500 次） | `-XX:CompileThreshold=5000`             |
| 内存溢出配置      | `-XX:+HeapDumpOnOutOfMemoryError` | 发生 OOM 时导出堆转储文件（.hprof）                          | `-XX:+HeapDumpOnOutOfMemoryError`       |
|                   | `-XX:HeapDumpPath`                | 堆转储文件保存路径                                           | `-XX:HeapDumpPath=/data/heapdump.hprof` |
| 调试与诊断        | `-XX:+PrintFlagsInitial`          | 打印 JVM 启动时的默认参数                                    | `-XX:+PrintFlagsInitial`                |
|                   | `-XX:+PrintFlagsFinal`            | 打印 JVM 最终生效的参数（含默认值和修改值）                  | `-XX:+PrintFlagsFinal`                  |
|                   | `-XX:+UnlockDiagnosticVMOptions`  | 解锁诊断相关的实验性参数                                     | `-XX:+UnlockDiagnosticVMOptions`        |

### **其他常用参数**

| **参数类型** | **常用参数**                 | **说明**                                 | **示例**                  |
| ------------ | ---------------------------- | ---------------------------------------- | ------------------------- |
| 安全管理器   | `-Djava.security.manager`    | 启用安全管理器                           | `-Djava.security.manager` |
| 系统属性     | `-Dproperty=value`           | 设置系统属性（如自定义日志路径、编码等） | `-Dfile.encoding=UTF-8`   |
| 断言机制     | `-enableassertions` / `-ea`  | 启用断言（开发调试用）                   | `-ea`                     |
|              | `-disableassertions` / `-da` | 禁用断言                                 | `-da`                     |

## 调优法则

1. 基本思路
   * 提前规划内存空间
   * 选择合适的垃圾回收器
     * 敏感业务：G1/ZGC
     * 吞吐业务：Paraell
   * 监控趋势：分析GC日志，逐步调整

# 参考资料

* 文档：
  * [Oracle官方](https://docs.oracle.com/javase/specs/index.html)
  * [OpenJDK](https://openjdk.org/)
* 书籍：
  * **《深入理解Java虚拟机》**
  * 《Java虚拟机规范》
  * **《自己动手写Java虚拟机》**
* 视频：
  * [尚硅谷JVM](https://www.bilibili.com/video/BV1PJ411n7xZ/?p=1&vd_source=fabefd3fabfadb9324761989b55c26ea)
  * [黑马程序员JVM完整教程](https://www.bilibili.com/video/BV1yE411Z7AP/?vd_source=fabefd3fabfadb9324761989b55c26ea)
  * [实战java虚拟机](https://www.bilibili.com/video/BV1r94y1b7eS/?vd_source=fabefd3fabfadb9324761989b55c26ea)
  * [尚硅谷JVM精讲与GC调优教程](https://www.bilibili.com/video/BV1Dz4y1A7FB/?spm_id_from=333.788.recommend_more_video.2&vd_source=fabefd3fabfadb9324761989b55c26ea)
* 文章：
  * [JVM（Java虚拟机）-史上最全、最详细JVM笔记](https://blog.csdn.net/weixin_56846554/article/details/129802936)
  * [♥JVM相关知识体系详解♥ | Java 全栈知识体系](https://pdai.tech/md/java/jvm/java-jvm-x-overview.html)

> 以下知识点逻辑汇总，来源：[♥JVM相关知识体系详解♥ | Java 全栈知识体系](https://pdai.tech/md/java/jvm/java-jvm-x-overview.html)

![img](https://pdai.tech/images/jvm/java-jvm-overview.png)