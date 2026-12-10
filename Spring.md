---
title: Spring
category:
  - 框架与中间件
tag:
  - 框架中间件
  - Spring
---

# Spring

官网：https://spring.io

参考：

* https://www.bilibili.com/video/BV1WZ4y1P7Bp?p=1
* https://www.bilibili.com/video/BV1Fi4y1S7ix/?p=2&spm_id_from=pageDriver&vd_source=fabefd3fabfadb9324761989b55c26ea
* https://springdoc.tech/

## 简介

1. spring是什么

   spring是分层的的javaSE/EE应用full-stack**轻量级开源框架**，以IOC（inverse of control:反转控制）和AOP（aspect oriented programing:面向切面编程）为内核。提供了展现层SpringMVC和持久层Spring JDBCTemplate以及业务层事务管理等众多的企业级应用技术，还能整合开源世界众多著名的第三方框架和类库，逐渐成为使用最多的JavaEE企业应用开源框架。

2. 理念：使现有技术更加实用。

3. Spring发展历程

   ![image-20220117162012206](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220117162012206.png)

   ![image-20221203114939964](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202212031149763.png)

4. Spring的优势

   * 方便解耦，简化开发
   * AOP编程的支持
   * 声明式事务的支持
   * 方便程序的测试
   * 方便集成各种优秀框架
   * 减低JavaEE API的使用难度
   * java源码经典学习范例

5. Spring framework的体系结构（4.0系统结构）

   ![image-20220117162143652](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220117162143652.png)

   ![image-20221203115337228](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202212031153901.png)

## 核心概念

1. Bean及其生命周期
   * Bean：简单来说，就是由Spring IOC容器实例化、组装和管理的对象。
2. 控制反转：（IOC是一种思想）
   * 使用对象时，由主动new产生对象转换为由外部提供对象,此过程中对象创建控制权由程序转移到外部，此思想称为控制反转。
   * Spring技术对IoC思想进行了实现。Spring提供了一个容器，称为IoC容器，用来充当IoC思想中的外部。IoC容器负责对象的创建、初始化等-系列工作， 被创建或被管理的对象在IoC容器中统称为Bean。
   * 控制：指谁来控制对象的创建。传统应用程序对象是由程序本身通过new关键字来控制。而使用Spring后，由Spring通过反射机制来创建对象。
   * 反转：程序本身不去创建对象而变为被动的接收对象。
3. 依赖注入（DI）
   * 在容器中建立bean与bean之间的依赖关系的整个过程, 称为依赖注入。

![image-20230211175056032](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302111751185.png)

## 快速入门

> 想要使用spring进行开发简单来说只需要在一个普通的Maven项目中引入spring的依赖包即可使得该项目成为一个spring应用。在开发过程中就可以使用spring提供的相关api特性进行简化开发。

Spring程序开发步骤：

* **导入Spring开发的基本包坐标**

  ~~~xml
          <dependency>
              <groupId>org.springframework</groupId>
              <artifactId>spring-context</artifactId>
              <version>${spring-context.version}</version>
          </dependency>
  ~~~

* 创建service层，dao层等业务相关接口和实现类

* **配置上述相关类的元信息（BeanDefinition）**，方式如下：

  * xml配置文件
  * groovy脚本
  * java注解配置

* 使用Spring的容器相关API获得Bean实例

  * `ClassPathXmlApplicationContext`
  * `GenericApplicationContext`
  * `AnnotationConfigApplicationContext`

## IOC容器

1. 相关包：
   * `org.springframework.beans`
   * `org.springframework.context`
2. 相关常用重要类和接口
   * `BeanFactory`
   * `ApplicationContext`

### 容器

1. ApplicationContext继承体系

   ![image-20220120200453261](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220120200453261.png)

2. ApplicationContext实现类

   * ClassPathXmlApplicationContext：从类的根路径下加载配置文件（推荐使用）
   * FileSystemXmlApplicationContext：从磁盘路径上加载配置文件，配置文件可以在磁盘的任意位置
   * AnnoationConfigApplicationContext：使用注解配置容器对象时使用

3. getBean()方法

   * 传递id
   * 传递class

4. BeanFactory和FactoryBean

   * **BeanFactory**定义了IOC容器的最基本形式，并提供了IOC容器应遵守的的最基本的接口，也就是Spring IOC所遵守的最底层和最基本的编程规范。在Spring代码中，BeanFactory只是个接口，并不是IOC容器的具体实现，但是Spring容器给出了很多种实现，如 DefaultListableBeanFactory、XmlBeanFactory、ApplicationContext等，都是附加了某种功能的实现。
   * **FactoryBean** 一般情况下，Spring通过反射机制利用`<bean>`的class属性指定实现类实例化Bean，在某些情况下，实例化Bean过程比较复杂，如果按照传统的方式，则需要在`<bean>`中提供大量的配置信息。配置方式的灵活性是受限的，这时采用编码的方式可能会得到一个简单的方案。Spring为此提供了一个org.springframework.bean.factory.FactoryBean的工厂类接口，用户可以通过实现该接口定制实例化Bean的逻辑。 FactoryBean接口对于Spring框架来说占用重要的地位，Spring自身就提供了70多个FactoryBean的实现。它们隐藏了实例化一些复杂Bean的细节，给上层应用带来了便利。从Spring3.0开始，FactoryBean开始支持泛型，即接口声明改为`FactoryBean<T>`的形式


### Bean及其配置

1. Bean：在Spring中，由Spring IoC容器管理的对象被称为Bean。在容器本身中，Bean定义被表示为 `BeanDefinition` 对象。配置方式通常又三种：

   * 注解配置（主流趋势，推荐使用）：适用于自开发代码使用
   * Java代码配置：适用与三方资源引入
   * xml文件配置（或groovy脚本）：适用于三方资源引入

2. Bean标签的基本配置

   用于配置对象交由Spring来创建。默认情况下它调用的是类中的无参构造函数，如果没有无参构造函数则不能创建成功。

   基本属性：

   * id：Bean实例在Spring容器中的唯一标识
   * class：Bean的全限定名
   * name：Bena的别名

3. Bean标签的范围配置

   scope：指定对象的作用范围，取值如下：
   
   | 取值范围   | 说明                                                         |
   | ---------- | ------------------------------------------------------------ |
   | singleton  | 默认值，单例的                                               |
   | prototype  | 多例的                                                       |
   | request    | web项目中，spring创建一个Bean对象，将对象存入到request域中   |
   | session    | web项目中，spring创建一个Bean的对象，将对象存入到session域中 |
   | ~~global~~ | ~~web项目中，应用在protlet环境中，如果没有protlet环境，那么相当于session~~ |

   总结：

   * 当scope的取值为singleton时，Bean的实例化个数为1个，Bean的实例化时机为当Spring核心文件被加载时，实例化配置的Bean实例。Bean的生命周期：
     * 对象创建：当应用加载，创建容器时，对象就被创建了
     * 对象运行：只要容器在，对象就一直活着
     * 对象销毁：当应用卸载，销毁容器时，对象就被销毁了
   * 当scope的取值为prototype时，Bean的实例个数是多个，Bean的实例化时机是当调用getBean()方法时实例化Bean。Bean的生命周期：
     * 对象创建：当使用对象时，创建新的对象实例
     * 对象运行：只要对象在使用中，就一直活着
     * 对象销毁：当对象长时间不用时，被java的立即回收机制回收

4. Bean生命周期配置

   * 在配置文件中配置
     * init-method:指定类中的初始化方法名称
     * destroy-method：指定类中销毁方法名称
   * 在类定义时配置：实现InitalizingBean和DisposableBean两个接口

   ![image-20230211230417682](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302112304813.png)

   ![image-20230211230501166](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302112305816.png)

5. **Bean实例化**三种方式

   * 无参构造方法实例化

   * 工厂静态方法实例化（factory-method属性指定类中实例化方法）

     ~~~java
     public class UserDaoFactory {
     public static UserDao getUserDao(){
       return new UserDaoImpl();
     }
     }
     ===============================
     <bean id="userDao2" class="factory.UserDaoFactory" factory-method="getUserDao"></bean>
     ~~~

   * 工厂实例方法实例化（factory-bean和factory-method属性指定实例化方法）

     ~~~java
     public class UserDaoFactory {
     public UserDao getUserDao2(){
       return new UserDaoImpl();
     }
     }
     ==============================
     <bean id="userDaoFactory" class="factory.UserDaoFactory"/>
     <bean id="userDao2" factory-bean="userDaoFactory" factory-method="getUserDao2"/>
     ~~~

   * 方式三的改进：

     ~~~java
     /**
          * 代替原始实例工厂中的创建实例的对象
          * @return
          * @throws Exception
          */
         @Override
         public UserDao getObject() throws Exception {
             return new UserDaoImpl();
         }
     
         /**
          *
          * @return
          */
         @Override
         public Class<?> getObjectType() {
             return UserDao.class;
         }
     
         /**
          * 是否单列对象
          * @return
          */
         @Override
         public boolean isSingleton() {
             return true;
         }
     }
     ==================================
         <bean id="userDao" class="factory.UserDaoFactoryBean"/>
     ~~~

### 依赖注入

1. Bean的依赖注入（Dependency injection）

   * 概念：是Spring框架核心IOC的具体实现

   * 注入方式：

     * **set方法**

       * P命名空间注入本质也是set方法注入。

         ![image-20220118193841130](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220118193841130.png)

     * **有参构造**

     * ~~属性注入（不推荐）~~

   * 注入方式的选择：

     ![image-20230212110259762](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302121103544.png)

   ```xml
<!--setter方法-->
   <bean id="userService" class="service.impl.UserServiceImpl">
       <property name="userDao" ref="userDao"/>
   </bean>
   
   <!--有参构造方式-->
   <bean id="userService" class="service.impl.UserServiceImpl">
       <constructor-arg name="userDao" ref="userDao"/>
   </bean>
   ```
   
2. 依赖注入的数据类型

   * 普通数据类型

     ```xml
     <property name="" value=""></property>
     ```

   * 引用数据类型

     ```xml
     <property name="" ref=""></property>
     ```

   * 集合数据类型

     ```xml
     <property name="">
         <list>
             <value></value>
             <value></value>
         </list>
         <map name="">
             <entry key="" value=""></entry>
         </map>
     </property>
     ```

3. 引入其他配置文件（分模块开发）

   ```xml
   <import resource="" />
   ```

4. 依赖自动装配

   * IoC容器根据bean所依赖的资源在容器中自动查找并注入到bean中的过程称为自动装配
   * 自动装配的方式
     * 按类型（常用）
     * 按名称
     * 按构造方法
     * 不启用自动装配
   * 注意：
     * 自动装配用于引用类型依赖注入, 不能对简单类型进行操作
     * 使用按类型装配时( byType )必须保障容器中相同类型的bean唯一，推荐使用
     * 使用按名称装配时( byName )必须保障容器中具有指定名称的bean , 因变量名与配置耦合, 不推荐使用
     * 自动装配优先级低于setter注入与构造器注入,同时出现时自动装配配置失效

   ```xml
   <bean id="userService" class="service.impl.UserServiceImpl" autowire="byType"/>
   ```
   
5. 总结

   * `<bean>`标签：
* id属性：容器中Bean实例的唯一标识，不允许重复
     * class属性：要实例化的Bean的全限定名
     * scope属性：Bean的作用范围
     * `<property>`标签：属性注入
       * name属性：属性名称
       * value属性：注入的普通属性名称
       * ref属性：注入的对象引用值
       * `<list>`标签
       * \&lt;map&gt;标签
       * `<properties>`标签
     * `<constructor-arg>`标签 
   * `<import>`标签：导入其他的spring的分文件

### 案例：配置数据源（连接池）

1. 数据源的作用：事先实例化数据源，初始化部分连接资源

   > 常见的数据源：DBCP，C3P0，BoneCP，Druid

2. 数据源开发步骤

   * 导入数据源和数据库驱动坐标
   * 创建数据源对象
   * 设置数据源基本连接数据
   * 使用数据源获取连接资源和归还连接资源

3. 手动配置数据源

   ```java
   package com.chen.test;
   
   import com.alibaba.druid.pool.DruidDataSource;
   import com.alibaba.druid.pool.DruidPooledConnection;
   import com.mchange.v2.c3p0.ComboPooledDataSource;
   import org.junit.Test;
   
   import java.beans.PropertyVetoException;
   import java.sql.Connection;
   import java.sql.SQLException;
   import java.util.ResourceBundle;
   
   public class DataSource {
   
       /**
        * 测试手动创建c3p0数据源
        */
       @Test
       public void test1() throws PropertyVetoException, SQLException {
           ComboPooledDataSource dataSource = new ComboPooledDataSource();
   
           //手动配置数据库信息
           /*dataSource.setDriverClass("com.mysql.cj.jdbc.Driver");
           dataSource.setJdbcUrl("jdbc:mysql://localhost:3306/user_login?serverTimezone=UTC");
           dataSource.setUser("root");
           dataSource.setPassword("4112");*/
   
           //加载配置文件配置数据库信息
           ResourceBundle rb = ResourceBundle.getBundle("jdbc");
           String driver = rb.getString("jdbc.driver");
           String url = rb.getString("jdbc.url");
           String username = rb.getString("jdbc.username");
           String password = rb.getString("jdbc.password");
   
           dataSource.setDriverClass(driver);
           dataSource.setJdbcUrl(url);
           dataSource.setUser(username);
           dataSource.setPassword(password);
   
           Connection connection = dataSource.getConnection();
           System.out.println(connection);
           connection.close();
       }
   
       /**
        * 测试手动创建druid数据源
        */
       @Test
       public void test2() throws Exception {
           DruidDataSource druidDataSource = new DruidDataSource();
   
           druidDataSource.setDriverClassName("com.mysql.cj.jdbc.Driver");
           druidDataSource.setUrl("jdbc:mysql://localhost:3306/user_login?serverTimezone=UTC");
           druidDataSource.setUsername("root");
           druidDataSource.setPassword("4112");
   
           DruidPooledConnection connection = druidDataSource.getConnection();
           System.out.println(connection);
           connection.close();
   
       }
   }
   
   ===========================================================
   //jdbc.properties
   jdbc.driver=com.mysql.cj.jdbc.Driver
   jdbc.url=jdbc:mysql://localhost:3306/user_login?serverTimezone=UTC
   jdbc.username=root
   jdbc.password=4112
   ```

4. Spring配置数据源

   ```java
   package com.chen.testdatasource;
   
   import org.junit.Test;
   import org.springframework.context.support.ClassPathXmlApplicationContext;
   
   import javax.sql.DataSource;
   import java.sql.Connection;
   import java.sql.SQLException;
   
   public class DataSource2 {
   
       /**
        * 测试使用Spring容器产生数据源(c3p0)
        */
       @Test
       public void test() throws SQLException {
           ClassPathXmlApplicationContext ioc = new ClassPathXmlApplicationContext("applicationContext3.xml");
           DataSource dataSource = (DataSource)ioc.getBean("dataSource");
           Connection connection = dataSource.getConnection();
           System.out.println(connection);
           connection.close();
       }
   
       /**
        * 测试使用Spring容器产生数据源(druid)
        */
       @Test
       public void test2() throws SQLException {
           ClassPathXmlApplicationContext ioc = new ClassPathXmlApplicationContext("applicationContext3.xml");
           DataSource dataSource = (DataSource)ioc.getBean("dataSource2");
           Connection connection = dataSource.getConnection();
           System.out.println(connection);
           connection.close();
       }
   }
   ```

   ```xml
   <?xml version="1.0" encoding="UTF-8"?>
   <beans xmlns="http://www.springframework.org/schema/beans"
          xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
          xsi:schemaLocation="http://www.springframework.org/schema/beans http://www.springframework.org/schema/beans/spring-beans.xsd">
   
       <bean id="dataSource" class="com.mchange.v2.c3p0.ComboPooledDataSource">
           <property name="driverClass" value="com.mysql.cj.jdbc.Driver"></property>
           <property name="jdbcUrl" value="jdbc:mysql://localhost:3306/user_login?serverTimezone=UTC"></property>
           <property name="user" value="root"></property>
           <property name="password" value="4112"></property>
       </bean>
   
       <bean id="dataSource2" class="com.alibaba.druid.pool.DruidDataSource">
           <property name="driverClassName" value="com.mysql.cj.jdbc.Driver"></property>
           <property name="url" value="jdbc:mysql://localhost:3306/user_login?serverTimezone=UTC"></property>
           <property name="username" value="root"></property>
           <property name="password" value="4112"></property>
       </bean>
   
   </beans>
   ```

5. 抽取jdbc配置文件

   * 开启context命名空间

   * 使用context命名空间，加载指定的properties文件

     ![image-20230212142741153](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302121427993.png)

   * 使用el表达式读取加载的属性值

   ![image-20220317195738972](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220317195738972.png)

   ```xml
   <?xml version="1.0" encoding="UTF-8"?>
   <beans xmlns="http://www.springframework.org/schema/beans"
          xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
          xmlns:context="http://www.springframework.org/schema/context"
          xsi:schemaLocation="
          http://www.springframework.org/schema/beans
          http://www.springframework.org/schema/beans/spring-beans.xsd
          http://www.springframework.org/schema/context
          http://www.springframework.org/schema/context/spring-context.xsd">
   
       <!--加载外部配置文件-->
       <context:property-placeholder location="classpath:jdbc.properties"/>
   
       <bean id="dataSource" class="com.mchange.v2.c3p0.ComboPooledDataSource">
           <property name="driverClass" value="${jdbc.driver}"></property>
           <property name="jdbcUrl" value="${jdbc.url}"></property>
           <property name="user" value="${jdbc.username}"></property>
           <property name="password" value="${jdbc.password}"></property>
       </bean>
   
       <bean id="dataSource2" class="com.alibaba.druid.pool.DruidDataSource">
           <property name="driverClassName" value="${jdbc.driver}"></property>
           <property name="url" value="${jdbc.url}"></property>
           <property name="username" value="${jdbc.username}"></property>
           <property name="password" value="${jdbc.password}"></property>
       </bean>
   
   </beans>
   ```

### 体系结构设计

参考：https://pdai.tech/md/spring/spring-x-framework-ioc-source-1.html

![img](https://pdai.tech/images/spring/springframework/spring-framework-ioc-source-71.png)

![](https://pdai.tech/images/spring/springframework/spring-framework-ioc-source-2.png)

1. `BeanFactory`：

   该接口是 IoC 容器的核心基础，**作为最顶层的一个接口类，定义了IOC容器的基本功能规范（获取 Bean 的基本功能）**。

   随着应用场景日益复杂多样，仅靠 `BeanFactory` 接口的功能已无法满足需求。所以，Spring 设计了多种子接口，以此来扩展和增强容器的能力。多层次多类型子接口优点：

   * **功能模块化**：通过定义不同的子接口，能够将容器的功能进行细分，让每个接口专注于特定领域的能力，像自动装配、生命周期管理、配置管理等。
   * **扩展性**：子接口可以在不改变基础接口的前提下，灵活添加新功能，这很好地体现了开闭原则。
   * **分层抽象**：Spring 的容器体系采用分层设计，不同的子接口对应不同的抽象层次，例如 ApplicationContext 就是建立在 BeanFactory 之上的高级容器接口。
   * **场景适配**：针对不同的应用场景，如 Web 应用、测试环境、批处理等，提供专门的功能接口。

   常见的子接口如下：

   * `HierarchicalBeanFactory`：该接口用于支持父子容器的层级结构，借助它可以实现父容器和子容器的隔离与继承。
     - `getParentBeanFactory()`：获取父容器。
     - `containsLocalBean()`：检查本地容器是否包含特定名称的 Bean。
   * `ListableBeanFactory`：此接口用于支持批量获取 Bean，在需要获取多个 Bean 或进行 Bean 扫描的场景中非常实用。
     - `getBeanNamesForType()`：根据类型获取所有匹配的 Bean 名称。
     - `getBeansOfType()`：根据类型获取所有匹配的 Bean 实例。
   * `AutowireCapableBeanFactory`：该接口支持自动装配和创建外部对象，在需要手动管理 Bean 创建过程的场景下发挥作用。
     - `createBean()`：创建指定类型的 Bean 实例。
     - `autowireBeanProperties()`：自动装配 Bean 的属性。
   * `ConfigurableBeanFactory`：这是一个可配置的低级容器接口，主要用于框架内部，支持设置类加载器、属性编辑器等功能。
     - `setParentBeanFactory()`：设置父容器。
     - `registerSingleton()`：手动注册单例 Bean。
   * `ConfigurableListableBeanFactory`：它整合了 ListableBeanFactory 和 ConfigurableBeanFactory 的功能，还增加了 Bean 定义的解析和修改功能，在 Bean 定义加载完成后但还未实例化时进行修改。
     - `ignoreDependencyType()`：忽略特定类型的自动装配。
     - `getBeanDefinition()`：获取 Bean 定义进行修改。
   * `ApplicationContext`：作为高级容器接口，ApplicationContext 继承了多个接口的功能，包括 MessageSource（国际化支持）、ResourcePatternResolver（资源加载）、ApplicationEventPublisher（事件发布）等，是应用开发中最常用的接口。
     - 它的实现类有 `ClassPathXmlApplicationContext`、`FileSystemXmlApplicationContext`、`AnnotationConfigApplicationContext` 等。

2. `BeanRegistry`和`BeanDefinition`

   * `BeanRgistry`：提供了向容器手工注册 BeanDefinition 对象的方法。

   * `BeanDefinition`：定义容器中各种Bean对象及其相互的关系

     ![](https://pdai.tech/images/spring/springframework/spring-framework-ioc-source-3.png)

   * `BeanDefinitionReader`：`BeanDefinition`解析器

     ![img](https://pdai.tech/images/spring/springframework/spring-framework-ioc-source-5.png)

   * `BeanDefinitioinHolder`：`BeanDefination的包装类`，用来存储BeanDefinition，name以及aliases等。

3. `ApplicationContext`

   * 表示的是应用的上下文，除了对Bean的管理外，还包含了

     * 访问资源： 对不同方式的Bean配置（即资源）进行加载。(实现ResourcePatternResolver接口)
     * 国际化: 支持信息源，可以实现国际化。（实现MessageSource接口）
     * 应用事件: 支持应用事件。(实现ApplicationEventPublisher接口)

   * 接口设计

     * **ApplicationEventPublisher**：让容器拥有发布应用上下文事件的功能，包括容器启动事件、关闭事件等。实现了 ApplicationListener 事件监听接口的 Bean 可以接收到容器事件 ， 并对事件进行响应处理 。 在 ApplicationContext 抽象实现类AbstractApplicationContext 中，我们可以发现存在一个 ApplicationEventMulticaster，它负责保存所有监听器，以便在容器产生上下文事件时通知这些事件监听者。
     * **MessageSource**：为应用提供 i18n 国际化消息访问的功能；
     * **ResourcePatternResolver** ： 所 有 ApplicationContext 实现类都实现了类似于PathMatchingResourcePatternResolver 的功能，可以通过带前缀的 Ant 风格的资源文件路径装载 Spring 的配置文件。
     * **LifeCycle**：该接口是 Spring 2.0 加入的，该接口提供了 start()和 stop()两个方法，主要用于控制异步处理过程。在具体使用时，该接口同时被 ApplicationContext 实现及具体 Bean 实现， ApplicationContext 会将 start/stop 的信息传递给容器中所有实现了该接口的 Bean，以达到管理和控制 JMX、任务调度等目的。

     ![img](https://pdai.tech/images/spring/springframework/spring-framework-ioc-source-51.png)

   * 接口实现

     * 从类结构设计上看， 围绕着是否需要Refresh容器衍生出两个抽象类：
       * `GenericApplicationContext`： 是初始化的时候就创建容器，往后的每次refresh都不会更改
       * `AbstractRefreshableApplicationContext`： `AbstractRefreshableApplicationContext`及子类的每次refresh都是先清除已有(如果不存在就创建)的容器，然后再重新创建。
       * 从加载的源来看（比如xml,groovy,annotation等）， 衍生出众多类型的ApplicationContext, 
       * `FileSystemXmlApplicationContext`： 从文件系统下的一个或多个xml配置文件中加载上下文定义，也就是说系统盘符中加载xml配置文件。
       * `ClassPathXmlApplicationContext`： 从类路径下的一个或多个xml配置文件中加载上下文定义，适用于xml配置的方式。
       * `AnnotationConfigApplicationContext`： 从一个或多个基于java的配置类中加载上下文定义，适用于java注解的方式。
       * `ConfigurableApplicationContext`： 扩展于 ApplicationContext，它新增加了两个主要的方法： refresh()和 close()，让 ApplicationContext 具有启动、刷新和关闭应用上下文的能力。在应用上下文关闭的情况下调用 refresh()即可启动应用上下文，在已经启动的状态下，调用 refresh()则清除缓存并重新装载配置信息，而调用close()则可关闭应用上下文。

     ![img](https://pdai.tech/images/spring/springframework/spring-framework-ioc-source-61.png)

4. 接口

### 容器初始化

参考：

* https://pdai.tech/md/spring/spring-x-framework-ioc-source-2.html
* https://javaguide.cn/system-design/framework/spring/spring-knowledge-and-questions-summary.html#bean-%E7%9A%84%E7%94%9F%E5%91%BD%E5%91%A8%E6%9C%9F%E4%BA%86%E8%A7%A3%E4%B9%88

> 主要内容为：如何实现将资源配置（以xml配置为例）通过加载，解析，生成BeanDefination并注册到IoC容器中的。

1. 核心流程
   * 核心源码`org.springframework.context.support.AbstractApplicationContext#refresh`

### 容器扩展

1. `BeanPostProcessor`

2. `BeanFacotoryPostProcessor`：

   * 执行时机：在 Bean 定义加载之后、Bean 实例化之前 执行（即 Spring 容器初始化 refresh() 的早期阶段）

   * 核心作用

     * 修改 Bean 的定义（BeanDefinition），包括Bean属性值、作用域、名字等
     * 动态修改配置文件中的属性值（如 PropertySourcesPlaceholderConfigurer）
     * 注册额外的 Bean（如通过编程方式添加 BeanDefinition）

   * 示例

     ~~~java
     @Component
     public class CustomBeanFactoryPostProcessor implements BeanFactoryPostProcessor {
         @Override
         public void postProcessBeanFactory(ConfigurableListableBeanFactory beanFactory) {
             BeanDefinition bd = beanFactory.getBeanDefinition("dataSource");
             bd.getPropertyValues().add("url", "jdbc:mysql://new-host:3306/db");
         }
     }
     ~~~

3. `FactoryBean`

### Bean生命周期管理

> 主要内容为：如何从IOC容器已有的BeanDefinition信息，实例化出Bean对象，同时利用 Bean 在其存活期间的指定时刻完成一些相关操作。这种时刻可能有很多，但一般情况下，会在 Bean 被初始化后和被销毁前执行一些相关操作。

#### **基本流程**

1. 创建 Bean 的实例：通过BeanDefinition信息创建出Bean对象。
2. Bean 属性赋值/填充：为 Bean 设置相关属性和依赖，例如@Autowired 等注解注入的对象、@Value 注入的值、setter方法或构造函数注入依赖和值、@Resource注入的各种资源。
3. Bean 初始化：通过实现BeanNameAware，BeanClassLoaderAware，BeanFactoryAware等其他*.Aware接口相应的方法和InitializingBean，BeanPostProcessor 接口这些扩展点来介入容器创建Bean的过程中自定义Bean的一些相关信息和行为。
4. 销毁 Bean：通过DisposableBean 接口，Bean 配置文件中的destroy-method 属性或者@PreDestroy 注解标记 Bean 销毁之前执行的方法。记录Bean销毁前需要执行的操作，然后在Bean真正销毁时执行。（资源释放等）

AbstractAutowireCapableBeanFactory 的 doCreateBean() 方法中能看到依次执行了这 4 个阶段：

```java
protected Object doCreateBean(final String beanName, final RootBeanDefinition mbd, final @Nullable Object[] args)
    throws BeanCreationException {
// 1. 创建 Bean 的实例
BeanWrapper instanceWrapper = null;
if (instanceWrapper == null) {
    instanceWrapper = createBeanInstance(beanName, mbd, args);
}

Object exposedObject = bean;
try {
    // 2. Bean 属性赋值/填充
    populateBean(beanName, mbd, instanceWrapper);
    // 3. Bean 初始化
    exposedObject = initializeBean(beanName, exposedObject, mbd);
}

// 4. 销毁 Bean-注册回调接口
try {
    registerDisposableBeanIfNecessary(beanName, bean, mbd);
}

return exposedObject;
```
![img](https://oss.javaguide.cn/github/javaguide/system-design/framework/spring/spring-bean-lifestyle.png)
* 实例化（instantiation）：创建 Bean 的**原始对象实例**（内存中分配空间，调用构造方法），此时 Bean 的属性（依赖）还未被填充。
	* **本质操作**：`new` 一个对象，但对象的成员变量都是默认值（如 `int` 为 0，`Object` 为 `null`）。
	- **执行时机**：Spring 容器扫描到 Bean 定义后，第一步就是实例化。
	- **典型触发方式**：
	    - 调用 Bean 的**无参构造方法**（默认方式）；
	    - 调用有参构造方法（通过 `constructor-arg` 配置）；
	    - 通过 `FactoryBean.getObject()` 方法创建（自定义实例化逻辑）。
* 初始化（initialization）：对实例化后的原始对象进行**填充属性、增强、校验**，最终得到可用的 Bean 实例。
	* **本质操作**：补全 Bean 的依赖、执行自定义逻辑、完成资源初始化。
	- **执行流程（按顺序）**：
	    1. **属性填充**：Spring 容器将配置的依赖（如 `@Autowired` 注入的 Bean、`property` 配置的参数）赋值给 Bean 的成员变量；
	    2. **`xxxAware` 接口回调**：执行 `setBeanName()`、`setBeanFactory()` 等方法，让 Bean 获取容器组件；
	    3. **`BeanPostProcessor.postProcessBeforeInitialization`**：对 Bean 进行前置加工；
	    4. **初始化方法执行**：先执行 `InitializingBean.afterPropertiesSet()`，再执行 `init-method` 配置的方法；
	    5. **`BeanPostProcessor.postProcessAfterInitialization`**：对 Bean 进行后置加工（如 AOP 生成代理对象）。

#### **自定义Bean的初始化和销毁**

* 使用场景：常用于执行初始化任务（数据加载、资源分配）和资源释放（关闭文件，关闭数据库连接）

* 实现方式：

  * 接口`InitializingBean`和`DisposableBean`

  * 注解`@PostConstruct`和`@PreDestroy`

    * JSR-250规范的一部分，通常用于管理Bean的生命周期。在Spring框架或Java EE/ Jakarta EE环境中，这两个注解用于在Bean初始化和销毁时执行特定的方法。

    * 一个类中可以有多个@PostConstruct和@PreDestroy方法，但通常每个类中只使用一个，以避免混淆。

    * 被标识方法可以是任意访问修饰符（public、protected、private），但必须是void返回类型，并且不能有参数。

    * 执行顺序

      ~~~mermaid
      graph LR
      A[构造函数] --> B[依赖注入] --> C[@PostConstruct] --> D[业务方法] --> E[@PreDestroy]
      
      ~~~

      

  * XML配置中的init-method和destroy-method属性

  ~~~java
  import javax.annotation.PostConstruct;
  import javax.annotation.PreDestroy;
  
  public class MyBean {
  
      public MyBean() {
          System.out.println("MyBean的构造函数被调用");
      }
  
      @PostConstruct
      public void init() {
          System.out.println("MyBean的@PostConstruct方法被调用，执行初始化操作");
          // 这里可以执行初始化操作，比如打开资源、建立连接等
      }
  
      public void doSomething() {
          System.out.println("MyBean正在执行一些业务操作");
      }
  
      @PreDestroy
      public void destroy() {
          System.out.println("MyBean的@PreDestroy方法被调用，执行清理操作");
          // 这里可以执行清理操作，比如关闭资源、断开连接等
      }
  }
  
  ~~~

#### xxxAware相关接口

#### Lifecycle & SmartLifecycle

#### Bean创建扩展点选择

Spring 提供了多种扩展点来干预 Bean 的创建流程，这些扩展点的**执行时机、作用范围、核心目标**各不相同：

| 扩展方式                       | 核心接口 / 配置                                                                     | 执行时机                                                                                                | 作用范围           | 核心目标                                                                   | 典型场景                                                                                              |
| -------------------------- | ----------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | -------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| **xxxAware 接口**            | `BeanNameAware`、`BeanFactoryAware`、`ApplicationContextAware` 等                | Bean 属性填充完成后，初始化方法（`init-method`/`afterPropertiesSet`）执行前                                           | **单个 Bean 实例** | 让当前 Bean 主动获取 Spring 容器的核心组件（Bean 名称、BeanFactory、ApplicationContext 等） | 1. 获取当前 Bean 在容器中的 id；&lt;br&gt;&lt;br&gt;2. 通过 `BeanFactory` 手动获取其他 Bean；&lt;br&gt;&lt;br&gt;3. 获取容器的环境变量（`Environment`） |
| **`InitializingBean` 接口**  | `afterPropertiesSet()` 方法                                                     | Bean 属性填充完成后，`init-method` 执行前                                                                      | **单个 Bean 实例** | 对当前 Bean 进行初始化校验或逻辑处理（依赖 Spring 容器的属性注入已完成）                            | 1. 校验 Bean 必要属性是否为空；&lt;br&gt;&lt;br&gt;2. 基于注入的属性初始化资源（如连接池参数校验）                                             |
| **`init-method` 方法**       | XML `<bean init-method="xxx">` 或注解 `@Bean(initMethod = "xxx")`                | `afterPropertiesSet()` 执行后                                                                          | **单个 Bean 实例** | 和 `afterPropertiesSet` 功能一致，属于**无侵入式**的初始化方法（无需实现 Spring 接口）           | 1. 对第三方类进行初始化（无法修改源码实现 `InitializingBean`）；&lt;br&gt;&lt;br&gt;2. 希望代码和 Spring 框架解耦                           |
| **`BeanPostProcessor` 接口** | `postProcessBeforeInitialization()`&lt;br&gt;&lt;br&gt;`postProcessAfterInitialization()` | - `before`：所有 Bean 的初始化方法（`afterPropertiesSet`/`init-method`）执行前&lt;br&gt;&lt;br&gt;- `after`：所有 Bean 的初始化方法执行后 | **容器内所有 Bean** | 对 Bean 实例进行**前置 / 后置加工**（如动态代理、属性增强）                                   | 1. Spring AOP 的核心实现（生成代理对象）；&lt;br&gt;&lt;br&gt;2. 统一给所有 Bean 添加日志监控逻辑；&lt;br&gt;&lt;br&gt;3. 对 Bean 的属性进行全局修改            |
| **`FactoryBean` 接口**       | `getObject()`、`isSingleton()`、`getObjectType()`                               | Bean 实例化阶段（优先于普通 Bean 的创建逻辑）                                                                        | **单个目标 Bean**  | 封装**复杂的实例化逻辑**（替代 XML 冗长配置），负责目标 Bean 的创建                              | 1. 复杂资源的创建（如 Hibernate `SessionFactory`、MyBatis `SqlSessionFactory`）；&lt;br&gt;&lt;br&gt;2. 动态生成代理对象或特殊实例     |

**核心选择原则**

1. **想获取容器组件 → 用 `xxxAware` 接口**只有需要主动拿到 `BeanFactory`、`ApplicationContext` 等容器对象时才用，否则尽量避免（增加和 Spring 的耦合）。
2. **单个 Bean 的初始化逻辑 → 选 `InitializingBean` 或 `init-method`**
   
    - 优先用 `init-method`：无侵入，代码解耦，适合第三方类或通用业务类。
    - 必须用 `InitializingBean`：需要更早执行初始化逻辑，或依赖 Spring 内部的强校验场景。
3. **全局 Bean 加工 / 增强 → 必须用 `BeanPostProcessor`**只要需要对**所有 Bean** 进行统一处理（如代理、属性修改），就用这个接口，它是 Spring 最核心的扩展点之一（AOP、注解驱动都基于它）。
4. **复杂实例化逻辑 → 用 `FactoryBean`**当 Bean 的创建需要大量 Java 代码（如读取配置、创建资源池、动态生成实例），而 XML / 注解配置无法简洁表达时，优先用 `FactoryBean` 封装。

#### Bean获取

核心方法：org.springframework.beans.factory.support.AbstractBeanFactory#doGetBean

### 循环依赖

参考：

* [彻底搞懂Spring之三级缓存解决循环依赖问题 - 知乎](https://zhuanlan.zhihu.com/p/610322151)

> 特别说明：针对容器创建的作用域为单例的Bean讨论该问题。
>
> 即能解决的是单例 + setter/field 注入场景，而无法解决以下场景：
>
> * 构造器注入循环依赖（实例化阶段就卡死）
> * 原型（prototype）Bean 循环依赖（每次创建新实例，无缓存）
> * 多例 + 单例混合的部分场景

1. 循环依赖
   * SpringBoot 2.6.x 以前是默认允许循环依赖的，2.6.x 以后官方不再推荐编写存在循环依赖的代码
   * 可通过全局配置`spring.main.allow-circular-references=true`设置允许循环依赖（简单粗暴但不推荐）
   * 可通过`@Lazy`注解标识类是否需要懒加载/延迟加载或者配置全局懒加载（不建议），在一定程度上解决循环依赖，
   
2. 基本原理

   Spring 框架使用三级缓存来解决循环依赖问题，本质就是三个Map。

   ~~~java
   //org.springframework.beans.factory.support.DefaultSingletonBeanRegistry
   
   // 一级缓存 完整单例Bean
   /** Cache of singleton objects: bean name to bean instance. */
   private final Map<String, Object> singletonObjects = new ConcurrentHashMap<>(256);
   
   // 二级缓存 半成品Bean引用，循环依赖时临时存放，保证引用唯一
   /** Cache of early singleton objects: bean name to bean instance. */
   private final Map<String, Object> earlySingletonObjects = new HashMap<>(16);
   
   // 三级缓存 ObjectFactory 延迟生成早期引用，支持AOP代理
   /** Cache of singleton factories: bean name to ObjectFactory. */
   private final Map<String, ObjectFactory<?>> singletonFactories = new HashMap<>(16);
   
   protected Object getSingleton(String beanName, boolean allowEarlyReference) {
       // 1. 先查一级缓存（成品）
       Object singletonObject = this.singletonObjects.get(beanName);
       // 2. 一级无，且 Bean 正在创建中（可能循环依赖）
       if (singletonObject == null && isSingletonCurrentlyInCreation(beanName)) {
           synchronized (this.singletonObjects) {
               // 3. 查二级缓存（半成品）
               singletonObject = this.earlySingletonObjects.get(beanName);
               // 4. 二级无，且允许早期引用（循环依赖场景）
               if (singletonObject == null && allowEarlyReference) {
                   // 5. 查三级缓存（工厂）
                   ObjectFactory<?> singletonFactory = this.singletonFactories.get(beanName);
                   if (singletonFactory != null) {
                       // 6. 调用工厂生成早期对象（可能是代理）
                       singletonObject = singletonFactory.getObject();
                       // 7. 放入二级缓存，删除三级（避免重复创建）
                       this.earlySingletonObjects.put(beanName, singletonObject);
                       this.singletonFactories.remove(beanName);
                   }
               }
           }
       }
       return singletonObject;
   }
   ~~~

   以 `A → B → A` 为例，Spring 6.2 完整执行链路：

   ~~~
   getBean(beanName)
     → doGetBean
       → getSingleton(beanName, true)  // 查三级缓存
       → 未命中 → createBean
         → doCreateBean
           → 实例化 Bean（反射构造）
           → addSingletonFactory  // 放入三级缓存
           → populateBean  // 属性填充，触发依赖 Bean 的 getBean
           → initializeBean  // 初始化
           → addSingleton  // 移入一级缓存
   ~~~

   **阶段 1：创建 A（半成品）**

   1. `getBean("a")` → 一级缓存无，标记 `a` 为创建中（加入 `singletonsCurrentlyInCreation`）。
   2. 反射调用构造器实例化 `A`（原始对象，属性 `b = null`）。
   3. **提前暴露**：调用 `addSingletonFactory("a", () -> getEarlyBeanReference(...))`，将工厂放入**三级缓存**。
   4. 属性填充 `populateBean("a")` → 发现依赖 `b`，触发 `getBean("b")`。

   **阶段 2：创建 B（半成品）**

   1. `getBean("b")` → 一级缓存无，标记 `b` 为创建中。
   2. 反射实例化 `B`（属性 `a = null`）。
   3. 提前暴露：`addSingletonFactory("b", ...)` → 三级缓存存入 `b` 的工厂。
   4. 属性填充 `populateBean("b")` → 发现依赖 `a`，触发 `getBean("a")`。

   **阶段 3：B 获取 A 的早期引用（循环依赖核心）**

   1. `getBean("a")` → 一级无，`a` 正在创建中 → 进入 `getSingleton("a", true)`。
   2. 一级无 → 二级无 → 查三级缓存，拿到 `a` 的 `ObjectFactory`。
   3. 调用 `factory.getObject()` → 执行 `getEarlyBeanReference`：
      - 若 `A` 需 AOP 代理（如 `@Transactional`），创建并返回**代理对象**；
      - 否则返回**原始 `A` 对象**。
   4. 将早期对象放入**二级缓存**，删除三级缓存的 `a` 工厂。
   5. 返回 `A` 的早期引用给 `B`，`B` 完成属性注入（`b.a = 早期A`）。
   6. `B` 执行初始化（`initializeBean`），完成创建 → 调用 `addSingleton("b", 完整B)` → 移入**一级缓存**，清空二、三级。

   **阶段 4：A 完成创建**

   1. `A` 拿到完整的 `B`（来自一级缓存），完成属性注入（`a.b = 完整B`）。
   2. `A` 执行初始化 → 调用 `addSingleton("a", 完整A)` → 移入**一级缓存**，清空二、三级。
   3. 循环依赖解决，`A`、`B` 均为完整单例。

---

   若只用二级缓存（直接存半成品对象），普通场景可行，但AOP 代理场景会破坏单例：

   - 提前暴露的是原始对象；
   - 后续 AOP 又创建代理对象 → 容器中出现**两个对象**（原始 + 代理），违反单例原则。

   三级缓存存**工厂**而非对象，**延迟到真正需要时才生成早期引用**。

   循环依赖时才触发 `getEarlyBeanReference`，**统一创建代理 / 原始对象**，保证容器中只有一个实例。二级缓存仅做临时过渡，避免重复创建

3. `@Lazy`解决循环依赖（代理对象的使用）

## 注解开发

1. Spring是轻代码重配置的框架，配置比较繁重，影响开发效率，所以注解开发是一种趋势

   > 注意：使用注解时需要进行组件扫描配置（使用全注解开发时可以使用@ComponentScan注解代替该操作）

   ![image-20220317225758957](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220317225758957.png)

2. 常用注解

   ![image-20220317200213868](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220317200213868.png)

   ![image-20220318093850296](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220318093850296.png)

   * @Component：定义Bean

     * 衍生注解
       * @Controller：用于表现层Bean定义
       * @Servcie：用于业务层Bean定义
       * @Repository：用于数据层Bean定义

   * @Scope+@PostConstruct+@PreDestory：设置Bean的作用范围与生命周期

     ```java
     @Repository("userDao")
     @Scope("singleton")
     public class UserDaoImpl implements UserDao {
         @PostConstruct
         public void init(){
             System.out.println("init...........");
         }
         @PreDestroy
         public void destroy(){
             System.out.println("destroy........");
         }
     }
     ```

   * @Configuration+@ComponentScan

     ![image-20230212152955095](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302121529302.png)

   * @Value：实现简单类型的注入

   * @Qualifier：按照id值从容器中进行匹配，但是需要结合@Autowired使用

     ![image-20230212161055301](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302121610894.png)

   * @Primary：解决同一类型存在多个 Bean 实例的注入问题，表示该 Bean 是首选的注入对象

   * @Resource： 

     * `@Resource`是Java EE提供的注解，是JSR250规范的实现，也可以在Java SE中使用。
     * 当使用`@Resource`注解时，可以通过`name`属性指定要注入的依赖项的名称，或者通过`type`属性指定要注入的依赖项的类型。
       * 如果指定了`name`属性，则会按照名称进行注入，如果没有找到与该名称匹配的依赖项，则会抛出异常。
       * 如果指定了`type`属性，则会按照类型进行注入，如果找到多个与该类型匹配的依赖项，则会选择其中一个进行注入。
       * 如果既没有指定`name`属性，也没有指定`type`属性，则会按照名称进行注入，即默认使用被注解字段或方法的名称作为依赖项的名称。

   * @Inject：

     * `@Inject`是JSR330 (Dependency Injection for Java)中的规范。
     * 根据类型进行自动装配的，如果需要按名称进行装配，则需要配合@Named

   * @Autowired：

     *  `@Autowired`是Spring框架提供的注解，基于`AutowiredAnnotationBeanPostProcessor `实现用于实现自动装配。
     * 该注解可以使用在成员变量、set方法、构造器、参数、注解上。
     * 当使用`@Autowired`注解时，Spring会尝试根据被注解字段或方法的类型来寻找匹配的依赖项进行注入。
       * 如果找到多个与该类型匹配的依赖项，则会根据一定的规则（如优先级、限定符等）选择其中一个进行注入。（搭配`@Qualifier`实现按照名称进行注入）
       * 如果没有找到与该类型匹配的依赖项，则会抛出异常。

     ![image-20230212161016594](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302121610133.png)

   * @ConfigurationProperties：绑定Bean和配置属性

   * @PropertySource：加载properties文件

     ![image-20230212161527968](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302121615596.png)

   * @Bean：将方法返回值添加到Spring容器中

     ![image-20230212163828252](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302121638962.png)

   * `@Import`：导入配置类或普通Bean

     * **导入配置类**
       当需要将多个`@Configuration`标注的配置类组合在一起时，可以使用`@Import`直接导入，避免通过 XML 配置或组件扫描的方式。示例：

       ```java
       @Configuration
       @Import({DataSourceConfig.class, MyBatisConfig.class})
       public class AppConfig {
           // 主配置类
       }
       ```

       此时，`DataSourceConfig`和`MyBatisConfig`中定义的 Bean 会被 Spring 容器加载。

     * **导入普通类作为 Bean**
       对于未使用`@Component`、`@Service`等注解的普通类，可以通过`@Import`直接将其注册为 Spring Bean，无需额外注解。示例：

       ```java
       @Configuration
       @Import(MyService.class) // 导入普通类作为Bean
       public class AppConfig {
       }
       ```

       此时`MyService`会被 Spring 容器管理，可通过`@Autowired`注入。

     * **导入 ImportSelector 实现类**
       通过实现`ImportSelector`接口，可以动态返回需要导入的类名数组，实现条件化或动态配置。示例：

       ```java
       public class MyImportSelector implements ImportSelector {
           @Override
           public String[] selectImports(AnnotationMetadata importingClassMetadata) {
               return new String[]{"com.example.MyBean"}; // 动态指定导入的类
           }
       }
       
       @Configuration
       @Import(MyImportSelector.class)
       public class AppConfig {
       }
       ```

     * **导入 ImportBeanDefinitionRegistrar 实现类**
       通过实现`ImportBeanDefinitionRegistrar`接口，可以手动向 Spring 容器注册 BeanDefinition，提供更灵活的 Bean 定义方式（常用于框架底层）。

    * `@conditional`

      * `Condition`接口用于实现条件控制Bean是否放入Spring容器中，`@Conditional`注解用于指定`Condition`接口的实现类，该注解是SpringBoot框架实现自动装配的核心原理。

   ~~~java
   //核心配置类
      import com.alibaba.druid.pool.DruidDataSource;
      import org.springframework.beans.factory.annotation.Value;
      import org.springframework.context.annotation.Bean;
      import org.springframework.context.annotation.ComponentScan;
      import org.springframework.context.annotation.Configuration;
      import org.springframework.context.annotation.PropertySource;
      
      import javax.sql.DataSource;
      
      @Configuration//表明为Spring核心配置类
      @ComponentScan("com.chen")//包扫描
      @PropertySource("classpath:jdbc.properties")//加载jdbc配置文件
      public class SpringConfiguration {
      
          @Value("${jdbc.driver}")
          private String driverClassName;
      
          @Value("${jdbc.url}")
          private String url;
      
          @Value("${jdbc.username}")
          private String userName;
      
          @Value("${jdbc.password}")
          private String password;
      
          @Bean("dataSource")//将返回值添加到Spring容器中
          public DataSource getDataSource(){
              DruidDataSource dataSource = new DruidDataSource();
              dataSource.setDriverClassName(driverClassName);
              dataSource.setUrl(url);
              dataSource.setUsername(userName);
              dataSource.setPassword(password);
              return dataSource;
          }
      }
      =====================================================
          //测试
          @Test
          public void testDruidDataSource() throws SQLException {
      //        ClassPathXmlApplicationContext context = new ClassPathXmlApplicationContext("applicationContext.xml");
              AnnotationConfigApplicationContext context = new AnnotationConfigApplicationContext(SpringConfiguration.class);
              DataSource dataSource = (DataSource) context.getBean("dataSource");
              Connection connection = dataSource.getConnection();
              System.out.println(connection);
              connection.close();
          }
   ~~~

3. xml配置与注解配置的比较

   * 灵活度上：xml方式是具有一定局限性的，比如：在创建bean的时候，需要加入一些定制化的逻辑，当满足什么条件时在bean中加入什么样的属性，使用xml的方式就会比较麻烦，但是使用JavaConfig，即Annotation的方式更加灵活，可以很轻松地加入这些创建逻辑，而且代码更加清晰。
   * 安全性上：使用JavaConfig方式，属于类型安全的一种方式，通常在集成开发工具中，如果某一个类名写错，直接会编译提示错误，提早发现错误，而使用xml的方式，在某些编译器中是检测不出来的，类名写错之后，只有在启动或者运行的时候才会提示错误，存在一定的安全隐患。
   * 方便程度上：使用JavaConfig的方式如果在线上需要修改某一个配置，只能重新编译，然后替换配置类对应的class。而使用xml的方式，不需要重新编译，直接修改xml，重启即可生效。
   * 可读性：xml的可阅读性是比JavaConfig差很多的。

   ![image-20230212164250939](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302121642225.png)

   > xml配置和注解使用建议：
   >
   > * 如果对代码没什么要求，两种都可以，熟悉哪个用哪个；
   >
   > * 如果希望后期去学习一些Spring生态圈中的其他框架，建议尽早使用JavaConfig这种方式。

## 面向切面编程AOP

### 核心概念

1. AOP (Aspect Oriented Programming)：面向切面编程，一种编程范式。指导开发者如何组织程序结构。AOP并不是Spring框架的专属名称，它是OOP的一个延续，通过**预编译的方式和运行期间动态代理**实现程序功能的统一维护的一种技术。

2. 作用：在**不修改原始设计**的基础上为其进行**功能增强**

   * 将一些与业务无关，却为业务模块所共同调用的逻辑或责任（例如事务处理、日志管理、权限控制等）封装起来，便于减少系统的重复代码，降低模块间的耦合度，并有利于未来的可拓展性和可维护性。

3. 核心概念（**在哪里对什么做怎样的功能增强**）

   * 连接点（JoinPoint）：程序执行过程中的任意位置，粒度为执行方法、抛出异常、设置变量等。在 Spring 中这些点指的是方法，可以看作正在访问的，或者等待访问的那些需要被增强功能的方法。**Spring 只支持方法类型的连接点。**
   * 切入点（PointCut）：匹配连接点的式子，实质就是**一个规则**，定义了我们要对哪些JoinPoint（哪个类的哪个方法）进行增强。

     * 在SpringAOP中，一个切入点可以只描述一个具体方法，也可以匹配多个方法
   * 通知：在切入点处执行的操作，也就是共性功能。实质就是**拦截到 Joinpoint 之后所要做的事情**，也就是对方法做的增强功能。在SpringAOP中，功能最终以方法的形式呈现。
     * 前置通知：在连接点之前运行的通知类型，它不会阻止流程进行到连接点，只是在到达连接点之前运行该通知内的行为，除非它引发异常
     * 后置通知：在连接点正常完成后要运行的通知，正常的连接点逻辑执行完，会运行该通知，前提条件是方法正常返回而没有引发异常；
     * 最终通知：无论连接点执行后的结果如何，正常还是异常，都会执行的通知
     * 异常通知：如果连接点执行因抛出异常而退出，则执行此通知
     * 环绕通知：环绕通知可以在方法调用之前和之后执行自定义行为
   * 通知类（Advice）：定义通知的类
   * 切面（Aspect）：**描述通知与切入点的对应关系**。本质是一个类，只不过是个功能类，作为整合 AOP 的切入点和通知。一般来讲，需要在 Spring 的配置文件中配置，或者通过注解来配置。
   * 目标对象( Target ) ：原始功能去掉共性功能对应的类产生的对象, 这种对象是无法直接完成最终工作的。简单点来说就是AOP 对连接点方法做增强，底层是代理模式生成连接点所在类的代理对象，那么连接点所在的类，就是被代理的类称呼为 Target。
   * 代理( Proxy ) ：目标对象无法直接完成工作,需要对其进行功能回填,通过原始对象的代理对象实现。一个类被 AOP 织入增强后，产生的结果就是代理类
   * 织入（Weaving）：织入是一种动作的描述，在程序运行时将增强的功能代码也就是通知，根据通知的类型（前缀后缀等…）放到对应的位置，生成代理对象。

   ![image-20230212205103543](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302122051537.png)

4. Spring AOP vs AspectJ

   | 特性           | Spring AOP                                               | AspectJ                                    |
   | -------------- | -------------------------------------------------------- | ------------------------------------------ |
   | **增强方式**   | 运行时增强（基于动态代理）                               | 编译时增强、类加载时增强（直接操作字节码） |
   | **切入点支持** | 方法级（Spring Bean 范围内，不支持 final 和 staic 方法） | 方法级、字段、构造器、静态方法等           |
   | **性能**       | 运行时依赖代理，有一定开销，切面多时性能较低             | 运行时无代理开销，性能更高                 |
   | **复杂性**     | 简单，易用，适合大多数场景                               | 功能强大，但相对复杂                       |
   | **使用场景**   | Spring 应用下比较简单的 AOP 需求                         | 高性能、高复杂度的 AOP 需求                |

> 装饰者设计模式同样可以实现在不修改源代码的前提下进行功能增强，但是该方式侵入性较强，需要有顶层接口类设计和代码结构要求。

### 入门案例

1. 思路分析

   ![image-20230212210719558](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302122107730.png)

   > 使用注解方式需要额外引入AspectJ依赖，xml方式Spring本身支持无需额外依赖

   ~~~xml
   &lt;dependency&gt;
     <groupId>org.springframework</groupId>
     <artifactId>spring-aspects</artifactId>
     <version>${spring.version}</version>
   &lt;dependency&gt;
   
   &lt;dependency&gt;
     <groupId>org.springframework</groupId>
     <artifactId>spring-aop</artifactId>
     <version>6.1.0</version>
     <scope>compile</scope>
   &lt;dependency&gt;
   ~~~

2. 代码实现

   ```java
   //在配置类中使用@EnableAspectJAutoProxy()注解表示开启AOP自动配置注解功能
   @Component
   @Aspect
   public class BookDaoAdvice {
   
       /**
        * 切入点
        */
       @Pointcut("execution(void org.dao.impl.BookDaoImpl.save())")
       private void pt(){}
   
       /**
        * 通知（共性方法）
        */
       @Before(value = "pt()")
       public void printCurrentTime(){
           System.out.println(System.currentTimeMillis());
       }
   }
   ```
   
3. `@DeclareParents`

   * **Introductions（引入）** 是 AOP（面向切面编程）中 AspectJ 的核心特性（AspectJ 中也叫**inter-type declarations 类型间声明**），核心作用是**为目标对象动态实现指定接口，并由切面为这些对象提供该接口的实现逻辑**，无需修改目标对象的源码，实现了**无侵入的接口实现扩展**

   * Spring AOP 中通过`@DeclareParents`注解实现 Introductions，注解核心作用是**声明匹配的目标类型拥有一个 “新的父接口”**（即动态实现该接口），关键属性 + 规则：

     * **注解标注位置**：标注在切面类的**静态字段**上；
     * **字段类型**：决定了目标对象要动态实现的**接口类型**；
     * **value 属性**：AspectJ 类型匹配表达式，指定**哪些目标类需要动态实现该接口**（例：`com.xyz.service.*+` 表示 com.xyz.service 包下所有类及其子类）；
     * **defaultImpl 属性**：指定接口的**默认实现类**，由这个类为目标对象提供接口方法的具体逻辑。

     ~~~
     // 核心逻辑是让所有服务层类动态实现 UsageTracked 接口，实现接口的 “使用次数统计” 能力
     
     @Aspect
     public class UsageTracking {
         // 核心：引入声明
         @DeclareParents(value="com.xyz.service.*+", defaultImpl=DefaultUsageTracked.class)
         public static UsageTracked mixin; // 字段类型=要实现的接口：UsageTracked
     
         // 通知：调用服务层方法时，执行接口的统计逻辑
         @Before("execution(* com.xyz..service.*.*(..)) && this(usageTracked)")
         public void recordUsage(UsageTracked usageTracked) {
             usageTracked.incrementUseCount(); // 调用接口实现类的统计方法
         }
     }
     ~~~

     

### 切入点表达式

![image-20230216113833124](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302161138435.png)

![image-20230216113947331](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302161139730.png)

![image-20230216114218398](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302161142871.png)

![image-20230216122818670](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302161228497.png)

### 通知类型

1. 类型

   * 前置通知

     ![image-20230216172145390](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302161721211.png)

   * 后置通知

     ![image-20230216172240954](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302161722931.png)

   * 环绕通知（重点）

     ![image-20230216172226509](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302161722551.png)

     ![](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302161723388.png)

   * 返回后通知

     ![image-20230216182821208](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302161828568.png)

   * 抛出异常后通知

     ![image-20230216182842665](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302161828945.png)

2. 案例：测量业务层接口执行效率

   ```java
   @Component
   @Aspect
   public class UserServiceAdvice {
   
       @Pointcut("execution(* org.service.*Service.*(..))")
       public void point(){}
   
       @Around("point()")
       public void testExecution(ProceedingJoinPoint proceedingJoinPoint) throws Throwable {
           Signature signature = proceedingJoinPoint.getSignature();
           String className = signature.getDeclaringTypeName();
           String name = signature.getName();
   
           long start = System.currentTimeMillis();
           for (int i = 0; i < 100000; i++) {
               proceedingJoinPoint.proceed();
           }
           long end = System.currentTimeMillis();
           System.out.println("执行"+className+"."+name+"方法100000次，耗时为："+(end-start)+"ms");
       }
   }
   ```

#### 通知获取数据

1. 获取参数

   ![image-20230216210513433](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302162105290.png)

2. 获取返回值类型

   ![image-20230216210533107](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302162105130.png)

3. 获取异常

   ![image-20230216210630874](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302162106648.png)

![image-20230216204057235](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302162040119.png)

### 代理模式

代理名词解释为：以被代理人名义，在授权范围内与第三方实施行为。而在软件行业中代理模式是一种非常常用的设计模式，跟现实生活中的逻辑一致。

在开发中代理模式的表现为：我们创建带有现有对象的代理对象，以便向外界提供功能接口。代理对象可以在客户端和目标对象之间起到中介的作用。**为被代理对象执行一些附带的，增加的额外功能。**

![image-20230901180930810](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202407302247146.png)

* 客户端
* 代理类：代理类需要拥有目标类的*能力*，该能力在代码中通过**接口**来体现。
* 目标类

开发中，代理模式的实现有两种：

* **静态代理**：若代理类在程序运行前就已经存在，那么这种代理方式被称为静态代理 ，这种情况下的代理类通常都是我们在 Java 代码中定义的， 静态代理中的代理类和委托类会实现同一接口；

  ~~~java
  /**
   * UserService的静态代理类
   *
   * @author whymechen
   * @version 1.0
   * @date 2023/10/26 15:48
   * @see UserService
   */
  @Slf4j
  @Component
  @RequiredArgsConstructor
  public class UserServiceProxy implements UserService {
  
      private final UserService userServiceImpl;
  
      @Override
      public void saveUser(User user) {
          log.info("开始保存用户信息：" + user.getName());
          userServiceImpl.saveUser(user);
          log.info("结束保存用户信息：" + user.getName());
      }
  }
  ~~~

* **动态代理**：代理类在程序运行时创建的代理方式被称为动态代理。 也就是说，这种情况下，代理类并不是在 Java 代码中定义的，而是在运行时根据我们在 Java 代码中的 “指示” 动态生成的。目的是为了**减少代理类的数量，解决代码复用的问题**。

  * JDK动态代理（只能代理接口）
  * CGLIB动态代理（支持接口，类）

> 个人认为不管是那一种方式，代理类均为动态生成，则其需要的描述信息均为目标类需要代理的方法（或者说是目标类与代理类需要共有的能力）和额外操作步骤（代理类多出来的能力），只不过JDK动态代理使用接口来抽取共有能力，代理类与目标类平级，CGLIG动态代理使用继承来实现共有能力的代码级表示，代理类为目标类的子级。

#### JDK

> 相关包：`java.lang.reflect`

1. 适用场景：只能代理接口

2. 重要类和接口

   * `InvocationHandler`
   * `Proxy`

3. 代码实现：

   ~~~java
   /**
    * @author chenwenjian
    * @version 1.0
    * @date 2023/12/26 18:37
    */
   @Slf4j
   @Service
   public class UserServiceInvocationHandler implements InvocationHandler {
   
       private UserServiceImpl userServiceImpl;
   
       @Autowired
       public UserServiceInvocationHandler(UserServiceImpl userServiceImpl) {
           this.userServiceImpl = userServiceImpl;
       }
   
       @Override
       public Object invoke(Object proxy, Method method, Object[] args) throws Throwable {
           long startTime = System.currentTimeMillis();
           log.info("开始调用=======");
           Object result = method.invoke(userServiceImpl, args);
           log.info("结束调用=======");
           log.info("耗时=======" + (System.currentTimeMillis() - startTime) + "ms");
           return result;
       }
   }
   
   public class Application {
       public static void main(String[] args) {
           AnnotationConfigApplicationContext context = new AnnotationConfigApplicationContext(SpringContextConfiguration.class);
   
           User user = User.builder()
                            .name("whymechen")
                            .gender("male")
                            .age(18)
                            .address("China")
                            .build();
   
           /* JDK动态代理客户端 */
           /*
            * 1. 创建一个实现接口InvocationHandler的对象
            * 2. 调用Proxy.newProxyInstance()方法创建一个代理对象
            * 3. 调用代理对象的方法
            */
           UserServiceImpl userService = context.getBean(UserServiceImpl.class);
           UserServiceInvocationHandler userServiceInvocationHandler = context.getBean(UserServiceInvocationHandler.class);
           UserService proxyInstance = (UserService)Proxy.newProxyInstance(userService.getClass().getClassLoader(), userService.getClass().getInterfaces(), userServiceInvocationHandler);
           proxyInstance.saveUser(user);
       }
   }
   ~~~

#### CGLIB

1. 简介：
   * CGLIB(Code Generation Library)是一个开源项目。
   * 一个强大的，高性能，高质量的Code生成类库，它可以在运行期扩展Java类与实现Java接口。
   * 性能比JDK动态代理要好。（底层有一个小而快的字节码处理框架ASM）
2. 适用场景：**既可以代理接口，又可以代理类，底层是通过继承的方式实现的。**所以被代理的目标类不能使用final修饰。
3. 重要类和接口
   * `MethodInterceptor`
   * `Enhancer`

### 工作流程&原理

**原理核心是 动态代理（Dynamic Proxy），结合 责任链模式 和 反射机制，在运行时对目标对象的方法调用进行拦截和增强。**

Spring 根据目标 Bean 是否实现接口，自动选择代理方式：有接口 → JDK 代理；无接口 → CGLIB 代理。

核心组件：

* Advisor：包装了 Pointcut（切入点） + Advice（通知），决定“在哪些方法上应用什么逻辑
* Pointcut：定义匹配规则（如 execution(* com.service.*.*(..))）
* Advice：通知类型：@Before, @After, @Around 等
* ProxyFactory：负责创建代理对象（内部选择 JDK 或 CGLIB）
* DefaultAopProxyFactory
* BeanPostProcessor：在 Bean 初始化后，自动为其创建代理（如 AnnotationAwareAspectJAutoProxyCreator）
* AdviseSupport：
* JdkDynamicAopProxy：JDK代理实现
* CglibAopProxy：CGLIB代理实现

#### 核心执行流程

Spring AOP 的执行流程分为两大阶段：初始化阶段（代理对象创建） 和运行时阶段（代理方法执行 + 通知链执行）。

**阶段 1：初始化阶段 —— 代理对象的创建（项目启动时，Bean 初始化阶段）**

核心目标：扫描切面、解析切点和通知、为目标类创建代理对象并纳入 Spring 容器，关键触发点是 Spring 的Bean 后置处理器（`AnnotationAwareAspectJAutoProxyCreator`是核心的 Bean 后置处理器）。

具体步骤

1. Bean 扫描与注册：Spring 容器扫描所有组件，将`@Aspect`、目标类的 Bean 定义注册到 BeanFactory；
2. AOP 后置处理器初始化：`AnnotationAwareAspectJAutoProxyCreator`（简称AAJAPC）作为 Bean 后置处理器被初始化，它实现了`BeanPostProcessor`，会在所有 Bean 的初始化前后执行；
3. 目标 Bean 初始化：Spring 容器创建目标类的原始实例（如`UserService`），完成属性注入和`@PostConstruct`等初始化；
4. 切面解析：AAJAPC 扫描 BeanFactory 中所有加`@Aspect`的 Bean，通过`AspectJAdvisorFactory`（默认`ReflectiveAspectJAdvisorFactory`）解析：
   - 解析`@Pointcut`注解，生成`AspectJExpressionPointcut`（切点实例）；
   - 解析`@Before`/`@Around`等通知注解，将切点 + 通知组合为`AspectJPointcutAdvisor`（切面实例，即 Advisor）；
   - 将所有 Advisor 存入`AdvisedSupport`（代理配置类）；
5. 切点匹配：AAJAPC 判断目标类的方法是否匹配任意 Advisor 的切点：
   - 若不匹配：直接将目标类原始实例纳入 Spring 容器，无代理；
   - 若匹配：进入代理对象创建流程；
6. 代理方式选择：AAJAPC 调用`DefaultAopProxyFactory`，根据目标类特性自动选择代理方式：
   - 目标类实现接口→创建`JdkDynamicAopProxy`；
   - 目标类未实现接口→创建`CglibAopProxy`；
7. 代理对象创建：通过`AopProxy`的`getProxy()`方法创建代理对象，代理对象封装了`AdvisedSupport`（包含切点、通知、目标对象等配置）；
8. 代理对象注册：Spring 容器将代理对象替代目标类的原始实例，纳入 Spring 单例池（`singletonObjects`），后续获取 Bean 时，拿到的都是代理对象。

> 关键：代理对象的创建发生在 Bean 初始化的后置处理阶段，是 Spring AOP 的自动代理核心，开发者无需手动创建代理。

**阶段 2：运行时阶段 —— 代理方法执行 + 通知链执行（项目运行时，调用目标方法时）**

核心目标：通过代理对象执行目标方法，按顺序执行所有匹配的通知逻辑，最终调用原始目标方法，核心是通知链的执行，由`ReflectiveMethodInvocation`的`proceed()`方法驱动。

具体步骤（以`userService.save()`方法调用为例）

1. 调用代理对象方法：开发者调用 Spring 容器中的代理对象方法（如`proxyUserService.save()`），而非原始目标对象；

2. 方法调用封装：代理对象（JDK/CGLIB）将方法调用封装为`ReflectiveMethodInvocation`实例，包含目标对象、目标方法、方法参数、代理对象、AdvisedSupport等核心信息；

3. 通知链生成：通过`AdvisedSupport`的`getInterceptorsAndDynamicInterceptionAdvice()`方法，完成两个核心操作：

   - 切点精准匹配：根据当前执行的目标方法（如`save()`），从所有 Advisor 中筛选出方法级别的匹配 Advisor；

   - 通知适配：通过`AdvisorAdapter`将不同类型的通知（如`MethodBeforeAdvice`

     、`AfterReturningAdvice`）统一适配为`MethodInterceptor`（方法拦截器）

     ，生成有序的通知链（MethodInterceptor []）；

     > 关键：Spring 6.2 会根据`@Order`注解或`Ordered`接口对通知链排序，保证通知的执行顺序符合预期（如 @Before 先执行，@Around 可控制顺序）。

4. 通知链执行入口：调用`ReflectiveMethodInvocation`的 `proceed()`方法 ，开始执行通知链，这是 AOP 执行的核心入口；

5. 按顺序执行通知链：`proceed()`方法通过递归遍历通知链数组，按顺序执行每个`MethodInterceptor`，核心执行逻辑（以前置→环绕→目标→后置→最终→异常为例）：

   ```
   // 伪代码：proceed()核心逻辑
   public Object proceed() throws Throwable {
       if (当前通知链执行完毕) {
           return 调用目标对象的原始方法; // 最后执行目标方法
       }
       // 获取下一个通知拦截器
       MethodInterceptor interceptor = 通知链[当前索引];
       当前索引++;
       // 执行拦截器，递归调用proceed()
       return interceptor.invoke(this);
   }
   ```

   具体执行顺序（Spring 6.2 默认）：

   - 前置通知（@Before）：先执行，如参数校验、日志记录；
   - 环绕通知（@Around）：执行`proceed()`前的逻辑（可控制目标方法是否执行）；
   - 目标方法执行：通知链执行完毕后，调用原始目标对象的方法（如`userService.save()`）；
   - 环绕通知（@Around）：执行`proceed()`后的逻辑（可处理返回值、修改返回结果）；
   - 后置返回通知（@AfterReturning）：目标方法正常返回后执行，可获取方法返回值；
   - 最终通知（@After）：无论目标方法是否抛出异常，一定会执行，如资源释放；
   - 异常通知（@AfterThrowing）：目标方法抛出异常时执行，可捕获并处理异常；

6. 返回执行结果：通知链和目标方法执行完成后，将结果返回给调用者，整个 AOP 执行流程结束。

### 代理失效

1. 只能拦截 Spring 管理的 Bean
   * 自己 new 的对象无法被代理
   * 同一类内方法调用（this.method()）不会触发 AOP（因为绕过了代理）
2. 代理只对 public 方法生效
   * protected/private 方法无法被代理（JDK 代理限制）
3. CGLIB 无法代理 final 类/方法
4. 异步方法（@Async）需注意代理链
   * @Async 和 @Transactional 可能互相干扰（因代理顺序）
   * @Async 和 @Transactional 不应标注在同一个方法上。异步任务中的数据库操作，应显式管理事务（如 TransactionTemplate），而非依赖声明式事务。

### Filter vs Intercepter  vs AOP

参考：[SpringBoot实战：深度剖析 Filter、Interceptor、AOP请求三剑客 | 高并发系统设计必修课](https://mp.weixin.qq.com/s?__biz=MzU1MjAwODAzOA==&mid=2247484339&idx=1&sn=e17c9b29fcbadf49611444030135286a&chksm=fb89e3baccfe6aac4be935acca682d7b378245b99df17231ab2c4ad9b1fbd2ec39b02acbe044&exptype=unsubscribed_card_recommend_article_u2i_mainprocess_coarse_sort_pcfeeds&ranksessionid=1745393159_1#rd)

## Spring事务

参考：

* https://www.bilibili.com/video/BV1WZ4y1P7Bp?p=138&spm_id_from=pageDriver&vd_source=fabefd3fabfadb9324761989b55c26ea
* https://mp.weixin.qq.com/s/Sv4M_UMxl08020ubNVX7EA

1. 事务的作用：在数据层保障一系列的数据库操作同成功同失败。

2. Spring事务的作用：在数据层或业务层保障一系列的数据库操作同成功同失败。

3. 事务管理方式

   * 编程式
     * 通过 `TransactionTemplate`或者`TransactionManager`手动管理事务，实际应用中很少使用
   * 声明式：xml配置和注解配置
     * 代码侵入性较小，实际通过AOP实现，常用注解`@Transactional`

4. 使用（注解方式）

   * 在业务层添加事务管理器

     ![image-20230217111241449](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302171112335.png)

   * 设置事务管理器

     ![image-20230217111340020](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302171113400.png)

   * 开启注解式事务驱动

     ![image-20230217111439817](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302171114547.png)

5. 核心组件

   * **`PlatformTransactionManager`**：（平台）事务管理器，Spring 事务策略的核心。

     * Spring不直接管理事务，而是提供多种事务管理器。

     ![image-20230218113305962](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302181133052.png)

     ![img](https://javaguide.cn/assets/PlatformTransactionManager-Sss6sitn.png)

   * **`TransactionDefinition`**：事务定义信息(事务隔离级别、传播行为、超时、只读、回滚规则)。

     ![image-20230218113330404](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302181133185.png)

   * **`TransactionStatus`**：事务运行状态。

   * `TransactionInterceptor`

6. 事务属性

   * 事务的隔离级别

     * **`ransactionDefinition.ISOLATION_DEFAULT`** :使用后端数据库默认的隔离级别，MySQL 默认采用的 `REPEATABLE_READ` 隔离级别 Oracle 默认采用的 `READ_COMMITTED` 隔离级别.

     ![image-20230218113506460](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302181135598.png)

   * 事务的传播行为：为解决业务层方法间相互调用的事务问题

     > 参考：[太难了~面试官让我结合案例讲讲自己对Spring事务传播行为的理解。](https://mp.weixin.qq.com/s?__biz=Mzg2OTA0Njk0OA==&mid=2247486668&idx=2&sn=0381e8c836442f46bdc5367170234abb&chksm=cea24307f9d5ca11c96943b3ccfa1fc70dc97dd87d9c540388581f8fe6d805ff548dff5f6b5b&token=1776990505&lang=zh_CN#rd)

     * 事务角色
       * 事务管理员：发起事务方,在Spring中通常指代业务层开启事务的方法。
       * 事务协调员：加入事务方,在Spring中通常指代数据层方法,也可以是业务层方法。
     * 事务协调员对事务管理员所携带事务的处理态度
     * 当一个带事务的方法，调用另一个带事务的方法时，事务该怎么用
     
     ![image-20230217115236161](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302171152993.png)
     
     ![image-20230217115402849](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302171154816.png)
     
   * 事务超时属性：

     * 指一个事务所允许执行的最长时间，如果超过该时间限制但事务还没有完成，则自动回滚事务。
     * 在 `TransactionDefinition` 中以 int 的值来表示超时时间，其单位是秒，默认值为-1，这表示事务的超时时间取决于底层事务系统或者没有超时时间。

   * 事务只读属性

     * MySQL 默认对每一个新建立的连接都启用了autocommit模式。在该模式下，每一个发送到 MySQL 服务器的sql语句都会在一个单独的事务中进行处理，执行结束后会自动提交事务，并开启一个新的事务。单条查询SQL没必要开启事务支持。
     * 对于需要保证多条查询语句数据读取一致性的场景，可以开启事务支持，保证数据一致性并让数据库尝试对其进行优化。

   * 事务回滚规则：定义哪些异常会导致事务回滚，哪些不会。

     * 默认情况下，事务在遇到运行期异常（`RuntimeException` 的子类）和`Error`时事务回滚，但是，在遇到检查型（Checked）异常时不会回滚。

7. 注解`@Transactional`

   * 使用范围

     * 方法：推荐将注解使用于方法上，不过需要注意的是：该注解只能应用到 public 方法上，否则不生效。
     * 类：如果这个注解使用在类上的话，表明该注解对该类中所有的 public 方法都生效。
     * 接口：不推荐在接口上使用。

   * 配置参数

     ![image-20230217112303737](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302171123496.png)

   * 原理：基于AOP实现

     * 参考：
    * [手撕@Transactional实现原理！Spring-tx源码全面解析！最近写了好几篇关于Spring事务控制的文章， - 掘金](https://juejin.cn/post/7523073231448834094)
       * [61 张图，剖析 Spring 事务源码，就是要钻到底！大家好，我是楼仔！ 我终于知道为什么很少有博主愿意写源码系列的文 - 掘金](https://juejin.cn/post/7160485887489343501)
     * 核心源码：`org.springframework.transaction.interceptor.TransactionAspectSupport#invokeWithinTransaction`
   
   * 失效场景
   
     * 同一个类中调用 @Transactional 注解的方法，会导致事务失效
     * @Transactional 注解只有作用到 public 方法上事务才生效
     * 未指定回滚异常时，抛出受检查异常

## 数据访问

### Spring JDBCTemplate

1. 简介

2. 开发步骤

   > 1. 导入spring-jdbc和spring-tx坐标
   > 2. 创建数据库表和实体
   > 3. 创建JdbcTemplate对象
   > 4. 执行数据库操作

3. 常用操作

### JPA

## Spring Event

Spring Event是Spring的事件通知机制，可以将相互耦合的代码解耦，从而方便功能的修改与添加。Spring Event是监听者模式的一个具体实现。

监听者模式包含了监听者Listener、事件Event、事件发布者EventPublish，过程就是EventPublish发布一个事件，被监听者捕获到，然后执行事件相应的方法。

1. 基本组成：基于 **观察者模式**
   * 事件（ApplicationEvent）：表示 Spring 容器中的特定事件。
   *  事件发布者（ApplicationEventPublisher）：用于发布事件。 
   * 事件监听器（ApplicationListener）：用于监听和处理事件。

## 定时&异步任务

> 使用spring的定时任务需要使用@EnableScheduling注解开启该功能

### `@Async`

1. 作用

2. 基本使用

   ~~~java
   @SpringBootApplication
   @EnableAsync	// 开启异步任务
   public class DemoApplication {
       public static void main(String[] args) {
           SpringApplication.run(DemoApplication.class, args);
       }
   }
   
   @Service
   public class DemoService {
       @Async
       public void asyncMethod() {
       }
   }
   ~~~

3. 基本原理

   ![Async原理总结](https://javaguide.cn/assets/async-Cl3b9chG.png)

4. 失效场景

   * 未开启全局异步开关`@EnableAsync`
   * 异步方法所在类不被Spring容器管理
   * `@Async`修饰的异步任务方法为静态方法
   * 异步任务调用方法与异步任务方法在同一个类

## Web应用开发

Spring 提供 **Web on Servlet Stack** 和 **Web on Reactive Stack** 两套 Web 技术栈。可以从**底层模型、处理方式、适用场景**这几个维度理解二者之间的区别。

* Web on Servlet Stack依赖于传统的 **Servlet 规范**，采用**阻塞式 I/O 模型**。可以想象成一条**单向单车道**：一个请求来了，就占着一个线程处理，处理完才能处理下一个。如果遇到 IO 操作（比如数据库查询、调用外部接口），线程会 “干等着”，直到 IO 完成才能继续，很容易出现线程资源被耗尽的情况。

| 对比维度     | Web on Servlet Stack（基于 Spring MVC/Servlet）         | Web on Reactive Stack（基于 Spring WebFlux / 响应式）        |
| ------------ | ------------------------------------------------------- | ------------------------------------------------------------ |
| 底层模型     | 阻塞式 I/O 模型                                         | 非阻塞式 I/O 模型                                            |
| 核心框架     | Spring MVC                                              | Spring WebFlux                                               |
| 编程模型     | 命令式编程（传统 MVC 风格，基于注解 / POJO）            | 响应式编程 + 函数式编程（支持注解风格兼容）                  |
| 线程模型     | 一个请求对应一个线程（线程阻塞时资源浪费）              | 少量线程处理大量请求（线程非阻塞，资源利用率高）             |
| 并发能力     | 一般（依赖线程池，高并发下易瓶颈）                      | 强（非阻塞模型，支持海量并发）                               |
| 适用场景     | 普通业务系统、CPU 密集型任务、开发团队熟悉传统 MVC 模式 | 高并发场景（如秒杀、实时推送）、IO 密集型任务（如多外部接口调用）、需要极致性能的场景 |
| 技术生态     | 成熟完善，第三方库大多基于 Servlet 兼容                 | 较新，部分生态仍在完善（但主流框架已支持响应式）             |
| 学习成本     | 低（传统 Java Web 开发模式，易上手）                    | 中（需理解响应式编程、函数式编程概念）                       |
| 典型组件依赖 | 依赖 Servlet 容器（如 Tomcat、Jetty）                   | 可运行在 Servlet 容器（需支持 Servlet 3.1+）或非 Servlet 容器（如 Netty） |

## 框架集成

### Junit集成

1. 原始Junit测试Spring时存在的问题

   ![image-20220318100349528](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220318100349528.png)

2. Spring集成Junit步骤

   > 1. 导入Spring集成Junit的坐标（spring-test）
   > 2. 使用@Runwith注解替换原来的运行期
   > 3. 使用@ContextConfiguration指定配置文件或配置类
   > 4. 使用@Autowired注入需要测试的对象
   > 5. 创建测试方法测试

   ```java
   package com.chen.test;
   
   import org.junit.Test;
   import org.junit.runner.RunWith;
   import org.springframework.beans.factory.annotation.Autowired;
   import org.springframework.test.context.ContextConfiguration;
   import org.springframework.test.context.junit4.SpringJUnit4ClassRunner;
   
   import javax.sql.DataSource;
   import java.sql.Connection;
   import java.sql.SQLException;
   
   @RunWith(SpringJUnit4ClassRunner.class)
   @ContextConfiguration("classpath:applicationContext.xml")
   public class SpringJunitTestDemo {
   
       @Autowired
       private DataSource dataSource;
   
       @Test
       public void test() throws SQLException {
           Connection connection = dataSource.getConnection();
           System.out.println(connection);
           connection.close();
       }
   }
   ```

### Web集成

1. ApplicationContext的获取：被获取多次

2. 将ApplicationContext存储到ServletContext域中

   ![image-20220331204221605](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220331204221605.png)

3. Spring提供获取应用上下文的工具

   ![image-20220318103032314](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220318103032314.png)

### Mybatis的集成

参考：http://www.mybatis.cn/archives/769.html

1. 步骤

   > 导入相关包mybatis-spring、spring-jdbc（spring操作数据库必须要导的包）

2. mybatis的单独配置类

   ```java
   package org.config;
   
   import org.mybatis.spring.SqlSessionFactoryBean;
   import org.mybatis.spring.mapper.MapperScannerConfigurer;
   import org.springframework.context.annotation.Bean;
   
   import javax.sql.DataSource;
   
   /**
    * @author WenJianChen
    * @version 1.0
    * @date 2023/2/12 19:23
    */
   public class MybatisConfiguration {
   
       @Bean
       public SqlSessionFactoryBean sqlSessionFactory(DataSource dataSource){
           SqlSessionFactoryBean sqlSessionFactoryBean = new SqlSessionFactoryBean();
           sqlSessionFactoryBean.setTypeAliasesPackage("org.domain");
           sqlSessionFactoryBean.setDataSource(dataSource);
           return sqlSessionFactoryBean;
       }
   
       @Bean
       public MapperScannerConfigurer mapperScannerConfigurer(){
           MapperScannerConfigurer mapperScannerConfigurer = new MapperScannerConfigurer();
           mapperScannerConfigurer.setBasePackage("org.dao");
           return mapperScannerConfigurer;
       }
   }
   ```

# Spring MVC

参考文档：https://pdai.tech/files/kaitao-springMVC.pdf

## 概述

SpringMVC是一种**基于Java的实现MVC设计模型的请求驱动类型的轻量级Web框架**，属于SpringFrameWork的后续产品，已经融合在Spring Web Flow中。SpringMVC已经成为目前最主流的MVC框架之一，并且随着Spring3.0 的发布,全面超越Struts2,成为最优秀的MVC框架。它通过一套注解， 让一个简单的Java类成为处理请求的控制器，而无须实现任何接口。同时它还支持RESTful编程风格的请求。

![image-20220318144526046](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220318144526046.png)

## 开发步骤

1. 导入SpringMVC相关坐标（spring-webmvc和javax.servlet-api）

   ![image-20230217150326040](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302171503843.png)

2. 配置SpringMVC核心控制器DispathcerServlet（即将SpringMVC容器配置到Servlet容器中）

   * web.xml中配置

     ```xml
     <?xml version="1.0" encoding="UTF-8"?>
     <web-app xmlns="http://xmlns.jcp.org/xml/ns/javaee"
              xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
              xsi:schemaLocation="http://xmlns.jcp.org/xml/ns/javaee http://xmlns.jcp.org/xml/ns/javaee/web-app_4_0.xsd"
              version="4.0">
     <!--配置SpringMVC的前端控制器-->
     <servlet>
         <servlet-name>DispatcherServlet</servlet-name>
         <servlet-class>org.springframework.web.servlet.DispatcherServlet</servlet-class>
         <init-param>
             <param-name>contextConfigLocation</param-name>
             <param-value>classpath:spring-mvc.xml</param-value>
         </init-param>
         <load-on-startup>1</load-on-startup>
     </servlet>
     <servlet-mapping>
         <servlet-name>DispatcherServlet</servlet-name>
         <url-pattern>/</url-pattern>
     </servlet-mapping>
     
     <!--全局初始化参数-->
     <context-param>
         <param-name>contextConfiguration</param-name>
         <param-value>classpath:applicationContext.xml</param-value>
     </context-param>
     
     <!--配置监听器-->
     <listener>
         <listener-class>org.springframework.web.context.ContextLoaderListener</listener-class>
     </listener>
     
     <servlet>
         <servlet-name>UserServlet</servlet-name>
         <servlet-class></servlet-class>
     </servlet>
     <servlet-mapping>
         <servlet-name>UserServlet</servlet-name>
         <url-pattern>/userServlet</url-pattern>
     </servlet-mapping>
     </web-app>
     ```

   * 注解配置

     * 方式一：继承类

       ![image-20230217150514749](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302171505624.png)

     * 方式二：继承AbstractAnnotationConfigDispatcherServletInitializer类

3. 创建Controller类和视图页面，并使用注解配置Controller类中业务方法的映射地址

![image-20230217150357914](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302171503983.png)

![image-20230217165530465](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302171655397.png)

![image-20220331215507482](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220331215507482.png)

4. 配置SpringMVC核心文件（spring-mvc.xml或者注解形式）
   ![image-20230217150429514](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302171504191.png)

5. 客户端发起请求测试

   ![image-20220318144920983](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220318144920983.png)

## 整体流程处理

参考视频：https://www.bilibili.com/video/BV1WZ4y1P7Bp?p=46&vd_source=fabefd3fabfadb9324761989b55c26ea

![image-20230217164118218](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302171641527.png)

![image-20230218093259342](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302180933186.png)

1. 用户发送请求至前端控制器DispatcherServlet.

2. DispatcherServlet收到请求调用HandlerMapping处理器映射器。

3. 处理器映射器找到具体的处理器(可以根据xm|配置、注解进行查找), 生成处理器对象及处理器拦截器(如果有则生成)一并返回给DispatcherServlet.

4. DispatcherServlet调用HandlerAdapter处理器适配器。

5. HandlerAdapter经过适配调用具体的处理器(Controller，后端控制器)。

6. Controller执行完成返回ModelAndView。

7. HandlerAdapter将controller执行结果ModelAndView返回给

   DispatcherServlet.

8. DispatcherServlet将ModelAndView传给ViewReslover视图解析器。
   ViewReslover解析后返回具体View。

9. DispatcherServlet根据View进行渲染视图(即将模型数据填充至视图中)。

10. DispatcherServlet响应用户。

相关组件解析：

> 1、前端控制器DispatcherServlet（不需要程序员开发）由框架提供，在web.xml中配置。
> 作用：接收请求，响应结果，相当于转发器，中央处理器。
>
> 2、处理器映射器HandlerMapping（不需要程序员开发）由框架提供。
> 作用：根据请求的url查找Handler（处理器/Controller），可以通过XML和注解方式来映射。
>
> 3、处理器适配器HandlerAdapter（不需要程序员开发）由框架提供。
> 作用：按照特定规则（HandlerAdapter要求的规则）去执行Handler中的方法。
>
> 4、处理器Handler（也称之为Controller，需要程序员开发）
> 注意：编写Handler时按照HandlerAdapter的要求去做，这样适配器才可以去正确执行Handler。
> 作用：接受用户请求信息，调用业务方法处理请求，也称之为后端控制器。
>
> 5、视图解析器ViewResolver（不需要程序员开发）由框架提供。
> 作用：进行视图解析，把逻辑视图解析成真正的物理视图。 
> SpringMVC框架支持多种View视图技术，包括：jstlView、freemarkerView、ThymeleafView等。
>
> 6、视图View（需要工程师开发）
> 作用：把数据展现给用户的页面
> View是一个接口，实现类支持不同的View技术（jsp、freemarker、pdf等）
>
> 7、LocaleResolver
>
> 作用：在视图解析/渲染时，还需要考虑国际化(Local)
>
> 8、 ThemeResolver
>
> 作用：ThemeSource接口和ThemeResolver，包含一些静态资源的集合(样式及图片等），用来控制应用的视觉风格。

## 数据响应

1. 响应方式

   * 响应页面

     * 直接返回字符串：该方式会将返回的字符串与视图解析器的前后缀拼接后跳转

       ![image-20220331220520124](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220331220520124.png)

     * 返回ModelAndView对象

   * 回写数据

     * 直接返回字符串

       * 方式一：给相应控制器方法传入HttpResponse对象
       * 方式二：使用@ResponseBody标注

     * 返回对象或集合（进行相应配置将对象自动转换为json数据格式）

       > * > 方式一：
       >   >
       >   > ```xml
       >   > <!--配置处理器映射器-->
       >   > &lt;bean class="org.springframework.web.servlet.mvc.method.annotation.RequestMappingHandlerAdapter"&gt;
       >   >  &lt;property name="messageConverters"&gt;
       >   >      &lt;list&gt;
       >   >          &lt;bean class="org.springframework.http.converter.json.MappingJackson2HttpMessageConverter"&gt;&lt;/bean&gt;
       >   >      &lt;/list&gt;
       >   >  &lt;/property&gt;
       >   > &lt;/bean&gt;
       >   > ```
       >
       > * 方式二：使用mvc的注解驱动来代替格式转换器的配置&lt;mvc:annotion-driven/&gt;

2. 代码示例及配置

   ```java
   package com.chen.controller;
   
   import com.chen.pojo.User;
   import com.fasterxml.jackson.core.JsonProcessingException;
   import com.fasterxml.jackson.databind.ObjectMapper;
   import org.springframework.stereotype.Controller;
   import org.springframework.web.bind.annotation.RequestMapping;
   import org.springframework.web.bind.annotation.ResponseBody;
   import org.springframework.web.servlet.ModelAndView;
   
   import javax.servlet.http.HttpServletRequest;
   
   @Controller
   @RequestMapping("/test")
   public class TestController {
   
       @RequestMapping("/save")
       public String save(){
           System.out.println("controller save1 running");
           return "success";//默认为转发
       }
   
       @RequestMapping("save2")
       public ModelAndView save2(){
           System.out.println("controller save2 running");
           //model 模型 作用是返回封装数据
           //view 视图 作用是封装数据
           ModelAndView modelAndView = new ModelAndView();
           modelAndView.addObject("userName","chen");
           modelAndView.setViewName("success");
           return modelAndView;
       }
   
       @RequestMapping("/save3")
       public ModelAndView save3(ModelAndView modelAndView){
           System.out.println("controller save3 running");
           modelAndView.addObject("password","123456");
           modelAndView.setViewName("success");
           return modelAndView;
       }
   
       @RequestMapping("/save4")
       public String save4(HttpServletRequest request){
           System.out.println("controller save4 running");
           return "success";
       }
   
       @RequestMapping("/save5")
       @ResponseBody//不进行视图跳转，直接进行数据回写
       public String save5(){
           System.out.println("controller save5 running");
           return "success";//通常返回json数据
       }
   
       @RequestMapping("/save6")
       @ResponseBody//不进行视图跳转，直接进行数据回写
       public String save6() throws JsonProcessingException {
           User user = new User("chen", (short) 20, "男");
   
           /*使用json转换工具将对象转换为json格式的字符串*/
           ObjectMapper objectMapper=new ObjectMapper();
           String s = objectMapper.writeValueAsString(user);
           return s;//通常返回json数据
       }
   
       @RequestMapping("/save7")
       @ResponseBody//不进行视图跳转，直接进行数据回写
       public User save7() {
           User user = new User("chen", (short) 20, "男");
           /*进行配置使SpringMVC自动将对象转换为json格式的字符串*/
           return user;//通常返回json数据
       }
   }
   ```

   ```xml
   <?xml version="1.0" encoding="UTF-8"?>
   <beans xmlns="http://www.springframework.org/schema/beans"
          xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
          xmlns:context="http://www.springframework.org/schema/context"
          xmlns:mvc="http://www.springframework.org/schema/mvc"
          xsi:schemaLocation="http://www.springframework.org/schema/beans http://www.springframework.org/schema/beans/spring-beans.xsd
                               http://www.springframework.org/schema/context  http://www.springframework.org/schema/context/spring-context.xsd http://www.springframework.org/schema/mvc https://www.springframework.org/schema/mvc/spring-mvc.xsd">
   
       <!--组件扫描-->
       <context:component-scan base-package="com.chen.controller">
       </context:component-scan>
   
       <!--配置内部资源视图解析器-->
       <bean id="viewResovler" class="org.springframework.web.servlet.view.InternalResourceViewResolver">
           <property name="prefix" value="/WEB-INF/jsp/"/>
           <property name="suffix" value=".jsp"/>
       </bean>
   
       <!--配置处理器映射器-->
   <!--    <bean class="org.springframework.web.servlet.mvc.method.annotation.RequestMappingHandlerAdapter">-->
   <!--        <property name="messageConverters">-->
   <!--            <list>-->
   <!--                <bean class="org.springframework.http.converter.json.MappingJackson2HttpMessageConverter"></bean>-->
   <!--            </list>-->
   <!--        </property>-->
   <!--    </bean>-->
   
       <!--替换处理器映射器的配置-->
       <mvc:annotation-driven/>
   </beans>
   ```

## 请求数据解析

1. 获得请求参数

   * SpringMVC可以接收的类型参数

     > 1. 基本数据类型参数
     >
     >    * 要求Controller中业务方法的参数名称要与请求参数的name一致，参数值会自动映射匹配
     >
     >      ![image-20220405144902149](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220405144902149.png)
     >
     > 2. POJO类型参数
     >
     >    * 要求Controller中业务方法的POJO参数属性名要与请求参数的name一致，参数值会自动映射匹配
     >
     >      ![image-20220405145947871](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220405145947871.png)
     >
     > 3. 数组类型参数
     >
     >    * 要求Controller中业务方法数组名称要与请求参数的name一致，参数值会自动映射匹配
     >
     > 4. 集合类型参数
     >
     >    * 场景一：获得集合参数时，要将集合参数包装到一个POJO中
     >    * 场景二：使用ajax提交时，可以指定contentType为json形式，那么方法参数位置使用@RequestBody可以直接接收集合数据而无需使用pojo进行封装

2. json数据的传递

   * json数组
   * json对象（pojo对象）
   * json数组（pojo对象）

   > 导入json数据转换相关坐标；
   >
   > 在Springmvc核心配置类中使用@EnableWebMvc注解开启自动转换json数据支持；
   >
   > 在方法参数列表中使用@RequestBody；

3. 日期型参数传递

   ![image-20230217210033145](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302172100213.png)

   ![image-20230217210306168](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302172103665.png)

4. 请求数据乱码问题 

   ![image-20220405152715147](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220405152715147.png)

5. 参数绑定注解@requestParam

   > 当请求的参数名称与Controller的业务方法参数名称不一致时，需要通过@requestParam显式绑定

   ![image-20220405153031913](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220405153031913.png)

   ![image-20220405153138966](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220405153138966.png)

6. 获得Restful风格的参数

   ![image-20220405153525637](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220405153525637.png)

   ![image-20220405153710199](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220405153710199.png)

7. 自定义类型转换器

   ![image-20220405154129353](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220405154129353.png)

8. 获得Servlet相关API

   ![image-20220418102302878](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220418102302878.png)

9. 获得请求头

   ![image-20220418102429751](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220418102429751.png)

   ![image-20220418102854916](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220418102854916.png)

10. 文件上传

    > 文件上传客户端三要素
    >
    > * 表单项type="file"
    > * 表单提交方式是post
    > * 表单的enetype属性是部分表单形式，及enctype="multipart/form-data"
    >
    > 文件上传原理
    >
    > 单文件上传步骤
    >
    > * 导入fileupload和io坐标
    >
    >   ![image-20220418104321191](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220418104321191.png)
    >
    > * 配置文件上传解析器
    >
    >   ![image-20220418104358325](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220418104358325.png)
    >
    > * 编写文件上传代码
    >
    >   ![image-20220418104531418](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220418104531418.png)

知识点总结：

> 1. MVC实现数据请求方式
> 2. 中文乱码问题
> 3. @RequestParam和@PathVariable
> 4. 自定义类型转换器
> 5. 获得Servlet相关API
> 6. @RequestHeader和@CookieValue
> 7. 文件上传

## 常用注解

1. @Controller

   ![image-20230217163613096](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302171636503.png)

2. @RequestMapping

   ![image-20230217163647192](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302171636056.png)

   ![image-20230217195614852](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302171956520.png)

3. @ResponseBody

   ![image-20230217163724874](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302171637324.png)

   ![image-20230217211033227](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302172110991.png)

4. @ComponentScan

   ![image-20230217165647448](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302171656095.png)

5. @RequestParam

   ![image-20230217202336638](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302172023846.png)

6. @EnableWebMvc

7. @RequestBody

   ![image-20230217203851685](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302172038466.png)

8. @DateTimeFormat

9. @PathValuable

   ![image-20230217212235074](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302172122963.png)

   ![image-20230217212314561](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302172123084.png)

10. @RestController

    ![image-20230217212728180](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302172127944.png)

11. @GetMapping

    ![image-20230217212804306](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302172128512.png)

## 拦截器

### 拦截器概念

1. 拦截器（Interceptor）：一种动态拦截方法调用的机制，在SpringMVC中动态拦截控制器方法的执行

   ![image-20230218222658940](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302182227537.png)

2. 作用：

   * 在指定的方法调用前后执行预先设定的代码
   * 组织原始方法的执行

3. 拦截器和过滤器的区别

   * 归属不同：Filter属于Servlet技术，Interceptor属于SpringMVC技术
   * 拦截内容不同：Filter对所有访问进行增强，Interceptor仅针对SpringMVC的访问进行增强

### 快速上手

1. 创建拦截器（实现HandlerInterceptor）

   ![image-20230219103050487](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302191030255.png)

   ```java
   package com.chen.controller.interceptor;
   
   import org.springframework.stereotype.Component;
   import org.springframework.web.servlet.HandlerInterceptor;
   import org.springframework.web.servlet.ModelAndView;
   
   import javax.servlet.http.HttpServletRequest;
   import javax.servlet.http.HttpServletResponse;
   
   /**
    * @author whyme-chen
    * @date 2022/4/27 19:27
    */
   @Component
   public class InterceptorDemo implements HandlerInterceptor {
       @Override
       public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) throws Exception {
           System.out.println("preHandle........");
           return true;
       }
   
       @Override
       public void postHandle(HttpServletRequest request, HttpServletResponse response, Object handler, ModelAndView modelAndView) throws Exception {
           System.out.println("postHandle........");
       }
   
       @Override
       public void afterCompletion(HttpServletRequest request, HttpServletResponse response, Object handler, Exception ex) throws Exception {
           System.out.println("afterHandle........");
   
       }
   }
   ```

2. 配置拦截器

   ![image-20230219103131384](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302191031403.png)

   ![image-20230219103308637](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302191033662.png)

   ```xml
   <!--在SpringMVC配置文件中进行配置-->
   <mvc:interceptors>
       <mvc:interceptor>
           <mvc:mapping path="/**"/>
           <bean class="com.chen.controller.interceptor.InterceptorDemo"/>
       </mvc:interceptor>
   </mvc:interceptors>
   ```

   ```java
   //使用注解配置
   package com.chen.interceptor;
   
   import org.springframework.context.annotation.Configuration;
   import org.springframework.web.servlet.config.annotation.InterceptorRegistration;
   import org.springframework.web.servlet.config.annotation.InterceptorRegistry;
   import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;
   
   @Configuration
   public class LoginConfig implements WebMvcConfigurer {
       @Override
       public void addInterceptors(InterceptorRegistry registry) {
           InterceptorRegistration registration=
                   registry.addInterceptor(new LoginInterceptor());
           //拦截信息
           registration.addPathPatterns("/**");
           //不拦截信息
           registration.excludePathPatterns(
                   "/loginIn",
                   "/**/login.html",
                   "/**/*.js",
                   "/**/*.css",
                   "/**/images/*.*"
           );
   
       }
   }
   ```

#### 拦截器参数

![image-20220427200921912](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220427200921912.png)

![image-20230219103621141](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302191036427.png)

![image-20230219103605664](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302191036320.png)

![image-20230219103646624](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302191036475.png)

#### 拦截器链

![image-20230219104044255](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202302191040323.png)

## REST风格

1. 简介

   REST（Representational State Transfer）,表现形式转态转换。

   * 传统风格资源描述形式
     * http://localhost/user/getById?id=1
     * http://localhost/user/saveUser
   * REST风格描述形式
     * http://localhost/user/1
     * http://localhost/user
   * 优点
     * 隐藏资源的访问行为，无法通过地址得知对资源是何种操作
     * 书写简化
   * 按照REST风格访问资源时使用**行为动作**区分对资源的操作
     * http://localhost/users查询全部用户信息 GET（查询）
     * http://localhost/users/1查询指定用户信息 GET
     * http://localhost/users添加用户信息 POST（新增或保存）
     * http://localhost/users修改用户信息 PUT（修改或更新）
     * http://localhost/users/1删除指定用户信息 DELETE（删除）
   * 根据REST风格对资源进行访问称为RESTful

2. 入门案例

   ![image-20220223213459243](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220223213459243.png)

   请求路径参数

   ![image-20220223213435601](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220223213435601.png)

## DispatcherServlet

### 初始化流程

### 请求处理流程

# Spring Boot

## 基础入门

### 简介

1. 概述：SringBoot是由Pivtal团队提供的全新框架，其设计目的是用来简化Spring的初始搭建和开发过程。

2. 优势对比

   * Spring程序
     * 依赖设置繁琐
     * 配置繁琐
   * SpringBoot程序优点
     * 起步依赖：提供依赖启动器简化构建配置，可快速构建独立的Spring应用
     * 辅助功能：直接嵌入Tomcat、Jetty和Undertow服务器（无需部署WAR文件）
     * 自动配置：简化常用工程相关配置

### 快速上手

> 注意从SpringBoot3.1.1开始需要java17，spring framework6.0.10及以上版本

3. 创建项目方式

   * 借助idea创建（阿里镜像网址：[http://start.aliyun](http://start.aliyun)）
   * 借助官网创建（https://start.spring.io/）
   * 创建Maven项目，手动添加Springboot依赖

4. 入门案例解析

   * parent：所有SpringBoot项目要继承的项目，定义了若干坐标版本号（依赖管理，而非依赖）以达到减少依赖冲突的目的。

     ![image-20220223170214665](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220223170214665.png)

   * starter：定义了当前项目使用的所有依赖坐标，以达到减少依赖配置的目的。

   * 引导类

     ![image-20220223173016842](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220223173016842.png)

   * 内嵌tomcat

     ![image-20220223173832559](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220223173832559.png)

5. 热部署

   在开发过程中，通常会对一段业务代码不断地修改测试，在修改之后往往需要重启服务，有些服务需要加载很久才能启动成功，这种不必要的重复操作极大的降低了程序开发效率。为此，Spring Boot框架专门提供了进行热部署的依赖启动器，用于进行项目热部署，而无需手动重启项目。

   * 添加spring-boot-devtools热部署依赖启动器

     ```xml
     <!-- 引入热部署依赖 -->
     <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-devtools</artifactId>
     </dependency>
     ```

   * idea工具热部署设置

### 基础配置

#### 全局配置文件

1. 属性配置

   配置属性参考：https://docs.spring.io/spring-boot/docs/current/reference/html/application-properties.html#appendix.application-properties

   ![image-20220223222016095](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220223222016095.png)

   注意：SpringBoot默认配置文件为application.properties，通过键值对配置

2. 配置文件分类

   * properties
   * yml(主流)
   * yaml

   ![image-20220223222330450](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220223222330450.png)

   > 注意：SpringBootp配置文件的加载顺序（优先级）：**properties>yml>yaml**
   >
   > 使用idea在yaml文件中配置时，代码提示失效解决方案：
   >
   > ![image-20220224150428417](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220224150428417.png)

3. yaml文件

   * YAML（YAML Ain‘t Markup Lanuage），一种数据序列化格式

   * 优点：

     * 容易阅读
     * 容易与脚本语言交互
     * 以数据为核心，重数据轻格式

   * YAML文件扩展名

     * .yml
     * .yaml(主流)

   * yaml语法规则

     ![image-20220224150924547](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220224150924547.png)

     ![image-20220224151857640](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220224151857640.png)

     ![image-20220224152016549](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220224152016549.png)

   * yaml数据读取

     ![image-20220224152744940](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220224152744940.png)

     * 将全部数据封装到Envirorment对象

       ![image-20220224155427033](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220224155427033.png)

     * 自定义对象封装指定数据

       ![image-20220224160118620](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220224160118620.png)

   * 引用变量

     ![image-20220224155032097](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220224155032097.png)

> 总结：
>
> 1. 读取配置文件数据的方式
>    * 使用Environment对象的getProperty()方法读取
>    * 使用@Value注解
>    * 使用@ConfigurationProperties(prefix = "")注解进行映射

#### 自定义配置文件

1. @PropertySource：在项目启动入口类中使用，将自定义的配置文件加载到项目中（.property或.yml文件）
2. @ImportResource：在项目启动入口类中使用，将自定义配置文件加载到Spring上下文中（.xml文件）
3. @Configuration：

### 高级配置

1. 使用@ConfigurationProperties为第三方bean绑定属性

   ![image-20230528163717624](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202305281637305.png)

   ![image-20230528164057851](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202305281641781.png)

2. 松散绑定

   * @CanfigurationProperties绑定属性支持属性名宽松绑定，绑定前缀名命名规范:仅能使用纯小写字母、数字、下划线作为合法的字符
   * 宽松绑定不支持注解@Value引用单个属性的方式

3. 常用计量单位

   ![image-20230528165141032](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202305281651311.png)

4. 开启Bean数据校验

   * 添加JSR303规范坐标与Hibernate校验框架对应坐标

     ![image-20230528170422423](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202305281704053.png)

   * 对Bean开启校验功能

     ![image-20230528170501329](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202305281705453.png)

   * 设置校验规则

     ![image-20230528170521320](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202305281705729.png)

### 常用注解

参考文章：https://juejin.cn/post/6844904136492711950

1. @SpringBootApplication：

   ~~~java
   @Target({ElementType.TYPE})
   @Retention(RetentionPolicy.RUNTIME)
   @Documented
   @Inherited
   @SpringBootConfiguration
   @EnableAutoConfiguration
   @ComponentScan(
       excludeFilters = {@Filter(
       type = FilterType.CUSTOM,
       classes = {TypeExcludeFilter.class}
   ), @Filter(
       type = FilterType.CUSTOM,
       classes = {AutoConfigurationExcludeFilter.class}
   )}
   )
   public @interface SpringBootApplication {
       //......
   }
   ~~~

2. @import

   * springboot中@Enable***开头的注解表示开启某项功能，其底层依赖@import注解。
   * @import注解可以向容器中导入类，这些类对象会被注入到容器中
     * 直接导入
     * 导入配置类
     * 导入ImportSelector接口实现类
     * 导入ImportBeanDefinitionRegister接口的实现类

3. @ConditionalOnClass&@ConditionOnBean等条件依赖注解

   用于在特定条件下加载或不加载一个Bean或一个配置类。

   `@ConditionalOnClass`: 这个注解用于指定只有在**类路径下存在指定的类**时才会创建被注解的Bean或配置类。如果类路径中不存在指定的类，则不会创建。

   `@ConditionalOnBean`: 这个注解用于指定只有在**Spring容器中存在指定的Bean**时才会创建被注解的Bean或配置类。如果Spring容器中不存在指定的Bean，则不会创建。

   常见的条件依赖注解有：

   | 注解                            | 功能说明                                             |
   | ------------------------------- | ---------------------------------------------------- |
   | @ConditionalOnBean              | 仅在当前上下文中存在某个bean时，才会实例化这个Bean   |
   | @ConditionalOnClass             | 某个class位于类路径上，才会实例化这个Bean            |
   | @ConditionalOnExpression        | 当表达式为true的时候，才会实例化这个Bean             |
   | @ConditionalOnMissingBean       | 仅在当前上下文中不存在某个bean时，才会实例化这个Bean |
   | @ConditionalOnMissingClass      | 某个class在类路径上不存在的时候，才会实例化这个Bean  |
   | @ConditionalOnNotWebApplication | 不是web应用时才会实例化这个Bean                      |
   | @AutoConfigureAfter             | 在某个bean完成自动配置后实例化这个bean               |
   | @AutoConfigureBefore            | 在某个bean完成自动配置前实例化这个bean               |

## 应用

参考：

* https://gitee.com/BiMon/spring-boot-demo

### 导入导出Excel

#### Apache POI

#### hutool

#### EasyPOI

3. 基于EasyPoi导出

   参考：https://zhuanlan.zhihu.com/p/426308817

   ```java
       /**
        * easypoi实现导出
        * @param map
        * @param request
        * @param response
        */
       @RequestMapping(value = "/exportByEasyPoi", method = RequestMethod.GET)
       public void exportByEasyPoi(ModelMap map,
                                    HttpServletRequest request,
                                    HttpServletResponse response) {
           List<User> users = userMapper.selectList(null);
           ExportParams params = new ExportParams("用户列表", "用户列表", ExcelType.XSSF);
           map.put(NormalExcelConstants.DATA_LIST, users);
           map.put(NormalExcelConstants.CLASS, User.class);
           map.put(NormalExcelConstants.PARAMS, params);
           map.put(NormalExcelConstants.FILE_NAME, "users");
           PoiBaseView.render(map, request, response, NormalExcelConstants.EASYPOI_EXCEL_VIEW);
       }
   
   ==========================================
   /**
   实体类
   */
   package com.example.pojo;
   
   import cn.afterturn.easypoi.excel.annotation.Excel;
   import com.baomidou.mybatisplus.annotation.IdType;
   import com.baomidou.mybatisplus.annotation.TableId;
   import com.baomidou.mybatisplus.annotation.TableName;
   import lombok.AllArgsConstructor;
   import lombok.Data;
   import lombok.EqualsAndHashCode;
   import lombok.NoArgsConstructor;
   
   /**
    * @author whyme-chen
    * @date 2022/4/30 9:30
    */
   @Data
   @TableName(value = "tb_user")
   @AllArgsConstructor
   @NoArgsConstructor
   @EqualsAndHashCode(callSuper = false)
   public class User {
       /*
   * EasyPoi的核心注解@Excel，通过在对象上添加@Excel注解，可以将对象信息直接导出到Excel中去，下面对注解中的属性做个介绍；
       name：Excel中的列名；
       width：指定列的宽度；
       needMerge：是否需要纵向合并单元格；
       format：当属性为时间类型时，设置时间的导出导出格式；
       desensitizationRule：数据脱敏处理，3_4表示只显示字符串的前3位和后4位，其他为*号；
       replace：对属性进行替换；
       suffix：对数据添加后缀。
   * */
   
   @TableId(value = "id",type = IdType.AUTO)
   @Excel(name = "ID",width = 10)
   private Long id;
   
   @Excel(name = "用户名",width = 30)
   private String userName;
   
   @Excel(name = "密码",width = 40)
   private String password;
   
   @Excel(name = "姓名",width = 30)
   private String name;
   
   @Excel(name = "年龄",width = 20,replace = {"男_0", "女_1"})
   private Integer age;
   
   @Excel(name = "邮箱",width = 50)
   private String email;
   }
   ```

4. 基于EasyPoi导入

   ~~~java
   @RequestMapping(value = "/importByEasyPoi", method = RequestMethod.POST)
       public String importByEasyPoi(@RequestPart("file") MultipartFile file) {
           ImportParams params = new ImportParams();
           params.setTitleRows(1);
           params.setHeadRows(1);
           try {
               List<User> list = ExcelImportUtil.importExcel(
                       file.getInputStream(),
                       User.class, params);
               return list.toString();
           } catch (Exception e) {
               e.printStackTrace();
               return "导入失败！";
           }
       }
   ~~~

#### EasyExcel

参考：

* [黑马阿里EasyExcel实战教程](https://www.bilibili.com/video/BV1bF411D7M8/?spm_id_from=333.337.search-card.all.click&vd_source=fabefd3fabfadb9324761989b55c26ea)
* [官网](https://easyexcel.opensource.alibaba.com/)

1. EasyExcel
2. 快速入门

### 发送邮件

#### 基本概念

1. SMTP（Simple Mail Transfer Protocol）：简单邮件传输协议，用于发送电子邮件的传输协议
2. POP3（Post Office Protocol - Version 3）：用于接收电子邮件的标准协议
3. IMAP（Interface Mail Access Protocol）：互联网消息协议，是POP3的替代协议

#### 基于JavaMail实现

参考：https://www.cnblogs.com/antLaddie/p/15583991.html

#### 整合JavaMail

1. 导入依赖

   ```xml
           <dependency>
               <groupId>org.springframework.boot</groupId>
               <artifactId>spring-boot-starter-mail</artifactId>
           </dependency>
   ```

2. 配置

   ```yml
     # 邮箱配置（application.yml中）（开启邮箱的SMTP服务）
     mail:
       host: smtp.qq.com
       username: 2710335790@qq.com
       password: untmkgyrgdjbdhag
   ```

3. 编写代码，发送邮件

   ```java
   package com.chen.service.impl;
   
   import com.chen.service.ISendMailService;
   import org.springframework.beans.factory.annotation.Autowired;
   import org.springframework.mail.SimpleMailMessage;
   import org.springframework.mail.javamail.JavaMailSender;
   import org.springframework.mail.javamail.MimeMessageHelper;
   import org.springframework.stereotype.Service;
   
   import javax.mail.MessagingException;
   import javax.mail.internet.MimeMessage;
   import java.io.File;
   
   /**
    * @author whyme-chen
    * @date 2022/5/8 19:52
    */
   @Service
   public class SendMailServiceImpl implements ISendMailService {
   
       @Autowired
       private JavaMailSender javaMailSender;
   
       //邮件发送人
        private String form = "2710335790@qq.com";
       //邮件接收人
       private String to = "2949613269@qq.com";
       // 邮件标题
       private String subject = "测试";
       // 邮件正文
       private String context = "测试邮件发送功能的实现";
       // 邮件正文2
       private String text = "<a href='https://www.baidu.com/'>前往百度</a>";
       /**
    * 发送简单邮件
    */
   @Override
   public void sendMail() {
       SimpleMailMessage simpleMailMessage = new SimpleMailMessage();
       //设置基本信息
       simpleMailMessage.setFrom(form);//whymechen将替代邮箱好+"whymechen"
       simpleMailMessage.setTo(to);
       simpleMailMessage.setSubject(subject);
       simpleMailMessage.setText(context);
   
       javaMailSender.send(simpleMailMessage);
   }
   
   /**
    * 发送多部件邮件
    */
   @Override
   public void sendMultiPartsMail() {
       try {
           MimeMessage mimeMessage =javaMailSender.createMimeMessage();
           MimeMessageHelper helper = new MimeMessageHelper(mimeMessage,true);//true表示是否允许发送附件
   
           helper.setFrom(form);
           helper.setTo(to);
           helper.setSubject(subject);
           helper.setText(text,true);//可以解析html
   
           //添加附件
           File lanqiao = new File("C:\\Users\\hp\\Desktop\\蓝桥常见考点.txt");
           helper.addAttachment(lanqiao.getName(),lanqiao);
   
           javaMailSender.send(mimeMessage);
       } catch (MessagingException e) {
           e.printStackTrace();
       }
   }
   ```

### 打包与运维

1. 使用maven打包项目后，可以使用`java -jar 工程名`运行jar包

   ![image-20230524230040792](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202305242300813.png)

2. META-INF目录

3. 临时属性设置

   ~~~shell
   # 带属性数启动SpringBoot，携带多个属性启动SpringBoot，属性间使用空格分隔
   java –jar springboot.jar –-server.port=80
   ~~~

4. 属性加载顺序

   参考地址：https://docs.spring.io/spring-boot/docs/current/referencehtml/spring-boot-features.htmlboot-features-external-config

5. 配置文件类别：多层级配置文件间的属性采用叠加并覆盖的形式作用于程序

   ![image-20230524231842289](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202305242318701.png)

6. 自定义配置文件

   ![image-20230524232149244](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202305242321432.png)

   注意：

   * 单服务器项目: 使用自定义配置文件需求较低
   * 多服务器项目: 使用自定义配置文件需求较高，将所有配置放置在一个目录中，统一管理
   * 基于springcloud技术，所有的服务器将不再设置配置文件，而是通过配置中心进行设定，动态加载配置信息

7. 多环境开发

   参考：[SpringBoot之多环境配置全解析_springboot多环境配置-CSDN博客](https://blog.csdn.net/aa_hdkf_vg/article/details/149788305)

   ![image-20230525221702051](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202305252217588.png)

   ![image-20230525221957097](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202305252219487.png)

   ![image-20230525222405129](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202305252224524.png)

   > 当Maven与SpringBoot同时对多环境进行控制时，以Mavn为主SpringBoot使用@..@占位符读取Maven对应的配置属性值。
   >
   > 基于SpringBoot读取Maven配置属性的前提下，如果在Idea下测工程时pom.xml每次更新需要手动compile方可生效。

### 日志控制

参考：[Spring Boot统一日志框架](http://c.biancheng.net/spring_boot/slf4j-logback.html)

Spring Boot 选用 SLF4J + Logback 的组合来搭建日志系统。

#### 日志配置

1. 日志级别：

   | 序号 | 日志级别 | 说明                                                        |
   | ---- | -------- | ----------------------------------------------------------- |
   | 1    | trace    | 追踪，指明程序运行轨迹。                                    |
   | 2    | debug    | 调试，实际应用中一般将其作为最低级别，而 trace 则很少使用。 |
   | 3    | info     | 输出重要的信息，使用较多。                                  |
   | 4    | warn     | 警告，使用较多。                                            |
   | 5    | error    | 错误信息，使用较多。                                        |

   > 上述日志级别的优先级依次升高。当一条日志信息的级别大于或等于配置文件的级别时，就对这条日志进行记录。

2. 日志输出格式

   | 序号 | 输出格式                     | 说明                                                         |
   | ---- | ---------------------------- | ------------------------------------------------------------ |
   | 1    | %d{yyyy-MM-dd HH:mm:ss, SSS} | 日志生产时间,输出到毫秒的时间                                |
   | 2    | %-5level                     | 输出日志级别，-5 表示左对齐并且固定输出 5 个字符，如果不足在右边补 0 |
   | 3    | %logger 或 %c                | logger 的名称                                                |
   | 4    | %thread 或 %t                | 输出当前线程名称                                             |
   | 5    | %p                           | 日志输出格式                                                 |
   | 6    | %message 或 %msg 或 %m       | 日志内容，即 logger.info("message")                          |
   | 7    | %n                           | 换行符                                                       |
   | 8    | %class 或 %C                 | 输出 Java 类名                                               |
   | 9    | %file 或 %F                  | 输出文件名                                                   |
   | 10   | %L                           | 输出错误行号                                                 |
   | 11   | %method 或 %M                | 输出方法名                                                   |
   | 12   | %l                           | 输出语句所在的行数, 包括类名、方法名、文件名、行数           |
   | 13   | hostName                     | 本地机器名                                                   |
   | 14   | hostAddress                  | 本地 ip 地址                                                 |

3. 常见配置文件选项

   ~~~yml
   
   logging:
     # 配置记录器级别
     level:
       org.springframework.web: "debug"
       org.hibernate: "error"
   ~~~

4. 自定义日志配置

   在 Spring Boot 的配置文件 application.porperties/yml 中，可以对日志的一些默认配置进行修改，但这种方式只能修改个别的日志配置，想要修改更多的配置或者使用更高级的功能，则需要通过日志实现框架自己的配置文件进行配置。

   Spring 官方提供了各个日志实现框架所需的配置文件，用户只要将指定的配置文件放置到项目的类路径下即可。

   | 日志框架                | 配置文件                                                     |
   | ----------------------- | ------------------------------------------------------------ |
   | Logback                 | logback-spring.xml、logback-spring.groovy、logback.xml、logback.groovy |
   | Log4j2                  | log4j2-spring.xml、log4j2.xml                                |
   | JUL (Java Util Logging) | logging.properties                                           |

   > 从上可以看出日志框架的配置文件主要分为两类，一类是普通的日志配置文件，即不带spring标识的配置文件，例如logback.xml，一类是带有spring标识的配置文件，例如logback-spring.xml

   logback.xml等项目的类路径不带 spring 标识的普通日志配置文件，会跳过 Spring Boot，直接被日志框架加载。

   ~~~xml
   <?xml version="1.0" encoding="UTF-8"?>
   <!--
   scan：当此属性设置为true时，配置文件如果发生改变，将会被重新加载，默认值为true。
   scanPeriod：设置监测配置文件是否有修改的时间间隔，如果没有给出时间单位，默认单位是毫秒当scan为true时，此属性生效。默认的时间间隔为1分钟。
   debug：当此属性设置为true时，将打印出logback内部日志信息，实时查看logback运行状态。默认值为false。
   -->
   <configuration scan="false" scanPeriod="60 seconds" debug="false">
       <!-- 定义日志的根目录 -->
       <property name="LOG_HOME" value="/app/log"/>
       <!-- 定义日志文件名称 -->
       <property name="appName" value="bianchengbang-spring-boot-logging"></property>
       <!-- ch.qos.logback.core.ConsoleAppender 表示控制台输出 -->
       <appender name="stdout" class="ch.qos.logback.core.ConsoleAppender">
           <!--
           日志输出格式：
      %d表示日期时间，
      %thread表示线程名，
      %-5level：级别从左显示5个字符宽度
      %logger{50} 表示logger名字最长50个字符，否则按照句点分割。
      %msg：日志消息，
      %n是换行符
           -->
           <layout class="ch.qos.logback.classic.PatternLayout">
               <pattern>%d{yyyy-MM-dd HH:mm:ss} [%thread]**************** %-5level %logger{50} - %msg%n</pattern>
           </layout>
       </appender>
   
       <!-- 滚动记录文件，先将日志记录到指定文件，当符合某个条件时，将日志记录到其他文件 -->
       <appender name="appLogAppender" class="ch.qos.logback.core.rolling.RollingFileAppender">
           <!-- 指定日志文件的名称 -->
           <file>${LOG_HOME}/${appName}.log</file>
           <!--
           当发生滚动时，决定 RollingFileAppender 的行为，涉及文件移动和重命名
           TimeBasedRollingPolicy： 最常用的滚动策略，它根据时间来制定滚动策略，既负责滚动也负责出发滚动。
           -->
           <rollingPolicy class="ch.qos.logback.core.rolling.TimeBasedRollingPolicy">
               <!--
               滚动时产生的文件的存放位置及文件名称 %d{yyyy-MM-dd}：按天进行日志滚动
               %i：当文件大小超过maxFileSize时，按照i进行文件滚动
               -->
               <fileNamePattern>${LOG_HOME}/${appName}-%d{yyyy-MM-dd}-%i.log</fileNamePattern>
               <!--
               可选节点，控制保留的归档文件的最大数量，超出数量就删除旧文件。假设设置每天滚动，
               且maxHistory是365，则只保存最近365天的文件，删除之前的旧文件。注意，删除旧文件是，
               那些为了归档而创建的目录也会被删除。
               -->
               <MaxHistory>365</MaxHistory>
               <!--
               当日志文件超过maxFileSize指定的大小是，根据上面提到的%i进行日志文件滚动 注意此处配置SizeBasedTriggeringPolicy是无法实现按文件大小进行滚动的，必须配置timeBasedFileNamingAndTriggeringPolicy
               -->
               <timeBasedFileNamingAndTriggeringPolicy class="ch.qos.logback.core.rolling.SizeAndTimeBasedFNATP">
                   <maxFileSize>100MB</maxFileSize>
               </timeBasedFileNamingAndTriggeringPolicy>
           </rollingPolicy>
           <!-- 日志输出格式： -->
           <layout class="ch.qos.logback.classic.PatternLayout">
               <pattern>%d{yyyy-MM-dd HH:mm:ss} [ %thread ] ------------------ [ %-5level ] [ %logger{50} : %line ] -
                   %msg%n
               </pattern>
           </layout>
       </appender>
   
       <!--
     logger主要用于存放日志对象，也可以定义日志类型、级别
     name：表示匹配的logger类型前缀，也就是包的前半部分
     level：要记录的日志级别，包括 TRACE < DEBUG < INFO < WARN < ERROR
     additivity：作用在于children-logger是否使用 rootLogger配置的appender进行输出，
     false：表示只用当前logger的appender-ref，true：
     表示当前logger的appender-ref和rootLogger的appender-ref都有效
       -->
       <!-- hibernate logger -->
       <logger name="net.biancheng.www" level="debug"/>
       <!-- Spring framework logger -->
       <logger name="org.springframework" level="debug" additivity="false"></logger>
   
       <!--
       root与logger是父子关系，没有特别定义则默认为root，任何一个类只会和一个logger对应，
       要么是定义的logger，要么是root，判断的关键在于找到这个logger，然后判断这个logger的appender和level。
       -->
       <root level="info">
           <appender-ref ref="stdout"/>
           <appender-ref ref="appLogAppender"/>
       </root>
   &lt;configuration&gt; 
   ~~~

   Spring Boot 推荐用户使用 logback-spring.xml等带有 spring 标识的配置文件。该类配置文件不会直接被日志框架加载，而是由 Spring Boot 对它们进行解析。这样就可以使用 Spring Boot 的高级功能 Profile，实现在不同的环境中使用不同的日志配置。

#### 日志文件

### 热部署

#### 开启部署

1. 导入依赖

   ~~~xml
   &lt;dependency&gt;
   &lt;groupId&gt;org.springframework.boot&lt;groupId&gt;&lt;artifactId&gt;spring-boot-devtools&lt;artifactId&gt;&lt;dependency&gt;
   ~~~

2. 重新编译（在IDEA中点击Build Project重新构建项目）

> 可以通过设置IDEA来自动重新编译热部署，而不需要每次手动重新构建项目

#### 热部署范围配置

1. 默认不触发重启的目录列表

   * /META-INF/maven
   * /META-INF/resources
   * /resources
   * /static
   * /public
   * /templates

2. 在springboot文件中配置热部署相关参数

   ~~~yaml
   devtools:
   	restart:
   		exclude: public/**,static/**
   ~~~

3. 设置高优先级属性禁用热部署

   ~~~java
   // 启动类
   public static void main(String[] args) {
   System,setProperty("spring.devtools.restart.enabled"，"false");SpringApplication.run(SSMPApplication.class);}
   ~~~

### 测试

#### 整合JUnit

* 导入测试对应的starter

* 测试类使用@SpringBootTest修饰

  ![image-20220224161459266](https://cdn.jsdelivr.net/gh/whyme-chen/Image/img/image-20220224161459266.png)

* 使用自动装配的形式添加要测试的对象

> 注意：
>
> * 测试类如果存在与引导类所在包或子包中无需指定引导类
> * 测试类如果不存在于引导类所在的包或子包中需要通过classes属性指定引导类

#### 测试配置

1. 加载测试专用属性（临时属性）

   ![image-20230528171344770](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202305281713010.png)

   ![image-20230528171404475](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202305281714883.png)

2. 加载测试专用配置（临时配置）

   ![image-20230528171655411](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202305281716301.png)

3. Web环境模拟测试

   ![image-20230528172201797](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202305281722173.png)

   ~~~java
   // 发送虚拟请求
   
   //创建web模拟环境
   @SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
   //开启虚拟mvc调用
   @AutoConfigureMockMvc
   class SpringbootConfigurationApplicationTests {
   
       @Test
       void contextLoads(@Autowired MockMvc mockMvc) throws Exception {
           RequestBuilder requestBuilder = MockMvcRequestBuilders.get("/users");
           mockMvc.perform(requestBuilder);
       }
   
   }
   
   ~~~

4. 数据层测试事务回滚：避免测试的脏数据污染数据库数据

   ![image-20230528174924593](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202305281749060.png)

5. 测试用例数据设定

   ![image-20230528175417549](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202305281754324.png)

### 数据层解决方案

1. 数据源配置（SpringBoot提供了3种内嵌的数据源对象供开发者选择）
   * HikariCP
   * Tomcat提供DataSource
   * CommonsDBCP
2. 内置持久化技术：jdbcTemplate
3. 数据库选用（SpringBoot提供了3种内嵌数据库供开发者选择，提高开发测试效率）
   * H2
   * HSQL
   * Derby

#### 整合MyBatis

1. 步骤

   > 1. 导入对应依赖（mybatis，数据库驱动）
   > 2. 配置数据源
   > 3. 设计数据表
   > 4. 编写实体类
   > 5. 编写对应Mapper接口与映射

#### 整合MyBatis-Plus

1. 步骤

   > 1. 导入对应依赖（mybatis-plus，数据库驱动）
   > 2. 配置数据源
   > 3. 设计数据表
   > 4. 编写实体类
   > 5. 编写对应Mapper接口与映射，继承BaseMapper

2. 业务层——快速开发

	使用MyBatisPlus提供有业务层通用接口 (`ISerivce<T>`) 与业务层通用实现类 (`ServiceImpl<M,T>`)，在通用类基础上做功能重载或功能追加，注意重载时不要覆盖原始操作，避免原始提供的功能丢失

#### 整合Druid

#### 整合Redis

#### 整合MongoDB

#### 整合ES（Elasticsearch）

### 监控

1. 监控的意义

   * 监控服务状态
   * 监控服务运行指标（内存、虚拟机、线程、请求）
   * 监控日志
   * 管理服务

2. 监控实施方式

   * 显示监控信息的服务器:用于获取服务信息,并显示对应的信息
   * 运行的服务:启动时主动上报，告知监控服务器自己需要受到监控

3. 可视化监控平台

   * Spring Boot Admin,开源社区项目，用于管理和监控SpringBoot应用程序。客户端注册到服务端后，通过HTTP
     请求方式，服务端定期从客户端获取对应的信息，并通过UI界面展示对应信息。

     > https://github.com/codecentric/spring-boot-admin

4. 监控原理

   * Actuator提供了SpringBoot生产就绪功能，通过端点的配置与访问，获取端点信息
   * 端点描述了一组监控信息，SpringBoot提供了多个内置端点，也可以根据需要自定义端点信息
   * 访问当前应用所有端点信息: /actuator
   * 访问端点详细信息: /actuator/端 点名称

5. 自定义监控指标

#### Spring Boot Admin

项目地址：https://github.com/codecentric/spring-boot-admin

### 缓存

1. 缓存：一种介于数据永久存储介质与数据应用之间的数据临时存储介质

2. 作用：使用缓存可以有效的减少低速数据读取过程的次数(例如磁盘10)，提高系统性能

3. spring缓存使用

   * 引入依赖

     ~~~xml
             <dependency>
                 <groupId>org.springframework.boot</groupId>
                 <artifactId>spring-boot-starter-cache</artifactId>
             </dependency> 
     ~~~

   * 开启缓存功能

     ~~~java
     @SpringBootApplication
     //开启缓存功能
     @EnableCaching
     public class SpringBootCacheApplication {
         public static void main(String[] args) {
             SpringApplication.run(SpringBootCacheApplication.class,args);
         }
     }
     ~~~

   * 标注缓存

     ```java
     @Cacheable(value = "cacheSpace",key = "#id")
     public User getById(Long id) {
         return userMapper.selectById(id);
     }
     ```

4. SpringBoot提供的缓存技术除了提供默认的缓存方案，还可以对其他缓存技术进行整合，统一接口方便缓存技术的开发与管理

   * Generic
   * JCache
   * Ehcache
   * Hazelcast
   * Infinispan
   * Couchbase
   * Redis
   * Caffenine
   * Simple (默认)memcached

### 定时任务

1. 常见业务：

   * 年度报表
   * 缓存统计报告

2. JDK实现：java.util.Timer类和java.util.TimerTask类

3. 市面上流行的定时任务技术框架

   * Quartz
   * Spring Task

4. Cron表达式

   参考：https://zhuanlan.zhihu.com/p/437328366

   >  在线生成工具
   >
   >  * https://cron.qqe2.com/
   >  * https://www.pppet.net/

#### 整合Quartz

相关概念：

* 工作(Job) :用于定义具体执行的工作
* 工作明细(JobDetail) :用于描述定时工作相关的信息
* 触发器(Trigger) :用于描述触发工作的规则，通常使用cron表达式定义调度规则
* 调度器(Scheduler) :描述了工作明细与触发器的对应关系

1. 导入坐标

   ~~~xml
           <dependency>
               <groupId>org.springframework.boot</groupId>
               <artifactId>spring-boot-starter-quartz</artifactId>
           </dependency>
   ~~~

2. 定义具体工作，继承QuartzJobBean

   ~~~java
   public class MyQuartz extends QuartzJobBean {
       @Override
       protected void executeInternal(JobExecutionContext context) throws JobExecutionException {
           System.out.println("now is "+new SimpleDateFormat("yyyy年MM月dd日 HH:mm:ss").format(new Date(System.currentTimeMillis())));
       }
   }
   ~~~

3. 配置（定义工作明细与触发器，并绑定对应关系）

   ~~~java
   @Configuration
   public class QuartzConfig {
   
       @Bean
       public JobDetail printJobDetail(){
           // 绑定具体工作
           return JobBuilder.newJob(MyQuartz.class).storeDurably().build();
       }
   
       @Bean
       public Trigger printTrigger(){
           // 绑定对应工作明细
           return TriggerBuilder.newTrigger()
                   .forJob(printJobDetail())
                   .withSchedule(CronScheduleBuilder.cronSchedule("0/5 * * * * ?"))
                   .build();
       }
   }
   ~~~

#### Spring Task

1. 开启定时任务，在启动类中使用@EnableScheduling

   ~~~java
   @SpringBootApplication
   // 开启开启定时任务
   @EnableScheduling
   public class SpringbootTaskApplication {
   
       public static void main(String[] args) {
           SpringApplication.run(SpringbootTaskApplication.class, args);
       }
   
   }
   ~~~

2. 定义定时任务

   ~~~java
   @Component
   public class SpringTaskDemo {
       @Scheduled(cron = "* * * * * ?")
       public void print(){
           System.out.println("spring task is running.....");
       }
   }
   ~~~

3. 相关配置（application配置文件中）

   ~~~yml
   spring:
     task:
       scheduling:
         # 任务调度线程池大小，默认为1
         pool:
           size: 1
         # 调度线程名称前缀，默认scheduling
         thread-name-prefix: task_
         shutdown:
           # 线程池关闭时等待所有任务完成
           await-termination: false
           # 调度线程关闭前最大等待时间，确保最后一定关闭
           await-termination-period: 10s
   
   ~~~

### 消息

1. 消息类型
   * 同步消息
   * **异步消息**
2. 企业级应用中广泛使用的异步消息传递技术
   * JMS（Java Message Service）：一个规范，等同于JDBC规范，提供了与消息服务相关的API接口
     * JMS消息模型
       * peer-2-peer:点对点模型，消息发送到一个队列中，队列保存消息。队列的消息只能被-一个消费者消费，或超时
       * publish-subscribe:发布订阅模型，消息可以被多个消费者消费，生产者和消费者完全独立,不需要感知对方的存在
     * JMS消息种类
       * TextMessage
       * MapMessage
       * BytesMessage
       * StreamMessage
       * ObjectMessage
       * Message ( 只有消息头和属性)
     * JMS实现: ActiveMQ、 Redis、HornetMQ、 RabbitMQ、 RocketMQ (没有完全遵守JMS规范)
   * AMQP（ advanced message queuing protocol） ：一种种协议(高级消息队列协议，也是消息代理规范) ,规范了网络交换的数据格式，兼容jMS
     * 优点：具有跨平台性,服务器供应商，生产者，消费者可以使用不同的语言来实现
     * AMQP消息模型
       * direct exchange
       * fanout exchange
       * topic exchange
       * headers exchange
       * system exchange
     * 消息种类：byte[]
     * AMQP实现：RabbitMQ、 StormMQ、RocketMQ
   * MOTT（Message Queueing Telemetry Transport）：消息队列遥测传输，专为小设备设计，是物联网(I0T) 生态
     系统中主要成分之一

#### 整合ActiveMQ

#### 整合RabbitMQ

#### 整合RocketMQ

Github：[GitHub - apache/rocketmq-spring: Apache RocketMQ Spring Integration](https://github.com/apache/rocketmq-spring)

#### 整合Kafka

## 原理分析

### 启动过程

参考：

* https://juejin.cn/post/7487574488381440039

1. 核心流程

   ~~~java
   // org.springframework.boot.SpringApplication#run(java.lang.String...
   public ConfigurableApplicationContext run(String... args) {
   		Startup startup = Startup.create();
   		if (this.properties.isRegisterShutdownHook()) {
   			SpringApplication.shutdownHook.enableShutdownHookAddition();
   		}
   		DefaultBootstrapContext bootstrapContext = createBootstrapContext();
   		ConfigurableApplicationContext context = null;
   		configureHeadlessProperty();
   		SpringApplicationRunListeners listeners = getRunListeners(args);
   		listeners.starting(bootstrapContext, this.mainApplicationClass);
   		try {
   			ApplicationArguments applicationArguments = new DefaultApplicationArguments(args);
   			ConfigurableEnvironment environment = prepareEnvironment(listeners, bootstrapContext, applicationArguments);
   			Banner printedBanner = printBanner(environment);
   			context = createApplicationContext();
   			context.setApplicationStartup(this.applicationStartup);
   			prepareContext(bootstrapContext, context, environment, listeners, applicationArguments, printedBanner);
   			refreshContext(context);
   			afterRefresh(context, applicationArguments);
   			startup.started();
   			if (this.properties.isLogStartupInfo()) {
   				new StartupInfoLogger(this.mainApplicationClass, environment).logStarted(getApplicationLog(), startup);
   			}
   			listeners.started(context, startup.timeTakenToStarted());
   			callRunners(context, applicationArguments);
   		}
   		catch (Throwable ex) {
   			throw handleRunFailure(context, ex, listeners);
   		}
   		try {
   			if (context.isRunning()) {
   				listeners.ready(context, startup.ready());
   			}
   		}
   		catch (Throwable ex) {
   			throw handleRunFailure(context, ex, null);
   		}
   		return context;
   	}
   ~~~

   * 准备阶段：创建启动计时器、引导上下文，获取运行监听器
   * 环境准备：配置环境变量、打印 Banner、创建应用上下文
   * 上下文刷新：调用 refreshContext() 完成 Bean 的加载、实例化和初始化
   * 启动完成：执行回调（CommandLineRunner/ApplicationRunner），发布就绪事件

2. 常见启动问题

   * 循环依赖
   * 配置加载异常
   * 数据源/中间件连接失败/超时
   * 端口占用

3. 启动提速

   - 使用 `@ConditionalOnMissingBean`、`@ConditionalOnProperty` 等条件注解，按需加载 Bean。
   - 合理配置 `spring.main.lazy-initialization=true` 进行懒加载。

   - 使用 `spring.autoconfigure.exclude` 排除不需要的自动配置类。
   - 使用 `META-INF/spring.factories` 定义精简的自动配置类。

   - 利用 Spring Boot 3 的 Ahead-of-Time (AOT) 编译，减少启动时的类加载和反射操作。

   - 使用 HikariCP 等高性能数据库连接池。
   - 使用 Caffeine 或 Redis 缓存，减少数据库查询压力。使用 Caffeine 或 Redis 缓存，减少数据库查询压力。使用 Caffeine 或 Redis 缓存，减少数据库查询压力。

   - 在合适的场景下通过异步任务加快 Bean 初始化。

### 自定义starter

Spring Boot大大简化了项目初始搭建以及开发过程，而这些都是通过Spring Boot提供的starter来完成的。

spring boot 在配置上相比spring要简单许多, 其核心在于spring-boot-starter, 在使用spring boot来搭建一个项目时, 只需要引入官方提供的starter, 就可以直接使用, 免去了各种配置。starter简单来讲就是引入了一些相关依赖和一些初始化的配置。**starter坐标本身通常没有任何代码内容，其目的是在中央仓库维护环境依赖。**

Spring官方提供了很多starter，第三方也可以定义starter。为了加以区分，starter从名称上进行了如下规范：

* Spring官方提供的starter名称为：spring-boot-starter-xxx，例如Spring官方提供的spring-boot-starter-web
* 第三方提供的starter名称为：xxx-spring-boot-starter，例如由mybatis提供的mybatis-spring-boot-starter

Spring Boot之所以能够帮我们简化项目的搭建和开发过程，主要是基于它提供的**起步依赖**和**自动配置**。

一个自定义starter主要包含以下部分：

* Properties类，用于提取接受yaml配置文件中的相关配置
* Service类，具体的业务逻辑实现
* AutoConfiguration类，自动装配Bean
* SPI配置文件（META-INF/spring.factories），告诉Spring Boot配置类位置

#### 起步依赖

将具备某种功能的坐标打包到一起，可以简化依赖导入的过程。例如，我们导入spring-boot-starter-web这个starter，则和web开发相关的jar包都一起导入到项目中了。

#### 自动配置

自动配置，就是无须手动配置xml，**自动配置并管理bean**，可以简化开发过程。

Spring Boot自动配置涉及到如下几个关键步骤：

* 基于Java代码的Bean配置
* 自动配置条件依赖
* Bean参数获取：创建配置文件并配置相关属性
* Bean的发现：通过**@EnableAutoConfiguration，借助**@**Import**的支持，收集和注册依赖包中相关的bean定义
* Bean的加载：通过上述自动配置注解从jar包中读取META-INF/spring.factories

##### Bean的加载方式和加载控制

1. bean的加载

   * xml

   * 注解方式

     * xml配置包扫描

       ~~~xml
       <context:component-scan base-package=""/>
       ~~~

     * @Component（@Controller、@Service、@Repository）标识自动以Bean、@Bean标识第三方Bean、@Import、@ImportResources

   * 使用上下文对象在容器初始化完毕后注入bean（Application.registerBean的方式）

   * 导入实现了ImportSelector接口的类，实现对导入源的编程式处理

   * 导入实现了ImportBeanDefinitionRegistrar接口的类，通过BeanDefinition的注册器注册实名bean,实现对容器中bean的裁定，例如对现有bean的覆盖，进而达成不修改源代码的情况下更换实现的效果

2. @Configuration的proxyBeanMethods属性

   ![image-20230623111707253](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202306231117946.png)

3. bean的控制

##### Bean的依赖属性配置

##### 自动配置原理

##### 变更自动配置

# Spring WebFlux

参考：

* [Web on Reactive Stack :: Spring Framework](https://docs.spring.io/spring-framework/reference/web-reactive.html)
* [响应式编程详解，带你熟悉Reactor响应式编程-CSDN博客](https://blog.csdn.net/A_art_xiang/article/details/129578800)
* [Spring-WebFlux使用，一文带你从0开始学明白Spring-WebFlux，学明白响应式编程_spring webflux-CSDN博客](https://blog.csdn.net/A_art_xiang/article/details/129571421)

|对比维度|**Servlet 栈（Spring MVC）**|**Reactive 栈（Spring WebFlux）**|
|---|---|---|
|**核心模型**|同步阻塞 I/O（BIO）|异步非阻塞 I/O（NIO）|
|**线程模型**|一个请求对应一个线程，请求阻塞时线程闲置|基于事件循环，少量线程处理大量请求，线程不随请求阻塞|
|**并发能力**|中等，高并发下线程数膨胀，资源消耗高|高，适合高 QPS 轻量请求场景|
|**依赖规范 / 容器**|依赖 Servlet 规范，需部署在 Servlet 容器（Tomcat、Jetty、JBoss）|不依赖 Servlet 规范，默认基于 Netty 运行，也可适配 Servlet 3.1+ 容器|
|**编程范式**|命令式编程，代码编写简单直观|响应式编程（基于 Reactor 框架），代码有一定学习成本|
|**适用场景**|1. 团队熟悉传统 Spring MVC 开发&lt;br&gt;&lt;br&gt;2. 业务含大量阻塞操作（同步 DB、同步调用）&lt;br&gt;&lt;br&gt;3. 中等并发的常规 Web 应用|1. 高并发轻量接口（如微服务 API、网关）&lt;br&gt;&lt;br&gt;2. 实时数据流场景（如 WebSocket、SSE）&lt;br&gt;&lt;br&gt;3. 非阻塞生态整合（R2DBC、异步消息队列）|
|**生态兼容性**|兼容绝大多数 Java 库（同步库为主）|需适配响应式库，部分同步库会阻塞事件循环|
|**资源利用率**|较低，高并发下需更多服务器资源|较高，用更少线程和内存支撑更高并发|

## 响应式编程

参考：

* [reactive-streams.org](https://www.reactive-streams.org/)
* [reactive-streams/reactive-streams-jvm: Reactive Streams Specification for the JVM](https://github.com/reactive-streams/reactive-streams-jvm)

**响应式编程是一种面向数据流和变化传播的编程范式。这意味着你可以轻松地表达静态（例如数组）或动态（例如事件发射器）的数据流，并且在这些流上执行各种操作。当流中的数据发生变化时，相应的变化会自动传播到整个系统中，这使得开发者能够以声明的方式处理异步数据流。

* 数据流（Stream）：数据元素的序列，可以是有限的也可以是无限的。
* 变化传播（Propagation of Change）：当流中的一个元素发生改变时，这种改变会自动传播给所有依赖它的对象。
* 异步非阻塞：允许更高效地利用资源，特别是在I/O操作频繁的应用场景下。

响应式编程本质是一种 “**以结果为导向、应对变化的编程思维**”，核心目标是高效处理 “等待”（比如 IO 操作、数据传输），避免资源浪费。

### 常见误区

**响应式的 “线程少”，不是指 “线程总数更少”，而是指 “避免线程空等浪费”，让每个线程都在 “真正干活”（而非阻塞等待 IO），每个线程的有效工作时间占比更高。最终用 “同样多的线程处理更多请求”，或 “更少的线程处理同样多的请求”**。

响应式编程中**没有固定的 “主线程” 概念**（至少不是传统命令式中 “从头到尾干所有事” 的主线程），而是基于 “**线程池分工 + 事件驱动**” 的模型 —— 不同步骤可能由不同线程处理，但核心是 “每个线程只干 “非等待” 的活，干完就走，不原地阻塞”。以下为具体场景拆解线程流转逻辑（以 Spring WebFlux 为例，基于 Netty 或支持 Servlet 3.1 + 的 Tomcat）：

场景：查询用户（IO 操作）→ 查询订单（IO 操作）→ 组合结果

| 步骤                 | 命令式（阻塞）的线程逻辑                                     | 响应式（非阻塞）的线程逻辑                                   |
| -------------------- | ------------------------------------------------------------ | ------------------------------------------------------------ |
| 1. 接收请求          | 线程 A 接收请求，开始执行后续所有步骤                        | 线程 X（来自 “事件循环线程池”）接收请求，发起 “查询用户” 的 IO 调用后，立刻释放（线程 X 去处理其他新请求） |
| 2. 执行 IO（查用户） | 线程 A 发起数据库查询，**原地阻塞等待**（期间线程 A 啥也干不了） | “查询用户” 的 IO 由数据库驱动 / 框架异步处理（无需线程阻塞）；等数据库返回结果后，框架从 “工作线程池” 分配线程 Y 处理后续逻辑 |
| 3. 执行 IO（查订单） | 线程 A 拿到用户结果后，发起订单查询，**再次原地阻塞**        | 线程 Y 用用户 ID 发起 “查询订单” 的 IO 调用，然后立刻释放（线程 Y 去处理其他任务）；等订单结果返回后，框架分配线程 Z 处理 |
| 4. 组合结果          | 线程 A 拿到订单结果，组合后返回响应（线程 A 全程 “干等 + 少量干活”） | 线程 Z 拿到订单结果，与用户结果组合，返回响应（线程 X/Y/Z 全程只 “干活”，不 “等”） |

我们用 “1 个线程处理 10 个请求” 的极端案例，直观对比两者的效率差异：

| 维度                          | 命令式（阻塞）                                               | 响应式（非阻塞）                                             | 结论                                            |
| ----------------------------- | ------------------------------------------------------------ | ------------------------------------------------------------ | ----------------------------------------------- |
| 单个请求耗时                  | 总耗时 = 100ms（IO 等待）+ 10ms（实际计算）= 110ms           | 总耗时 = 100ms（IO 异步等待）+ 10ms（实际计算）= 110ms       | 单个请求耗时相同（IO 耗时是客观的，无法消除）   |
| 1 个线程 1 分钟能处理的请求数 | 1 分钟 = 60000ms → 60000ms / 110ms ≈ 545 个（线程大部分时间在等 IO） | 1 个线程的 “有效干活时间” 是 60000ms → 60000ms / 10ms = 6000 个（IO 等待时线程在处理其他请求） | 响应式用 1 个线程，处理效率是命令式的 10 倍以上 |

“响应式步骤用不同线程，线程切换不会消耗资源吗？”

* **响应式的线程切换，是 “轻量级事件驱动切换”，而非 “重量级阻塞切换”**命令式的 “阻塞” 会导致线程进入操作系统的 “阻塞态”，此时操作系统需要调度其他线程，切换成本极高（涉及内核态 / 用户态切换、上下文保存）；响应式的线程始终处于 “就绪态 / 运行态”，切换由框架（如 Spring WebFlux）通过 “事件循环” 触发，不涉及内核态切换，成本极低（类似 “接力赛”，接棒者早已准备好，无需等待）。
* **IO 密集场景下，“切换成本” 远小于 “阻塞浪费”**响应式的核心应用场景是 “IO 密集型”（如查数据库、调外部接口）—— 这类场景中，IO 等待时间（比如 100ms）远大于线程切换时间（比如 0.1ms）。即使有线程切换，节省的 “阻塞时间” 也足以覆盖切换成本，整体效率仍远高于命令式。

响应式 “线程高效” 的本质。

| 核心认知               | 命令式（阻塞）                                               | 响应式（非阻塞）                                             |
| ---------------------- | ------------------------------------------------------------ | ------------------------------------------------------------ |
| 线程角色               | “全程包办”：从接收请求到返回响应，全程占用线程，但大部分时间在等 IO | “接力干活”：每个线程只处理 “非等待” 的步骤，干完就释放，不占着线程等 IO |
| 线程利用率             | 低（大量时间空等）                                           | 高（全程只干有效活）                                         |
| 相同线程数下的并发能力 | 低（1 个线程只能处理 1 个阻塞请求）                          | 高（1 个线程能处理上百个非阻塞请求）                         |
| 线程总数               | 为了应对高并发，需要创建大量线程（比如上千个）               | 少量线程（比如几十到几百个）即可应对高并发                   |

简单说：**响应式不是 “不创建线程”，而是 “不让线程空着”** —— 它用 “线程接力” 替代 “线程阻塞”，把原本浪费在 “等 IO” 的时间，用来处理更多请求，最终实现 “用更少的线程，扛更高的并发”。

## Reactor

**Reactor是基于Java的响应式编程库**，它提供了两个主要的发布者类来帮助实现响应式编程模式：`Flux`和`Mono`。

- `Flux`：代表的是0到N个元素的响应式序列。它可以用来表示任何数量的项目序列，无论是有限的还是无限的。例如，从数据库查询结果集、监听网络套接字的数据等都可以用Flux来建模。Flux支持多种操作符来组合、过滤和转换数据流。
- `Mono`：代表的是0或1个元素的响应式序列。主要用于表示可能产生单个值、没有值或者错误的结果。典型的应用场景包括返回单一对象的服务调用、文件读取等。与Flux类似，Mono也支持一系列的操作符来进行流的处理。

`Flux`和`Mono`共有500多个操作，这些操作都可以大致归类为，创建操作，组合操作，转换操作，逻辑操作。

~~~java
// 1. 查用户信息：不阻塞，返回“未来结果”（类似“煮咖啡的提醒”）
Mono&lt;User&gt; userMono = userDao.findByIdReactive(1L); 

// 2. 查订单：依赖用户ID，但不用等用户结果，而是“注册回调”
Flux&lt;Order&gt; orderFlux = userMono
    .flatMapMany(user -> orderDao.findByUserIdReactive(user.getId())); 

// 3. 组合结果：等用户和订单都就绪后，再处理（全程线程不阻塞，可处理其他请求）
return Mono.zip(userMono, orderFlux.collectList())
    .map(tuple -> new UserWithOrders(tuple.getT1(), tuple.getT2()));
~~~


## 快速入门


# Spring Data

## Spring Data JPA

# Spring Security

官方文档：https://spring.io/projects/spring-security

参考资料：

* [Spring Security 最佳实践](https://www.bilibili.com/video/BV1Z1421C7DM?spm_id_from=333.1245.0.0)

