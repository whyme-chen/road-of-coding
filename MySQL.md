---
title: MySQL
category:
  - 框架与中间件
tag:
  - 框架中间件
  - MySQL
---

# MySQL 

参考链接：

* https://blog.csdn.net/fannyoona/article/details/105565198
* https://www.bilibili.com/video/BV1Kr4y1i7ru/?spm_id_from=333.999.0.0&vd_source=fabefd3fabfadb9324761989b55c26ea

## 概述

1. 基本概念

   ![image-20220929184318530](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202209291843086.png)

   * 数据库：保存有组织的数据的容器
   * 表：某种特定类型数据的结构化清单

   * 列：表中的一个字段，所有的表都是由一个或多个列组合而成。
   * 数据类型：每个列都有相应的数据类型来限制该列中存储的数据
   * 行：表中的一个记录。

   * 主键：一列（或一组列），其值可以唯一标识表中每一行。主键应该满足如下条件：

     * 任意两行都不具有相同的主键值
     * 每一行都必须具有一个主键值（主键值列不允许NULL值）
     * 主键列中的值不允许修改或更新
     * 主键值不能重复（如果某行从表中删除，它的主键不能赋给以后的新行）

2. 目前主流的数据库管理系统

   * Oracle
   * MySQL
   * SQL Server
   * DB2
   * MongDB

3. mysql的安装及启动

   * 版本
   * 安装
   * 启动
   * 连接

4. 数据模型

   * 二维表
   
5. 启动项与系统变量

6. 字符集与排序规则

## SQL语法

1. 简介：SQL是结构化查询语言（Structured Query Language）的缩写。SQL是一种**专门用来与数据库沟通的语言**。

2. 通用语法

   ![image-20220929185932212](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202209291859003.png)

3. SQL语句的分类

   ![image-20220929190026906](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202209291900741.png)

4. mysql数据类型

   * 数值类型

     ![image-20220929192216973](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202209291922020.png)

   * 字符串类型

     ![image-20220929192405663](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202209291936879.png) 

   * 日期类型

     ![image-20220929193610041](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202209291936189.png)

5. 图形化界面客户端

   * sqlyog
   * Navicat
   * DataGrip
   
6. SQL执行流程

### DDL

1. 数据库操作

   ![image-20220929190845682](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202209291909371.png)

2. 表操作

   ![image-20220929191028497](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202209291910688.png)

   ![image-20220929191929527](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202209291919876.png)

   ![image-20220929195033414](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202209291950632.png)

   ![image-20220929195114357](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202209291951052.png)

   ![image-20220929195213082](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202209291952213.png)

   ![image-20220929195324785](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202209291953147.png)

3. 小结：

   ![image-20220929195550259](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202209291955107.png)

### DML

1. 添加数据（insert）

   ![image-20220930183201553](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202209301832066.png)

2. 修改数据（update）

   ![image-20220930184320840](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202209301843301.png)

3. 删除数据（delete）

   ![image-20220930184520139](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202209301845289.png)

### DQL

1. 基础查询

   ![image-20220930184903204](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202209301849223.png)

   ![image-20220930185018702](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202209301850330.png)

2. 条件查询

   ![image-20220930185806321](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202209301858782.png)

3. 聚合函数

   ![image-20220930190708198](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202209301907635.png)

4. 分组查询

   ![image-20220930191026093](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202209301910187.png)

5. 排序查询

   ![image-20220930191553376](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202209301915129.png)

   * 使用子句order by对检索出的数据进行排序。

     ~~~sql
     SELECT 列名 FROM 表名 ORDER BY 列名;
     ~~~

     注意：在指定一条order by子句时，应该保证它是select语句中的最后一条子句。否则，会出现错误。

   * 按多个列排序

     ~~~sql
     SELECT 列名 FROM 表名 ORDER BY 列名1,列名2,...;
     ~~~

   * 按列位置排序

   * 指定排序顺序：使用关键字DESC来实现指定降序排序。 

     ~~~sql
     SELECT 列名 FROM 表名 ORDER BY 列名 DESC;
     ~~~

6. 分页查询

   ![image-20220930191951888](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202209301919617.png)

7. DQL语句执行顺序

   ![image-20220930192506277](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202209301925589.png)

8. 小结

   ![image-20220930192826816](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202209301928109.png)

9. 使用

   * 检索单个列

     ~~~sql
     SELECT 列名 FROM 表名;
     ~~~

     注意：SQL语句是不区分大小写的。

     ​			在处理SQL语句时，其中所有空格都是被忽略的。

   * 检索多个列

     ~~~sql
     SELECT 列名1,列名2,.... FROM 表名;
     ~~~

   * 检索所有列

     ~~~sql
     SELECT * FROM 表名;
     ~~~

   * 检索不同的值

     ~~~sql
     -- 注意：distinct关键字作用于所有列，而不是只作用域紧跟其后的一列。
     SELECT DISTINICT 列名 FROM 表名; 
     ~~~
     
   * 限制结果

     ~~~sql
       //SQL Server和Access中，使用top关键字来限定返回结果的行数
          SELECT TOP 行数 列名 FROM 表名;
          //DB2中
          SELECT 列名 FROM 表名 FETCH FIRST 行数 ROWS ONLY;
          //Oracle中，基于ROWNUM（行计数器）实现
          SELEct 列名 FROM 表名 WHERE ROWNUM <=行数;
          //MySQL、MariaDB、PostgreSQL、SQLite，使用LIMIT子句实现
          SELECT 列名 FROM 表名 LIMIT 行数;
          SELECT 列名 FROM 表名 LIMIT 行数 OFFSET 起始行;//注意：第一个被检索的是0行，而非1行
     ~~~

### DCL

1. 管理用户

   ![image-20220930193235515](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202209301932090.png)

2. 权限控制

   ![image-20220930193601788](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202209301936081.png)

   ![image-20220930193701408](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202209301937630.png)

## 函数

1. 概念：函数是指一段可以直接被另一段程序调用的程序或代码。

2. 聚合函数

3. 字符串函数

   ![image-20221117185754047](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202211171858195.png)

4. 数值函数

   ![image-20221117190537640](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202211171905738.png)

5. 日期函数

   ![image-20221117191308114](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202211171913400.png)

6. 流程函数

   ![image-20221117193120191](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202211171931769.png)

7. 窗口函数

## 约束

1. 概念：约束是作用于表中字段上的规则，用于限制存储在表中的数据。

2. 目的：保证数据库中数据的正确、有效性和完整性。

3. 分类

   ![image-20221117193229448](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202211171932772.png)

4. 外键约束

   * 外键用来让两张表的数据之间建立连接,从而保证数据的一致性和完整性。

   * 语法

     ![image-20221117194730658](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202211171947413.png)

   * 删除/更新行为

     ![image-20221117195653639](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202211171958957.png)

## 多表查询

1. 多表间基本关系

   * 一对一
   * 一对多
   * 多对多

2. 笛卡尔积

   * 连接查询

     * 内连接：相当于查询A、B交集部分数据
       * 自连接：可以看成内连接的一种，只是连接的表是自身而已
     * 外连接
       * 左外连接：查询左表所有数据，以及两张表交集部分数据
       * 右外连接：查询右表所有数据，以及两张表交集部分数据
     * 自连接：当前表与自身的连接查询，自连接必须使用表的别名

     > - 内连接（inner join）：取出连接表中匹配到的数据，**匹配不到的不保留**
     > - 外连接（outer join）：取出连接表中匹配到的数据，**匹配不到的也会保留，其值为NULL**

   * 子查询

3. 内连接（等值连接）

   ![image-20221117204115574](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202211172046948.png)

4. 外连接

   ![image-20221117204620913](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202211172046393.png)

5. 自连接

   ![image-20221117205212885](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202211172052309.png)

6. 联合查询

   ![image-20221117205448015](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202211172054517.png)

7. 子查询

   * 标量子查询(子查询结果为单个值)
     * 常用操作符：=、>=、<=
   * 列子查询(子查询结果为一列
     * 常用的操作符: IN、NOT IN、ANY、 SOME、ALL
   * 行子查询(子查询结果为一行)
   * 表子查询(子查询结果为多行多列

   > 注意：子查询的位置可以在where、from、select之后
   
8. `with`关键字

   * `WITH`关键字用于定义**公共表表达式（CTE，Common Table Expression）**，是一种临时的结果集定义方式，仅在当前 SQL 语句中有效，语法结构分为**单 CTE**和**多 CTE**两种。

   * 语法：

     ~~~sql
     -- 基础语法：WITH + 多个CTE（用逗号分隔） + 主查询
     WITH 
       CTE名称1 AS (CTE1的查询语句),  -- 第一个CTE，结尾加逗号
       CTE名称2 AS (CTE2的查询语句),  -- 第二个CTE，最后一个CTE结尾无逗号
       ...
     CTE名称N AS (CTEN的查询语句)
     SELECT | INSERT | UPDATE | DELETE  -- 主查询，必须引用CTE（或独立执行）
     
     -- 多个 CTE 之间用逗号分隔，最后一个 CTE 后无逗号，直接跟主查询；
     -- CTE 可以相互引用（比如 CTE2 基于 CTE1 查询），也可以被主查询多次引用；
     -- CTE 仅在当前 SQL 执行周期内存在，执行完毕后自动销毁，无持久化存储；
     -- CTE 支持嵌套（在 CTE 的查询语句中再定义 WITH），也支持递归（WITH RECURSIVE，适用于层级 / 树形数据查询）。
     
     
     -- 计算各部门薪资统计
     WITH department_stats AS (
         SELECT 
             department,
             COUNT(*) AS employee_count,
             AVG(salary) AS avg_salary,
             MAX(salary) AS max_salary
         FROM employees
         GROUP BY department
     ),
     company_stats AS (
         SELECT 
             COUNT(*) AS total_employees,
             AVG(salary) AS company_avg_salary
         FROM employees
     )
     SELECT 
         d.department,
         d.employee_count,
         d.avg_salary,
         d.max_salary,
         ROUND((d.avg_salary - c.company_avg_salary) / c.company_avg_salary * 100, 2) AS percentage_diff_from_avg
     FROM department_stats d
     CROSS JOIN company_stats c
     ORDER BY d.avg_salary DESC;
     ~~~

   * 使用场景

     * 核心价值是**简化复杂 SQL、提升可读性、拆分查询逻辑**，替代传统的子查询（尤其是多层嵌套子查询）和临时表。

     * 复杂查询的逻辑拆分

     * 多次引用同一结果集

     * 替代多层嵌套子查询（解决 “子查询地狱”）

     * 实现递归查询（特有）：通过`WITH RECURSIVE`实现**树形 / 层级数据查询**（比如组织架构、部门层级、商品分类、评论楼中楼），传统 SQL 无法简洁实现此需求。

       ~~~sql
       -- 递归CTE示例：查询组织架构的层级关系
       WITH RECURSIVE org_tree AS (
           SELECT id, name, parent_id, 1 AS level FROM org WHERE parent_id=0  -- 递归基：根节点
           UNION ALL
           SELECT o.id, o.name, o.parent_id, ot.level+1 AS level 
           FROM org o JOIN org_tree ot ON o.parent_id=ot.id  -- 递归步：关联子节点
       )
       SELECT * FROM org_tree;
       ~~~

   * 注意事项

     * 数据库版本支持：MySQL 需8.0 及以上才支持 CTE，MySQL5.7 及以下无此语法（需用子查询 / 临时表替代）；PG、Oracle、SQL Server 全版本支持。
     * 不可单独执行：CTE 必须跟主查询（SELECT/INSERT/UPDATE/DELETE），仅定义 CTE 而无主查询会报错。
     * 与子查询的性能等价性：在主流数据库中，优化器会将 CTE 和等价的子查询做相同的执行计划，无需担心 CTE 有性能损耗（避免误区：CTE 不是 “性能优化手段”，是 “可读性优化手段”）。
     * 避免过度使用：简单查询（单表 / 单层聚合）无需用 CTE，否则会增加代码冗余，适得其反。

## 视图

1. 定义

   * 基于 SQL 语句的结果集的可视化的表。
   * 视图是虚拟的表，本身不包含数据，也就不能对其进行索引操作。
   * 对视图的操作和对普通表的操作一样。

2. 作用

   * 简化复杂的SQL操作
   * 通过只给用户访问视图的权限，保证数据的安全性；
   * 更改数据格式和表示。

3. 使用

   ~~~mysql
   -- 创建视图
   CREATE VIEW top_10_user_view AS
   SELECT id, username
   FROM user
   WHERE id < 10;
   
   -- 删除视图
   DROP VIEW top_10_user_view;
   ~~~

## 存储过程

1. 定义：一组预先编写并存储在数据库中的 SQL 语句，它们可以被重复执行。

   * 可以看成是一些 SQL 语句的集合，中间加了点逻辑控制语句。
   * 通常用于封装常见的数据库操作，简化复杂的逻辑处理，并提高性能。
   * 存储过程不仅能够减少应用程序与数据库之间的通信次数，还可以在数据库层实现更高效、更安全的数据操作。

2. 基本结构

   * **输入参数**：传入存储过程的数据。
   * **输出参数**：存储过程执行后返回的数据。
   * **局部变量**：用于存储计算或临时数据。
   * **控制结构**：如条件判断、循环等，用来处理复杂的业务逻辑。

3. 示例

   假设我们有一个员工表 `employees`，包含 `id`（员工ID）、`name`（员工姓名）、`salary`（薪资）等字段。我们要编写一个存储过程，用于给指定员工加薪。

   ```sql
   -- 创建存储过程（在 MySQL 中）
   DELIMITER $$
   
   CREATE PROCEDURE GiveRaise(IN emp_id INT, IN raise_amount DECIMAL(10,2))
   BEGIN
       -- 更新员工的薪资
       UPDATE employees
       SET salary = salary + raise_amount
       WHERE id = emp_id;
       
       -- 如果薪资大于10000，给出提示
       IF (SELECT salary FROM employees WHERE id = emp_id) > 10000 THEN
           SELECT '员工薪资已经超过10000';
       END IF;
   END $$
   
   DELIMITER ;
   
   -- IN emp_id INT：这是输入参数，表示员工的 ID。
   -- IN raise_amount DECIMAL(10,2)：这是输入参数，表示给员工加薪的金额。
   -- UPDATE employees：执行更新操作，将员工的薪资增加指定的金额。
   -- IF 语句：如果更新后的薪资超过 10000，则返回提示信息。
   
   -- 调用存储过程
   CALL GiveRaise(1, 500);
   ```
   
4. 视图 VS 存储过程

   | 对比维度       | 视图（View）                                      | 存储过程（Stored Procedure）                                 |
   | -------------- | ------------------------------------------------- | ------------------------------------------------------------ |
   | **本质定位**   | 预编译的**SELECT 查询语句**，映射为虚拟表         | 预编译的**SQL 脚本集合**，等效于数据库的 “函数 / 方法”       |
   | **返回结果**   | 仅返回**一张虚拟表**（行 + 列结构），结果格式固定 | 可返回**0/1 / 多张表**，也可无返回（仅执行操作）             |
   | **支持的 SQL** | 仅支持**查询类 SQL**（SELECT，含联表 / 子查询）   | 支持**所有 SQL**：查询（SELECT）、增删改（DML）、建表 / 删索引（DDL），甚至事务 / 游标 |
   | **流程控制**   | 无任何流程控制能力（不能用 if/for/while）         | 支持完整的**流程控制语句**（if/else、for/while、case、异常捕获） |
   | **调用方式**   | 像普通表一样，用`SELECT * FROM 视图名`调用        | 用专属语法调用（MySQL：`CALL 存储过程名(参数)`；Oracle：`EXEC 存储过程名`） |

5. 说明

   存储过程在国内互联网公司应用不多，因为存储过程难以调试和扩展，而且没有移植性，还会消耗数据库资源。阿里巴巴 Java 开发手册里要求禁止使用存储过程。无移植性理解：

   * 不同数据库系统对存储过程的语法、特性、功能和存储过程语言支持不同
   * 每种数据库系统可能会有不同的优化策略和系统特定的功能。
   * 同数据库可能使用不同的数据类型，这意味着某些特定的数据类型（如日期类型、字符串类型）在不同的数据库系统中可能有不同的定义。
   * 一些数据库系统可能支持特殊的存储过程调度功能，或者以不同的方式管理存储过程的并发执行。

## 触发器

1. 简介

   * 触发器是与表有关的数据库对象,指在insert/update/delete之前或之后,触发并执行触发器中定义的SQL语句集合。
   * 触发器可以协助应用在数据库端确保数据的完整性,日志记录,数据校验等操作。
   * 使用别名OLD和NEW来引用触发器中发生变化的记录内容,这与其他的数据库是相似的。
   * 现在触发器还只支持行级触发,不支持语句级触发。

2. 类型

   ![image-20230411104801727](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202304111048749.png)

3. 语法

   ![image-20230411110636030](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202304111106477.png)

## 索引

参考：

* [MySQL数据库索引的类型、命名规范、建立原则以及索引失效的情况](https://blog.csdn.net/u013068184/article/details/107298993/)

### 概述

1. 索引：索引(index)是帮助MySQL高效获取数据（**加快数据检索速度**）的**数据结构**(有序)。

2. 优缺点

   ![image-20221125203610782](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202211252036399.png)

> 特别注意：~~索引一定能够带来查询性能的提升，这种认知是错误的。~~大多数情况下，索引查询都是比全表扫描要快的。但是如果数据库的数据量不大，那么使用索引也不一定能够带来提升，甚至可能降低查询速率。

3. **索引类型**：是从**功能、数据约束**角度对索引的分类，描述索引 “是什么作用”，如用于全文检索、唯一性约束等。
4. **索引方法**：是从**底层数据结构**角度对索引的实现分类，描述索引 “用什么结构存储”，MySQL 主要支持`BTREE`（默认）和`HASH`。

### 索引结构

1. MySQL的索引是在存储引擎层实现的，不同的存储引擎有不同的结构，主要包含以下几种:

   ![image-20221125203708806](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202211252037696.png)

   ![image-20221125203802196](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202211252038644.png)
   
   | 数据结构     | 是否适合数据库？   | 原因                       |
   | ------------ | ------------------ | -------------------------- |
   | Hash 表      | ❌ 仅适用于等值查询 | 不支持范围、排序、模糊匹配 |
   | 二叉搜索树   | ❌ 深度大、易失衡   | IO 多                      |
   | AVL / 红黑树 | ❌ 深度过深         | 每层一次磁盘IO，效率低     |
   | **B/B+ 树**  | ✅ 最佳选择         | 减少 IO 次数，适合磁盘存储 |

#### Hash

1. 定义：哈希索引就是采用一定的hash算法，将键值换算成新的hash值，映射到对应的槽位上,然后存储在hash表中。
2. 特点
   * Hash索引只能用于对等比较(=，in)， 不支持范围查询(between, >，<, ..
   * 无法利用索引完成排序操作
   * 查询效率高，通常只需要一次检索就可以了 ，效率通常要高于B+tree索引
3. 支持的存储引擎：在MySQL中，支持hash索引的是Memory引擎, 而InnoDB中具有[自适应hash](https://mp.weixin.qq.com/s/ra4v1XR5pzSWc-qtGO-dBg)功能，hash索引是存储引擎根据B+Tree索引在指定条件下自动构建的。

#### 二叉排序树（BST）

1. 定义：左子树均小于根节点、右子树均大于根节点，左右子树均为二叉排序树。

#### B-Tree

* 特性
  * 允许一个结点包含过个key
  * 对于M阶B树，每个结点最多有M-1个key并以升序排列，每个结点最多有M个子结点，根结点至少有两个子结点。

![image-20221125204507836](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202211252045218.png)

#### B+树

* 特性：B树的变形
  * 非叶结点仅具有索引作用（即非叶子结点只存储key不存储value）
  * 树的所有叶结点构成一个有序链表，即可以按照key排序的次序遍历全部数据

| 对比维度         | B 树                                                | B + 树                                                       |
| ---------------- | --------------------------------------------------- | ------------------------------------------------------------ |
| **数据存储位置** | 所有节点（非叶子 + 叶子）都存 **索引键 + 真实数据** | 只有**叶子节点**存数据；非叶子节点**只存索引键**（无真实数据） |
| **叶子节点结构** | 独立节点，**无链表、无指针串联**                    | 叶子节点连成 **有序双向链表**，首尾相连                      |
| **查询路径**     | 可能在非叶子节点命中，**查询速度不稳定**            | 所有查询**必须走到叶子节点**，速度稳定                       |
| **节点存储密度** | 存数据，单节点能存的键很少                          | 只存键，单节点能存**海量索引键**                             |
| **范围查询**     | 必须频繁回溯父节点，效率极低                        | 直接遍历叶子链表，**效率极高**                               |

#### B+树索引

1. 二叉树结构的缺点：顺序插入时，会形成一个链表, 查询性能大大降低。大数据量情况下，层级较深,检索速度慢。

2. 平衡二叉树结构的缺点：大数据量情况下，层级较深，检索速度慢。

3. B+Tree

   * 相对于B-Tree的区别
     * 所有数据都会出现在叶子节点
     * 叶子节点形成一个单向链表

   ![image-20221125204806093](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202211252048354.png)

4. mysql中的B+Tree：MySQL索引数据结构对经典的B+Tree进行了优化。在原B+Tree的基础上,增加一个指向相邻叶子节点的链表指针，就形成了带有顺序指针的B+Tree,提高区间访问的性能。

   ![image-20221125205030347](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202211252050009.png)
   
   | 特性                      | 说明                                                         |
   | ------------------------- | ------------------------------------------------------------ |
   | 多路平衡查找树            | 每个节点可包含多个键值（通常 100+），树高度 ≤ 4 层即可存亿级数据 |
   | 非叶子节点只存 KEY 和指针 | 不保存数据，提升扇出                                         |
   | 叶子节点之间双向链表连接  | 支持高效范围扫描（如 `BETWEEN`, `ORDER BY`）                 |
   | 所有数据都在叶子节点      | 统一访问路径长度，查询稳定                                   |
   
5. 数据存储计算逻辑（树高度 ≤ 4 层即可存亿级数据？）

   参考：https://juejin.cn/post/7165689453124517896

   InnoDB 使用“页”作为磁盘与内存交换的基本单位，这个值几乎不变（可调但不推荐），是我们计算的基础。其大小默认为：

   >  `innodb_page_size = 16KB`（即 16 × 1024 = 16,384 字节）

   我们的估算基于两类节点，

   * **非叶子节点（Internal Node）**：只存索引键值 + 指向下一级页面的指针
   * **叶子节点（Leaf Node）**：存完整的索引条目（如主键、索引列）以及指向数据或主键的指针

   我们将分别计算每层的最大扇出（fan-out），然后相乘得到总容量。

   以下面表结构和【主键聚簇索引】为例进行模拟计算：

   ~~~sql
   CREATE TABLE user (
       id BIGINT PRIMARY KEY,
       name VARCHAR(50),
       age INT,
       create_time DATETIME
   ) ENGINE=InnoDB;
   ~~~

### 索引分类

![image-20230124113618926](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202301241136671.png)

在InnoDB存储引擎中，根据索引的存储形式，又可以分为以下两种：

![image-20230124113741695](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202301241137594.png)

聚集索引的选取规则：

* 如果存在主键，主键索引就是聚集索引。
* 如果不存在主键，将使用第一价唯一(UNIQUE) 索引（即第一个非空唯一索引）作为聚集索引。
* 如果表没有主键，或没有合适的唯一索引， 则InnoDB会自动生成一个rowid作为隐藏的聚集索引。

二级索引（辅助索引）：

* B+ 树，叶子节点不存完整数据，而是**主键 ID。**
* 查找过程中，通过二级索引查到主键后，再去聚簇索引查找完整数据。
* 可通过**覆盖索引（Covering Index）**来避免回表，从而提供二级索引查询效率。

![image-20230124114228364](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202301241142549.png)

![image-20230124114341385](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202301241143026.png)

### 索引语法

![image-20230125221021096](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202301252210103.png)

> 索引的命名规则：
>
> 一般来说，每家公司可能存在自己的一套规范；也可参照以下的比较通用的索引命名规则（**通过索引类型简写前缀 + 下划线_ + 字段名（组合索引多个字段则继续加_）拼接而成，名称需使用小写字母，同时避免用到MySQL保留关键字**）：
>
> - 唯一索引：使用`uni_[字段名]`来命名，比如用户名唯一索引uni_username
> - 非唯一索引：使用`idx_[字段名]`来命名，比如用户名普通索引idx_username，用户名手机号组合索引idx_username_phone

### 索引使用规则

1. 最左前缀法则

   * **针对联合索引**，查询时必须从索引定义的最左侧字段开始，连续匹配，不能跳过左侧字段，否则索引失效。（即带头大哥不能断，中间兄弟不能断，范围之后全失效。）
   * 联合索引 (a,b,c) = 相当于建了 (a)、(a,b)、(a,b,c) 三个索引
   * 失效场景：跳过联合索引最左侧的字段，直接查询右侧字段 → 索引完全失效。

   ![image-20230223182518862](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302231825372.png)

2. 范围查询

   ![image-20230223183526784](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302231835152.png)

3. 索引列运算

   ![image-20230224103045718](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302241030662.png)

4. 字符串不使用引号：字符串类型字段使用时，不加引号，索引将失效。

   ![image-20230224103408045](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302241034165.png)

5. 模糊匹配

   ![image-20230224103539825](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302241035551.png)

6. or连接的条件

   ![image-20230224103810315](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302241038198.png)

7. 数据分布影响

   ![image-20230224104144910](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302241041072.png)

8. sql提示

   ![image-20230224104518991](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302241045905.png)

9. 覆盖索引

   ![image-20230224105134743](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302241051349.png)

10. 前缀索引

    ![image-20230224105850013](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302241058045.png)

    ![image-20230224111217203](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302241112654.png)

11. 单列索引和联合索引（组合索引）

    * 单列索引:即一个索引只包含单个列。
    * 联合索引:即- -个索引包含了多个列。

    ![image-20230224111919595](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302241119060.png)

    > 在业务场景中，如果存在多个查询条件,考虑针对于查询字段建立索引时，建议建立联合索引，而非单列索引。
    >
    > 多条件联合查询时，MySQL优化器会评估哪个字段的索引效率更高，会选择该索引完成本次查询。

### 设计原则

1. 针对于数据量较大,且查询比较频繁的表建立索引。
2. 针对于常作为查询条件(where) 、排序(order by)、分组(group by)操作的字段建立索引。
3. 尽量选择区分度高的列作为索引，尽量建立唯一索引，区分度越高,使用索引的效率越高。
4. 如果是字符串类型的字段,字段的长度较长，可以针对于字段的特点，建立前缀索引。
5. 尽量使用联合索引，减少单列索引，查询时,联合索引很多时候可以覆盖索引，节省存储空间，避免回表,提高查询效率。
6. 要控制索引的数量，索引并不是多多益善，索引越多,维护索引结构的代价也就越大,会影响增删改的效率。
7. 如果索引列不能存储NULL值，请在创建表时使用NOT NULL约束它。当优化器知道每列是否包含NULL值时，它可以更好地确定哪个索引最有效地用于查询。

### 索引下推（ICP）

1. 索引下推（Index Condition Pushdown）：

   * MySQL5.6 及以上版本推出的索引优化手段；
   * 核心是**将部分 WHERE 条件的过滤操作，从「服务器层」下推到「存储引擎层」**，在索引遍历过程中直接过滤不符合条件的数据，减少回表次数和服务器层的处理开销，提升查询效率。
   * 执行`EXPLAIN`查看执行计划，Extra 列中出现「Using index condition」，表示当前查询触发了索引下推。

2. 前提

   * 只适用于二级索引（非聚簇索引）：聚簇索引叶子节点是完整数据，无需下推过滤，ICP 无意义；
   * 查询条件分为「索引可匹配的前缀」和「索引内的后缀过滤条件」：即最左前缀匹配了一部分索引，剩余过滤条件是联合索引中已有的字段（非主键，非索引外字段）；
   * 过滤条件无法通过最左前缀直接匹配：如果是`name='张三' and age=18`，最左前缀能完全匹配，无需 ICP，直接命中索引即可。

3. 执行逻辑

   用联合索引（name, age） + 查询`SELECT * FROM user WHERE name LIKE '张%' AND age = 18;` 举例，这是 ICP 的典型适用场景（最左前缀匹配部分索引，右侧有过滤条件）。

   **无 ICP（MySQL5.5 及以前）：「先回表，再过滤」**

   存储引擎只做**最左前缀的索引匹配**，不会处理索引中右侧的字段过滤，步骤：

   1. 存储引擎遍历联合索引，匹配所有`name LIKE '张%'`的索引项，拿到这些项的**主键**；

   2. 存储引擎根据主键**逐一回表**，把完整的行数据返回给**服务器层**；

   3. 服务器层再对返回的行数据，执行`age = 18`的条件过滤，得到最终结果。

      → 问题：大量`name以张开头但age≠18`的数据，也会被回表，产生无效回表 IO。

   **有 ICP（MySQL5.6+）：「先过滤，再回表」**

   存储引擎在遍历索引时，**直接利用索引中已有的字段（age）做过滤**，步骤：

   1. 存储引擎遍历联合索引，先匹配`name LIKE '张%'`的索引项；

   2. 对匹配到的索引项，**直接在存储引擎层**检查`age = 18`是否成立，**过滤掉不满足的项**；

   3. 只对**过滤后符合条件**的索引项，拿主键**回表**取完整数据，返回给服务器层；

   4. 服务器层无需再过滤，直接返回结果。

      → 核心优化：提前过滤无效数据，大幅减少回表的次数，节省磁盘 IO。

## 事务

1. 概念：事务是**一组操作的集合**，它是一个不可分割的工作单位，事务会把所有的操作作为一一个整体一起向系统提交或撤销操作请求，即这些操作要么同时成功，要么同时失败。

   * 不能回退 SELECT 语句，回退 SELECT 语句也没意义；也不能回退 CREATE 和 DROP 语句。

   * 保留点：要支持回退部分事务，必须在事务处理块中的合适位置放置占位符，这就是保留点。每个保留点都要取能够标识它的唯一名字，以便在回退时，DBMS知道回退到何处。MySQL中的语句如下：

     ~~~mysql
     SAVEPOINT 保留点标识名；
     ~~~

2. 基本操作

   MySQL 默认采用自动提交模式，无需显示开启事务。

   * 方式一：

     ![image-20221117213224636](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202301131453535.png)

   * 方式二：

     ![image-20221117213306222](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202211172133460.png)

3. 四大特性(CIAD)

   * 原子性. (Atomicity) ：事务是不可分割的最小操作单元，要么全部成功，要么全部失败。
   * 一致性(Consistency) ：事务完成时，必须使所有的数据都保持一致状态。在一致性状态下，所有事务对同一个数据的读取结果都是相同的。
   * 隔离性(Isolation)：数据库系统提供的隔离机制，保证事务在不受外部并发操作影响的独立环境下运行。一个事务所做的修改在最终提交以前，对其它事务是不可见的。
   * 持久性(Durability) ：事务一旦提交或回滚，它对数据库中的数据的改变就是永久的。

   几个特性间的关系并不是平级的。

   * 在无并发的情况下，事务串行执行，隔离性一定能够满足。此时只要能满足原子性，就一定能满足一致性。
   * 在并发的情况下，多个事务并行执行，事务不仅要满足原子性，还需要满足隔离性，才能满足一致性。

### 并发事务

1. 引发的问题

   * 修改丢失：一个事务的更新操作被另外一个事务的更新操作替换。

   * 脏读：读到了其他事务未提交的数据。

   * 不可重复读：最开始读到的数据和事务结束前的任意时刻读到的同一批数据出现不一致的情况。

     ![image-20230124094712069](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202301240947657.png)

   * 幻读：同一个事务中，多次执行完全相同的范围查询，后一次查询出现了前一次没有的新增行（幻行）。幻读本质上也属于不可重复读的情况。

     * 例：事务 A 查「年龄 > 20 的用户」，第一次查 10 条；事务 B 插入 1 条年龄 25 的用户并提交；事务 A 再查变成 11 条 → 幻读。

   ![image-20221117214004968](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202211172140596.png)

2. 事务的隔离级别 

   * 定义了事务需要达到的一致性标准，不同的隔离级别本质是**在性能与一致性的平衡**。

   * 类型

     ![image-20221117214200429](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202211172142141.png)

     * **未提交读(READ UNCOMMITTED)** 事务中的修改，即使没有提交，对其它事务也是可见的。
     * **提交读(READ COMMITTED)** 一个事务只能读取已经提交的事务所做的修改。换句话说，一个事务所做的修改在提交之前对其它事务是不可见的。
     * **可重复读(REPEATABLE READ)** 保证在同一个事务中多次读取同样数据的结果是一样的。
     * **可串行化(SERIALIZABLE)** 强制事务串行执行。
     * 特别说明：SQL 标准的 RR 没有解决幻读，但是 InnoDB 实现的 RR 解决了幻读的问题。
       * SQL 标准的可重复读仅对数据行加锁，没有间隙锁，无法阻止其他事务插入新数据
       * InnoDB 增强版可重复读自研了临键锁，填补了标准的漏洞，彻底解决了当前读的幻读
     
   * 操作
     ![image-20221117214316834](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202211172144698.png)

3. 控制方式

   * [锁](#lock)
     * 核心思想：通过互斥锁（X 锁）和共享锁（S 锁）控制写操作的并发，确保数据修改的原子性和一致性。
     * 适用场景：处理 “写操作” 的并发冲突，防止多个事务同时修改同一数据。
     * 典型类型：行锁、表锁、间隙锁（防止幻读）。
   * [多版本并发控制（MVCC）](#MVCC)
     * 核心思想：为每行数据维护多个历史版本，读操作通过版本链访问旧数据，避免阻塞写操作。
     * 适用场景：处理 “读操作” 的并发控制，实现非阻塞读（读不阻塞写，写不阻塞读）。
     * 典型实现：InnoDB 通过 undo 日志记录数据版本，读操作根据事务 ID 判断版本可见性。

**隔离级别定义了事务需要达到的一致性标准，而锁和 MVCC 是实现这些标准的核心技术手段。或者说，隔离级别定义了 “需要解决哪些并发问题”，而锁和 MVCC 是 “如何解决这些问题” 的技术手段。**

MVCC 处理读并发，锁处理写并发，两者结合实现 “读不阻塞写，写阻塞写”。以 MySQL InnoDB 引擎为例，不同隔离级别下 MVCC 和锁的组合方式不同：

| **隔离级别**               | **MVCC 作用**                                                | **锁机制应用**                                               | **特点与典型场景**                                           |
| -------------------------- | ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ |
| **读未提交（RU）**         | 几乎不使用 MVCC，读操作直接访问最新数据（可能读取未提交版本）。 | - 写操作加 X 锁（互斥锁），但读操作不加 S 锁（读不阻塞写，写阻塞读）。 - 锁在事务提交 / 回滚后释放。 | 性能最高但一致性最差，存在脏读风险，实际应用极少（如临时数据统计）。 |
| **读已提交（RC）**         | - 读操作每次查询生成最新的 Read View，只能访问已提交的版本。 - 通过版本链实现 “读已提交” 的可见性。 | - 写操作加 X 锁，事务提交后释放； - 读操作默认使用快照读（不加锁），仅显式使用`FOR UPDATE`时加锁。 | - 解决脏读，允许不可重复读和幻读； - Oracle 默认级别，适用于电商订单查询等场景。 |
| **可重复读（RR）**         | - 事务启动时生成固定 Read View，整个事务期间读操作基于该视图（解决不可重复读）。 - 通过版本链保证读一致性。 | - 写操作加 X 锁，事务提交后释放； - 增加间隙锁（Gap Lock）和临键锁（Next-Key Lock），防止幻读。 | - MySQL 默认级别，通过 MVCC + 间隙锁平衡一致性和性能； - 适用于金融交易、库存管理等场景。 |
| **串行化（Serializable）** | 不使用 MVCC，读操作直接访问最新数据（读写均阻塞）。          | - 读操作隐式加 S 锁（`SELECT ... LOCK IN SHARE MODE`），写操作加 X 锁； - 读写互相阻塞，强制串行执行。 | - 完全避免并发异常，但性能最差； - 仅用于银行转账等强一致性场景。 |

MVCC 与锁的协同工作示例（以 RR 级别为例）如下：

* 场景：事务 A 查询数据，事务 B 同时修改数据。
* 执行流程：
  - 事务 A 启动时生成 Read View，记录当前活跃事务 ID 列表；
  - 事务 B 修改数据，加 X 锁并更新数据，生成新版本（版本号 + 1）；
  - 事务 A 再次查询时，通过 MVCC 读取旧版本数据（基于 Read View），避免不可重复读；
  - 若事务 A 需要修改数据，则会对目标行加 X 锁，与事务 B 的锁冲突，触发锁等待。

## 存储引擎

### MySQL体系结构

![image-20221118204613913](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202211182046122.png)

![image-20221118204717244](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202211182047687.png)

### 存储引擎

1. 存储引擎：存储引擎就是存储数据、建立索弧更新/查询数据等技术的实现方式。**存储引擎是基于表的**，而不是基于库的,所以存储引擎也可被称为表类型。

2. 查看当前数据库支持的存储引擎

   ~~~sql
   show engines;
   ~~~

3. 在创建表时，指定存储引擎

   ~~~sql
   create table 表名(
       # 字段
   	...
   ) engine = INNODB;
   ~~~

4. 存储引擎特点

   * INNODB

     ![image-20221118210239601](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202211182108215.png)

     ![image-20221118210838607](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202211182108992.png)

   * MYISAM

     ![image-20221118211056369](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202211182110733.png)

   * Memory

     ![image-20221118211131982](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202211182111068.png)

   ![image-20221118211217014](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202211182112545.png)

   > 注：MySQL中存储引擎为INNODB的表的文件在目录C:\ProgramData\MySQL\MySQL Server 8.0\Data中（Windows），可以通过cmd命令行命令ibd2sdi提取查看文件数据

5. 存储引擎的选择

   ![image-20221118211341200](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202211182113097.png)

### InnoDB

#### 逻辑存储结构

![image-20230411111557034](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202304111116203.png)

#### 架构

1. 磁盘结构

![image-20230411111837097](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202304111121349.png)

![image-20230411112220057](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202304111122440.png)

![image-20230411112229829](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202304111122634.png)

![image-20230411112420051](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202304111124026.png)

![image-20230411113533662](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202304111135208.png)

![image-20230411113548724](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202304111135294.png)

![image-20230411113721403](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202304111137243.png)

2. 后台线程

![image-20230411114127293](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202304111141878.png)

#### 事务原理

![image-20230411114432339](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202304111144604.png)

1. redo log

   * **InnoDB引擎中特有的日志**。如果当前使用的引擎是Myisam或者Memory，那就无从谈起redo log。
   * redo log采用的是循环写，为物理日志。

   ![image-20230411115018723](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202304111150979.png)

2. undo log

   * undo log中记录的是逻辑日志。

   ![image-20230411115159877](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202304111152107.png)
   
3. redo log 和 bin log 如何保证一致性：两阶段提交（2PC）

   * 两阶段提交完整流程
     * prepare 阶段：redo log 写入并标记为 prepare
     * commit 阶段：binlog 写入成功 → redo log 标记为 commit
     * 只有两者都成功，事务才算真正提交
   * 异常场景
     * redo log 成功，binlog 失败：主库数据恢复了，但从库没同步 → 主从不一致
     * binlog 成功，redo log 失败：binlog 多记录了，数据却没写入 → 数据不一致

#### &lt;a id="MVCC"&gt;MVCC(多版本并发控制)&lt;/a&gt;

参考：https://blog.csdn.net/qq_33591903/article/details/120927753

1. 概念

   ![image-20230411174133562](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202304111741902.png)

2. 隐藏字段

   ![image-20230411174057851](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202304111740919.png)

3. undo log日志：主要用于事务回滚时恢复原来的数据

   ![image-20230411174234417](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202304111742417.png)

   ![image-20230411175020962](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202304111750144.png)	

5. readview

   * 当一个事务创建 ReadView 时，会瞬间拍下**当前数据库的事务快照**，包含 4 个关键字段

   ![image-20230411175243898](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202304111752394.png)
   
   ![image-20230411175326993](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202304111753962.png)
   
5. 基本实现流程

   当事务执行快照读（普通 SELECT）时，InnoDB 会按以下步骤，结合ReadView 规则和undo log 版本链找到可见数据：

   1. 取当前数据最新版本：先拿到数据表中该行数据的最新物理版本，获取其隐藏字段`trx_id`（最后修改该数据的事务 ID）和`roll_pointer`（版本链指针）。
   2. 第一次可见性比对：用最新版本的`trx_id`，按照 ReadView 的4 条优先级规则依次判断：
      - 若符合可见规则，直接返回该版本数据，流程结束；
      - 若不符合，则通过`roll_pointer`指向的指针，从undo log 中取出上一个历史版本。
   3. 版本链回溯比对：对 undo log 中取出的历史版本，重复步骤 2的比对操作 —— 用该历史版本的`trx_id`和 ReadView 规则判断可见性。
   4. 终止条件：直到在版本链中找到第一个符合可见性规则的版本，将其作为快照读结果返回；若版本链遍历完毕仍无可见版本（极端情况），则返回该行数据的初始版本。

   RC/RR 的 ReadView 生成时机不同，决定了每次快照读使用的 ReadView 是否相同，但版本链的比对流程本身完全一致。

#### 行记录存储结构

> 以InnoDB存储引擎进行探讨

通过以下SQL语句获取MySQL数据存储位置。

~~~sql
SHOW VARIABLES LIKE %datadir%
~~~

进入到具体数据库目录下，通常包含以下几个文件：

* `.opt`：存储当前数据库的默认字符集和字符校验规则
* `.idb`：存储表的数据信息。（可通过参数`innodb_file_per_table`控制表数据是存放在共享表空间文件`idbdata1`中还是每个表独立建立存储文件，自MySQL5.6.6后默认值为1，即将数据、索引等信息单独存放一个独占表空间）
* `.frm`：存储表的元数据信息，主要为表结构定义。（MySQL8中以合并到`.idb`文件中）

表空间由段（segment），区（extent），页（page），行（row）组成，数据表中记录按照行进行存放，每行记录根据不同行格式，有不同存储结构，但InnoDB从磁盘读取数据时以页为单位，默认每页大小为16KB。

InnoDB提供四种行格式，分别为：Redundant，Compact，Dynamic，Compressed。

* Redundant：MySQL5.0以前的行存储格式，目前基本没有使用。
* Compact：自MySQL5.1后行存储默认格式。主要分为两部分
  * 记录额外信息：变长字段列表、NULL值列表、记录头信息
    * 变长字段的真实数据占用字节数按照列顺序逆序存放
    * NULL值列表用于记录允许职位NULL的列的值是否为NULL，且同样按照列顺序逆序存放，必须使用整数个字节进行进行记录，若位数不够则使用高位补零的方式凑齐
    * 记录头信息包含`delete_mask`， `next_record`，`record_type`等
  * 记录真实数据：row_id、trx_id、roll_ptr、具体列值（列1-列n）
* Dynamic和Compressed均为紧凑的行格式，自MySQL5.7后，为默认行存储格式。

#### 页（Page）

1. 页类型
2. 索引页
   * 基本组成部分
     * 文件头
     * 页面头
     * infinum+supernum（页最小最大记录）
     * 用户记录
       * 被划分为若干分组，每个分组最大记录在页中的偏移值，记录在页目录中被称为槽
     * 空闲空间
     * 页目录
     * 文件尾部
   * 页内按主键查找记录流程
     * 通过二分法确定记录所在分组对应的槽，并找到该槽所在分组中主键值最小记录
     * 通过记录的记录头中的next_record属性遍历该槽所在组中的各个记录。

## &lt;a id= "lock"&gt;锁&lt;/a&gt;

参考：

* https://juejin.cn/post/7094049650428084232

### 概述

1. 锁：

   锁是计算机协调多个进程或线程并发访问某一资源的机制。 在数据库中，除传统的计算资源(CPU、RAM、I/0) 的争用以外，数据也是一种供许多用户共享的资源。如何保证数据并发访问的一致性、 有效性是所有数据库必须解决的一个问题，锁冲突也是影响数据库并发访问性能的一一个重要因素。

2. 分类

   MySQL中按照**锁的粒度**进行划分，可以分为三类：

   * 全局锁：锁定数据库中的所有表。
   * 表级锁：每次操作锁住对应的整张表，针对非索引字段，实现简单，资源消耗少，加锁快，不会出现死锁。
   * 行级锁：每次操作锁住对应的数据行，针对索引字段，并发度高，实现较复杂，资源消耗高，加锁慢，会出现死锁情况。

   按照**操作类型**进行划分，可分为两类：

   * 读锁（共享锁，Shared Lock）：允许多个事务同时读取同一资源（锁兼容），不过在读取期间，其他事务无法对该资源加写锁。
   * 写锁（排他锁，Exclusive Lock）：某个事务对资源加上写锁后，其他事务既不能加读锁也不能加写锁（锁不兼容），直到该写锁被释放。

   |      | X      | S      |
   | ---- | ------ | ------ |
   | X    | 不兼容 | 不兼容 |
   | S    | 不兼容 | 兼容   |

   按照**使用方式**分类，可分为两类：

   * 悲观锁
     - 策略：总是假设会发生冲突，所以在数据处理前就先加锁。
     - 适用场景：适合写操作频繁的场景。
   * 乐观锁
     * 策略：假定不会发生冲突，因此不主动加锁，而是在更新数据时检查数据是否被其他事务修改过。
     * 实现方式：通过版本号（Version）或时间戳（Timestamp）来实现。
     * 适用场景：适合读操作频繁的场景。

      按照**加锁机制**分类，可分为两类：

      * 显式锁：由用户主动使用 SQL 语句来加的锁，例如`SELECT ... FOR UPDATE`。
      * 隐式锁：数据库自动加的锁，例如在执行`INSERT`、`UPDATE`、`DELETE`语句时，数据库会自动加锁。

   数据库中锁的不同分类本质上是从不同维度切入的观察视角，不同分类并非割裂的概念，而是理解锁机制的不同工具：

   - **操作类型**定义了锁的 “权限规则”，
     - **锁定粒度**决定了锁的 “影响范围”，
     - **策略**体现了处理冲突的 “思想路径”。

   - 实际应该由业务场景进行驱动，比如：
     - 若业务读多写少（如报表系统），可优先考虑**行级读锁**（高并发）+ **乐观锁**（减少写冲突开销）；
     - 若业务写操作频繁（如电商库存扣减），则需**行级写锁**（减少锁范围）+ **悲观锁**（确保数据安全）。
### 全局锁

1. 概念：

   全局锁就是**对整个数据库实例加锁，加锁后整个实例就处于只读状态**，后续的DML的写语句，DDL语句，已及更新操作的事务提交语句将被阻塞。

2. 应用场景

   * 数据库备份时，为保证数据的一致性，会使用全局锁。

3. 操作

   ![image-20230224114941860](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302241149276.png)

   ~~~shell
   FLUSH TABLES WITH READ LOCk;
   
   #注意mysqldump并不是mysql中的命令而是工具，所以应该在cmd命令行中执行
   mysqldump -uroot -p4112 test > D:/test.sql
   UNLOCK tables;
   ~~~

4. 特点

   * 如果在主库上备份，那么在备份期间都不能执行更新，业务基本上就得停摆。
   
   * 如果在从库.上备份，那么在备份期间从库不能执行主库同步过来的二进制日志(binlog) ,会导致主从延迟。
   
   * 在InnoDB引擎中，我们可以在备份时加上参数--single-transaction参数来完成不加锁的一致性数据备份。命令如下：
   
     ~~~shell
     mysqldump --single. .transaction -uroot -p123456 itcast > itcast.sql
     ~~~

### 表级锁

1. 概念：

   * 对数据库表进行加锁
   * 锁定粒度大,发生锁冲突的概率最高,并发度最低。
   * 应用在MyISAM、InnoDB、 BDB等存储引擎中。

2. 分类

   * 表锁

     * 表共享读锁：读锁不会阻塞其他客户端的读,但是会阻塞写。
     * 表独占写锁：写锁既会阻塞其他客户端的读，又会阻塞其他客户端的写。

     操作语法：

     > 加锁: lock tables表名... read/write。
     > 释放锁: unlock tables /客户端断开连接。

   * 元数据锁（meta data lock,MDL）

     * MDL加锁过程是系统自动控制，无需显式使用，在访问一-张表的时候会自动加上。MDL锁主要作用是维护表元数据的数据一致性, 在表上有活动事务的时候,不可以对元数据进行写入操作。**为了避免DML和DDL冲突，保证读写的正确性。**

     * 查看元数据锁

       > select object_ type,object_ schema,object name,lock_ _type,lock_ duration from performance_ schema.metadata_ _locks ;

     ![image-20230407112041372](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202304071120409.png)

   * 意向锁

     * 为了避免DML在执行时，加的行锁与表锁的冲突,在InnoDB中引入了意向锁,使得表锁不用检查每行数据是否加锁,使用意向锁来减少表锁的检查。

     * **意向锁是由数据引擎自己维护的，用户无法手动操作意向锁，在为数据行加共享/排他锁之前，InnoDB 会先获取该数据行所在在数据表的对应意向锁**。

     * 分类

       * 意向共享锁（IS）：由语句select ... lock in share mode添加。与表锁共享锁(read) 兼容,与表锁排它锁(write) 互斥。
       * 意向排他锁（IX）：由insert、update、 delete、 select ... for update添加。与表锁共享锁(read) 及排它锁(write) 都互斥。意向锁之间不会互斥。

     * 查看意向锁和行锁加锁情况

       ~~~mysql
       select object_ schema,object_ name,index_ name,lock_ _type,lock_ mode,lock_ data from performance_ schema.data_ locks;
       ~~~

   * 自增锁（Auto-increment Lock）

     * 常使用 `AUTO_INCREMENT` 字段作为主键（如用户ID、订单ID），尤其是在高并发插入场景（如秒杀系统、日志写入、消息队列）中

     * MySQL InnoDB 存储引擎中，为了保证多个事务并发插入时，`AUTO_INCREMENT` 列的值**唯一且连续（尽可能）分配**而引入的一种特殊**表级锁**。

     * 在插入前获取，插入完成后立即释放（早期版本可能持续到事务结束）

     * 工作机制：MySQL 的行为依赖于参数`innodb_autoinc_lock_mode`

       | 类型                          | 示例                                                   | 特点                                  |
       | ----------------------------- | ------------------------------------------------------ | ------------------------------------- |
       | **简单插入**（Simple Insert） | `INSERT INTO t(id, name) VALUES(NULL, 'Tom');`         | 可预知行数（1行），效率最高           |
       | **批处理插入**（Bulk Insert） | `INSERT ... SELECT`, `LOAD DATA`                       | 行数未知，需提前申请多个值            |
       | **混合插入**（Mixed Insert）  | `INSERT INTO t(id, name) VALUES(1, 'A'), (NULL, 'B');` | 显式指定部分 ID，其余由 AUTO 自动生成 |

       | 参数值 | 名称                    | 行为说明                                                 |                                                              |
       | :----- | :---------------------- | :------------------------------------------------------- | ------------------------------------------------------------ |
       | `0`    | 传统模式（Traditional） | 所有 INSERT 都使用表级锁，强一致性，但性能差             | 所有插入操作都申请**表级自增锁** &lt;br /&gt;插入完成才释放锁（即使只插一行） &lt;br /&gt;**优点**：保证自增值绝对连续 &lt;br /&gt;**缺点**：严重阻塞并发插入 &lt;br /&gt;❌ 不推荐用于生产环境 |
       | `1`    | 连续模式（Consecutive） | 默认值。对于“简单插入”使用轻量锁；对于“批量插入”仍用表锁 | 简单插入：使用**轻量原子操作**获取自增值（无需长时间持有表锁） &lt;br /&gt;批量插入：仍使用表级锁，保持插入块内的连续性 插入完成后即释放锁 &lt;br /&gt;✔️ 平衡性能与连续性，适合大多数业务 |
       | `2`    | 交错模式（Interleaved） | 最高性能，无表锁，但可能导致自增值不连续                 | 所有插入都不使用表级锁 &lt;br /&gt;各事务独立请求自增值（通过原子计数器） &lt;br /&gt;**缺点**：可能导致自增值“跳跃”、“交错” &lt;br /&gt;✅ 适用于不要求连续 ID 的场景（如分布式系统中的唯一标识辅助） |

       > ⚠️ 注意：不同 lock mode 下对上述类型处理方式不同，直接影响并发性和自增值连续性。

       ~~~mysql
       # 查看当前配置
       SHOW VARIABLES LIKE 'innodb_autoinc_lock_mode';
       
       # 设置配置，在 my.cnf 或 my.ini 中添加：
       innodb_autoinc_lock_mode = 1
       
       ~~~

### 行级锁

参考：https://segmentfault.com/a/1190000040129107

1. 概念：

   行级锁，每次操作锁住对应的行数据。锁定粒度最小,发生锁冲突的概率最低,并发度最高。应用在InnoDB存储引擎中。InnoDB的数据是基于索引组织的，**行锁是通过对索引上的索引项加锁来实现的，而不是对记录加的锁**。

2. 分类

   * 记录锁(Record Lock) ：锁定单个行记录的锁,防止其他事务对此行进行update和delete。在RC、RR隔离级别下都支持。InnoDB实现的行锁：

     * 共享锁（S）：允许一个事务去读一-行， 阻止其他事务获得相同数据集的排它锁。
     * 排他锁（X）：允许获取排他锁的事务更新数据，阻止其他事务获得相同数据集的共享锁和排他锁。

     ![image-20230407153600649](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202304071536684.png)

     ![image-20230407153634429](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202304071536658.png)

     > 默认情况下，InnoDB在REPEATABLE READ事务隔离级别运行，InnoDB使用next-key锁进行搜索和索引扫描，以防止幻读。
     >
     > 1. 针对唯一索引进行检索时,对已存在的记录进行等值匹配时，将会自动优化为行锁。
     > 2. InnoDB的行锁是针对于索引加的锁， 不通过索引条件检索数据，那么InnoDB将对表中的所有记录加锁，此时就会**升级为表锁**。

   * 间隙锁(Gap Lock) ：锁定索引记录间隙(不含该记录)，确保索引记录间隙不变,防止其他事务在这个间隙进行insert，产生幻读**。在RR隔离级别下都支持。**

     > 默认情况下，InnoDB在REPEATABLE READ事务隔离级别运行，InnoDB使用next-key锁进行搜索和索引扫描，以防止幻读。
     >
     > 1. 索引.上的等值查询(唯一 索引), 给不存在的记录加锁时,优化为间隙锁。
     > 2. 索引. 上的等值查询(普通索引),向右遍历时最后一一个值不满足查询 需求时，next-key lock退化为间隙锁。
     > 3. 索引上的范围查询(唯一索引)-- 会访问到不满足条件的第一个值为止。
     >
     > 注意：注意:间隙锁唯一目的是防止其他事务插入间隙。间隙锁可以共存，一个事务采用的间隙锁不会阻止另一个事务在同一间隙上采用间隙锁。

   * 临键锁(Next-Key Lock) ：行锁和间隙锁组合,同时锁住数据，并锁住数据前面的间隙Gap。**在RR隔离级别下支持**。（前开后闭区间）

### 加锁规则

参考：https://juejin.cn/post/7094049650428084232

不同隔离级别会影响加锁策略：

| 隔离级别               | 是否允许幻读                 | 是否使用 Gap/Next-Key 锁               |
| ---------------------- | ---------------------------- | -------------------------------------- |
| `READ UNCOMMITTED`     | 是                           | 否（几乎不加锁）                       |
| `READ COMMITTED` (RC)  | 是（语句级）                 | 否（只加记录锁），但可通过参数开启     |
| `REPEATABLE READ` (RR) | 否（MVCC + Next-Key 锁保障） | 是（默认启用）✅                        |
| `SERIALIZABLE`         | 否                           | 是，并强制转为 SELECT ... FOR SHARE 等 |

> 重点研究的是**RR 隔离级别下 InnoDB 的加锁行为**。MySQL`5.x 系列 <=5.7.24，8.0 系列 <=8.0.13`。加锁规则一共包括：两个`原则`、`两个优化`和一个`bug`。

**原则1**：加锁的基本单位都是`next-key lock`。`next-key lock（临键锁）`是前开后闭区间。

**原则2**：查找过程中访问到的对象才会加锁。

**优化1**：索引上的等值查询，给唯一索引加锁的时候，`next-key lock`退化为行锁`（Record lock）`。

**优化 2**：索引上的等值查询，向右遍历时且最后一个值不满足等值条件的时候，`next-key lock`退化为间隙锁（Gap lock）。

**一个 bug**：唯一索引上的范围查询会访问到不满足条件的第一个值为止。

| 维度                     | 说明                                                         | 影响加锁行为的关键点 |
| ------------------------ | ------------------------------------------------------------ | -------------------- |
| ① 查询条件是否使用索引？ | ✔️ 走索引 ⇒ 行锁；❌ 不走 ⇒ **全表扫描 ⇒ 所有行都加锁（严重降速！）** |                      |
| ② 使用的索引类型         | 主键 / 唯一索引 / 普通索引 / 无索引                          |                      |
| ③ 条件是否精确匹配？     | `=` vs `>` vs `BETWEEN` vs `IN()`...就                       |                      |
| ④ 是否存在索引覆盖？     | 是否只需访问二级索引即可完成查询？减少回表带来的额外加锁     |                      |
| ⑤ 隔离级别               | RR 下启用 Gap 锁，RC 下仅锁记录（除非特殊场景）              |                      |

**场景 1：主键等值查询，命中记录 ✅**

```sql
BEGIN;

SELECT * FROM user WHERE id = 10 FOR UPDATE;
```

- 加锁类型：Record Lock
- 锁范围：仅 `id=10` 这一行
- 其他事务不能更新或删除该行，也不能再对该行加 X 锁

🟢 安全高效！

------

**场景 2：主键等值查询，未命中记录 ❌**

```sql
BEGIN;

SELECT * FROM user WHERE id = 12 FOR UPDATE; -- 不存在
```

- 加锁类型：Gap Lock！
- 锁范围：比如前一个是 10，下一个是 15 → 锁 `(10, 15)`
- 防止其他事务插入 `id=12`

💡 即使记录不存在，也会加 Gap 锁来防幻读！

------

**场景 3：唯一索引等值查询，命中**

```sql
-- email 是唯一索引

SELECT * FROM user WHERE email = 'a@b.com' FOR UPDATE;
```

- 加锁情况：
  1. 在二级索引 `email='a@b.com'` 上加 Record Lock；
  2. 回表查主键，对对应主键记录加 Record Lock； ➡️ 类似主键锁，效率较高

------

**场景 4：唯一索引等值查询，未命中（⚠️ 易错）**

```sql
SELECT * FROM user WHERE email = 'xxx@notexist.com' FOR UPDATE;
```

- 二级索引上找不到 → 加 **Gap Lock** 到邻近区域（如 ('[tom@ex.com](mailto:tom@ex.com)', '[zed@ex.com](mailto:zed@ex.com)')）
- 主键不涉及加锁，因为没回表 ➡️ 只防止在这个唯一索引范围内插入相同 email

------

**场景 5：普通非唯一索引范围查询（高频考点）**

```sql
-- age 是普通索引，数据：age=20, 25, 30

SELECT * FROM user WHERE age > 20 AND age < 30 FOR UPDATE;
```

- 加锁类型：Next-Key Locks
- 锁住：
  - `(20, 25]` → 包含 25
  - `(25, 30]` → 包含 30
  - Gap 锁防止插入 `age=21~29` 之间的值 ➡️ 实际锁住了 `(20, 30]` 整个区间

如果另一个事务尝试插入 `age=27`，会被阻塞！

------

**场景 6：无索引字段查询（灾难性案例）**

```sql
SELECT * FROM user WHERE name = 'Tom' FOR UPDATE;

-- name 字段没有索引
```

- 结果：**全表扫描！每一行都会被检查并尝试加锁！**
- 实质上变成“表级锁”，并发能力大幅下降
- 极易引起超时或死锁

## 运维管理

> 主要包括一些集群架构下的管理操作和技术实现。

### 日志

参考资料：https://blog.csdn.net/qq_33591903/article/details/120517405

1. MySQL日志分类

   MySQL 日志分成 两大类，本质完全不同：

   * **存储引擎层日志（InnoDB 专属）**
     * **redo log**（重做日志）
     * undo log（回滚日志）
     * 作用：保证事务原子性、持久性、崩溃恢复和事务强相关，属于 InnoDB 内部机制
   * MySQL 服务层日志（Server 层）
     * bin log（二进制日志）
     * 错误日志
     * 查询日志
     * 慢查询日志
     * 作用：数据备份、主从同步、问题排查、审计，属于 MySQL 服务层，所有引擎都能用。

#### 错误日志

1. 简介

   * 错误日志是 MySQL 中最重要的日志之一，它记录了当 mysqld 启动和停止时，以及服务器在运行过程中发生任何严重错误时的相关信息。
   * 该日志默认开启，且默认存放于/var/log/目录下，文件名为mysqld.log。可通过如下语句查询相关变量获取其存放位置

   ~~~mysql
   SHOW VARIABLES LIKE "%error%"
   ~~~

#### 二进制日志

1. 简介

   * 二进制日志(BINLOG)记录了所有的 DDL(数据定义语言)语句和 DML(数据操纵语言)语句，但不包括数据查询(SELECT、SHOW)语句。（即记录了所有对表的变更操作，包括表中数据和表结构）

   * binlog是追加写入的，一个文件写满，会重新创建一个文件继续写，文件名称是mysql-bin.xxxxxx，例如myql-bin.000001，序号部分会递增。

   * MySQL8中默认开启二进制日志，可通过语句查询相关参数：

     ~~~mysql
     SHOW VARIABLES LIKE "%log_bin%"
     ~~~

2. 使用场景（作用）

   * 灾难时的数据恢复
   * MySQL主从复制

3. 日志查看：由于日志是以二进制方式存储的，不能直接读取，需要通过二进制日志查询工具 mysqlbinlog 来查看，具体语法:

   ~~~mysql
   # log_file_names：要解析的二进制日志文件名，支持多个日志文件名。
   # options：可以指定多个选项来控制工具的行为。
   mysqlbinlog [options] log_file_names
   ~~~

   `--help`显示帮助信息，列出所有可用的选项。

   ```
   bashCopy Codemysqlbinlog --help
   ```

   `--verbose`显示更详细的日志内容，包括事件的原始数据。

   ```
   bashCopy Codemysqlbinlog --verbose binlog.000001
   ```

   `--short-form`以简洁的形式显示事件内容，适合快速查看。

   ```
   bashCopy Codemysqlbinlog --short-form binlog.000001
   ```

   `--start-position`指定从某个位置开始读取二进制日志。位置是一个日志事件的偏移量。

   ```
   bashCopy Codemysqlbinlog --start-position=12345 binlog.000001
   ```

   `--stop-position`指定在某个位置停止读取二进制日志。

   ```
   bashCopy Codemysqlbinlog --stop-position=67890 binlog.000001
   ```

   `--start-datetime` 和 `--stop-datetime`可以用时间范围来筛选日志条目，指定开始和结束的时间。

   ```
   bashCopy Codemysqlbinlog --start-datetime="2025-05-01 10:00:00" --stop-datetime="2025-05-02 18:00:00" binlog.000001
   ```

   `--database`只解析特定数据库的事件。

   ```
   bashCopy Codemysqlbinlog --database=mydb binlog.000001
   ```

   `--rotate`输出当前二进制日志文件的旋转状态。它会输出日志的最后一部分（包含文件名和位置），有助于在 MySQL 复制环境中找到文件的位置。

   ```
   bashCopy Codemysqlbinlog --rotate binlog.000001
   ```

   `--read-from-remote-server`从远程 MySQL 服务器读取二进制日志，而不是本地文件。

   ```
   bashCopy Codemysqlbinlog --read-from-remote-server --host=localhost --user=root --password=your_password binlog.000001
   ```

   `--skip-gtids`跳过 GTID 事件，如果你不想处理全局事务标识符（GTID）日志。

   ```
   bashCopy Codemysqlbinlog --skip-gtids binlog.000001
   ```

   `--result-file`将解析结果输出到文件而不是标准输出。

   ```
   bashCopy Codemysqlbinlog --result-file=output.sql binlog.000001
   ```

   `--xml`以 XML 格式输出二进制日志的内容。

   ```
   bashCopy Codemysqlbinlog --xml binlog.000001
   ```

   `--include-gtids` 和 `--exclude-gtids`指定要包括或排除的 GTID。

   ```
   bashCopy Codemysqlbinlog --include-gtids="GTID1,GTID2" binlog.000001
   ```

4. 日志删除

   对于比较繁忙的业务系统，每天生成的binlog数据巨大，如果长时间不清除，将会占用大量磁盘空间。可以通过以下几种方式清理日志：

   | 清理方法                     | 说明                                                         | 命令或配置                                                   |
   | ---------------------------- | ------------------------------------------------------------ | ------------------------------------------------------------ |
   | **自动清理**                 | 通过配置 `expire_logs_days` 参数，MySQL 自动删除过期日志。   | 在 `my.cnf` 配置文件中添加 `expire_logs_days = 7`            |
   | **手动删除（按日期）**       | 删除指定日期之前的二进制日志文件。                           | `PURGE BINARY LOGS BEFORE '2025-05-01 00:00:00';`            |
   | **手动删除（按日志文件名）** | 删除指定日志文件及其之前的日志文件。                         | `PURGE BINARY LOGS TO 'binlog.000010';`                      |
   | **删除所有日志**             | 删除所有二进制日志文件（例如 `mysql-bin.000001` 之前的所有日志）。 | `PURGE BINARY LOGS TO 'mysql-bin.000001';`                   |
   | **检查当前日志文件**         | 查看当前存在的所有二进制日志文件。                           | `SHOW BINARY LOGS;`                                          |
   | **手动删除文件**             | 在知道日志文件位置的情况下，可以直接删除不再需要的日志文件（不推荐）。 | `rm /path_to_mysql_logs/mysql-bin.000001`                    |
   | **禁用二进制日志**           | 如果完全不需要二进制日志，可以禁用该功能。                   | 在 `my.cnf` 配置文件中注释或删除 `log-bin=mysql-bin`，然后重启 MySQL |

#### 查询日志

1. 简介

   * 查询日志中记录了客户端的所有操作语句，而二进制日志不包含查询数据的SOL语句。默认情况下，查询日志是未开启的。如果需要开启查询日志，可以修改MySQL配置文件`/etc/my.cnf`配置：

     ~~~shell
     #该选项用来开启查询日志，可选值:0或者1;0代表关闭，1代表开启
     general log=1
     #设置日志的文件名，如果没有指定，
     general log file=mysql query.log
     ~~~

#### 慢查询日志

1. 简介

   * 慢查询日志记录了所有执行时间超过参数`long_query_time `设置值并且扫描记录数不小于 `min examined row_limit`
     的所有的SQL语句的日志，默认未开启。`long query time `默认为 10秒，最小为0，精度可以到微秒。可以修改MySQL配置文件`/etc/my.cnf`配置：

     ~~~shell
     #慢查询日志
     slow_query_log=1
     #执行时间参数
     long_query_time=2
     ~~~

   * 默认情况下，不会记录管理语句，也不会记录不使用索引进行查找的查询。可以使用`log_slow_admin_statements`和更改此行为`log queries not using indexes`。

     ~~~shell
     #记录执行较慢的管理语句
     log slow admin statements =1
     #记录执行较慢的未使用索引的语句
     log_queries not using indexes=1
     ~~~

     

### 单库模式

1. 特点
   * 简单粗暴
   * 适用数据量千万以下小型应用
   * 企业网站，创业公司首选
   * 不具备可用性和并发性

### 主从复制

1. 简介

   * 指将主数据库的DDL和 DML操作通过二进制日志传到从库服务器中，然后在从库上对这些日志重新执行(也叫重做)，从而使得从库与主库的数据保持同步。

2. 作用

   * 主库出现问题，可以快速切换到从库提供服务。
   * **实现读写分离，降低主库的访问压力**。
   * 可以在从库中执行备份，以避免备份期间影响主库服务。

3. 原理：binlog日志

   ![image-20250505110229705](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202505051102474.png)

4. 搭建过程

   * 搭建主从数据库服务器
   * 对主库进行配置
     * 修改配置文件并重启
     * 用户创建与授权
   * 对从库进行配置
     * 修改配置文件并重启
     * 设置主库相关配置：用户、起始位置等

### 分库分表

1. 问题分析：随着互联网及移动互联网的发展，应用系统的数据量也是成指数式增长，若采用单数据库进行数据存储，存在以下性能瓶颈：

   * IO瓶颈:热点数据太多，数据库缓存不足，产生大量磁盘10，效率较低。请求数据太多，带宽不够，网络IO瓶颈。
   * CPU瓶颈:排序、分组、连接查询、聚合统计等SOL会耗费大量的CPU资源，请求数太多，CPU出现瓶颈。

   **分库分表的中心思想都是将数据分散存储，使得单一数据库/表的数据量变小来缓解单一数据库的性能问题，从而达到提升数据库性能的目的。**

2. 拆分策略

   * 分库方式
     * 水平分库：将数据按照一定的规则（哈希，用户id取模）分布到不同的数据库中。
     * 垂直分库：将同一库中的多张业务表拆分到多个独立的业务数据库
   * 分表方式

     * 水平分表：使用范围法或hash法将一张大表的数据记录进行分片
       * 为什么水平分表场景下有的大厂禁用自增主键：
         * 原因：自增主键必须连续，只能采用“范围分片”形式，会产生“尾部热点”效应
         * 是否可以使用UUID：不可以，因为UUID是无序的，作为主键会造成大量索引重排
         * 解决方案：雪花算法。但是使用雪花算法需要主要时间回拨带来的影响，可能造成时间回拨的操作一般有两种，一种是人为手动回拨，一种是时钟同步。

     * 垂直分表：将一张大表按”列“拆分为两张以上小表，通过主外键关联来获取数据。
       * 目的：通过将重要字段单独剥离到小表中，让每一页能够容纳更多的行，进行缩小数据扫描范围，达到提高执行效率的目的。
       * 分表依据：单表数据量可能超过千万，字段超过20个，且包含超长的varchar，clob，blob等字段

3. 模式分析

   ![image-20240323175032855](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202403231750676.png)

4. 分片规则

   * 范围法
   * 根据指定字段及其配置的范围与数据节点对应情况确定数据所属分片
   * 取模分片
     * 根据指定字段值与节点数量进行取模确定数据所属发属分片
     * 数据分配均衡
     * 节点扩展复杂，数据迁移难度大
   * hash法：通过对某个字段（如ID）进行哈希计算，将数据分配到不同的表中。
   * 一致性hash法
     * 主要用于解决分布式系统中节点动态增减时的数据重新分配问题
     * 相同哈希因子计算值总是被划分到相同的分区表
     * 不会因为分区节点的增加而改变原来数据的位置
   * 枚举分片
   * 业务维度划分
   * 时间分割

5. 主流实现技术：

   * Mycat：数据库分库分表中间件，不用调整代码即可实现分库分表，支持多种语言，性能不及ShardingJDBC。
   * Apache Sharding Sphere：

   | 特征             | Mycat                          | ShardingSphere                     |
   | ---------------- | ------------------------------ | ---------------------------------- |
   | **开发语言**     | Java                           | Java                               |
   | **开源协议**     | GNU GPL                        | Apache License 2.0                 |
   | **社区活跃度**   | 较低                           | 高                                 |
   | **分库分表策略** | 支持水平和垂直分片             | 支持水平和垂直分片                 |
   | **适用场景**     | 适合需要较简单部署和配置的项目 | 适合需要高度灵活性和定制化的项目   |
   | **数据一致性**   | 提供基本的数据一致性保证       | 提供更复杂的数据一致性保证         |
   | **事务支持**     | 支持分布式事务，但配置复杂     | 支持更细粒度的事务管理和XA事务     |
   | **SQL解析**      | 自带SQL解析功能                | 可以集成多种SQL解析器              |
   | **性能**         | 性能较好，适合中小型项目       | 性能较好，可扩展性强，适合大型项目 |
   | **监控与管理**   | 提供基本的监控和管理功能       | 提供完善的监控、管理和运维工具支持 |
   | **生态系统**     | 生态较为有限                   | 生态较为丰富，支持多种数据库和框架 |
   | **扩展性**       | 扩展性一般                     | 扩展性强，支持插件化和定制化       |
   | **部署复杂度**   | 配置和部署相对简单             | 配置和部署较为复杂，但灵活性更高   |

6. 适用场景（可以考虑拆分的情况）

   * 单表的数据达到千万级别以上，数据库读写速度比较缓慢。
   * 数据库中的数据占用的空间越来越大，备份时间越来越长。
   * 应用的并发量太大（应该优先考虑其他性能优化方法，而非分库分表）。

7. 考虑问题与引发的问题

   * 考量方向：拆分策略的选择、分片算法的选择、分片键的选择、成本因素、技术落地方案选择
   * 引发问题：数据排序、联合查询、聚合查询、分布式ID、分布式事务

#### Mycat

1. 简介

   ![image-20250505225624465](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202505052256846.png)

2. 快速使用

   * 搭建多台数据库服务器
   * 配置Mycat配置文件（schema.xml）
   * 配置分片配置文件（server.xml）

3. 配置

   * `schema.xml`
   * `server.xml`

4. 管理

   * 默认使用`8066`（数据访问）、`9066`（数据库管理）两个端口，可通过修改`server.xml`配置文件进行配置修改

#### Apache Sharding Sphere

1. 简介
   * 当当捐入 Apache 的开源项目，目前主要由京东数科的一些巨佬维护。
   * 除了支持读写分离和分库分表，还提供分布式事务、数据库治理、影子库、数据加密和脱敏等功能。
2. 技术实现：

   * Sharding Sphere JDBC：基于AOP原理，在应用程序中对本地执行的SQL进行拦截，解析、改写、路处理。需要自行编码配置实现，只支持java语言，性能较高。
   * Sharding Sphere Proxy

### 读写分离

1. 目的：**读写分离主要是为了将对数据库的读写操作分散到不同的数据库节点上。** 这样的话，就能够小幅提升写性能，大幅提升读性能。

2. 模式分析

   ![image-20240323174354847](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202403231744943.png)

3. 主从模式

   * 一主一从读写分离
   * 双主双从读写分离

4. 实现方案

   实现核心主要分为两点，其一为数据主从同步，其二为读写请求判定与路由。

   * 官方原生支持
     * MySQL Proxy（已停止维护）：官方提供的数据库代理，可通过 Lua 脚本自定义路由规则。
     * MySQL Router：轻量级代理，自动识别主从节点，路由读写请求。
   * 中间件代理
     * MyCat
     * ShardingSphere（前身 Sharding-JDBC）：Apache 开源项目，分为 JDBC 驱动和 Proxy 两种模式。
       - **JDBC 模式**：嵌入应用层，无额外代理层，性能更高。
       - **Proxy 模式**：独立中间件，支持跨语言。
     * Atlas：奇虎 360 开源的 MySQL 中间件，基于 MySQL Proxy 改造。
   * 客户端驱动
     * Spring+JDBC：在应用代码中配置主从库信息，通过JDBC驱动手动路由请求

5. 特点

   * 架构复杂度和成本提高
   * 需要保证所有节点数据的同步
   * 使用读多写少，单表不过千万的互联网应用
   * 配合MHA中间件方案可实现高可用性

6. 问题

   * 主从同步延迟导致的主从库数据不一致问题
     * 通过将不能容忍主从同步延迟的场景强制路由到主库处理（Sharding-JDBC 的 `HintManager` 分片键值管理器）
     * 延迟读取（比如支付成功跳转）
   * 延迟原因可能情况
     * 从库I/O线程读取binlog日志速度跟不上主库写入速度（比如：网络抖动、从库机器性能差、从库太多）
     * 从库SQL线程读取执行relay log速度跟不上I/O线程写入速度（从库读请求过多，大事务，慢SQL）

## 性能调优

数据库性能调优核心内容如下：

1. **硬件层面**
   * **CPU**：确保数据库服务器的CPU足够强大，考虑使用更高频率、更多核心的处理器。
   * **内存**：增加内存，减少磁盘I/O瓶颈。更多内存有助于更多数据存入内存缓存，减少磁盘读取。
   * **磁盘**：选择性能更好的磁盘，如固态硬盘（SSD），避免使用传统硬盘（HDD）。
   * **网络**：确保数据库服务器的网络连接快速稳定，避免因网络延迟或带宽瓶颈导致性能问题。
2. **数据库配置**
   * **缓存配置**：合理设置数据库的缓存（如 MySQL 的 `innodb_buffer_pool_size`）以减少磁盘I/O。
   * **连接池**：优化数据库连接池的大小，避免过多或过少的连接。
   * **数据库实例数量**：根据需求决定数据库实例的数量，避免过多实例引起资源争用。
   * **并发处理**：调整数据库并发设置，确保能够处理多个并发查询。
3. **SQL 查询优化**
   * **索引优化**：为常用的查询列添加索引，但避免过多冗余索引，因为每个索引都会影响写操作性能。
   * **查询重写**：重构复杂或不高效的查询，使用 `EXPLAIN` 分析查询计划，优化查询执行路径。
   * **避免全表扫描**：尽量避免查询中没有索引的列，以减少全表扫描的开销。
   * **避免不必要的子查询**：使用连接（JOIN）代替不必要的子查询，减少查询复杂度。
   * **批量处理**：使用批量操作代替多次单条数据操作，提高性能。
4. **数据结构设计**
   * **表设计**：确保表设计合理，避免过度规范化或冗余数据。
   * **数据分区**：对于大表，可以采用分区（Partitioning）或分表策略，减少单个表的数据量，提高查询效率。
   * **规范化与反规范化**：根据需求选择合适的数据库规范化程度，减少数据冗余，提高性能。
   * **字段类型优化**：选择合适的字段数据类型，避免使用过大或不必要的类型。
5. **索引优化**
   * **适当索引**：为查询条件中的字段、JOIN条件字段以及WHERE、ORDER BY中的字段建立索引。
   * **复合索引**：当多个列常常一起查询时，使用复合索引来提高查询效率。
   * **索引覆盖**：创建索引时，尽量使查询能够通过索引本身就能获取所需数据，而无需访问表数据。
   * **删除无效索引**：删除不常用或冗余的索引，减少写操作时的开销。
6. **数据库维护**
   * **定期清理**：定期清理不再需要的数据或过时记录，减轻数据库负担。
   * **表统计信息更新**：定期更新表的统计信息，确保数据库优化器能做出最佳的查询执行计划。
   * **碎片整理**：对于使用磁盘存储的数据库（如 MySQL），定期进行碎片整理，避免磁盘空间被浪费。
7. **并发和锁优化**
   * **事务隔离级别调整**：根据需要调整事务隔离级别，避免不必要的锁等待。
   * **死锁监控**：监控和分析死锁，优化锁的使用，避免死锁现象。
   * **乐观锁/悲观锁**：根据业务场景合理选择乐观锁（如基于版本的控制）或悲观锁（如使用数据库锁）。
8. **数据库架构优化**
   * **读写分离**：采用主从复制架构，将读请求分配给从库，减轻主库的负担。
   * **分布式数据库**：根据需求选择分布式数据库架构，例如分库分表、Sharding 等。
   * **高可用架构**：使用数据库集群或高可用方案（如 MySQL 的主从、Galera Cluster）提高数据库的可用性和性能。
9. **缓存优化**
   * **应用层缓存**：使用 Redis、Memcached 等缓存系统缓存频繁查询的数据，减少数据库访问次数。
   * **查询结果缓存**：缓存查询结果，对于不常变化的数据可以大大减少数据库的负载。
   * **合理过期策略**：设置合适的缓存过期时间，确保缓存中的数据是新鲜的。
10. **日志和监控**
    * **慢查询日志**：开启并分析慢查询日志，识别并优化性能瓶颈的查询。
    * **性能监控**：使用数据库监控工具（如 Prometheus、Zabbix 等）实时监控数据库的性能指标，如查询响应时间、I/O负载等。
    * **日志优化**：减少日志的写入量，特别是在生产环境中，避免日志占用过多资源。
11. **事务与锁管理**
    * **事务粒度控制**：尽量缩小事务的范围，避免长时间占用锁。
    * **非阻塞操作**：设计无锁或减少锁等待的数据库操作，提升并发性能。
12. **数据库版本升级与优化**
    * **数据库版本更新**：确保数据库运行在最新稳定版本，利用新版本的性能优化和新特性。
    * **应用与数据库的适配性**：确保应用程序和数据库版本的兼容性，避免由于不兼容导致的性能问题。

### SQL性能分析

1. 方法论

   * 慢查询日志定位问题 SQL
   * EXPLAIN 分析执行计划（关注 type、key、rows、Extra）
   * 索引优化/SQL 改写
   * 表结构优化（分库分表、读写分离）

2. SQL执行频率

   ![image-20230223103331778](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302231033899.png)

   > com后一个_表示一类操作

3. profiles详情

   ![image-20230223113419776](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302231134047.png)

   ![image-20230223113655909](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302231136148.png)

4. **ecplain执行计划**

   ![image-20230223113824864](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302231138612.png)

   ![image-20230223115318090](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302231808259.png)

   ![image-20230223180744379](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302231807951.png)

   | 列名            | 含义                                                         |
   | --------------- | ------------------------------------------------------------ |
   | `type`          | 访问类型：&lt;br&gt;`ALL` → 全表扫描（差）&lt;br&gt;`index` → 扫描索引树&lt;br&gt;`range` → 索引范围查找&lt;br&gt;`ref` → 非唯一索引匹配&lt;br&gt;`eq_ref` → 唯一索引匹配&lt;br&gt;`const` → 主键查找（最好） |
   | `key`           | 实际使用的索引                                               |
   | `possible_keys` | 可能使用的索引（优化器候选）                                 |
   | `rows`          | 预估扫描行数（越小越好）                                     |
   | `Extra`         | 附加信息：&lt;br&gt;`Using index` → 覆盖索引&lt;br&gt;`Using where` → 在存储引擎返回后进行了过滤&lt;br&gt;`Using filesort` → 需要额外排序（危险）&lt;br&gt;`Using temporary` → 使用临时表（极差） |

### 慢查询

1. 慢查询日志

   ![image-20230223103611305](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302231130225.png)

   ~~~
   // 核心配置
   slow_query_log = 1        # 开启慢查询
   long_query_time = 1       # 超过 1 秒就算慢查询
   log_queries_not_using_indexes = 1 # 可选：记录未使用索引的SQL
   slow_query_log_file = /var/lib/mysql/slow.log # 日志路径
   ~~~

2. 慢查询日志分析（如何找到问题SQL）

   * 直接打开日志，查看执行时间、锁等待时间、扫描行数、返回行数、具体 SQL

   * 用工具分析，查看哪些 SQL 最慢、执行多少次、总耗时多少

     * 常用工具：`mysqldumpslow`

       ~~~shell
       mysqldumpslow -s t -t 10 slow.log
       # -s t 按执行时间排序
       # -t 10 取前 10 条
       ~~~

   * 获取问题 SQL，用 EXPLAIN 分析，看有没有走索引（type、key、rows）、是不是全表扫描、是不是回表太多、是不是文件排序

3. 慢SQL优化思路

   * 优化SQL语句本身
     * 子查询、嵌套查询
     * 联表查询
     * 深度分页
   * 索引角度
     * 索引失效
     * 索引设计
   * 数据库设计
     * 字段大小存储
     * 数据量
   * 数据库配置架构层面
   * 硬件层面

### 锁分析

在数据库中判断锁使用情况，需要结合多种工具和方法进行分析。以下分场景说明判断方法，并以 MySQL（InnoDB 引擎）为例提供具体操作步骤：

**1. 基于 SQL 语句和执行计划预判锁类型**

> 确定操作类型和事务的隔离级别
>
> 1. 是读操作还是写操作；
> 2. 是否走了索引

**通过语句类型初步判断**

| 操作类型         | 可能使用的锁类型（InnoDB）                                   |
| ---------------- | ------------------------------------------------------------ |
| `SELECT ...`     | 默认无锁（快照读） `SELECT ... FOR UPDATE`：行级写锁（悲观锁） |
| `INSERT`         | 行级写锁（插入的行）                                         |
| `UPDATE`         | 行级写锁（匹配条件的行）                                     |
| `DELETE`         | 行级写锁（匹配条件的行）                                     |
| `TRUNCATE TABLE` | 表级锁（DDL 操作）                                           |
| `ALTER TABLE`    | 表级锁（DDL 操作）                                           |

**通过执行计划分析锁粒度**

- **工具**：`EXPLAIN` 命令

- 关键指标：

  - `type` 字段为 `ALL`（全表扫描）→ 可能触发表级锁；
  - `type` 为 `index`/`range`（索引扫描）→ 可能触发行级锁。

- 示例：

  ```sql
  EXPLAIN DELETE FROM users WHERE name='张三';
  -- 若Extra列显示"Using filesort"或"Using temporary"，可能全表扫描，锁粒度较大
  ```

**2. 实时监控当前锁状态**

**查看当前事务持有和等待的锁**

```sql
-- 查看当前所有事务的锁信息（需管理员权限）
SELECT * FROM information_schema.INNODB_LOCKS;

-- 查看锁等待的详细信息
SELECT * FROM information_schema.INNODB_LOCK_WAITS;

-- 查看当前事务执行状态（包括锁信息）
SHOW ENGINE INNODB STATUS;
```

- 关键信息：
  - `LOCK_MODE`：记录锁模式（`S`= 共享锁，`X`= 排他锁）；
  - `LOCK_TYPE`：记录锁类型（`RECORD`= 行锁，`TABLE`= 表锁）；
  - `LOCK_DATA`：显示被锁定的记录或索引。

**使用 Performance Schema（MySQL 5.6+）**

```sql
-- 查看当前锁等待情况（更详细）
SELECT * FROM performance_schema.data_locks;

-- 查看锁等待的线程信息
SELECT * FROM performance_schema.threads WHERE PROCESSLIST_ID = [线程ID];
```

**3. 通过日志分析锁行为**

**启用 General Log（记录所有 SQL 语句）**

```sql
-- 临时启用General Log（重启后失效）
SET GLOBAL general_log = 'ON';
SET GLOBAL log_output = 'TABLE';  -- 输出到mysql.general_log表

-- 查看日志
SELECT * FROM mysql.general_log ORDER BY event_time DESC;
```

**启用 InnoDB Monitor（锁等待详情）**

```sql
-- 启用InnoDB Monitor
CREATE TABLE innodb_monitor(a INT) ENGINE=INNODB;

-- 查看详细锁信息（包含锁等待堆栈）
SHOW ENGINE INNODB STATUS;
```

**4. 在应用层验证锁行为**

**通过事务隔离级别辅助判断**

- **读未提交（Read Uncommitted）**：不使用读锁；
- **读已提交（Read Committed）**：每次 SELECT 生成新快照，可能减少锁持有时间；
- **可重复读（REPEATABLE READ）**：默认级别，可能使用间隙锁（Gap Lock）；
- **串行化（Serializable）**：所有 SELECT 加共享锁，可能导致更多锁冲突。

**编写测试用例验证**

```python
# 示例：Python + pymysql 验证锁行为
import pymysql
from pymysql import cursors

# 事务1：执行可能加锁的操作
conn1 = pymysql.connect(...)
with conn1.cursor() as cursor:
    cursor.execute("START TRANSACTION;")
    cursor.execute("SELECT * FROM users WHERE id=1 FOR UPDATE;")
    # 保持事务打开，不断开连接

# 事务2：尝试访问同一资源
conn2 = pymysql.connect(...)
with conn2.cursor() as cursor:
    cursor.execute("START TRANSACTION;")
    cursor.execute("SELECT * FROM users WHERE id=1 FOR UPDATE;")
    # 若阻塞，说明事务1持有锁
```

### 深度分页

1. 定义：查询偏移量过大的场景，简单说比如分页数非常多，导致后续分页需要扫描跳过大量数据。

   ~~~sql
   # MySQL 在无法利用索引的情况下跳过1000000条记录后，再获取10条记录
   SELECT * FROM t_order ORDER BY id LIMIT 1000000, 10
   ~~~

   分布式数据库场景下的深度分页更为复杂。

2. 优化方法

   * 范围查询
   * 延迟关联：将 LIMIT 操作转移到主键索引树上，减少回表次数。
   * 子查询
   * 渐进式分页（游标查询）
   * 预计算与缓存

### 数据冷热分离

1. 概念：
   * 数据冷热分离是指根据数据的访问频率和业务重要性，将数据分为冷数据和热数据，冷数据一般存储在存储在低成本、低性能的介质中，热数据高性能存储介质中。
   * 热数据是指**经常被访问和修改且需要快速访问的数据**
   * 冷数据是指**不经常访问，对当前项目价值较低，但需要长期保存的数据**。
   * 基本思想：对数据进行分类，然后分开存储（不仅仅只针对数据存储）
2. 常用划分方法
   * 时间维度区分
   * 访问频率区分
3. 常用数据处理落地方法
   * 业务代码实现
   * 定时任务调度
   * 数据库日志监听

## 常见规范

1. 命名规范
   * 所有对象名称使用小写字母并用下划线分割，尽量见名知意，长度不超过32字符
   * 临时表使用`tmp_`，备份表使用`bak_`和日期时间作为前缀或后缀，尽量使用前缀
   * 同业务、同库表下面含义相同的字段，尽量使用相同名称和类型
2. 设计规范
   * 存储引擎无特别要求使用InnoDB
   * 所有表和字段字符集使用utf_8，特别字段除外（表情等），对表和字段加上注释说明
3. 索引设计规范

## 常用操作汇总

### 常用命令

~~~ mysql
show databases;//查看当前所有的数据库
use+库名;//打开指定的库
（只要用了use你就在那个库中了）
select database();//查看当前所在库
show tables;//查看当前库所有的表
show tables from 库名;//查看其他库所有的表
create table 表名(
	列名 列类型，
	列名 列类型，
	...
)//创建表
desc 表名;//查看表的结构
查看服务器的版本：
方式一：登录到mysql服务端
select version();
方式二：没有登录到mysql服务端
mysql --version或mysql --V
~~~

### 条件查询

~~~ sql
1.按条件表达式筛选
	条件运算符: > < = != <>(不等于) >= <=
2.按逻辑表达式筛选
	逻辑运算符：&& || !
		    and or not
	作用：连接条件表达式
3.模糊查询
		like(通配符：% 表示任意多个字符		_表示单个任意字符)
		between ... and ...（包含临界值）
		in ...
		is null
~~~

### 排序查询

~~~ sql
select 查询列表 from 表名 [where 筛选条件] order by 排序列表 [ASC|DESC];
说明：
	1. ASC代表升序，DESC代表降序，默认为升序排列
	2、order by子句中可以支持单个字段、多个字段、表达式、函数、别名
	3、order by子句一般是放在查询语句的最后面，limit子句除外
~~~

### 常用函数

~~~sql
select 函数名(实参列表) [from 表(根据需要)];
说明：
	分类：
	1）单行函数（字符函数，数学函数，日期函数，其他函数，流程控制函数）
	如concat、length、ifnull等
	2）分组函数
	功能：做统计使用，又称为统计函数、聚合函数、组函数
	----------------------------------------------------------------
	常见函数：
	字符函数:length  concat substr
	instr trim upper lower
	lpad rpad replace
	
	数学函数： round ceil floor truncate mod
	
	日期函数：now curdate curtime year month monthname 
	day hour minute second str_to_date  date_format
	
	其他函数：version database user
	
	控制函数: if case
~~~

### 分组查询

~~~sql
select 分组函数（max，min这些），列（要求出现在group by后面）
	from 表
	【where 筛选条件】
	group by 分组的列表
	【order by】子句
注意：查询列表必须特殊，要求是分组函数和group by后出现的字段。
	1）分组查询中的筛选条件分为两类（筛选的数据源不同
                        数据源           位置		    关键字
	分组前筛选：    原始表	   group by子句前面	    where
	分组后筛选：分组后的结果集   group by子句后面	    having
	①分组函数做条件，肯定是放在having子句中
	②能用分组前筛选的，优先考虑用分组前筛选
	2）group by子句支持单个字段分组，多个字段分组，
	（多个字段之间用逗号隔开无顺序要求），表达式或函数（用的较少）
	3）可添加排序（放在group by后）
~~~

### 连接查询

~~~sql
1. 连接查询：又称多表查询，当查询的字段来自多个表，就会用到连接查询
2. 分类：
	内连接：等值连接，非等值连接，自连接
	外连接：左外连接，右外连接，全外连接
	交叉连接
3.各连接详细解读
	1）等值连接
    ①多表等值连接的结果为多表的交集部分
    ②n表连接，至少需要n-1个连接条件
    ③多表的顺序无要求
    ④一般需要为表起别名
    ⑤可以搭配前面介绍的所有查询子句使用，比如排序，分组，筛选
    2）非等值连接
    3）自连接
    4）内连接
    select 查询列表
    from 表1 别名
    inner join 表2 别名
    on 连接条件；
    5）外连接
    应用场景：用于查找一个表中有，另一个表中没有的记录
     i.外连接的查询结果为主表中所有的记录
       如果从表中有和它匹配的，则显示匹配的值
       如果从表中没有和它匹配的，则显示null
       外连接查询结果=内连接结果+主表中有而从表中没有的记录
    ii.左外连接：left jon左边的是主表
       右外连接：right join右边的是主表
    iii.左外和右外交换两个表的顺序，可以实现同样的效果
    iV.全外连接=内连接结果+表1有但表2没有+表2有但表1没有
~~~

### 子查询

~~~sql
1.子查询：出现在其他语句内部的select语句，称为子查询或内查询
外部的查询语句，称为主查询或外查询
2.分类：
按子查询出现的位置：
	     select后面：仅仅支持标量子查询
	     from后面：支持表子查询
      ☆ where或者having后面：标量子查询，列子查询，行子查询
	     exists后面（相关子查询）：表子查询
按结果集的行列数不同：
	    标量子查询（结果集只有一行一列）
		列子查询（结果集只有一列多行）
		行子查询（结果集有一行多列）
		表子查询（结果集一般为多行多列）
		
3.解释：
1)where或者having后面
	特点：
①子查询放在小括号内
②子查询一般放在条件右侧
③标量子查询，一般搭配单行操作符使用
> < >= <= = <>
列子查询一般搭配多行操作符使用
IN/NOT IN、ANY/SOME、ALL
④子查询的执行优先于主查询执行
2)select后面
3）from 后面
4）exists后面
~~~

### 分页查询

~~~sql
1.应用场景：当要显示的数据一页显示不全，需要分页提交sql请求
2.语法：
		select 查询列表
		from 表
		【join type join 表2
		where 筛选条件
		group by 分组字段
		having 分组后的筛选
		order by 排序的字段】
		limit offset，size;
	说明：offset:要显示条目的起始索引，起始索引从0开始
		size：要显示的条目数
		①limit语句放在查询语句的最后
		②公式
		要显示的页数 page，每页的条目数size
		select 查询列表
		from 表
		limit (page-1)*size,size;
~~~

### 表数据相关（DML）

~~~sql
1. 插入语句insert
    方式一：insert into 表名(列名,...) values(值1，...);
    方式二：insert into 表名 set 列名=值，列名=值...
2. 删除语句delete
	update 表名
    set 列=新值,列=新值,...
    where 筛选条件;
3. 更新语句update
	delete from 表名 where 筛选条件
~~~

### 数据库或表结构相关（DDL语句）

~~~sql
常见约束

CREATE TABLE 表名(
	字段名 字段类型 列级约束
	字段名 字段类型，
	表级约束
);

含义：一种限制，用于限制表中的数据，为了保证表中数据的准确性和可靠性

分类：六大约束
	not null:非空，用于保证该字段的值不能为空。比如姓名、学号等
	default：默认，用于保证该字段有默认值。比如性别
	primary key：主键，用于保证该字段的值有唯一性，并且非空。比如学号
	unique：唯一，保证该字段的值有唯一性，可以为空。比如座位号
	check：检查约束【mysql不支持】，比如年龄性别
	foreign key：外键，用于限制两个表的关系，保证该字段值必须来自于主表关联列的值
		    在从表添加外键约束，用于引用主表中某列的值
		    比如：员工表的部门编号、工种号

添加约束的时间：
	1、创建表时
	2、修改表时
约束的添加分类：
	1、列级约束：六大约束语法上都支持，但外键约束没有效果
	2、表级约束：除了非空、默认约束，其他都支持
~~~

###  事务

事务：一个或一组sql语句组成一个执行单元，这个执行单元要么全部执行，要么全部不执行。如果单元中某条sql语句一旦执行失败或产生错误，整个单元将会回滚。

~~~sql
/*
事务的创建

1、隐式事务：事务没有明显的开启和结束的标记
比如insert、update、delete语句

delete from 表 where id=1；

2、显式事务：事务具有明显的开启和结束的标记
前提：必须先设置自动提交功能为禁用
SHOW VARIABLES LIKE '%autocommit%';
set autocommit=0;

步骤1：开启事务
set autocommit=0;
start transaction;#可选的

步骤2：编写事务中的sql语句(select,insert,update,delete增删改查，不包括create，drop这些)
语句1;
语句2;
...

步骤3：结束事务
commit;提交事务
rollback;回滚事务
save point 节点名;#设置保存点

*/

CREATE DATABASE test;

CREATE TABLE account(
	id INT PRIMARY KEY AUTO_INCREMENT,
	username VARCHAR(20),
	balance DOUBLE
);
INSERT INTO account(username,balance)
VALUES('张无忌',1000),('赵敏',1000);

#演示事务的使用步骤
SET autocommit=0;
#编写一组事务的语句
UPDATE account SET balance=500 WHERE username='张无忌';
UPDATE account SET balance=1500 WHERE username='赵敏';

#结束事务
#commit;
ROLLBACK;#把500,1500改成1000,1000，执行回滚，发现还是500,1500

SELECT * FROM account;

#演示savepoint的使用
SET autocommit=0;
START TRANSACTION;

DELETE FROM account WHERE id=1;
SAVEPOINT a;#设置保存点
DELETE FROM account WHERE id=2;

ROLLBACK TO a;#回滚到保存点
SELECT * FROM account;#1号删了，2号没删
~~~

### 存储过程

含义：
一组预先编译好的sql语句的集合，理解成批处理语句

好处：
1、提高代码的重用性
2、简化操作
3、减少了编译次数，并且减少了和数据库服务器的连接次数，提高了效率

~~~sql
#一、创建语法

CREATE PROCEDURE 存储过程名(参数列表)
BEGIN
	存储过程体（一组合法的SQL语句）
END

注意：
1、参数列表包含三部分
参数模式 参数名 参数类型
举例：
IN stuname VARCHAR(20)

参数模式：
IN:该参数可以作为输入，即需要调用方传入值
OUT:参数可以作为输出，即可以作为返回值
INOUT:该参数既可以作为输入又可以作为输出，也就是既需要传入值，又可以返回值

2、如果存储过程体只有一句话, BEGIN END 可以省略
存储过程体中每条sql语句结尾必须加分号
存储过程的结尾可以使用 DELIMITER 重新设置
语法：
DELIMITER 结束标记
例如：
DELIMITER $

#二、调用语法
CALL 存储过程名(实参列表);
~~~

### 函数

~~~sql
#一、创建语法
CREATE FUNCTION 函数名(参数列表) RETURNS 返回类型
BEGIN
	函数体
END
/*
注意：
1、参数列表包含两部分-----参数名 参数类型

2、函数体：肯定会有return语句，如果没有会报错
如果return语句没有放在函数体最后也不报错，但不建议

return 值;

3、当函数体只有一句话可以省略begin，end

4、使用delimiter语句设置结束标记

*/

#二、调用语法
SELECT 函数名(参数列表)
~~~

### 代码示例

~~~sql
# 1.query one field from a table
select last_name from employees;

# 2.query fields from a table
select last_name,salary,email from employees;

# 3.query all fields from a table
select * from employees;

# 4.query const values
select 100;

-- 5.give an alias
# use as for the keyword
select last_name as 姓 from employees;
select last_name 姓 from employees;

# 6. 去重
# 查询员工表中所有涉及到的部门编号
select distinct department_id from employees;

# 查询员工姓和名连接成一个字段，并显示为姓名
select concat(last_name,first_name) 姓名 from employees;
# 判断是否为空,为空返回0
select IFNULL(commission_pct,0) 奖金率,commission_pct from employees;

======================================================================
-- 1. 查询工资>12000的员工信息
select * from employees where salary>12000;

-- 2. 查询部门编号不等于90号的员工名和部门编号
select last_name,department_id from employees where department_id!=90;

-- 3. 查询工资在10000到20000之间的员工名，工资和奖金
select 
	last_name,
	salary,
	commission_pct
from
	employees
where
	salary between 10000 and 20000;
	

select 
	last_name,
	salary,
	commission_pct
from
	employees
where
	salary>=10000 and salary<=20000;
	
	-- 4. 查询部门编号不在90-110之间，或者工资高于15000的员工信息
	select
		*
	from 
		employees
	where
		department_id not in(90,110) or salary>15000;
		
	select
		*
	from 
		employees
	where
		department_id<90 or department_id>110 or salary>15000;
		
-- 5. 查询员工名中包含字符a的员工信息
	select * from employees where last_name like '%a%';
	
-- 6. 查询员工名中第3个字符为n，第五个字符为l的员工名和工资
	select
		last_name,
		salary
	from
		employees
	where
		last_name like '__n_l%';
		
-- 7. 查询员工名中第二个字符为_的员工名（转义字符）
	select
		last_name
	from
		employees
	where
		last_name like '_\_%';
		
-- 8. 查询员工编号在100到120之间的员工信息
	select
		*
	from
		employees
	where
		employee_id between 100 and 120;
		
		
-- 9. 查询员工的工种编号是 IT_PROT, AD_VP, AD_PRES中的一个的员工名和工种编号
	select
		last_name,
		job_id
	from
		employees
	where
		job_id in('IT_PROT', 'AD_VP','AD_PRES');
		
		
-- 10. 查询没有奖金的员工名和奖金率
	select
		last_name,
		commission_pct
	from
		employees
	where
		commission_pct is null;
#安全等于  <=>  is null可以换成<=> null

-- 11. 查询员工信息，要求工资从高到低排序
select * from employees order by salary DESC;

-- 12. 查询部门编号>=90的员工信息，按入职时间的先后进行排序
select * from employees where department_id>=90 order by hiredate;

-- 13. 按年薪高低显示员工的信息和年薪[按表达式排序]
select *,12*salary 年薪 from employees order by 12*salary;

-- 14. 按姓名的长度显示员工的姓名和工资 [按函数排序]
select last_name,salary from employees order by LENGTH(last_name);

-- 15.查询员工信息，要求先按工资升序，再按员工编号降序 [按多个字段排序]
select * from employees order by salary ASC,employee_id DESC;


-- 16.length 获取参数值的字节个数
select length('hnon');

-- 17.concat 拼接字符串（用下划线拼接）
select concat(last_name,'.',first_name) from employees;

-- 18.变大写，变小写
select upper('tom');
select lower('TOM');

-- 19.substr,substring
# 注意：索引从1开始
select substr('chenwenjian',5);
select substr('chenwenjian',5,3);

-- 20.instr 返回子串的起始索引，找不到返回0
select instr('chenwenjian','wenjian');

-- 21.trim 去掉首尾指定字符
select trim('          chenwenjian     ');
select trim('a'from'aaa aabbbchenwenjianbbbbaaa');

-- 22.lpad 用指定的字符实现左填充指定长度
select lpad('chenwenjian',20,'**');

-- 23.rpad  用指定的字符实现右填充指定长度
select rpad('chen',10,'++++');

-- 24.replace 替换
select replace('chenwenjian','wen','whymechen');

-- 25.round 四舍五入
select round(3.14);
#1.57,小数点后保留2位
SELECT ROUND(1.567,2);

-- 26. ceil 向上取整，返回>=该参数的最小整数
select ceil(5.6);

-- 27.floor 向下取整，返回<=该参数的最大整数
select floor(5.6);

-- 28.truncate 截断
select truncate(1.6897438297423,5);

-- 29.mod 取余
select mod(10,-3);

-- 30.now 返回当前系统日期加时间
select now();

-- 31.curdate 返回当前系统日期，不包含时间
select curdate();

-- 32.返回当前系统日期，不包含时间
select year(now());

-- 33.str_to_date 将日期格式字符串转换成指定格式日期
-- %Y 四位的年份
-- %y 2位的年份
-- %m 月份 （01,02，...12）
-- %c 月份（1,2，..., 12）
-- %d 日
-- %H小时（24）%h（12）
-- %i 分钟  %s秒
select str_to_date('2020-5-8','%Y-%m-%d');

-- 33.date_format 将日期转换成字符
select date_format(now(),'%Y/%m/%d');

-- 34.if
select if(6>9,'true','false');

-- 35.查询员工的工资：要求
-- 部门号=30，显示的工资为1.1倍
-- 部门号=40，显示的工资为1.2倍
-- 部门号=50，显示的工资为1.3倍
-- 其他部门显示原工资
SELECT salary,department_id,
CASE department_id
WHEN 30 THEN salary*1.1
WHEN 40 THEN salary*1.2
WHEN 50 THEN salary*1.3
ELSE salary
END AS 新工资
FROM employees;

-- 36.sum 求和、avg平均值、max、min、count计算个数
select sum(salary) from employees;
select avg(salary) from employees;
select max(salary) from employees;
SELECT min(salary) from employees;
select count(salary) from employees;

-- 37.查询每个工种的最高工资
select max(salary),job_id from employees group by job_id;

-- 38.查询每个位置上的部门个数
select count(*),department_id from departments group by location_id;

-- 39.查询邮箱中包含a字符的，每个部门的平均工资
select avg(salary) from employees where email like '%a%' group by department_id;
-- select avg(salary) from employees group by department_id having email like '%a%';

-- 40.查询有奖金的每个领导手下员工的最高工资

-- 41.查询哪个部门的员工个数大于2
select department_id,count(*) from employees group by department_id having count(*)>2;

-- 42.查询员工名和对应的部门名
select last_name,department_name from employees,departments where employees.department_id=departments.department_id;

-- 43.查询员工名和上级的名称
select e.last_name 员工名字,m.last_name 上级名字 from employees e,employees m where e.manager_id=m.department_id;

-- 44.查询员工名，部门名
select e.last_name,d.department_name from employees e inner join departments d on e.department_id=d.department_id;

-- 45.查询部门个数>3的城市名和部门个数（添加分组+筛选）
select l.city,count(*) 部门个数 
from departments d 
inner join locations l 
on d.location_id=l.location_id 
group by city 
having count(*)>3;

-- 46.查询哪个城市没有部门
select locations.city from locations left join departments on departments.location_id=locations.location_id where departments.department_id is null;


-- 47.谁的工资比Abel高
select last_name from employees where salary>(select salary from employees where last_name='Abel');

-- 48.返回job_id与141号员工相同，salary比143号员工多的员工姓名，
-- job_id和工资
select last_name,job_id,salary from employees where salary>(select salary from employees where employee_id=143) and job_id=(select job_id from employees where employee_id=141);

-- 49.返回location_id是1400或1700的部门中所有员工姓名
select last_name from employees where department_id in(select distinct department_id from departments where location_id=1400 or location_id= 1700);

-- 49.返回其他工种中比job_id为‘IT_PROG'部门任一工资低的员工信息
select * from employees where salary<all(select distinct salary from employees where job_id='IT_PROG') and job_id <> 'IN_PROG';

-- 50.查询员工编号最小并且工资最高的员工信息
select * from employees where employee_id=(select min(employee_id) from employees) and salary=(select max(salary) from employees);

-- 51.查询每个部门的员工个数
select department_name,(select count(*) from employees where employees.department_id=departments.department_id) from departments;

-- 52.查询有员工的部门名
select department_name from departments where exists(select * from employees where departments.department_id=employees.department_id);

-- 53.查询第11条——第25条员工信息
select * from employees limit 11,15; 
~~~

## 操作Json数据

参考：

* [mybatis plus使用mysql中的json类型数据]([mybatis plus使用mysql中的json类型数据 (1024s.top)](http://1024s.top/blog/detail?blogId=49772))

示例表结构：

~~~sql
CREATE TABLE `json_test`(
id BIGINT NOT NULL AUTO_INCREMENT COMMENT 'id',
roles JSON DEFAULT NULL COMMENT '角色',
project JSON DEFAULT NULL COMMENT '项目',
PRIMARY KEY(id)
);
~~~

### 数据插入

可以通过 INSERT INTO 语句将 JSON 数据插入到表中。

~~~sql
INSERT INTO my_table (json_column) VALUES ('{"key": "value"}');

INSERT json_test(roles,project) VALUES('[{"id":10001,"name":"管理员"},{"id":10002,"name":"开发"},{"id":10003,"name":"测试"}]','{"id": 11111, "name": "项目1"}');
~~~

也可以使用函数json_object，进行数据新增。

~~~sql
insert into user_test(user_name, details) values
('lily', JSON_OBJECT("phone","18500001111", "sex",1,"age",46,"email","1233@qq.com", "address",JSON_OBJECT("country","CN","province","上海市","city","上海市")));
~~~

还可以使用函数`JSON_INSERT(json_doc,path,val[,path,val]...)`仅当指定位置或指定key的值不存在时，才执行插入操作。

~~~sql
select json_insert('1','$[0]',"10");
~~~

### 数据查询

可以使用 `->` 或 `->>` 运算符来查询 JSON 字段的值。

* `->` 返回一个 JSON 对象或数组
* `->>` 返回一个字符串。

~~~sql
SELECT json_column->"$.key" AS value FROM my_table;
SELECT json_column->>"$.key" AS value FROM my_table;
~~~

可以使用 `->>` 运算符在 WHERE 子句中查询 JSON 字段的值。例如：

```sql
SELECT * FROM my_table WHERE json_column->>"$.key" = 'value';
```

还可以使用函数`json_extract(json_doc,path[,path]...)`其中，json_doc 是 JSON 文档，path 是路径。该函数会从 JSON 文档提取指定路径（path）的元素。如果指定 path 不存在，会返回 NULL。可指定多个 path，匹配到的多个值会以数组形式返回。

> `->`和`->>`都是语法糖，在实际使用的时候都会转化为JSON_EXTRACT

~~~sql
select json_extract('[10, 20, [30, 40]]', '$[2]');

select json_extract('[10, 20, [30, 40]]', '$[0 to 1]');

select json_extract('[10, 20, [30, 40]]', '$[*]');
~~~



### 数据更新

可以使用 `JSON_SET` 函数来更新 JSON 数据的特定字段。例如：

```sql
UPDATE my_table SET json_column = JSON_SET(json_column, "$.key", "new_value") WHERE id = 1;
```

`json_replace(json_doc,path,val[,path,val]...)`替换已经存在的值。

### 数据删除

可以使用 `JSON_REMOVE` 函数来删除 JSON 数据中的特定字段。例如：

```sql
UPDATE my_table SET json_column = JSON_REMOVE(json_column, "$.key") WHERE id = 1;
```

## 经典问题分析&解决

1. 自增id用完了怎么办？

2. 自增主键为什么不连续？

3. count(*)为什么慢？

4. 如何清空表数据

	* `TRUNCATE TABLE table_name;`
	* `DELETE FROM table_name;`
	* `DROP TABLE table_name;`
	
	| 操作方式       | 速度 | 可回滚 | 自增重置 | 外键友好 | 日志量 | 推荐场景                      |
	| -------------- | ---- | ------ | -------- | -------- | ------ | ----------------------------- |
	| TRUNCATE TABLE | 快   | 否     | 是       | 差       | 少     | 彻底清空表数据，追求性能优先  |
	| DELETE FROM    | 慢   | 是     | 否       | 好       | 多     | 需要事务、触发器或记录 binlog |
	| DROP + CREATE  | 中等 | 否     | 是       | 差       | 多     | 需重建表结构（含清空数据）    |
	
5. 如何为大表新增字段？

   * 影子表
   * 扩展表
   * json扩展字段
## 参考资料

书籍：

* 《高性能MySQL》
* 《SQL必知必会》
* 《MySQL技术内幕  InnoDB存储引擎》
* 《MySQL是怎样运行的：从根上理解MySQL》

网站：

* https://www.percona.com/blog/#

练习：

* 常用SQL语句练习案例链接：https://www.cnblogs.com/Diyo/p/11424844.html
* 牛客网：https://www.nowcoder.com/
* 力扣