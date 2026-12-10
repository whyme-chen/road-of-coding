---
title: Groovy
category:
  - 编程语言
tag:
  - 编程语言
  - Groovy
---

# Groovy

官网：https://groovy-lang.org/

参考：

* https://blog.csdn.net/bobo789456123/article/details/131262716

## 简介

1. 简介
   
   在某种程度上，Groovy 可以被视为 Java 的一种脚本化改良版。
   
   * Groovy是运行在JVM 上，它可以很好地与Java 代码及其相关库进行交互操作。
   
   * 它是一种成熟的面向对象编程语言，既可以面向对象编程，又可以用作纯粹的脚本语言。
   * 大多数有效的 Java代码也可以转换为有效的 Groovy 代码，
   * Groovy 和 Java 语言的主要区别是:完成同样的任务所需的Groovy 代码比 Java 代码更少。
   
2. 特点：

   * 功能强大，例如提供了动态类型转换、闭包和元编程（metaprogramming）支持
   * 支持函数式编程，不需要 main 函数
   * 默认导入常用的包
   * 类不支持 default 作用域,且默认作用域为 public。
   * Groovy 中基本类型也是对象，可以直接调用对象的方法
   * 支持 DSL(Domain Specifc Languages 领域特定语言)和其它简洁的语法，让代码变得易于阅读和维护。

## 安装

1. 下载二进制包
2. 使用包管理器
3. 使用构建工具引入依赖获取
4. 使用IDE插件支持

## 基本语法

1. Groovy是基于Java语言的，所以完全兼容Java语法，
   * 可作为面向对象编程语言（定义类）
   * 也可作为脚本型语言（文件定义中不出现类）
   * 在一个groovy文件中可以混合类的定义和脚本定义。此时不要再定义一个和文件同名的类。
2. groovy中使用def 定义变量、方法，不建议使用具体的数据类。
3. groovy中的注释
   * 单行注释用 //
   * 多行注释用: /**/
4. Groovy中语句末尾的分号是可以省略的，以换行作为结束。
5. 默认类、方法、字段都是public修饰的

### 数据类型

1. 原生数据类型及其包装类
2. 类，内部类，抽象类，接口
   * 权限修饰符有：public，protected，private
   * java类和groovy类区别
     * 没有可见性修饰符的类或方法自动是公共的(可以使用一个特殊的注释来实现包的私有可见性)。
     * 没有可见性修饰符的字段将自动转换为属性,不需要显式的 &etter 和 setter 方法。
     * 如果属性声明为 fnal，则不会生成 setter 。
     * 一个源文件可能包含一个或多个类(但是如果一个文件不包含类定义的代码,则将其视为脚本)。**脚本只是具有一些特殊约定的类，它们的名称与源文件相同(所以不要在脚本中包含与脚本源文件名相同的类定义)**
3. 注解
4. Trait：可以看成是带有方法实现的接口

### 逻辑处理

1. 顺序结构
2. 分支结构
3. 循环结构

### 集合操作

### 异常处理

### 闭包

1. 定义

   * 闭包（Closure）是Groovy中的一种特殊对象，它是一段可以被传递和执行的代码块，类似于匿名函数或lambda表达式，但功能更强大。
   * 闭包是一个代码块，可以：
     - 作为参数传递给方法
     - 作为变量存储
     - 在不同上下文中执行

   | 特性     | 函数                 | 闭包                   |
   | -------- | -------------------- | ---------------------- |
   | 定义位置 | 固定的类或脚本中     | 可以在任何地方定义     |
   | 传递性   | 不能直接作为参数传递 | 可以作为参数传递       |
   | 变量捕获 | 不能捕获外部变量     | 可以捕获和访问外部变量 |
   | 执行方式 | 直接调用             | 可以延迟执行           |

2. 基本语法

   ~~~groovy
   // 定义闭包
   def myClosure = { 参数 -> 代码体 }
   
   // 执行闭包
   myClosure(参数)
   // 或者
   myClosure.call(参数)
   ~~~

3. 基本应用

   ```groovy
   def numbers = [1, 2, 3, 4, 5]
   
   // each方法使用闭包遍历元素
   numbers.each { num -> println num }
   
   // collect方法使用闭包转换元素
   def squares = numbers.collect { num -> num * num }
   
   // findAll方法使用闭包过滤元素
   def evens = numbers.findAll { num -> num % 2 == 0 }
   
   // eachLine方法使用闭包处理文件每一行
   new File("data.sql").eachLine { line ->
       println line
   }
   
   // withReader使用闭包处理文件读取器
   new File("data.sql").withReader { reader ->
       def line
       while ((line = reader.readLine()) != null) {
           println line
       }
   }
   ```

4. 特性

   隐式参数

   ```groovy
   // 当只有一个参数时，可以用it代替显式参数名
   [1, 2, 3].each { println it }
   
   // 等价于
   [1, 2, 3].each { it -> println it }
   ```

   变量作用域

   ```groovy
   def multiplier = 3
   def closure = { num -> num * multiplier }  // 闭包可以访问外部变量
   println closure(5)  // 输出15
   ```

   闭包委托

   ```groovy
   def closure = { name -> "Hello, ${name}" }
   closure.delegate = [name: "World"]
   println closure.call()  // 可以改变闭包的执行上下文
   ```
