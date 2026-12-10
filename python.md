---
title: python
category:
  - 编程语言
tag:
  - 编程语言
  - python
---

# Python基础

官网：https://www.python.org/

文档：[3.13.3 Documentation](https://docs.python.org/3/)

## Python简介

1. 简介：跨平台程序设计语言、解释型语言、交互式语言、面向对象语言。吉多·范罗苏姆（Guido van Rossum）在 1989 年的圣诞节期间，为了打发时间而编写的一个编程语言。

2. Python能做什么

   * 数据分析
   * 自动化（测试，运维，办公）
   * 网络爬虫：通过程序去获取 Web 页面上自己想要的数据，也就是自动抓取数据
   * Web开发
   * 游戏开发
   * 人工智能与机器学习
   * 自然语言处理（NLP）：使用 NLTK、Spacy 处理文本和语音数据。
   * GUI 应用开发：使用 Tkinter、PyQt 或 Kivy 创建图形用户界面。

3. 环境搭建

   * Python原生安装
   * Anaconda Python发行版

4. Python之禅：优秀代码编写理念和原则

   >进入到 Python 的命令行界面，输入 import this 便可以看到

5. print()函数：在控制台中输出内容

6. input函数：将内容输入到程序。但值得注意的是无论键盘输入什么类型的数据，获取到的数据永远都是字符串类型

7. 转义字符

   ![img](https://cdn.aidaxue.com/courseactive/1529/18113/0/40fc87bd95eb50b7b487d8909a5e1b97.jpg)

8. 注释：在代码中用于解释说明代码的描述性文字，注释不会被解释器执行

   * 单行注释，使用#表示
   * 多行注释：使用一对三个引号表示

   ~~~py
   # 这是当行注释
   """ 这是多行注释 """
   ~~~

## 变量及字面量

1. 变量的概念：在程序运行时，能储存计算结果或能表示值的抽象概念。变量本身是没有类型的，但是变量存储的值是有类型的。

2. 变量的创建

   > 与其他编程语言不同的是，Python 没有声明变量的命令，首次为其赋值时，才会创建变量。赋值的语法：

3. 变量（标识符）命名规则

   * 变量名只能包含数字、字母和下划线

   * 变量名必须以字母或下划线字符开头

   * 变量名称区分大小写

   * 若一个变量名包含多个单词，使用下划线隔开

   * 变量名应该有意义

   * 不能使用保留字作为变量名

     ![img](https://cdn.aidaxue.com/courseactive/1447/16979/0/cfbb57d2afc8c7624533495767693459.jpg)
     
     ~~~python
     # 可以使用一下代码列举当前版本中所有的关键字
     import keyword
     keyword.kwlist
     ~~~
   
4. 字面量：代码中的固定值，包括整数、浮点数、布尔值、字符串等

## 数据类型及运算符和表达式

Python 的数据类型：数字类型、布尔型和字符串类型。

1. 数字类型

   * int（整型）

   * float（浮点型）

   * 运算符

     * 算术运算符

       ![img](https://cdn.aidaxue.com/courseactive/1449/16989/16995/e609c950fe6d4caa6501fecba1a187e9.jpg)

     * 赋值运算符

       ![img](https://cdn.aidaxue.com/courseactive/1449/16989/16995/0730171341b71002d33ae1490f7b8926.jpg)

     * 比较运算符：比较运算符返回的值是 True 或者 False。

       ![img](https://cdn.aidaxue.com/courseactive/1449/16989/16995/528494624f1f17094a4647e98f339b1c.jpg)

     * 逻辑运算符

       ![img](https://cdn.aidaxue.com/courseactive/1449/16989/16995/de3975cc9f3902da89c4a17a9488999e.jpg)

2. 布尔型

   * True
   * False

3. 字符串型

   如果字符串横跨多行，可以使用三个单引号或三个双引号将字符串括起来。

   * 索引

     在 Python 中，字符串中的字符可以通过索引来提取。索引语法是：`变量[下标]`，这里的下标是由数字表示，代表所要索引的字符在变量中的位置。当从前往后索引时，下标从 0 开始。当从后往前索引时，下标从 -1 开始。

   * 切片：可以通过切片来提取变量的多个字符，

     * 切片语法是：变量[头下标:尾下标]（不包括尾下标对应的元素）。
     * 当不指定头下标和尾下标时，获取的是整个字符串：star[:]。
     * 当只指定头下标时，获取的是从头下标到字符串结尾的所有字符。
     * 当只指定尾下标时，获取的是字符串的开头到尾下标的字符串（不包括尾下标对应的元素）

     ~~~python
     name = " chenwenjian  "
     
     print(name.index("wen"))
     
     print(name.replace("wenjian","WenJian"))
     
     print(name.strip(" "))
     
     print("======================")
     exercise = "itheima itcast boxuegu"
     
     print(exercise.count("it"))
     
     back = exercise.replace(" ","|")
     print(back)
     
     print(back.split("|"))
     
     print(back[0::2])
     
     print("=======================")
     
     nums = [1,2,3,4,5,6,7,8,9,10]
     print(nums[::2])
     print(nums[1::2])
     print(nums[-1::-2])
     print(nums[-2::-2])
     ~~~

   * 字符长度：Python 中 len() 可以获取字符串的长度

   * 常用字符串方法

     ![img](https://cdn.aidaxue.com/courseactive/1449/17005/17013/2032d3e6ee68e15283828b434fb68673.jpg)

     * 可以使用`变量.title()`方法，使每个单词的首字母大写
     * 可以使用`变量.rstrip()`方法，删除结尾的空白字符；使用`变量.lstrip()`删除开头的空白字符（但这只是暂时的，再次访问时空白字符仍然存在）
     
* 转义字符
  
  * `\t`：制表符
    
     * `\n`：换行符
     
   * 字符串中引用变量的值
  
   > 在字符串前面加小写字母 'f'，然后将需要引用的变量，用花括号包起来 {name}
  
     ~~~ python
  name = "chen"
     age = 20
     print(f"my name is {name},age is {age}")
     ~~~
  
   * 字符串拼接与格式化
  
   * 可以使用加号字符串
  
   * 使用占位符形式
  
       ~~~python
      print("你好呀,%s,欢迎来到%s,%3.2f" % ("xxx", "成都", 5.6666))
      ~~~
  
      | 格式符号 | 转化                             |
      | -------- | -------------------------------- |
      | %s       | 将内容转化为字符串，放入占位位置 |
      | %d       | 将内容转化为整数，放入占位位置   |
      | %f       | 将内容转化为浮点型，放入占位位置 |
  
   * 可以通过语法：f"内容{变量}"的格式来快速格式化
  
       ~~~python
      name = "张三"
       city = "成都"
       print(f"{name}来到了{city}")
      ~~~
  
       > 注意该种方式不校验数据类型，不做精度控制，适用于都精度没有要求的时候快速使用

4. 获得变量的数据类型

   > 使用 type()，来获取变量的数据类型

5. 数据类型转换

   ![img](https://cdn.aidaxue.com/courseactive/1449/17017/0/e76c18c076a04c5b9e8423fd8825ae17.jpg)
   
6. 表达式：一条**具有明确执行结果**的代码语句

## 流程控制

1. if语法

   ~~~python
   if 条件:
       语句块1
   语句块2
   
   
   if 条件:
       语句块1
   else:
       语句块2
   语句块3
   
   if 条件1:
       语句块1
   elif 条件2:
       语句块2
   else:
       语句块3
   语句块4
   ~~~

2. while

   * `while` 循环：只要条件满足，就会一直执行一组语句。Python 中，`while` 表示的信息是当...时候，也就是说当 `while` 循环的条件满足时，会一直执行满足条件的语句。

   * while循环语法

     ![img](https://cdn.aidaxue.com/courseactive/1455/17095/17097/b7cac9e918602fa4c218baaba88af416.jpg)

3. for

   * for 循环用于迭代序列（即列表、元组、字典、集合或字符串等）

   * for循环语法

     ![img](https://cdn.aidaxue.com/courseactive/1455/17087/17089/74ed4459263946f5b14433cd0a74760d.jpg)
     
   * 推导式=简写版 for 循环，用来快速生成列表 / 字典 / 集合，代码更短、速度比普通 for 循环略快

     * 一共 3 大类：**列表推导式、字典推导式、集合推导式**
     * 通用模板：`[表达式 for 变量 in 可迭代对象 if 条件]`，先看 for，再算表达式，if 可选

     ~~~python
     ## 列表推导式
     # 写法1：不带if
     新列表 = [ 表达式 for 变量 in 可迭代对象 ]
     
     # 写法2：带if过滤
     新列表 = [ 表达式 for 变量 in 可迭代对象 if 条件 ]
     
     # 写法3：if else（条件分支）
     新列表 = [ 真值表达式 if 条件 else 假值表达式 for 变量 in 可迭代对象 ]
     
     # 普通for
     nums = []
     for i in range(5):
         nums.append(i*2)
     print(nums) # [0,2,4,6,8]
     
     # 等价列表推导式
     nums = [i*2 for i in range(5)]
     print(nums) # [0,2,4,6,8]
     
     # 带if：只保留偶数
     nums = [i for i in range(10) if i % 2 == 0]
     print(nums) # [0,2,4,6,8]
     
     # if else分支：偶数*2，奇数*10
     nums = [i*2 if i%2==0 else i*10 for i in range(5)]
     print(nums) # [0,10,4,30,8]
     
     
     ## 字典推导式
     新字典 = {key表达式: value表达式 for 变量 in 可迭代对象 if 条件}
     
     vocabulary = {'SOS':1, 'EOS':2, 'good':3}
     # key和value互换
     id2word = {v:k for k,v in vocabulary.items()}
     print(id2word)
     # {1: 'SOS', 2: 'EOS', 3: 'good'}
     
     ## 集合推导式
     符号：`{}`，只有表达式，没有 `k:v`，自动去重
     # 去重，拿到所有单词的长度
     words = ["good","morring","good"]
     word_len_set = {len(w) for w in words}
     print(word_len_set)
     
     
     ## 注意点
     g = (i for i in range(5))
     print(type(g)) # <class 'generator'>
     圆括号是**生成器表达式**，不是元组；想要元组要套 `tuple()`
     t = tuple(i for i in range(5))
     
     
     ## 多层嵌套推导式
     # 普通写法
     res = []
     for a in [1,2]:
         for b in [3,4]:
             res.append(a+b)
     
     # 推导式写法
     res = [a+b for a in [1,2] for b in [3,4]]
     
     ~~~

4. break和continue

## 列表

列表是**有序数据的集合**。定义的语法是使用方括号 [] 括起来以逗号分隔的数据。

1. 列表的特性

   * 列表是有序的
   * 同一个列表可以包含不同类型的数据
   * 列表中的元素可以重复出现
   * 可以通过索引的方式来访问列表的元素
   * 列表可以嵌套
   * 列表元素可以修改
   * 个数上限为2**63-1、9223372036854775807个

2. 使用及常用内置方法

   * 索引：列表[下标索引]，从前向后从日开始，每次+1，从后向前从-1开始，每次-1。注意列表索引从0开始，且当索引超出范围时会报错。可以使用`index()`方法来索引对应元素

   * 使用 + 往列表中增加元素，添加的元素会自动的被添加到列表尾部

     > 列表名 += [元素1,元素2,元素3,...,元素n]

   * 改变列表的方法

     * 除了使用`+`，`append()` 也可以为列表添加元素，和`+`一样，也是在列表的结尾处添加元素，可以添加一个元素或列表。可以使用`extend()`进行批量追加

     * `insert()` 可以在指定位置插入一个元素或列表。语法是：insert(n, 需要添加的元素/列表值)，n 为需要插入元素或列表的指定位置

     * 使用 `remove(元素值)` 从列表中删除指定的元素，如果指定的元素在列表中不存在，则会报错。还可以使用 `pop(index)` 来删除指定元素，index 为元素在列表中的位置。如果不指定 index，默认删除最后一个元素。还可以使用`del 列表名[ ]`实现删除效果。同时可以使用`clear()`来清除整个列表。

       > pop()和 remove() 主要有两点不同：
       >
       > * pop()传入的参数为索引值，而不是具体的元素值。
       > * pop() 的返回值为删除的元素。

     * `count()`可以统计元素出现个数
     
     * `sort()`永久排序，`sorted()`临时排序
     
   * 遍历
   
     ~~~python
     for n in list(range(1, 11)):
         print(n)
     ~~~
   
     


![image-20230812231702527](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202308122317288.png)

![img](https://cdn.aidaxue.com/courseactive/1453/17075/0/3acb62c4c07dec491d95290af09f7e7c.jpg)

## 字典

1. 特性

   * 可以容纳多个数据且可以是不同类型的数据
   * 每一份数据是Key-Value键值对
   * 可以通过Key获取到Value, Key不可重复
   *  不支持下标索引
   * 可以修改(增加或删除更新元素等)
   * 支持for循环，环支持while循环

2. 字典创建

   字典是一系列键值对的集合。值得注意的是在创建字典时，当键值重复时，以后加入的键值对为准。

3. 访问字典

   * 访问字典中某个键值对的值：字典名[键名]
   * 还可以使用 get() 方法进行访问，语法规则是字典名.get(键名)
   * 还可以通过遍历的方式（一般通过for循环来实现遍历）来访问字典中的键值对

   * 还可以使用 values() 函数返回字典的值，语法规则是字典名.values()
   * 还可以使用 items() 函数遍历键和值，语法规则是字典名.items()

   ~~~ python
   ne_zha = {'英雄名字': '哪吒', '最大生命': 7268, '生命成长': 270.4, '初始生命': 3483, '最大法力': 1808, '法力成长': 97, '初始法力': 450, '最高物攻': 320, '物攻成长': 11.5, '初始物攻': 159, '最大物防': 408, '物防成长': 22.07, '初始物防': 99}
   
   for key, value in ne_zha.items():
       print("key = ", key, ", value = ", value)
   ~~~

4. 修改字典

   * 使用索引添加新项目
   * 使用pop() 方法删除具有指定键名的项，语法规则为字典名.pop(键名)
   * popitem() 方法删除最后插入的项目（在 3.7 之前的版本中，删除随机项目），语法规则为字典名.popitem()
   * 我们也可以使用 `del` 关键字删除具有指定键名的项目，语法规则为 `del 字典名[键名]`，
   * del 关键字也可以完全删除字典，语法规则为：del 字典名
   * clear() 函数清空字典，语法规则为：字典名.clear()

5. 复制字典

   * 使用内建的字典方法 copy()复制字典，语法规则是 字典名.copy()
   * 制作副本的另一种方法是使用内建方法 dict()，语法规则是 dict(字典名)

6. 使用dict（）创建字典

   可以使用 `dict()` 构造函数创建新的字典，语法规则为：`字典名 = dict(键名=键值, 键名=键值,..., 键名=键值)`

~~~python
grade = {
    "zhagnsan":90,
    "lisi":80,
    "wangwu":79
}

print(type(grade))
print(grade)

print(grade["lisi"])
print(grade.get("wangwu"))

grade["xiaoming"]=88

print(grade)
~~~

## 元组

1. 创建元组

   > * 元组和列表很像，区别在于**元组创建完成后便不能被修改**。创建元组很简单，只需要将用逗号分隔的元素放到 `()` 中，`(元素1,元素2,元素3,...,元素n)`
   > * 如果需要创建一个仅包含一个元素的元组，必须在该元素后面添加一个逗号，否则，Python 无法将变量识别为元组

2. 访问元组

   > * 使用索引操作符 `[]` 访问元组的元素，我们可以从左到右正索引，也可以从右到左负索引

3. 合并元组

   > 元组不能被修改，但是两个元组是可以合并成一个新的元组的，在 Python 中，使用 `+` 运算符可以连接两个或多个元组

## 集合

集合是**无序元素的集合**，集合中的元素不可重复，并且创建完成后，其中的元素不可更改。但是整个集合是可以更改的，我们可以向其增加元素，也可以从中删除元素。

1. 创建集合

   * 将以逗号分隔的元素放在花括号 {} 中，{元素1,元素2,元素3,...,元素n}
   * 集合中的元素不可重复，如果有重复元素，重复的元素将被忽略。

2. 访问集合

   * 可以通过 `for` 循环来遍历集合的元素
   * 可以使用 `in` 关键字来判断集合中是否存在某个元素

3. 修改集合

   > * add() and update()都可用于向集合结尾添加元素。语法规则为：集合名.add(元素名)、集合名.update({元素1,元素2,...,元素n})
   > * discard() 和 remove() 用于从集合中删除元素。语法规则为：`集合名.discard()`、`集合名.remove()`。这两个函数的区别在于，从集合中删除一个不存在的元素时，`discard()` 不会执行任何操作，而 `remove()` 会抛出一个异常。

4. 操作集合

   * 并集
     * Python 中，实现集合并集可以使用 union() 和 | 操作符。
     * 集合1.union(集合2)
     * 集合1|集合2
   * 交集
     * 使用 intersection() 和 & 实现不同集合间的交集。
     * 集合1.intersection(集合2)
     * 集合1 & 集合2
   * 差集
     * 可以使用 difference() 来实现差集的运算，语法规则为集合1.difference(集合2)
     * 可以使用-来实现差集的运算，语法规则为 集合1-集合2
   * 对称差集：属于集合 A，不属于集合 B 的以及属于集合 B 不属于集合 A 的元素集合
     * 可以使用 `symmetric_difference()` 来实现对称差集的运算，语法规则是：`集合1.symmetric_difference(集合2)`
     * 可以使用 ^ 来实现对称差集的运算，语法规则是：集合1^集合2

~~~python
names = {"zhagnsan","lisi","wangwu","xiaoming","xiaohong"}
print(type(names))
print(len(names))
print(names)

print("============================")
names.add("zhaoliu")
print(len(names))
print(names)

names.remove("lisi")
print(len(names))
print(names)

names2 = {"lilei","hanmeimei","zhaoliu"}
name_union = names.union(names2)
print(name_union)

name_diff = names.difference(names2)
print(name_diff)

name_inter = names.intersection(names2)
print(name_inter)
~~~

## 数据容器分类对比

数据容器可以通过以下角度进行简单的分类：

* 是否支持索引
  * 支持：列表、字符串、元组
  * 不支持：字典、集合
* 是否可以修改
  * 支持：列表、字典、集合
  * 不支持：字符串、元组
* 是否可以有重复元素
  * 支持：列表、元组、字符串
  * 不支持：集合、字典

![image-20230813102129430](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202308131021717.png)

1. 常用容器通用操作
   * `len()`
   * `max()`
   * `min()`
   * `sorted()`
2. 容器间的相互转换
   * `list()`：将容器转换成列表
   * `tuple()`：将容器转换成元组
   * `set()`：将容器转换成集合
   * `str()`：将容器转换成字符串

## 函数

1. 函数的定义：组织好的，可重复使用的，用来实现特定功能的代码段。

   ![img](https://cdn.aidaxue.com/courseactive/1463/17207/17209/689d602e3b6cd41d68c3fa77563025a2.jpg)

   注意：

   > 1. 函数也是一个对象（对象即内存中用于存储数据的一块区域）

2. 传递参数

   * 位置参数：表示参数的位置对于函数的结果是有影响的，同样的参数值，在不同的位置，会有不一样的结果表达

   * 关键字参数：在传递值的时候，还可以带上参数的名字，具体形式为 `keyword = value`，这里的 `keyword` 必须匹配上一个函数定义中的参数名，也就是说是 `参数名1=值1`，`参数名2=值2`，`参数名3=值3` 这种形式。值得注意的是函数调用时，如果有位置参数时，位置参数必须在关键字参数的前面，但关键字参数之间不存在先后顺序。

     ~~~ python
     def cal(qty, item, price):
         print(f'{qty} {item} cost ${price:.2f}')
     
     
     cal(qty=6, item='bananas', price=5.74)
     ~~~

   * 默认参数（缺省参数）：在定义函数时，可以指定参数的默认值。指定默认值之后，在调用函数时如果没有指定某个参数的值，就用参数的默认值。需要注意的是在函数定义和调用时所有位置参数必须出现在默认参数前。

   * 不定长参数（可变参数）：用于不确定调用的时候会传递多少个参数(不传参也可以)的场景。不定长参数有位置传递和关键字传递两种类型。

     * 位置传递：根据传进参数的位置合并为一个元组(tuple)
     * 关键字传递：参数是“键=值”形式的形式的情况下，所有的“键=值”都会被接受，同时会根据“ 键=值”组成字典

3. 函数返回值return

   Python 函数中的 `return` 语句有两个作用：
   
   * 立即结束本函数的执行，将程序的执行控制权交还给调用者。
   * 返回数据给调用者。
   
   Python中有一个特殊的字面量: None,其类型是: &lt;class 'NoneType'&gt;。无返回值的函数，实际上就是返回了: None这个字面量，也就是说函数都是有返回值的，只不过没有显示返回值时返回的是None。
   
   同时python中的支持一次返回多个值，只需在接收返回值时对应使用多个变量进行接收即可。
   
4. 全局变量和局部变量：作用范围在函数内部，在函数外部无法使用
   的变量就是局部变量。可以使用global关键字来将函数内定义的变量定义为全局变量
   
5. 匿名函数

   * 函数本声也可以作为参数传入函数中，将函数传入的作用在于传入计算逻辑，而非传入数据。

   * 使用lambda关键字定义匿名函数（无名称）

     * 语法：

       ~~~python
       lambda 传入参数: 函数体（只能写一行代码）
       ~~~

     * 有名称函数可以基于名称重复使用，但无名称函数即匿名函数只可以临时使用一次。

## 类和对象

1. 类

   * 类的创建

     ![img](https://cdn.aidaxue.com/courseactive/1465/17239/17241/bdf3a0aa4cd2f9381d06aff3ed63c809.jpg)

     ~~~ python
     #创建类Bird
     class Bird:
         #对象初始化语句
         def __init__(self, n, c, s):
             self.name = n
             self.color = c
             self.size = s
         
         #定义方法get_description，参数为self，自动传入
         def get_description(self):
             description = f'{self.name} {self.color} {self.size} '
             print(description)
     ~~~

    * 构造方法：\__init__()

      类中的函数称作方法，`__init__()` 是一个特殊的方法，每当我们实例化一个对象时，这个方法都会自动执行。方法名的开头为两个下划线，结尾同样为两个下划线，这种命名的习惯主要是为了区分 Python 默认的方法名和我们自己定义的方法名。`def __init__(self, n, c, s):` 语句中，参数 self 表示对象自身，代表实例化对象的引用。参数n, c, s则表示对象的属性，在我们创建的类 `Bird` 中就是表示，每一种鸟的具象化特征，比如鹦鹉、绿色、中等大小，因此` 方法的作用是为对象的属性赋值。

      ![](https://cdn.aidaxue.com/courseactive/1465/17239/17243/7ee477ae903cc7cb1d3588c99cf5a417.jpg)

   * 内置方法（魔术方法）：

     除了上述的`__init__()`方法外，python中还有`__str__()`,`__lt__()`,`__le__()`,`__eq__()`等几个常用的内置方法
     
   * 类方法（`@classmethod`）

   * 静态方法（`@staticmethod`）

2. 对象

   类是用来描述具有相同的属性和方法的对象的集合，它定义了该集合中每个对象所共有的属性和方法。类是抽象的，对象是对类进行具象的实例化。

   * 实例化对象

     ~~~ python
     #创建类Bird
     class Bird:
     
         #对象初始化语句
         def __init__(self, n, c, s):
             self.name = n
             self.color = c
             self.size = s
     
          #定义方法get_description，参数为self，自动传入
         def get_description(self):
             description = f'{self.name} {self.color} {self.size} '
             print(description)
     
     #实例化对象my_bird，为my_bird赋予属性'鹦鹉', '绿色', '中等大小'
     my_bird = Bird('鹦鹉', '绿色', '中等大小')
     ~~~

3. 面向对象特性

   * 封装：可以在成员变量或者成员方法名前使用两个下划线表示对其的私有化。
   * 继承
     * 在创建类时，不必每次都从零开始，假设我们想要创建的新类和已经创建过的类之间有一些共同的属性和方法，我们就可以从某个现有的类继承，新类称为子类，被继承的类称为父类。继承时，子类会获取父类的所有属性和方法，并且子类还可以定义自己的属性和方法。
     * 子类的语法规则是：`class 新类名(父类名)`，比如 `class Penguin(Bird)` 就表示一个子类，父类为 `Bird`。
     * Python的类之间也支持多继承，即一个类，可以继承多个父类。语法为：`class 新类名(父类名1,父类名2,...)`。多个父类中，如果有同名的成员,那么默认以继承顺序(从左到右)为优先级。
     * 复写：如果想要覆盖父类中的成员变量或者成员方法，只需要在子类中重新定义同名的成员变量或者成员方法即可。在子类中可以使用`父类名.成员变量或方法`，`super().成员变量或方法`的方式去使用被复写的父类成员变量和成员方法。
   * 多态：即完成某个行为时，使用不同的对象会得到不同的状态。

4. 类型注解：在代码中涉及数据交互的地方，提供数据类型的注解( 显式的说明)。

   Python在3.5版本的时候引入了类型注解，以方便静态类型检查工具，IDE等第三方工具。类型注解的主要功能是帮助第三方IDE工具(如PyCharm)对代码进行类型推断，协助做代码提示。帮助开发者自身对变量进行类型注释。

   * 变量的类型注解
     
     * 语法：`变量:类型`或在注释中，#type：类型
     
   * 函数的类型注解

     ~~~python
     # 形参注解
     def func_name(形参1：类型，形参2：类型):
         pass
     
     # 返回值注解
     def func_name(形参1：类型，形参2：类型)-> 返回值类型:
         pass
     ~~~

   * Union类型

     * 使用`union[类型1，类型2]`定义联合类型注解

     ~~~python
     from typing import Union
     my_list:list[Union[Str,int]] = ["whymechen",50]
     ~~~

   > 类型注解只是提示性的，并非决定性的。数据类型和注解类型无法对应也不会导致错误。

## 闭包与装饰器

### 闭包

1. 概念：在函数嵌套的前提下，内部函数使用了外部函数的变量，并且外部函数返回了内部函数。我们把这个**使用外部函数变量的内部函数**称为闭包。

   * 闭包可以保存函数内的变量，而不会随函数调用完毕而销毁

   * 需要使用`nonlocal`关键字修饰外部函数的变量才可在内部函数中修改它。

2. 构成条件：有嵌套，有引用，有返回

3. 优缺点：

   * 优点：无需定义全局变量即可实现通过函数持续的访问、修改某个值闭包使用的变量的所用于在函数内,难以被错误的调用修改。
   * 缺点：由于内部函数持续引用外部函数的值，所以会导致这-部分内存空间不被释放，一直占用内存。

4. 应用：

   * 装饰器

### 装饰器

1. 概念：不改变原有函数的基础上，给原有函数增加功能，本质是一个闭包函数。

2. 传统语法格式

   ~~~python
   def comment():
       print("comment...")
   
   def check_login(fn):
       def wrapper(*args, **kwargs):
           print("check login...")
           fn(*args, **kwargs)
       return wrapper
   
   def check_login_2():
       print("check login...")
       comment()
   
   check_login(comment)()
   ~~~

3. 语法糖格式

   ~~~python
   def check_login(fn):
       def wrapper(*args, **kwargs):
           print("check login...")
           fn(*args, **kwargs)
       return wrapper
   
   @check_login
   def comment():
       print("comment...")
   
   comment()
   ~~~

## 模块和包

### 模块

在 Python 中，一个 .py 文件称为一个模块（Module）。

1. 模块化的优点：

   * 简化问题求解
   * 提高代码可维护性
   * 提高代码可重用性
   * 减少代码冲突

2. 导入模块

   * 语法

     ~~~python
     [from模块名] import [模块|类 |变量|函数| *] [as别名]
     ~~~

     模块创建完成后，可以使用 import 关键字来导入模块。当执行 import指令时，Python 会从以下路径中搜索对应模块。

     * 在当前目录下搜索该模块。
     * 在环境变量 PYTHONPATH 指定的路径列表中依次搜索。
     * 在 Python 安装路径的 lib 库中搜索。

     上述路径可以通过变量 `sys.path` 获得，该变量位于模块 `sys` 中。`sys.path`是 Python 的一个系统变量，是 Python 搜索模块的路径列表。

     Python 中模块内的对象和方法也可以有自己的别名，实现语句为： `from 模块名 import *** as 别名` ，该命令为导入的对象起一个别名。这样就可以通过别名来使用对象。示例如下：

     ~~~python
     import 模块名
     from 模块名 import 类、变量、方法等
     from 模块名 import *
     import 模块名 as 别名
     from 模块名 import 功能名 as 别名
     ~~~

3. 创建模块：

   ~~~python
   # import time as t
   # print(t.time())
   # 
   # print("=====================")
   
   from my_module import add
   
   add(5, 6)
   
   ~~~

   注意：当导入多个模块的时候且模块内有同名功能。在调用这不同名功能的时候，调用到的是后导入的功能

   * \__main__变量：在 Python 中，每个模块都有一个隐藏的全局变量 `__name__`，用于指示当前模块的名称。当一个脚本直接被执行时，它的 `__name__` 值被设置为 `'__main__'`，而当它被其他模块导入时，`__name__` 的值则为模块的名称。
   * \__all__变量
   
4. python常用内置模块

   * `math`：提供数学运算函数，如三角函数、对数、幂等等。
   * `random`：生成伪随机数。
   * `datetime`：处理日期和时间相关的操作。
   * `os`：提供与操作系统交互的功能，如文件和目录操作。
   * `sys`：提供对Python解释器相关的变量和函数的访问。
   * `json`：处理JSON数据的编码和解码。
   * `re`：提供正则表达式操作。
   * `csv`：处理CSV文件格式。
   * `urllib`：发送HTTP请求并处理URL。
   * `sqlite3`：操作SQLite数据库。
   * `pickle`：实现序列化和反序列化对象以便于存储和传输。
   * `gzip`：读写GZIP压缩文件。

### 包

Python 中的包实现了对模块分组管理的功能。从物理上看，包就是一个文件夹，在该文件夹下包含了一个`_init_ . py`文件，该文件夹可用于包含多个模块文件。从逻辑上看，包的本质依然是模块。

1. 创建包和导入包

   导入包中的模块，语法规则为：import 包.模块名。可以通过 from 语句来实现模块的导入
   
   > 注意：必须在\_init_ . py文件中添加\__all__变量，控制允许导入的模块列表
   
2. 导入第三方包

   * 常用第三方包：
     * numpy：科学计算常用包
     * pandas：数据分析常用包
     * pyspark、apache-flink：大数据计算常用包
     * matplotlib、pyecharts：图形可视化常用包
     * tensorflow：人工智能常用包
     
   * pip程序
     * 阿里云 PyPI 镜像：https://mirrors.aliyun.com/pypi/simple/
     * 清华大学 PyPI 镜像：https://pypi.tuna.tsinghua.edu.cn/simple/
     * 网易云 PyPI 镜像：https://mirrors.163.com/pypi/simple/
     * wheel文件：https://www.lfd.uci.edu/~gohlke/pythonlibs/
     
     修改全局下载地址，可以通过一下命令实现：
     
     ~~~python
     # 修改全局镜像地址
     pip config set global.index-url https://mirrors.aliyun.com/pypi/simple/
     
     # 恢复默认地址
     pip config unset global.index-url
     
     # 指定临时下载包地址
     pip install 包名 -i https://mirrors.aliyun.com/pypi/simple/
     ~~~

### pip

1. 简介

2. 常用命令&参数

   ~~~bash
   # 升级指定包到最新可用版本（若已安装）
   pip install -U langchain-openai
   pip install --upgrade langchain-openai
   pip install langchain-openai --upgrade
   
   # -i：指定镜像源（如 -i https://pypi.tuna.tsinghua.edu.cn/simple，国内提速）
   # -r：从 requirements 文件安装（-r requirements.txt）
   # -q：静默安装，减少输出日志
   # -y：自动确认所有安装 / 升级提示（部分 pip 版本支持）
   ~~~

#### wheel包（`*.whl`）

1. 简介

   * 一种用于**分发 Python 软件的标准格式**，旨在简化 Python 库的安装过程。
   * 类似于其他编程语言中的 “安装包”，包含了预编译的代码、依赖信息和安装脚本，能让用户快速安装 Python 库，而无需手动处理编译或复杂的依赖关系。
   * 示例：`numpy-1.26.0-cp311-cp311-win_amd64.whl`表示适用于 **Python 3.11**、**Windows 64 位** 系统的 `numpy` 库。

2. 特点：

   * 预编译格式
   * 简化依赖管理：内置了对其他库的依赖信息（记录在 `METADATA` 文件中）
   * 跨平台兼容性

3. 使用

   ~~~python
   # 命令
   pip install 文件名.whl
   # 示例安装numpy
   pip install numpy-1.26.0-cp311-cp311-win_amd64.whl
   ~~~

## 异常处理

1. 什么是异常

   在 Python 中，异常是在程序运行过程中发生的错误，当异常发生时，需要对异常进行处理，否则整个程序将崩溃。

2. 异常的处理

   `try` 和 `except` 语句块可以用来捕获和处理异常，`try` 后面跟的是需要捕获异常的代码，`except` 后面跟的是捕获到异常后需要做的处理。每一个 `try` 语句块后面必须跟上一个 `except` 语句块，即使 `except` 语句块什么也不做。`try` 语句块后面可以跟上多个 `except` 语句块。

   ~~~ python
   try:
       a = 5 / 0
   except ZeroDivisionError:
       print("your program is running with exception")
   else:
       print(a)
   finally:
       print("all operation have finished")
   ~~~

   `try-except` 语句块后面可以跟上 `else` 语句块，当没有异常发生时，会执行 `else` 语句块中的代码。

   `try-except-else` 语句块后面还可以跟上 `finally` 语句块，不管有没有发生异常，`finally` 语句块中的代码都会被执行。

   可以使用`expect Exception`来捕获所有异常。

3. 抛出异常

   也可以主动抛出异常。主动抛出异常使用`raise `关键字。

   ~~~python
   x = 10
   if x > 5:
    raise Exception('x should not exceed 5. The value of x was: {}'.format(x))
   ~~~

## 读写数据

### 原生读写文件

1. 优点：不占内存

2. 打开文件

   `f=open(file,mode='i',encoding=None)`
   
   * file：文件路径
   * mode：文件打开模式
     * 常用参数：
       * r：以只读的方式打开文件，默认值
       * w：以写的方式打开文件
       * x：创建一个新文件并进行写入操作，若文件已存在则报错
       * a：追加
   * encoding：编码
   
3. 读写文件

   * `f.read()`：读取整个文件，字符串显示
   * `f.readLine()`：每次读取一行，指针在该行末尾
   * `f.readLines()`：读取整个文件，以列表显示
   * `strip()`：用于移除字符串头尾指定的字符
   * `write()`：直接调用write，内容并未真正写入文件，而是会积攒在程序的内存中，称之为缓冲区。当调用flush的时候，内容会真正写入文件。这样做是避免频繁的操作硬盘，导致效率下降。

   ~~~ python
   f=open("C:\\Users\\hp\\Desktop\\test.java",'r',encoding='utf-8')
   # f.read()
   f.readlines()
   
   f = open("./file/io-demo.txt", "r", encoding="UTF-8")
   print(f.name)
   print(f.read())
   
   with open("./file/io-demo.txt", "r", encoding="UTF-8") as f:
       print(f.readlines())
   
   with open("./file/word.txt", "r", encoding="utf-8") as f:
       fruits = []
       for index in fruits:
           fruits.append()
       print(fruits)
       print(f"Lemon这个单词在文件中出现了{fruits.count('Lemon')}次")
   
   names = ["zhagnsan","lisi","wangwu","zhaoliu"]
   with open("./file/io-demo.txt",'a',encoding="UTF-8") as f:
       f.write(str(names))
       f.flush()
   ~~~

4. 关闭文件

   * `close()`：关闭文件

   * `with open`语法

     ~~~python
     with open("./file/io-demo.txt", "r", encoding="UTF-8") as f:
         print(f.readlines())
     # 在with open语句块中对文件进行操作，可以在操作完成后自动关闭文件，避免遗忘关闭文件造成资源持续占用
     ~~~

### with语法

在Python中，`with`语句是一种用于简化资源管理的语法，核心作用是封装 `try...except...finally` 的常见用法。它确保在代码块执行完毕后，资源能够正确地清理或释放，常用于处理文件操作、网络连接等需要显式释放的资源。`with`语句结合了上下文管理器（context manager），可以让你不需要显式地调用资源的清理方法（如关闭文件）。

1. 基本语法

   ~~~python
   # 官方语法格式
   with_stmt ::=  "with" with_item ("," with_item)* ":" suite
   with_item ::=  expression ["as" target]
   
   with expression as variable:
       # 使用 variable 进行操作
       pass
   # 在这里，variable 会被自动清理或关闭
   
   # 多上下文
   with 上下文1 as var1, 上下文2 as var2:
       代码块
   # 等价于嵌套with
   with 上下文1 as var1:
       with 上下文2 as var2:
           代码块
   ~~~

2. 执行流程

   以单上下文管理器为例，`with` 语句的执行步骤严格遵循以下逻辑：

   * **计算上下文表达式**：执行 `with_item` 中的表达式（如 `open("file.txt")`），得到一个上下文管理器对象。
   * **预加载 `__exit__` 方法**：提前获取上下文管理器的 `__exit__()` 方法（确保后续即使报错也能调用）。
   * **调用 `__enter__` 方法**：执行上下文管理器的 `__enter__()`。
   * **绑定返回值（可选）**：若有 `as target`，则将 `__enter__()` 的返回值赋值给 `target`（若赋值过程报错，仍会执行后续 `__exit__()`）。
   * **执行代码块（suite）**：运行 `with` 缩进内的业务逻辑。
   * 调用 `__exit__` 方法：无论代码块正常结束还是因异常退出，都会执行`__exit__()`：
     - 无异常：`__exit__(None, None, None)`。
     - 有异常：`__exit__(异常类型, 异常值, 异常追踪信息)`。
   * 异常处理逻辑：
     - 若 `__exit__()` 返回 `True`：抑制异常，继续执行 `with` 之后的代码。
     - 若 `__exit__()` 返回 `False`（默认）：重新抛出异常，由外层代码处理。
   * **非异常退出**：若代码块通过 `return`/`break` 等退出，`__exit__()` 的返回值会被忽略，正常执行后续逻辑。

3. 文件操作

   `with`语句在操作完成后自动关闭文件，避免手动调用`file.close()`：

   ~~~python
   # 经典写法
   file = None
   try:
       file = open("test.txt", "r", encoding="utf-8")
       content = file.read()
       print(content)
   finally:
       if file:
           file.close()  # 必须手动关闭文件
   
   
   # with写法
   with open('example.txt', 'r') as file:
       content = file.read()
       print(content)
   # 文件在这里自动关闭
   ~~~

4. 数据库连接

   `with`语句也可以用于数据库连接，确保在使用完毕后连接被自动关闭：

   ~~~python
   import sqlite3
   
   with sqlite3.connect('example.db') as conn:
       cursor = conn.cursor()
       cursor.execute('SELECT * FROM my_table')
       rows = cursor.fetchall()
       for row in rows:
           print(row)
   # 连接在这里自动关闭
   ~~~

5. 锁机制（线程安全）

   使用 `threading.Lock` 时，`with` 自动获取和释放锁：

   ~~~python
   import threading
   
   lock = threading.Lock()
   
   def task():
       with lock:  # 自动调用 lock.acquire()
           print("线程安全的操作")
       # 自动调用 lock.release()（即使代码块报错）
   
   threading.Thread(target=task).start()
   ~~~

6. 自定义上下文管理器

   要自定义一个上下文管理器，你需要定义一个类并实现`__enter__`和`__exit__`方法：

   ~~~python
   class MyContextManager:
       def __enter__(self):
           print('Entering the context')
           # 返回资源对象
           return self
   
       def __exit__(self, exc_type, exc_value, traceback):
           print('Exiting the context')
           # 清理工作
           pass
   
   # 使用自定义上下文管理器
   with MyContextManager() as manager:
       print('Inside the context')
   # 上下文管理器在这里自动执行清理
   ~~~

   可以使用`contextlib`模块中的`contextmanager`装饰器来简化上下文管理器的创建：

   ~~~python
   from contextlib import contextmanager
   
   @contextmanager
   def my_context_manager():
       print('Entering the context')
       try:
           yield
       finally:
           print('Exiting the context')
   
   # 使用简化的上下文管理器
   with my_context_manager():
       print('Inside the context')
   ~~~

   基本原理：装饰器将生成器拆分为两部分：`yield` 前的代码对应 `__enter__`，`yield` 后的代码对应 `__exit__`；`yield` 的返回值会被 `as` 绑定。

### pandas读写文件

### 读取mysql数据

1. 安装pymysql库（可以使用pip命令）

2. 获取连接对象、获取cursor对象，执行slq语句

   ~~~python
   from pymysql import Connection
   
   con = Connection(
       # autocommit=True,
       host="localhost",
       port=3306,
       user="root",
       password="4112"
   )
   
   # print information of this connection
   print(con.get_server_info())
   
   # select database
   con.select_db("demo")
   
   cursor = con.cursor()
   
   # execute not query sql
   # cursor.execute("create table demo_python(id BIGINT,name VARCHAR(50),age TINYINT COMMENT '0表示女生，1表示男生')")
   
   # insert data
   cursor.execute("insert into demo_python(name,age) values('lisi',30)")
   # 对于数据更改需要手动提交，或者在获取连接对象时设置autocommit
   con.commit()
   
   # query data
   cursor.execute("select * from demo_python")
   
   result: tuple = cursor.fetchall()
   for r in result:
       print(r)
   
   # close connection
   con.close()
   ~~~

### &lt;a id= 'json'&gt;操作json数据&lt;/a&gt;

~~~python
import json

data = [
    {
        "name": "zhangsan",
        "gender": "boy",
        "age": 47
    },
    {
        "name": "lisi",
        "gender": "boy",
        "age": 36
    },
    {
        "name": "xiaohong",
        "gender": "girl",
        "age": 23
    }
]

# 将python数据转换为json数据
json_data = json.dumps(data)
print(type(json_data))
print(json_data)


# 将json数据转化为python数据
python_data = json.loads(json_data)
print(type(python_data))
print(python_data)

~~~

### 序列化与反序列化

通过文件操作，我们可以将字符串写入到一个本地文件。但是，如果是一个对象(例如列表、字典、元组等)，就无法直接写入到一个文件里，需要对这个对象进行序列化，然后才能写入到文件里。
设计一套协议， 按照某种规则，把内存中的数据转换为字节序列，保存到文件，这就是序列化，反之，从文件的字节序列恢复到内存中，就是反序列化。总结一下就是**将对象转换为字节序列就是序列化，反之将字节序列转换为对象是发序列化**。
Python中提供了JSON这个模块用来实现数据的序列化和反序列化。

## 虚拟环境venv

参考：

* [venv --- 虚拟环境的创建 — Python 3.15.2 文档](https://docs.python.org/zh-cn/3/library/venv.html)

---

### 简介

1. 所有包都装在同一个地方

   执行 `pip install requests`，默认会装到 Python 的全局 `site-packages` 目录里。机器上所有项目共用这一个目录。

   于是出现下面的连锁反应：

   **（1）版本冲突，而且只能有一个胜出**

   ```
   项目 A 需要 requests 2.25（老代码，依赖旧 API）
   项目 B 需要 requests 2.31（要用新特性）
   ```

   全局只有一个位置，装了 2.31，A 就跑不起来；降回 2.25，B 又坏了。这就是常说的 **依赖地狱（dependency hell）**。而多个库之间的传递依赖冲突更复杂：A 要 `numpy<1.24`，B 要 `numpy>=1.24`，几乎无解。

   **（2）污染系统环境，升级像拆弹**

   如果直接修改系统 Python 环境里的包，万一哪天要升级某个包，或者某个包升级后把系统里的工具弄坏了（Linux 上尤其常见，很多系统工具依赖 Python），修复成本很高。

   **（3）环境无法还原**

   半年后你换电脑、或者同事要复现你的实验结果，你根本说不清“当时到底装了哪些包的哪些版本”。

2. 解决思路

   **既然全局只能有一份，那就给每个项目单独一份。**

   这就是虚拟环境的核心思想：给项目准备一个**独立、可丢弃、互不干扰的 Python 包目录**。项目 A 用它的，项目 B 用自己的，谁也不影响谁，也不影响系统。

---

### 理解

按 [Python 官方文档](https://docs.python.org/zh-cn/3/library/venv.html) 的定义，venv 创建的是“轻量的虚拟环境”，**每个环境拥有自己独立的 `site` 目录，用来安装包**。它建立在已有的 Python 安装之上，这个已有安装被称为**“基础”Python（base Python）**，默认与基础环境隔离。

| 组成                       | 说明                                                         |
| -------------------------- | ------------------------------------------------------------ |
| 独立的 `site-packages`     | 你 pip 安装的包只进这里，不进全局                            |
| 独立（或指向基础）的解释器 | 有一个 `python.exe` / `python` 入口                          |
| `pyvenv.cfg`               | 一个小配置文件，记录基础 Python 的位置                       |
| 独立的可执行脚本目录       | `Scripts/`（Windows）或 `bin/`，安装的命令行工具也隔离（比如 `pip`、`flask`） |

但是需要注意，“隔离”的边界

- ✅ **隔离的**：第三方包（`site-packages` 里的东西），以及由包提供的命令行程序。
- ❌ **不隔离的**：标准库。所有 venv 共用基础 Python 的标准库，这就是“轻量”的含义：不用复制一整套 Python。
- ❌ **不隔离的**：Python 版本。**venv 不能换 Python 版本**，你用什么版本的 Python 去创建，就是什么版本。要换版本得先装对应的 Python 解释器。

如果把 Python 本体比作 **JDK**，那么 venv 就像**给每个 Maven/Gradle 项目准备一个独立的 `~/.m2` 依赖仓库**：编译器和 JDK 共用，依赖各自独立，互不污染。换项目时切换一下指向，就相当于激活环境。

~~~
┌──────────── 基础 Python（系统安装，只此一份）───────────—┐
│  标准库（所有环境共享）                                 │
└───────────────┬──────────────────┬──────────────────┘
                │                  │
        ┌───────▼───────┐  ┌───────▼───────┐
        │  项目A/.venv  │  │  项目B/.venv  │
        │ requests 2.25 │  │ requests 2.31 │
        │ 独立的 site-   │  │ 独立的 site-   │
        │ packages      │  │ packages      │
        └───────────────┘  └───────────────┘
~~~

### 使用

官方文档特意写了三点最佳实践，建议记住，能避掉很多错误操作：

1. **不应提交到 Git** —— 要写进 `.gitignore`。
2. **是可丢弃的** —— 坏了直接删掉重建，不要试图修复，也不要往里放项目代码。
3. **不可移动、不可复制** —— 环境目录里写死了绝对路径，换路径就无效，应当在目标位置重新创建。

#### 创建

```bash
# 进入项目根目录
cd D:\workspace\my-project

# 创建（推荐命名为 .venv）
python -m venv .venv
```

说明：
- `python -m venv` 是**通过模块方式调用**，比直接敲 `venv` 更可靠（不会被 PATH 里同名程序干扰）。
- 目标目录不存在会自动创建。
- 想指定解释器版本，就用那个版本的 Python 来执行，例如 `py -3.11 -m venv .venv`（Windows 的 py 启动器）。
- 常用参数：`--upgrade-deps`（顺便把 pip 升到最新）、`--system-site-packages`（允许看到全局包，一般不要）。

#### 激活

**Windows CMD：**
```
.venv\Scripts\activate.bat
```

**Windows PowerShell：**
```
.venv\Scripts\Activate.ps1
```

**Git Bash / Linux / macOS：**
```
source .venv/bin/activate
```

激活成功的标志：命令行提示符前面多出 `(.venv)`。

> **PowerShell 报错的常见解法**：如果提示 "无法加载文件 ... Activate.ps1，因为在此系统上禁止运行脚本"，执行一次下面这条，然后重开终端：
>
> ```powershell
> Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
> ```
> 这是 Windows 默认执行策略拦截了脚本，属于环境配置问题，与 venv 本身无关。

不要只看提示符，要验证：

```bash
# Windows
where python
python -c "import sys; print(sys.prefix)"

# Linux / macOS
which python
python -c "import sys; print(sys.prefix)"
```

`sys.prefix` 指向 `.venv` 目录，就说明生效了。如果还是指向全局路径，说明激活没成功，或者终端没刷新。

#### 安装依赖

```bash
python -m pip install requests
python -m pip list
```

建议用 `python -m pip` 而不是裸 `pip`。原因是 `pip` 可能在 PATH 里指向另一个 Python 的 pip，装到别处去了。`python -m pip` 永远用当前解释器对应的 pip，是更稳妥的写法。

#### 导出与还原依赖

```bash
# 导出当前环境的精确版本
python -m pip freeze > requirements.txt

# 别人（或新机器）还原
python -m pip install -r requirements.txt
```

`requirements.txt` 是**要提交到 Git 的**，`.venv/` 是**不提交的**。

#### 退出与删除

```bash
deactivate          # 退出环境
```

删除就是直接删目录：`rm -rf .venv` 或 Windows 下 `rmdir /s .venv`。重建只要再跑一次 `python -m venv .venv`。

#### 完整工作流（一次跑通）

```bash
cd D:\workspace\my-project
python -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
python -m pip install requests flask
python -m pip freeze > requirements.txt
# ... 开发 ...
deactivate
```

再补一个 `.gitignore`：

```
.venv/
__pycache__/
*.pyc
```

#### IDE 集成

- **VS Code**：`Ctrl+Shift+P` → "Python: Select Interpreter" → 选 `.venv\Scripts\python.exe`。
- **PyCharm**：Settings → Project → Python Interpreter → Add → Existing → 指向 `.venv\Scripts\python.exe`。
- **Jupyter**：如果想在 notebook 里用这个环境，先 `pip install ipykernel`，再 `python -m ipykernel install --user --name my-project`。

---

#### 常见误区对照表

| 误区                         | 正确做法                                                     |
| ---------------------------- | ------------------------------------------------------------ |
| 提交 `.venv` 到 Git          | 写进 `.gitignore`，只提交 `requirements.txt`                 |
| 把 venv 目录拷到另一台机器用 | 在新机器上重建；venv 里写死了绝对路径                        |
| 把项目代码放进 `.venv` 里    | `.venv` 只放依赖，代码在外面                                 |
| 环境出问题后尝试修依赖       | 直接删了重建，几秒钟的事                                     |
| 只靠提示符判断是否激活       | 用 `sys.prefix` 验证                                         |
| 用裸 `pip`                   | 用 `python -m pip` 或用裸 `venv` 创建后激活；最稳的是 `python -m pip` |

#### 关于 uv（如果在意速度）

`venv + pip` 的短板是**装包慢**。现在很多人改用 [uv](https://docs.astral.sh/uv/)，它是 Rust 写的，兼容 venv 的工作方式但速度快一个数量级，还能管理 Python 版本、生成 `uv.lock` 锁文件，且对 Docker 友好。

给你的建议是：**先把 venv 的原理和基本命令吃透**，这是所有 Python 环境工具的底层模型（Pipenv、Poetry 都是基于 venv 建的）。等工作里确实被安装速度绊住了，再迁到 uv，迁移成本很低。

#### 与 conda 的关系

重点说清两者的定位差异——**它们不是替代关系，是不同层次的工具**：

| 维度               | venv                           | conda                                    |
| ------------------ | ------------------------------ | ---------------------------------------- |
| 是否需要安装       | 否，Python 3.3+ 自带           | 需要装 Miniconda/Anaconda                |
| 管理 Python 版本   | ❌ 不能                         | ✅ 能，每个环境独立安装                   |
| 管理非 Python 依赖 | ❌ 不能                         | ✅ 能装 C 库、CUDA、MKL、R 等             |
| 包来源             | PyPI（pip）                    | conda 频道（conda-forge 等），也可用 pip |
| 环境位置           | 项目目录内 `.venv`             | 集中目录（`envs/<name>`），按名字激活    |
| 依赖文件           | `requirements.txt`             | `environment.yml`                        |
| 典型场景           | Web 后端、脚本、纯 Python 工具 | 数据科学、深度学习、需要编好的二进制包   |
| 磁盘占用           | 很小（约几十 MB）              | 较大（几百 MB 起）                       |
| 环境创建速度       | 极快                           | 中等                                     |

**实用选择规则：**

- 纯 Python 项目、Web 服务、CLI 工具、自动化脚本 → **venv**
- 涉及 PyTorch、CUDA、NumPy/SciPy 编译库、需要切换 Python 版本 → **conda**
- 两者可以共存：一个项目用 venv，另一个用 conda，互不影响。

**特别提醒**：在 conda 环境里创建 venv 会得到一个"套娃"环境，容易出问题。原则是**一个项目只选一种**，不要在 conda 环境里再 `python -m venv`。

激活环境只是把 `.venv/Scripts` 加到 PATH 前面。如果你用命令行工具、IDE、Docker、定时任务，很多是不会自动“激活”的，这时要显式指定解释器路径，例如：

```bash
D:\workspace\my-project\.venv\Scripts\python.exe app.py
```

Docker 里则直接：

```dockerfile
FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
CMD ["python", "app.py"]
```

注意：**Docker 镜像本身就是隔离的，容器里通常不需要再建 venv**，直接装到镜像的全局环境才是正确做法。

## 多线程

### 基本概念

1. 进程
2. 线程
3. 并发和并行

### threading模块

```python
import threading as th


def target1():
    for i in range(0, 5000):
        print(f"第{i}次执行target1")


def target2():
    for i in range(0, 50000):
        print(f"第{i}次执行target2")


if __name__ == '__main__':
    threading_target1 = th.Thread(
        group=None,  # 暂时无用，未来功能的预留参数
        target=target1(),  # 执行目标的任务名
        args=None,  # 以元组的形式给执行任务传参
        kwargs=None,  # 以字典形式给执行任务传参
        name="target1",  # 线程名，一般不用设置
    )

    threading_target2 = th.Thread(
        group=None,  # 暂时无用，未来功能的预留参数
        target=target2(),  # 执行目标的任务名
        args=None,  # 以元组的形式给执行任务传参
        kwargs=None,  # 以字典形式给执行任务传参
        name="target2",  # 线程名，一般不用设置
    )

    # 启动线程
    threading_target1.start()
    threading_target2.start()
```

## 网络编程

网络调试助手小工具：https://github.com/nicedayzhu/netAssist

~~~python
"""
socket服务端
"""
import socket

socket_server = socket.socket()

# 绑定ip和端口号
socket_server.bind(("localhost",8081))

# 监听端口，listen中的整型参数表示接受的链接数量
socket_server.listen(1)

# 等待客户端连接,conn为连接对象，address为客户端地址信息，该方法为阻塞方法
conn,address = socket_server.accept()
print(f"address:{address}\nconn:{conn}")

while True:
    # 接受客户端消息
    # recv:接受的参数是缓冲区大小，一 般给1024即可
    # recv方法的返回值是一个字节数组也就是bytes对象，不是字符串，可以通过decode 方法通过UTF- 8编码将字节数组转换为字符串
    data = conn.recv(1024).decode("utf-8")
    print(f"data:{data}")

    # 响应请求消息
    message = input("请输入响应消息：").encode("utf-8")
    if message == 'exit':
        break
    conn.send(message)

# 关闭链接
conn.close()
# socket_server.close()
~~~

```python
"""
socket客户端
"""
import socket

socket_client = socket.socket()

# 连接到服务端
socket_client.connect(("localhost", 8081))

while True:
    # 发送消息
    msg = input("请输入要发送的消息：")
    if msg == 'exit':
        break
    socket_client.send(msg.encode("utf-8"))

    # 接收消息
    data = socket_client.recv(1024)
    print(f"接收到消息：{data.decode('utf-8')}")

socket_client.close()
```

## 正则表达式

正则表达式，又称规则表达式( Regular Expression),是使用单个字符串来描述、匹配某个句法规则的字符串，常被用来检索、替换那些符合某个模式(规则)的文本。
比如通过正则规则: (^[\w-]+(\.[\w-]+)*@[\w-]+(\.[\w-]+)+$)即可验证一个字符串是否是符合条件的电子邮箱地址。只需要配置好正则规则,即可匹配任意邮箱。但如果不使用正则,使用if else来对字符串做判断就非常困难了。

### 基本方法

Python正则表达式,使用re模块,并基于re模块中三个基础方法来做正则匹配。

* re.match(匹配规则，被匹配字符串)：从被匹配字符串开头进行匹配，匹配成功返回匹配对象(包含匹配的信息),匹配不成功返回空。
* re.search(匹配规则，被匹配字符串)：搜索整个字符串，找出匹配的。从前向后,找到第一个后， 就停止,不会继续向后中
* re.findall(匹配规则，被匹配字符串)：匹配整个字符串,找出全部匹配项

### 元字符匹配

单字符匹配规则：

| 字符 | 功能                     | 举例                                              |
| ---- | ------------------------ | ------------------------------------------------- |
| .    | 匹配任意单个字符         | a.c 可匹配 "abc"                                  |
| []   | 字符集                   | [aeiou] 可匹配任意一个元音字母                    |
| [^]  | 排除字符集               | [^aeiou] 可匹配非元音字母                         |
| \d   | 数字字符                 | \d 可匹配 "1"                                     |
| \D   | 非数字字符               | \D 可匹配字母                                     |
| \w   | 字母、数字、下划线字符   | \w 可匹配字母、数字或下划线字符                   |
| \W   | 非字母、数字、下划线字符 | \W 可匹配空格、标点符号等非字母、数字和下划线字符 |
| \s   | 空白字符                 | \s 可匹配空格、tab键                              |
| \S   | 非空白字符               | \S 可匹配除空格外的字符                           |

数量匹配规则：

| 字符  | 功能                     | 举例                             |
| ----- | ------------------------ | -------------------------------- |
| *     | 匹配前一个字符零次或多次 | a*b 可匹配 "b"、"ab"、"aab"等    |
| +     | 匹配前一个字符一次或多次 | a+b 可匹配 "ab"、"aab" 等        |
| ?     | 匹配前一个字符零次或一次 | colou?r 可匹配 "color"、"colour" |
| {n}   | 匹配前一个字符恰好 n 次  | a{3} 可匹配 "aaa"                |
| {n,}  | 匹配前一个字符至少 n 次  | a{2,} 可匹配 "aa"、"aaa" 等      |
| {n,m} | 匹配前一个字符 n 到 m 次 | a{1,3} 可匹配 "a"、"aa"、"aaa"   |

边界匹配规则：

| 字符 | 功能             | 举例                                           |
| ---- | ---------------- | ---------------------------------------------- |
| ^    | 匹配字符串的开始 | ^Hello 可匹配 "Hello, World!"                  |
| $    | 匹配字符串的结束 | World!$ 可匹配 "Hello, World!"                 |
| \b   | 匹配单词边界     | \bcat\b 只匹配 "cat"，不匹配 "catch" 或 "scat" |
| \B   | 匹配非单词边界   | \Bcat\B 只匹配 "catch" 或 "scat"，不匹配 "cat" |

分组匹配规则：

| 字符    | 功能                       | 举例                                           |
| ------- | -------------------------- | ---------------------------------------------- |
| (...)   | 创建捕获组                 | (ab)+ 可匹配 "ab"、"abab"、"ababab" 等         |
| \|      | 分支结构，选择多个模式之一 | cat\|dog 可匹配 "cat" 或 "dog"                 |
| \N      | 反向引用前面的捕获组       | (\d{2})-\1 可匹配 "11-11"、"22-22" 等          |
| (?:...) | 创建非捕获组               | (?:ab)+ 只匹配 "abab"、"ababab" 等，不进行捕获 |

## 测试

Python标准库中模块unittest提供了代码测试工具。

~~~python
# demo_test.py
def get_full_name(first_name: str, last_name: str) -> str:
    """
    This function returns the full name of the person.
    """
    full_name = f"{first_name} {last_name}"
    return full_name.title()
# ==============================================

from demo_test import get_full_name
import unittest


class NameTestCase(unittest.TestCase):
    def test_first_last_name(self):
        """
        测试函数get_full_name()
        :return:
        """
        full_name = get_full_name('janis', 'joplin')
        self.assertEqual(full_name, 'Janis Joplin')

~~~

## 常用IDE

参考：https://mp.weixin.qq.com/s/W2y-1bT2dssbDX1TF7ObsA

# 网络爬虫

- **[Scrapy](https://scrapy.org/)**（Python爬虫框架）：
  - 支持定时任务、反爬处理（User-Agent轮换、IP代理），可编写爬虫脚本抓取招聘平台数据。
  - 示例：抓取拉勾网、BOSS直聘等平台的岗位信息（需注意平台反爬政策）。
- **[Apache Nutch](https://nutch.apache.org/)**（分布式爬虫）：
  - 适合大规模数据抓取，但配置复杂。
- **[Huginn](https://github.com/huginn/huginn)**（自动化工作流工具）：
  - 提供可视化配置，支持定时抓取网页数据并触发后续动作（如匹配后推送）。

# 自动化

## 办公自动化

### &lt;a id= 'excel'&gt;Excel&lt;/a&gt;

参考：

* [openpyxl](https://openpyxl.readthedocs.io/en/stable/#)
* [Openpyxl的基本概念、用途、安装和导入的不同方式](https://blog.csdn.net/m0_64359306/article/details/132160225)

1. excel基本概念

   * 工作簿：一个`.xlsx`文件就是一个工作簿
   * 工作表
   * 单元格

2. 安装第三方库`openpyexl`

   ~~~python
   # 校验是否安装对应的第三方库，若报错说明没有安装，可使用pip install openpyxl进行安装
   import openpyxl
   ~~~

3. 使用python操作excel

## 运维自动化

## 自动化测试

# Web开发

参考：https://mp.weixin.qq.com/s/ZvoKZdVNC82CRQxXDWYjlw

### Django

文档：https://flask.palletsprojects

# 数据分析

> 主要包含数据获取、处理、存储、和可视化等内容。
>
> 常用相关第三方库：Matplotlib、Numpy、Pandas

具体参考：[数据分析](./数据分析.md)

# 游戏开发

## &lt;a id= 'pygame'&gt;`Pygame`小游戏&lt;/a&gt;

1. 使用`pip`安装`pygame`

   ~~~shell
   pip install pygame
   ~~~

2. 编制开发计划

   * 明确开发目标
   * 明确开发时间

3. 分阶段开发

   * 明确阶段目标
   * 每阶段开发前对现有代码进行研究，确定是否需要重构
   * 更新开发计划

## 图形绘制

# 人工智能

具体参考：[AI](./AI.md)

# 常用库

1. 机器学习&数据分析
   * Numpy
   * Pandas
   * Matplotlib
   * Scipy
   * Seaborn
   * PyTorch
   * Keras
   * Scikit-Learn
   * TensorFlow
   * Theano
2. Web开发
   * Django
   * Flask
   * Bottle
   * CherryPy
   * Pyramid
   * Web2Py
   * TurboGears
   * Dash
   * Falcon
3. 自动化测试
   * Pyunit
   * Behave
   * Splinter
   * Robot
   * Pytest
4. 图像处理
   * OpenCV
   * Mahotas
   * Pgmagick
   * SimplelTk
   * Sclkit-Image
5. 游戏开发
   * Panda3D
   * PyGame
   * PyOpenGL
   * PyGlet
   * Arcade
6. 网页抓取
   * lxml
   * Requests
   * Selenium
   * Scrapy
   * BeautifulSoup4

## json

> 具体参考：[操作json数据](#json)

## urllib

> 具体参考：[数据分析-网络爬虫](./大数据&数据分析.md)

## requests

1. 简介：一个用于发送 HTTP 请求的流行库。它使得发送 GET、POST、DELETE 等类型的请求变得简单，并可以处理返回的响应内容。

2. `urllib`&`requests`

   | 特点             | `urllib`                                                     | `requests`                                                 |
   | ---------------- | ------------------------------------------------------------ | ---------------------------------------------------------- |
   | **库类型**       | Python标准库的一部分，默认包含在Python中                     | 第三方库，需要通过`pip`安装                                |
   | **API设计**      | 功能模块化，API较为复杂，需要组合多个模块                    | API简洁直观，更易于使用和理解                              |
   | **功能和易用性** | 功能较为基础，处理简单HTTP请求较为直观，但复杂场景需要更多代码 | 功能丰富，提供更多高级功能和更好的错误处理，通常更易于使用 |
   | **安装和依赖**   | 无需安装，随Python自带                                       | 需要通过`pip`安装，并且需要管理外部依赖                    |
   | **会话管理**     | 不支持自动会话管理                                           | 支持会话管理（`requests.Session`）                         |
   | **JSON处理**     | 需要手动解析JSON                                             | 自动解析JSON（通过`response.json()`）                      |
   | **错误处理**     | 错误处理较为基础，需手动处理                                 | 提供更好的错误处理机制                                     |
   | **编码处理**     | 需要手动处理编码和解码                                       | 自动处理编码和解码                                         |
   | **Cookie处理**   | 需要手动处理Cookie                                           | 支持自动处理Cookie                                         |

## pyecharts

Echarts是个由百度开源的数据可视化，凭借着良好的交互性,精巧的图表设计，得到了众多开发者的认可。而Python是门富有表达力的语言，很适合用于数据处理。当数据分析遇上数据可视化时pyecharts诞生了。

官网：https://pyecharts.org/#/

pycharts 中有很多配置项，常用的有两类；

* 全局配置项：全局配置项可以通过set_global_opts方法来进行配置，

  ![image-20230813184517144](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202308131845504.png)

* 系列配置项

折线图示例：

~~~python
from pyecharts.charts import Line
from pyecharts.options import TitleOpts, LegendOpts, ToolboxOpts, VisualMapOpts
import json

with open("../file/美国.txt","r",encoding="UTF-8") as f:
    us_data = f.read()

with open("../file/日本.txt","r",encoding="UTF-8") as f:
    jp_data = f.read()

with open("../file/印度.txt","r",encoding="UTF-8") as f:
    yd_data = f.read()

us_data = us_data.replace("jsonp_1629344292311_69436(","")
us_data = us_data[:-2]

jp_data = jp_data.replace("jsonp_1629350871167_29498(","")
jp_data = jp_data[:-2]

yd_data = yd_data.replace("jsonp_1629350745930_63180(","")
yd_data = yd_data[:-2]

us_dict = json.loads(us_data)
jp_data = json.loads(jp_data)
yd_data = json.loads(yd_data)

us_trend_data = us_dict["data"][0]["trend"]
update_date = us_trend_data["updateDate"][:314]
us_list_data = us_trend_data["list"][:314]


# create object of line chart
line = Line()
# set X-axis data
line.add_xaxis(update_date)
# set Y-axis data
for item in us_list_data:
   line.add_yaxis(item["name"], item["data"])

"""
pycharts 中有很多配置项，常用的有两类；
* 全局配置项
* 系列配置项
全局配置项可以通过set_global_opts方法来进行配置，
"""
line.set_global_opts(
    title_opts=TitleOpts(title="GDP折线图", pos_left="left"),
    legend_opts=LegendOpts(is_show=True),
    toolbox_opts=ToolboxOpts(is_show=True),
    visualmap_opts=VisualMapOpts(is_show=True)
)

# render chart
line.render()
~~~

地图示例：

~~~python
from pyecharts.charts import Map
from pyecharts.options import TitleOpts

map = Map()
data = [
    ("北京市", 21540000),
    ("天津市", 15600000),
    ("河北省", 75560000),
    ("山西省", 37180000),
    ("内蒙古自治区", 25346000),
    ("辽宁省", 43686000),
    ("吉林省", 27125000),
    ("黑龙江省", 37793000),
    ("上海市", 24240000),
    ("江苏省", 80529000),
    ("浙江省", 63994000),
    ("安徽省", 63252000),
    ("福建省", 40947000),
    ("江西省", 46481000),
    ("山东省", 104490000),
    ("河南省", 98238000),
    ("湖北省", 59599000),
    ("湖南省", 68987000),
    ("广东省", 126760000),
    ("广西壮族自治区", 54952000),
    ("海南省", 10066000),
    ("重庆市", 31015000),
    ("四川省", 83020000),
    ("贵州省", 39879000),
    ("云南省", 49980000),
    ("西藏自治区", 3340000),
    ("陕西省", 39443000),
    ("甘肃省", 26370000),
    ("青海省", 5922000),
    ("宁夏回族自治区", 10266000),
    ("新疆维吾尔自治区", 24232000),
    ("台湾", 23780000),
    ("香港特别行政区", 7392000),
    ("澳门特别行政区", 648000)
]

map.add("人口", data, "china")
map.set_global_opts(
    title_opts=TitleOpts(title="全国各省人口数量")
)

map.render()
~~~

## pyspark

### 简介

spark官网：https://spark.apache.org/

pyspark文档：https://spark.apache.org/docs/3.4.1/api/python/index.html

Apache Spark是用于大规模数据(large-scala data)处理的统- - (unified) 分析引擎。简单来说，Spark是一 款分布式的计算框架， 用于调度成百上千的服务器集群，计算TB、 PB乃至EB级别的海量数据。

Spark对Python语言的支持,重点体现在由Spark官方开发的Python语言第三方库PySpark之上。可以作为python库进行数据处理，同时也可以提交至spark集群进行分布式集群计算。

### 环境搭建

1. 安装：

   ~~~shell
   pip install pyspark -i https://mirrors.aliyun.com/pypi/simple
   ~~~

2. 构建执行环境入口对象

   想要使用PySpark库完成数据处理,首先需要构建一个执行环境入口对象：类SparkContex的类对象。

   ~~~python
   """
   构建pyspark的执行环境入口对象，SparkContext类对象
   """
   from pyspark import SparkConf,SparkContext
   
   # 创建SparkConf对象
   spark_conf = SparkConf()
   spark_conf.setMaster("local[*]")
   spark_conf.setAppName("demo_spark")
   
   # 创建SparkContext对象
   spark_context = SparkContext(conf=spark_conf)
   # 打印pyspark版本信息
   print(spark_context.version)
   
   # 停止pyspark程序
   spark_context.stop()
   ~~~

## Matplotlib

参考：

* https://matplotlib.org/
* https://mp.weixin.qq.com/s/oGjkiFEIk0PqbaKYrN6C4g

1. 简介：

   Matplotlib 是一个用于创建可视化图表的 Python 库。专门用于开发2d(3d)图表，提供了一种简单而灵活的方式来绘制各种类型的图表，包括线图、散点图、柱状图、饼图等等。可以用 Matplotlib 来探索数据、展示趋势、进行数据分析等。具有丰富的功能和灵活的设置选项，可以根据需要自定义图表的样式、颜色、标签等。它也可以与 NumPy、Pandas 等其他 Python 库结合使用，方便地处理和可视化数据。

2. 快速开始

   ~~~python
   import matplotlib.pyplot as plt
   
   %matplotlib inline
   
   plt.figure()
   plt.plot([0,1,2,3,4],[60,23,56,29,24])
   plt.show()
   ~~~

3. matplot图像结构

   ![image-20230827173423694](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202308271734802.png)

   * 容器层

     容器层主要由Canvas、Figure、 Axes组成。
     Canvas是位于最底层的系统层，在绘图的过程中充当画板的角色，即放置画布(Figure)的工具。Figure是Canvas上方的第一层，也是需要用户来操作的应用层的第一层，在绘图的过程中充当画布的角色。Axes是应用层的第二层，在绘图的过程中相当于画布上的绘图区的角色。

     * Figure:指整个图形(可以通过plt.figure0设置画布的大小和分辨率等)
     * Axes(坐 标系):数据的绘图区域
     * Axis(坐标轴): 坐标系中的一条轴，包含大小限制、刻度和刻度标签

     一个figure(画布)可以包含多个axes(坐标系/绘图区)， 但是一个axes只能属于一个figure。一个axes(坐标系/绘图区)可以包含多个axis(坐标轴)，包含两个即为2d坐标系，3个即为3d坐标系。

   * 辅助显示层

     辅助显示层为Axes(绘图区)内的除了根据数据绘制出的图像以外的内容，主要包括Axes外观(facecolor)、边框线(spines)、坐标轴(axis)、 坐标轴名称(axis label)、 坐标轴刻度(tick)、坐标轴刻度标签(tick label)、网格线(grid)、图例(legend)、 标题(itle)等内容 。
     该层的设置可使图像显示更加直观更加容易被用户理解，但又不会对图像产生实质的影响。

   * 图像层

     图像层指Axes内通过plot、scatter、 bar、 histogram等函数根据数据绘制出的图像。

## ta-lib

TA-Lib（Technical Analysis Library）是一个用于技术分析的开源库，提供了一系列常用的技术指标和图表模式的计算方法。广泛应用于金融市场的技术分析领域，为金融分析师和交易员提供了各种常用的技术指标计算方法和图表模式识别工具，用于辅助金融市场的技术分析和交易决策。

1. TA-Lib库主要用途：
   * 技术指标计算：TA-Lib提供了多种常见的技术指标计算方法，如移动平均线（Moving Average）、相对强弱指数（Relative Strength Index）、布林带（Bollinger Bands）等。这些指标可以帮助分析市场趋势、价格波动及超买超卖情况，从而辅助投资决策和交易策略的制定。
   * 图表模式识别：TA-Lib还包含了一些图表模式识别方法，如头肩顶形态（Head and Shoulders Pattern）、双顶/双底形态（Double Top/Bottom Pattern）等。这些模式识别方法可以帮助分析市场的趋势转折点和重要的价格形态。
   * 数据可视化：TA-Lib提供了一些函数和方法，可以方便地生成绘制技术指标和图表模式的图表，以便更直观地观察和分析数据。

## beautifulsoup4

1. 简介：一个用于解析 HTML 或 XML 文档的库，可以方便地从网页中提取数据。

~~~python
from bs4 import BeautifulSoup

# 创建 BeautifulSoup 对象
soup = BeautifulSoup(html_content, 'html.parser')

# 使用选择器提取数据
links = soup.select('a')  # 提取所有 <a> 元素

for link in links:
    print(link['href'])  # 获取链接的 href 属性值

~~~

## openpyxl

> 具体使用参考：[Excel](#excel)

官网：https://openpyxl.readthedocs.io/en/stable/#

1. 简介：一个用于操作 Excel 文件的库，可以读取、修改和创建 Excel 文件。

2. 快速使用

   ~~~python
   import openpyxl
   
   # 创建工作簿
   wb = openpyxl.Workbook()
   
   # 获取激活的工作表
   sheet = wb.active
   
   # 设置单元格的值
   sheet['A1'] = '序号'
   sheet['B1'] = 'URL地址'
   
   # 获取单元格的值
   print(sheet['A1'].value)
   
   # 保存工作簿
   wb.save('example.xlsx')
   
   ~~~

## Pygame

> 具体使用参考：[pygame](#pygame)

官网：https://www.pygame.org/news

1. 简介：一个开源的Python库，专门用于编写电子游戏。它基于SDL（Simple DirectMedia Layer）开发，提供了丰富的功能和工具，用于处理多媒体资源（如图像、声音）、处理输入（如键盘、鼠标）、以及在屏幕上绘制图形。

## Streamlit

官网：[Streamlit • A faster way to build and share data apps](https://streamlit.io/)

1. 简介：

   * 核心目标是 **“用最少的代码快速构建交互式 Web 应用”**，无需前端知识（HTML/CSS/JS），专注于数据科学、机器学习场景的原型开发与成果展示。
   * 比较
     * 与 Flask/Django：后两者是通用 Web 框架，需手动写路由、模板（前端代码），适合复杂 Web 应用；Streamlit 是专用数据应用框架，无需配置，专注快速原型；
     * 与 Dash（Plotly 旗下）：Dash 也能做数据应用，但语法更繁琐，Streamlit 代码更简洁，上手成本更低；
     * 与 Gradio：Gradio 更侧重机器学习模型的快速部署（比如生成模型 Demo），Streamlit 更侧重数据可视化和完整数据应用的搭建。

2. 典型场景

   * 快速搭建数据可视化仪表盘（比如展示销售数据、用户行为分析图表）；
   * 机器学习模型的交互式演示（比如上传图片让模型预测分类、调整模型参数看效果）；
   * 数据清洗 / 分析工具（比如让同事上传 CSV 文件，自动生成清洗后的结果和报告）；
   * 学术成果 / 项目原型展示（快速把实验代码变成可交互的 Demo，方便分享）。

3. 快速入门

   > 也可以执行`streamlit hello`获取快速示例demo。

   安装 Streamlit

   命令行执行（需提前安装 Python 和 pip/conda）：

   ```bash
   pip install streamlit  # pip 安装
   # 或 conda install -c conda-forge streamlit  # conda 安装
   ```

   写一个简单的 Web 应用

   新建文件 `app.py`，复制以下代码（功能：展示数据表格 + 交互式滑块筛选数据）：

   ```python
   import streamlit as st
   import pandas as pd
   
   # 1. 页面标题
   st.title("Streamlit 快速演示")
   
   # 2. 交互式组件：滑块（让用户选择数值）
   num_rows = st.slider("选择展示的数据行数", min_value=5, max_value=50, value=10)
   
   # 3. 数据处理（用 Pandas 生成示例数据）
   data = pd.DataFrame({
       "姓名": ["张三", "李四", "王五"] * 20,
       "年龄": [25, 32, 28] * 20,
       "分数": [85, 92, 78] * 20
   })
   
   # 4. 展示数据（自动渲染为表格）
   st.subheader(f"展示前 {num_rows} 行数据")
   st.dataframe(data.head(num_rows))
   
   # 5. 数据可视化（自动生成图表）
   st.subheader("分数分布直方图")
   st.bar_chart(data["分数"].value_counts())
   ```

   运行应用

   命令行进入 `app.py` 所在目录，执行：

   ```bash
   streamlit run app.py
   ```

   执行后会自动打开浏览器，显示一个交互式 Web 页面：可以拖动滑块调整展示行数，页面实时更新表格和图表，全程没有写任何前端代码！

4. 核心API

   | 功能               | 代码示例                                                     |
   | ------------------ | ------------------------------------------------------------ |
   | 页面标题 / 副标题  | `st.title("主标题")`、`st.subheader("副标题")`               |
   | 文本 / Markdown    | `st.text("普通文本")`、`st.markdown("**加粗文本**")`         |
   | 交互式组件         | 滑块：`st.slider("标题", min=1, max=100)`下拉框：`st.selectbox("选择", ["A", "B"])`文件上传：`uploaded_file = st.file_uploader("上传CSV")` |
   | 数据展示           | 表格：`st.dataframe(df)`（可交互）、`st.table(df)`（静态）   |
   | 可视化             | 折线图：`st.line_chart(df)`柱状图：`st.bar_chart(df)`Matplotlib 图表：`st.pyplot(plt)` |
   | 模型交互           | 输入框：`user_input = st.text_input("输入内容")`按钮：`if st.button("预测"): 执行模型预测` |
   | 侧边栏（收纳组件） | `with st.sidebar: st.slider("侧边栏滑块")`                   |

# 工具

IDE或编辑器工具

* VS Code
* Pycharm
* Jupyter

项目管理

参考：[从pip到uv：一口气梳理现代Python项目管理全流程！](https://www.bilibili.com/video/BV13WGHz8EEz?spm_id_from=333.788.videopod.sections&vd_source=fabefd3fabfadb9324761989b55c26ea)

* Anaconda
* Poetry
* UV
* PDM

## VS Code

1. 语法高亮
2. 自动补全
3. 代码执行
4. 调试器
5. 版本控制

## Pycharm

## Anaconda

参考资料：

* [Getting started with conda — conda 24.11.1.dev23 documentation](https://docs.conda.io/projects/conda/en/latest/user-guide/getting-started.html)
* https://zhuanlan.zhihu.com/p/32925500
* [最新Anaconda3的安装配置及使用教程（附图文）-CSDN博客](https://blog.csdn.net/qq_43674360/article/details/123396415)
* [15分钟彻底搞懂！Anaconda Miniconda conda-forge miniforge Mamba](https://www.bilibili.com/video/BV1Fm4ZzDEeY?spm_id_from=333.788.videopod.sections&vd_source=fabefd3fabfadb9324761989b55c26ea)

### conda环境

conda环境是一个被隔离的“Python世界”，有着特定版本的Python和一些安装好的包。Anaconda Prompt每行开头的base就是当前激活的conda环境的名称。conda环境是Anaconda的专业概念，但是虚拟环境是所有Python发行版的通用概念。相比之下conda环境更加强大，不仅可以管理多个版本的软件包，还可以管理不同版本间的Python解释器。

1. 常用命令

   ~~~shell
   # 创建虚拟环境
   conda create --name 环境名称
   # 创建指定版本环境
   conda create --name 环境名称 python=版本号
   # 激活环境
   conda activate 环境名称
   # 退出环境
   conda deactivate
   # 查看所有环境
   conda env list
   # 删除环境
   conda remove --name 环境名称 --all
   # 导出当前环境的依赖到yaml文件（别人可直接导入）
   conda env export > environment.yaml
   # 从yaml文件创建环境（复现依赖）
   conda env create -f environment.yaml
   
   
   # 查看当前环境已安装的所有包
   conda list
   # 查看指定环境已安装的所有包
   conda list -n 环境名称
   # 搜索conda仓库中可用的numpy版本
   conda search numpy
   # 安装指定版本包
   conda install 包名=版本号
   # 从特定渠道安装指定版本包
   conda install -c 渠道名称 包名=版本号
   # 未激活环境安装指定版本包
   conda install -n 环境名称 包名=版本号
   # 通过requestments.txt文件安装包
   conda install --file requirements.txt
   
   # 安装jupyter内核
   conda install ipykernel
   jupyter kernelspec list  # 查看所有内核
   jupyter kernelspec remove 你的环境名称  # 删除指定内核
   
   # 卸载当前环境的numpy
   conda remove numpy
   
   # 卸载时同时删除依赖它的包（谨慎）
   conda remove numpy --force
   
   # 清理缓存
   conda clean -p  # 清理未使用的包（推荐）
   conda clean -t  # 清理.tar.bz2格式的包缓存
   conda clean -all  # 清理所有缓存（包括包和索引）
   
   # 查看所有镜像源
   conda config --show channels
   
   # 移除现有镜像源
   conda config --remove channels https://mirrors.ustc.edu.cn/anaconda/cloud/conda-forge/
   
   # 添加清华镜像源
   conda config --add channels https://mirrors.tuna.tsinghua.edu.cn/anaconda/cloud/conda-forge/
   conda config --add channels https://mirrors.tuna.tsinghua.edu.cn/anaconda/pkgs/main/
   conda config --add channels https://mirrors.tuna.tsinghua.edu.cn/anaconda/pkgs/free/
   
   # 设置搜索时显示通道地址
   conda config --set show_channel_urls yes
   
   # 恢复默认源
   conda config --remove-key channels
      
   # 临时使用清华conda-forge源安装某个包
   conda install -c https://mirrors.tuna.tsinghua.edu.cn/anaconda/cloud/conda-forge/ 包名
   
   # 也可以同时指定多个临时源（优先级从左到右）
   conda install -c 源地址1 -c 源地址2 包名
   ~~~

## Poetry

## UV

官网：https://docs.astral.sh/uv

## PDM

## Jupyter

官网：http://jupyter.org/

### Jupyter NoteBook

文档地址：https://jupyter-notebook.readthedocs.io/en/latest/

使用参考：https://blog.csdn.net/Bocker_Will/article/details/122828050

插件推荐：

* https://blog.csdn.net/weixin_43373042/article/details/122757680?spm=1001.2101.3001.6650.18&utm_medium=distribute.pc_relevant.none-task-blog-2%7Edefault%7EBlogCommendFromBaidu%7ERate-18-122757680-blog-109736618.pc_relevant_paycolumn_v3&depth_1-utm_source=distribute.pc_relevant.none-task-blog-2%7Edefault%7EBlogCommendFromBaidu%7ERate-18-122757680-blog-109736618.pc_relevant_paycolumn_v3&utm_relevant_index=23
* https://blog.csdn.net/qq_41554005/article/details/109736988

#### 简介及安装

1. 简介

   Jupyter Notebook 是一个交互式的开发环境，可用于创建和共享代码、文档、数据可视化，并支持超过40种编程语言。总的来说，jupyter notebook是一款程序员和科学工作者的编程/文档/笔记工具。

2. 安装方式

   * pip命令
   * acanconda安装

#### 启动及配置

#### 基本概念

1. 单元格
2. 单元格模式：编辑模式和命令模式

#### 快捷键

命令模式下快捷键：

| 快捷键       | 描述                         |
| ------------ | ---------------------------- |
| Enter        | 进入编辑模式                 |
| Esc          | 退出编辑模式，进入命令模式   |
| A            | 在当前单元格之前插入新单元格 |
| B            | 在当前单元格之后插入新单元格 |
| X            | 剪切选中的单元格             |
| C            | 复制选中的单元格             |
| V            | 粘贴剪切/复制的单元格        |
| D,D          | 删除选中的单元格             |
| Z            | 撤销删除的单元格             |
| Shift + Up   | 选择上方的单元格             |
| Shift + Down | 选择下方的单元格             |
| Shift + M    | 合并选中的多个单元格         |
| S            | 保存 Notebook                |
| H            | 显示快捷键帮助信息           |

编辑模式下快捷键：

| 快捷键           | 描述                                 |
| ---------------- | ------------------------------------ |
| Shift + Enter    | 运行当前单元格，并移到下一个单元格   |
| Ctrl + Enter     | 运行当前单元格                       |
| Alt + Enter      | 运行当前单元格，并在下方插入新单元格 |
| Ctrl + S         | 保存 Notebook                        |
| Tab              | 代码补全                             |
| Shift + Tab      | 显示函数参数和文档字符串的帮助信息   |
| Ctrl + ]         | 缩进当前行或选中的代码块             |
| Ctrl + [         | 取消缩进当前行或选中的代码块         |
| Ctrl + /         | 注释/取消注释当前行或选中的代码块    |
| Ctrl + D         | 删除光标所在行                       |
| Ctrl + Z         | 撤销最后的操作                       |
| Ctrl + Shift + - | 分割单元格                           |
| Shift + M        | 合并选中的多个单元格                 |

#### 魔法函数

参考资料：https://blog.csdn.net/qq_41554005/article/details/109736618

1. `%load`：用来加载外部脚本或文件中的代码
2. `%run`：直接执行脚本
3. `%pwd`：获取当前所在位置的**绝对路径**

#### 云上Jupyter Notebook

1. Binder
2. Kaggle Notebook
3. Google Colab

# 路线&资源

书籍：

* 《Excel+Python：飞速搞定数据分析与处理》
* [利用 Python 进行数据分析 · 第 2 版 · 利用 Python 进行数据分析 · 第 2 版](https://wizardforcel.gitbooks.io/pyda-2e/content/)

文章：

GitHub:

- [Python 面试题精选](https://github.com/taizilongxu/interview_python)：涵盖 Python 基础、算法、设计模式等高频面试题，含详细解析。
- [系统设计入门](https://github.com/donnemartin/system-design-primer)：英文项目，但包含中文翻译，适合中高级开发者准备系统设计面试。
- [Python 设计模式](https://github.com/faif/python-patterns)：用 Python 实现经典设计模式，代码简洁易懂。

路线：

* [Python 工程师进阶 技术图谱](https://developer.aliyun.com/graph/python)
* 数据分析路线
  * Excel：