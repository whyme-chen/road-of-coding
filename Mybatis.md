---
title: Mybatis
category:
  - 框架与中间件
tag:
  - 框架中间件
  - Mybatis
---

# Mybatis

官网参考文档：

* https://mybatis.org/mybatis-3/zh/getting-started.html
* mybatis-generator：https://mybatis.org/generator/
* mybatis通用Mapper：https://github.com/abel533/Mapper

## Mybatis简介

1. 原始jdbc操作分析

   * 硬编码（mybatis使用配置文件解决）
   * 注册驱动，获取连接
     * sql语句
   * 操作繁琐（mybatis自动完成）
     * 手动设置参数
     * 手动封装结果集

   ![image-20220420142447641](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220420142447641.png)

2. mybatis概述

   ![image-20220420142638250](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220420142638250.png)

## 快速入门

1. 开发步骤

   * 创建数据库表，定义对应POJO类
   * 引入mybatis模块包
   * 编写mybatis核心配置文件
   * 编写sql映射文件
   * 加载核心配置文件获得会话对象执行sql语句

   ![image-20220420143426954](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220420143426954.png)

   ```xml
   <!--UserMapper.xml-->
   <?xml version="1.0" encoding="UTF-8" ?>
   <!DOCTYPE mapper PUBLIC "-//mybatis.org//DTD Mapper 3.0//EN" "http://mybatis.org/dtd/mybatis-3-mapper.dtd">
   <mapper namespace="userMapper">
       <select id="findAll" resultType="org.example.domain.User">
           select * from user
       </select>
   </mapper>
   ```

   ```xml
   <!--SQLMapperConfig.xml-->
   <?xml version="1.0" encoding="UTF-8" ?>
   <!DOCTYPE configuration PUBLIC "-//mybatis.org//DTD Config 3.0//EN" "http://mybatis.org/dtd/mybatis-3-config.dtd">
   <configuration>
       <!--数据源环境-->
       <environments default="development">
           <environment id="development">
               <transactionManager type="JDBC"></transactionManager>
               <dataSource type="POOLED">
                   <property name="driver" value="com.mysql.cj.jdbc.Driver"/>
                   <property name="url" value="jdbc:mysql://localhost/test?serverTimezone=UTC"/>
                   <property name="username" value="root"/>
                   <property name="password" value="4112"/>
               </dataSource>
           </environment>
       </environments>
   
       <!--加载映射文件-->
       <mappers>
           <mapper resource="org/example/mapper/UserMapper.xml"></mapper>
       </mappers>
   
   </configuration>
   ```

   ```java
   //测试类
   package org.example.test;
   
   import org.apache.ibatis.io.Resources;
   import org.apache.ibatis.session.SqlSession;
   import org.apache.ibatis.session.SqlSessionFactory;
   import org.apache.ibatis.session.SqlSessionFactoryBuilder;
   import org.junit.Test;
   
   import java.io.IOException;
   import java.io.InputStream;
   import java.util.List;
   
   public class MybatisTest {
   
       @Test
       public void test1() throws IOException {
           //获得核心配置文件
           InputStream resourceAsStream = Resources.getResourceAsStream("SqlMapperConfig.xml");
           //获得session工厂对象
           SqlSessionFactory sqlSessionFactory = new SqlSessionFactoryBuilder().build(resourceAsStream);
           //获得session会话对象
           SqlSession sqlSession = sqlSessionFactory.openSession();
           //执行操作 参数：namespace+id
           List<Object> userList = sqlSession.selectList("userMapper.findAll");
        System.out.println(userList);
           sqlSession.close();
   
       }
   }
   ```

2. Mybatis映射文件

   ![image-20220420144902922](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220420144902922.png)

3. Mybatis核心配置文件概述

   参考文档：https://mybatis.org/mybatis-3/zh/configuration.html#properties

   ![image-20211120114452462](https://cdn.jsdelivr.net/gh/whyme-chen/Image/imgimgimage-20211120114452462.png)

   > * environments标签
   >
   >   * 事务管理器（transactionManager）
   >     * JDBC：直接使用JDBC的提交和回滚设置，依赖于从数据源得到的连接来管理事务作用域
   >     * MANAGED：几乎没作用，从来不提交或回滚一个连接，而是让容器来管理事务的整个生命周期（比如JEE应用服务器的上下文）。默认情况下它会关闭连接，然而一些容器不希望如此，因此需要将closeConnection属性设置为false来阻止它默认的关闭行为。
   >   * 数据源（dataSource）
   >     * UNPOOLED：这种数据源的实现知识每次被请求时打开和关闭连接
   >     * POOLED：这种数据源的实现利用“池”的概念将JDBC连接对象组织起来
   >     * JNDI：这种数据源的实现是为了能在如EJB或应用服务器这类容器中使用，容器客户集中或在外部配置数据源，然后放置一个JNDI上下文引用。
   >
   >   ![image-20211120114926933](https://cdn.jsdelivr.net/gh/whyme-chen/Image/imgimgimage-20211120114926933.png)
   >
   > * mapper标签：该标签的作用是加载映射，加载方式有如下几种
   >
   >   * 使用相对于类路径的资源引用， 例如: &lt;mapper resource=" org/mybatis/builder/AuthorMapper.xml"/&gt;
   >   * 使用完全限定资源定位符(URL) ，例如: &lt;mapper url=”file://var/mappers/AuthorMapper.xml"/&gt;
   >   * 使用映射器接口实现类的完全限定类名，例如: &lt;mapper class= "org.mybatis.builder.AuthorMapper"/&gt;
   >   * 将包内的映射器接口实现全部注册为映射器, 例如: &lt;package name=" org.mybatis.builder"/&gt;
   >
   > * properties标签
   >
   >   ![image-20211120115019690](https://cdn.jsdelivr.net/gh/whyme-chen/Image/imgimage-20211120115019690.png)
   >
   > * typeAliases标签：自定义别名
   >
   >   ![image-20211120115105853](https://cdn.jsdelivr.net/gh/whyme-chen/Image/imgimage-20211120115105853.png)
   >
   > * typerHandlers标签
   >
   >   ![image-20220420162953584](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220420162953584.png)
   >
   >   ![image-20220420163107986](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220420163107986.png)
   >
   > * plugins标签

   ```xml
   <?xml version="1.0" encoding="UTF-8" ?>
   <!DOCTYPE configuration PUBLIC "-//mybatis.org//DTD Config 3.0//EN" "http://mybatis.org/dtd/mybatis-3-config.dtd">
   <configuration>
       <!--数据源环境-->
       <environments default="development">
           <environment id="development">
               <transactionManager type="JDBC"></transactionManager>
               <dataSource type="POOLED">
                   <property name="driver" value="com.mysql.cj.jdbc.Driver"/>
                   <property name="url" value="jdbc:mysql://localhost/test?serverTimezone=UTC"/>
                   <property name="username" value="root"/>
                   <property name="password" value="4112"/>
               </dataSource>
           </environment>
       </environments>
   
       <!--加载映射文件-->
       <mappers>
           <mapper resource="org/example/mapper/UserMapper.xml"></mapper>
       </mappers>
   
   </configuration>
   ```

4. 相关API

   * SqlSessionFactoryBuilder

     ![image-20220420152903129](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220420152903129.png)

   * SqlSessionFactory

     ![image-20220420153035158](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220420153035158.png)

   * SqlSession

     ![image-20220420153241622](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220420153241622.png)

## Mybatis的基本增删改查操作

1. 插入操作

   > ![image-20220420150803384](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220420150803384.png)

   ```xml
   <?xml version="1.0" encoding="UTF-8" ?>
   <!DOCTYPE mapper PUBLIC "-//mybatis.org//DTD Mapper 3.0//EN" "http://mybatis.org/dtd/mybatis-3-mapper.dtd">
   <mapper namespace="userMapper">
       <!--查询操作-->
       <select id="findAll" resultType="org.example.domain.User">
           select * from user
       </select>
       <!--插入操作-->
       <insert id="save" parameterType="org.example.domain.User">
           insert into user values (#{id},#{username},#{password})
       </insert>
       <!--修改操作-->
       <!--删除操作-->
   </mapper>
   ```

   ```java
   package org.example.test;
   
   import org.apache.ibatis.io.Resources;
   import org.apache.ibatis.session.SqlSession;
   import org.apache.ibatis.session.SqlSessionFactory;
   import org.apache.ibatis.session.SqlSessionFactoryBuilder;
   import org.example.domain.User;
   import org.junit.Test;
   
   import java.io.IOException;
   import java.io.InputStream;
   import java.util.List;
   
   public class MybatisTest {
   
       @Test
       public void test1() throws IOException {
           //模拟User对象
           User user = new User();
           user.setUsername("tom");
           user.setPassword("abcd");
   
           //获得核心配置文件
           InputStream resourceAsStream = Resources.getResourceAsStream("SQLMapperConfig.xml");
           //获得session工厂对象
           SqlSessionFactory sqlSessionFactory = new SqlSessionFactoryBuilder().build(resourceAsStream);
           //获得session会话对象
           SqlSession sqlSession = sqlSessionFactory.openSession();
           //执行操作 参数：namespace+id
   
   //        List<Object> userList = sqlSession.selectList("userMapper.findAll");
   //        System.out.println(userList);
   
           int insert = sqlSession.insert("userMapper.save", user);
           System.out.println(insert);
   
           /*Mybatis执行更新操作，提交事务*/
           sqlSession.commit();
   
           sqlSession.close();
   
       }
   }
   ```

2. 修改操作

   ```xml
   <?xml version="1.0" encoding="UTF-8" ?>
   <!DOCTYPE mapper PUBLIC "-//mybatis.org//DTD Mapper 3.0//EN" "http://mybatis.org/dtd/mybatis-3-mapper.dtd">
   <mapper namespace="userMapper">
       <!--查询操作-->
       <select id="findAll" resultType="org.example.domain.User">
           select * from user
       </select>
       <!--插入操作-->
       <insert id="save" parameterType="org.example.domain.User">
           insert into user values (#{id},#{username},#{password})
       </insert>
       <!--修改操作-->
       <update id="update" parameterType="org.example.domain.User">
           update user set username=#{username},password=#{password} where id=#{id}
       </update>
       <!--删除操作-->
   </mapper>
   ```

   ```java
   package org.example.test;
   
   import org.apache.ibatis.io.Resources;
   import org.apache.ibatis.session.SqlSession;
   import org.apache.ibatis.session.SqlSessionFactory;
   import org.apache.ibatis.session.SqlSessionFactoryBuilder;
   import org.example.domain.User;
   import org.junit.Test;
   
   import java.io.IOException;
   import java.io.InputStream;
   import java.util.List;
   
   public class MybatisTest {
   
       @Test
       public void test1() throws IOException {
           //模拟User对象
           User user = new User();
           user.setId(6);
           user.setUsername("Lucy");
           user.setPassword("dcba");
   
           //获得核心配置文件
           InputStream resourceAsStream = Resources.getResourceAsStream("SQLMapperConfig.xml");
           //获得session工厂对象
           SqlSessionFactory sqlSessionFactory = new SqlSessionFactoryBuilder().build(resourceAsStream);
           //获得session会话对象
           SqlSession sqlSession = sqlSessionFactory.openSession();
           //执行操作 参数：namespace+id
   
   //        /*Mybatis执行更新操作，提交事务*/
   //        sqlSession.commit();
   
           //修改操作
           int update = sqlSession.update("userMapper.update", user);
           System.out.println(update);
           sqlSession.commit();
   
           sqlSession.close();
   
       }
   }
   ```

3. 删除操作

   ```xml
   <?xml version="1.0" encoding="UTF-8" ?>
   <!DOCTYPE mapper PUBLIC "-//mybatis.org//DTD Mapper 3.0//EN" "http://mybatis.org/dtd/mybatis-3-mapper.dtd">
   <mapper namespace="userMapper">
       <!--查询操作-->
       <select id="findAll" resultType="org.example.domain.User">
           select * from user
       </select>
       <!--插入操作-->
       <insert id="save" parameterType="org.example.domain.User">
           insert into user values (#{id},#{username},#{password})
       </insert>
       <!--修改操作-->
       <update id="update" parameterType="org.example.domain.User">
           update user set username=#{username},password=#{password} where id=#{id}
       </update>
       <!--删除操作-->
       <delete id="delete" parameterType="org.example.domain.User">
           delete from user where id=#{id}
       </delete>
   </mapper>
   ```

   ```java
   package org.example.test;
   
   import org.apache.ibatis.io.Resources;
   import org.apache.ibatis.session.SqlSession;
   import org.apache.ibatis.session.SqlSessionFactory;
   import org.apache.ibatis.session.SqlSessionFactoryBuilder;
   import org.example.domain.User;
   import org.junit.Test;
   
   import java.io.IOException;
   import java.io.InputStream;
   import java.util.List;
   
   public class MybatisTest {
   
       @Test
       public void test1() throws IOException {
           //模拟User对象
           User user = new User();
           user.setId(6);
           user.setUsername("Lucy");
           user.setPassword("dcba");
   
           //获得核心配置文件
           InputStream resourceAsStream = Resources.getResourceAsStream("SQLMapperConfig.xml");
           //获得session工厂对象
           SqlSessionFactory sqlSessionFactory = new SqlSessionFactoryBuilder().build(resourceAsStream);
           //获得session会话对象
           SqlSession sqlSession = sqlSessionFactory.openSession();
           //执行操作 参数：namespace+id
   
           //查询操作
   //        List<Object> userList = sqlSession.selectList("userMapper.findAll");
   //        System.out.println(userList);
   
           //插入操作
   //        int insert = sqlSession.insert("userMapper.save", user);
   //        System.out.println(insert);
   //
   //        /*Mybatis执行更新操作，提交事务*/
   //        sqlSession.commit();
   
           //修改操作
   //        int update = sqlSession.update("userMapper.update", user);
   //        System.out.println(update);
   //        sqlSession.commit();
   
           //删除操作
           int delete = sqlSession.delete("userMapper.delete", user);
           System.out.println(delete);
           sqlSession.commit();
   
           sqlSession.close();
   
       }
   }
   ```

4. 查询操作

   > 在进行查询时表的列名和实体类的字段名不一致时，解决方法如下：
   >
   > * 给列起别名或者使用sql片段
   > * 使用resultMap进行映射

## Mapper代理

1. 传统实现方式：手动对Dao进行实现

2. 代理开发方式：由Mybatis实现Dao接口

   > 1.定义与SQL映射文件同名的Mapper接口，并且将Mapper接口和SQL映射文件放置在同- -目录下
   > 2.设置SQL映射文件的namespace属性为Mapper接口全限定名
   > 3.在Mapper接口中定义方法，方法名就是SQL映射文件中sq|语句的id,并保持参数类型和返回值
   > 类型一致
   > 4.编码：通过SqlSession的getMapper方法获取Mapper接口的代理对象。调用对应方 法完成sq的执行
   >
   > 细节:如果Mapper接口名称和SQL映射文件名称相同,并在同一目录下，则可以使用包扫描的方式简
   > 化SQL映射文件的加载

   ```java
   UserMapper userMapper = sqlSession.getMapper(UserMapper.class);
           List<User> users = userMapper.selectAll();
   ```

   ![image-20211120112940959](https://cdn.jsdelivr.net/gh/whyme-chen/Image/imgimage-20211120112940959.png)

![image-20220420155719754](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220420155719754.png)

## 动态sql

1. if

   ![image-20220420162833609](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220420162833609.png)

2. foreach

3. sql片段抽取

## 映射文件

## 多表操作

1. 一对一模型

   ![image-20220420164024347](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220420164024347.png)

   方式一：在映射的xml中使用resultMap进行封装

   ![image-20220420164917540](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220420164917540.png)

   方式二：使用association进行配置

2. 一对多模型

   ![image-20220420165829725](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220420165829725.png)

3. 多对多模型

## 注解开发

1. 常用注解

   ![image-20220420170043582](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220420170043582.png)

   ~~~java
   1. @Insert：实现新增功能
   @Insert("insert into user(id,name) values(#{id},#{name})")
   public int insert(User user);
   
   2. @Update注解：实现更新功能
   @Update("update user set name= #{name},sex = #{sex},age =#{age} where id = #{id}")
   void updateUserById(User user);
   
   3. @Delete注解：实现删除功能
   @Delete("delete from  user  where id =#{id}")
   void deleteById(Integer id);
   
   4. @Select注解：实现查询功能
   @Select("Select * from user")
   List&lt;User&gt; queryAllUser();
   
   
   1. @Result注解。
   2. @Results注解。
   3. @ResultMap是结果集映射的三大注解。
   
   @Select({"select id, name, class_id from student"})
   @Results(id="studentMap", value={
       @Result(column="id", property="id", jdbcType=JdbcType.INTEGER, id=true),
       @Result(column="name", property="name", jdbcType=JdbcType.VARCHAR),
       @Result(column="class_id ", property="classId", jdbcType=JdbcType.INTEGER)
   })
   List&lt;Student&gt; selectAll();
   
   @Select({"select id, name, class_id from student where id = #{id}"})
   @ResultMap(value="studentMap")
   Student selectById(integer id);
   ~~~

   > 注意：使用注解时，则没有mapper映射文件,但此时应该在核心配置文件中配置加载映射关系。配置如下：
   >
   > ```xml
   > <!--加载映射关系-->
   > &lt;mappers&gt;
   >  <!--指定接口所在包-->
   >  &lt;package name="com.chen.dao"/&gt;
   > &lt;mappers&gt;
   > ```

## 拦截器

参考：

* [Mybatis拦截器(Interceptor)细节+实战MyBatis 的拦截器是一个十分强大的特性，它可以让我们在 M - 掘金](https://juejin.cn/post/7472093270811557925)

MyBatis 中**Executor、ParameterHandler、StatementHandler、ResultSetHandler** 四个拦截节点的**执行先后顺序**是**Executor → ParameterHandler → StatementHandler → ResultSetHandler**，这个顺序严格遵循 SQL 执行的生命周期流程，从执行器触发执行，到参数处理、SQL 语句执行，最后到结果集处理闭环。

1. **Executor（执行器）** ——**第一个执行**，SQL 执行的**入口和总控**

   MyBatis 执行 SQL 时，首先由 Executor 触发（如 SimpleExecutor、ReuseExecutor、BatchExecutor），负责创建 StatementHandler、管理一级 / 二级缓存、处理事务、发起 SQL 执行请求，是整个流程的**发起者和调度者**。

   拦截该节点可做：缓存自定义改造、分页拦截（基础分页）、SQL 执行耗时统计、读写分离路由等。

2. **ParameterHandler（参数处理器）** ——**第二个执行**，SQL 执行前的**参数绑定**

   Executor 创建 StatementHandler 后，会通过 StatementHandler 获取 ParameterHandler，由其负责将 Mapper 中传入的参数（如 #{id}）**解析并绑定到 JDBC 的 PreparedStatement** 中，完成`ps.setXXX()`的操作，是**SQL 执行前的必要步骤**。

   拦截该节点可做：参数自定义格式化（如日期统一转换、敏感参数加密 / 脱敏）、参数校验、动态修改参数值等。

3. **StatementHandler（语句处理器）** ——**第三个执行**，**SQL 的实际执行**

   参数绑定完成后，由 StatementHandler 负责调用 JDBC 的 Statement/PreparedStatement/CallableStatement 执行**实际的 SQL 语句**（`ps.execute()`/`ps.executeQuery()`/`ps.executeUpdate()`），是连接 MyBatis 和 JDBC 的**核心桥梁**。

   该节点是**最常用的拦截点**，拦截后可做：动态拼接 SQL（如通用分页、多租户过滤）、SQL 日志美化、SQL 语法校验、防注入增强等。

4. **ResultSetHandler（结果集处理器）** ——**第四个执行**，SQL 执行后的**结果封装**

   SQL 执行成功后（查询操作），由 ResultSetHandler 负责将 JDBC 返回的 ResultSet 结果集**解析并封装为 Java 实体对象**（如 POJO、Map、List），完成`rs.getXXX()`到实体属性的映射，是 SQL 执行流程的**最后一步**。

   拦截该节点可做：结果集自定义封装（如字段名映射改造、枚举自动转换）、结果数据脱敏、动态修改返回结果、空值默认值填充等。

## 常见面试题

1. 传参时#和$符号有什么不同？

   > \#传入的参数在SQL中显示为字符串（当成一个字符串），会对自动传入的数据加一个双引号。$传入的参数在SqL中直接显示为传入的值。\#可以防止SQL注入的风险（语句的拼接）；但$无法防止Sql注入。一般情况均使用#。

# MybatisPlus

官网地址：https://baomidou.com/pages/226c21/#%E5%88%9D%E5%A7%8B%E5%8C%96%E5%B7%A5%E7%A8%8B

## 简介

1. 简介

2. 特性

3. 架构

   ![image-20220420172055210](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220420172055210.png)

## 快速开始

（以在springboot项目）

## 通用CRUD操作

1. TableId
2. TableField：常用于解决属性名与字段名不一致问题，属性字段不在表中问题

## 代码生成器

```java
/**
     * 代码生成器
     */
    @Test
    public void testGenerator(){
        FastAutoGenerator.create("jdbc:mysql://localhost:3306/ordering_system?serverTimezone=UTC",
                "root",
                "4112")
                .globalConfig(builder -> {
                    builder.author("whyme-chen") // 设置作者
                            .enableSwagger() // 开启 swagger 模式
                            .outputDir(System.getProperty("user.dir")+"/src/main/java/"); // 指定输出目录
                })
                .packageConfig(builder -> {
                    builder.parent("com.chen") // 设置父包名
                            .entity("pojo")
                            .pathInfo(Collections.singletonMap(OutputFile.xml, "resources/com/example/mapper")); // 设置mapperXml生成路径
                })
                .strategyConfig(builder -> {
                    builder.addInclude("address_book","category","dish","dish_flavor",
                            "employee","order_detail","orders","setmeal","setmeal_dish",
                            "shopping_cart","user"); // 设置需要生成的表名
//                            .addTablePrefix("sys_"); // 设置过滤表前缀
                })
                .templateEngine(new FreemarkerTemplateEngine()) // 使用Freemarker引擎模板，默认的是Velocity引擎模板
                .execute();

    }
```

## 条件构造器

![image-20220504162503272](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220504162503272.png)

![image-20220504162536139](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220504162536139.png)

## 分页插件

1. 配置

   ```java
   @Bean
       public MybatisPlusInterceptor mybatisPlusInterceptor(){
           //配置分页插件
           MybatisPlusInterceptor mybatisPlusInterceptor = new MybatisPlusInterceptor();
           mybatisPlusInterceptor.addInnerInterceptor(new PaginationInnerInterceptor());
           return mybatisPlusInterceptor;
       }
   ```

2. 使用

   ```java
       /**
        * 分页插件
        */
       @Test
       public void testPagination(){
           Page<User> userPage = new Page<>(1,10);
           Page<User> page = userMapper.selectPage(userPage, null);
           System.out.println("当前页"+page.getCurrent());
           System.out.println("每页大小"+page.getSize());
           System.out.println("总条数"+page.getTotal());
           System.out.println("总页数"+page.getPages());
           System.out.println("数据"+page.getRecords());
       }
   ```

## 其他常用操作

### 逻辑删除

### 自动填充

### 多数据源

### 乐观锁