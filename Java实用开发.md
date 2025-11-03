# 实用开发

## 代码规范

### 命名

参考：

* [编码 5 分钟，命名 2 小时？史上最全的 Java 命名规范参考](https://mp.weixin.qq.com/s?__biz=Mzg2OTA0Njk0OA==&mid=2247486449&idx=1&sn=c3b502529ff991c7180281bcc22877af&chksm=cea2443af9d5cd2c1c87049ed15ccf6f88275419c7dbe542406166a703b27d0f3ecf2af901f8&token=999884676&lang=zh_CN#rd)

### 模型转换POJO、DO、BO、DTO、VO

参考链接：https://juejin.cn/post/7053264631262871583

POJO的定义是无规则简单的对象，在日常的代码分层中pojo会被分为VO、BO、 PO、 DTO

**VO （view object/value object）表示层对象**

1、前端展示的数据，在接口数据返回给前端的时候需要转成VO

2、个人理解使用场景，接口层服务中，将DTO转成VO,返回给前台

**B0（bussines object）业务层对象**

1、主要在服务内部使用的业务对象

2、可以包含多个对象，可以用于对象的聚合操作

3、个人理解使用场景，在服务层服务中，由DTO转成BO然后进行业务处理后，转成DTO返回到接口层

**PO（persistent object）持久对象**

1、出现位置为数据库数据，用来存储数据库提取的数据

2、只存储数据，不包含数据操作

3、个人理解使用场景，在数据库层中，获取的数据库数据存储到PO中，然后转为DTO返回到服务层中

**DTO（Data Transfer Object）数据传输对象**

1、在服务间的调用中，传输的数据对象

2、个人理解，DTO是可以存在于各层服务中（接口、服务、数据库等等）服务间的交互使用DTO来解耦

**DO（domain object）领域实体对象**

DO 现在主要有两个版本：

①阿里巴巴的开发手册中的定义，DO（ Data Object）这个等同于上面的PO

②DDD（Domain-Driven Design）领域驱动设计中，DO（Domain Object）这个等同于上面的BO

模型间的转换需要使用转换器，DTO、DO的转换器：xxxConverter  ，BO的转换器：xxxAssember

> VO，DTO，DO等各个对象将的转换除了可以手动使用get，set方法外，还可以使用一些工具和框架，具体可参考下一小节[开源第三方工具包](#tools)

### 重构

1. 重构
2. 目的（好处）
3. 手段
   * 使用设计模式
   * 使用封装、继承、多态等特性，是代码尽量遵循软件设计原则

## <a id= 'tools'>开源第三方工具包</a>

参考：https://pdai.tech/md/develop/package/dev-package-x-overview.html

### Apache Common包

### Google Guava包

参考：

* [Guava：Java开发者的全方位工具库_guava java-CSDN博客](https://blog.csdn.net/Mrxiao_bo/article/details/134291893)
* [Google Guava官方教程（中文版） | Google Guava 中文教程 (gitbooks.io)](https://wizardforcel.gitbooks.io/guava-tutorial/content/1.html)

### Hutool包

主页：https://www.hutool.cn/

### Spring工具类

参考：

* [SpringBoot 内置工具类应有尽有，别再自己瞎造轮子了！](https://mp.weixin.qq.com/s/Is_H0eQ1paEWylE-VuuAeg)

1. Assert
2. ObjectUtils
3. StringUtils
4. CollectionUtils
5. FileCopyUtils
6. ResourceUtils
7. StreamUtils
8. ReflectionUtils
9. AopUtils
10. AopContext

### MapStruct

文档：https://mapstruct.org/documentation/stable/reference/pdf/mapstruct-reference-guide.pdf

参考：

* https://pdai.tech/md/develop/package/dev-package-x-overview.html

MapStruct是一款非常实用Java工具，主要用于解决对象之间的拷贝问题，比如PO/DTO/VO/QueryParam之间的转换问题。区别于BeanUtils这种通过反射，它通过编译器编译生成常规方法，将可以很大程度上提升效率。

1. 引入依赖

   ~~~xml
   	<properties>
   <org.mapstruct.version>1.5.5.Final</org.mapstruct.version>
       </properties>
   
       <dependencies>
           <dependency>
               <groupId>org.mapstruct</groupId>
               <artifactId>mapstruct</artifactId>
               <version>${org.mapstruct.version}</version>
           </dependency>
       </dependencies>
   
   
       <build>
           <plugins>
               <plugin>
                   <groupId>org.apache.maven.plugins</groupId>
                   <artifactId>maven-compiler-plugin</artifactId>
                   <version>3.8.1</version>
                   <configuration>
                       <source>1.8</source>
                       <target>1.8</target>
                       <annotationProcessorPaths>
                           <path>
                               <groupId>org.mapstruct</groupId>
                               <artifactId>mapstruct-processor</artifactId>
                               <version>${org.mapstruct.version}</version>
                           </path>
                       </annotationProcessorPaths>
                   </configuration>
               </plugin>
           </plugins>
       </build>
   ~~~

~~~
2. 编写转换器（抽象类或接口均可）

3. **@Mapper，@Mappings， @Mapping**

   * 默认映射规则
     * 同类型且同名的属性，会自动映射
     * 类型不同时，mapstruct会自动进行类型转换
       * 8种基本类型和他们对应的包装类型之间
       * 8种基本类型(包括他们的包装类型)和string之间
       * 日期类型和string之间
     
   * 可以同过@Mapping指定属性的映射关系和格式化
     * 日期格式化：dateFormat = "yyyy-MM-dd HH:mm:ss"
     * 数字格式化：numberFormat = "#.00"

   * 属性是引用类型时可以按照如下操做完成映射

     ~~~java
     @Mapping(source ="driverDTo",target ="drivervo") // 并写上对应的abstract方法
~~~

4. **@AfterMapping，@MappingTarget**

   * `@AfterMapping` 注解用于标记一个方法，在对象映射之后执行特定的逻辑。

5. **@BeanMapping**

   * ignoreByDefault：忽略mapstruct的默认映射行为。避免不需要的赋值、避免属性覆盖

6. **@InheritConfiguration**

7. **@lnheritlnverseConfiguration**

   * 反向映射，例如将DO->DTO，使用该注解后可以不需要写对应的方法而自动实现DTO->DO

### Dozer

Dozer是Java Bean到Java Bean映射器，它以递归方式将数据从一个对象复制到另一个对象。

dozer的maven坐标：

~~~xml
<dependency>
    <groupId>com.github.dozermapper</groupId>
    <artifactId>dozer-core</artifactId>
    <version>6.5.0</version>
</dependency>
~~~

为了简化使用方式，dozer还提供了starter，其maven坐标为：

~~~xml
<dependency>
    <groupId>com.github.dozermapper</groupId>
    <artifactId>dozer-spring-boot-starter</artifactId>
    <version>6.5.0</version>
</dependency>
~~~

### Lombok

参考：

* [十分钟搞懂Lombok使用与原理 - 掘金](https://juejin.cn/post/6844903557016076302)
* [java代码简洁之道 lombok不止lombok](https://www.bilibili.com/video/BV1T64y1Z7Xm/?spm_id_from=333.999.0.0&vd_source=fabefd3fabfadb9324761989b55c26ea)

1. `@Builder`&`@SuperBuilder`：使用此注解后可以通过链式构造创建对象

   > 参考：https://blog.csdn.net/qq_61267719/article/details/131182663

   * `@Builder`： `@Builder` 注解可以用在类、构造方法或者方法上，它会自动生成一个内部静态类作为构造器，并在该构建器中提供链式调用的方式来设置属性值。通过使用 `@Builder` 注解，我们可以方便地创建一个具有多个属性的对象。`@Builder` 会为被注解的类生成 builder 模式的相关方法，如 `builder()`、`build()` 和链式的属性设置方法。

* `@SuperBuilder`： `@SuperBuilder` 注解是 `@Builder` 的增强版本，它可以用于继承关系中。当一个子类使用 `@SuperBuilder` 注解时，Lombok 会为该子类生成一个包含父类属性的构建器，并保证构建器能够正确地设置父类和子类的属性值。使用 `@SuperBuilder` 后，我们可以在构建过程中同时设置父类和子类的属性。

2. `@Accessors`：用于生成属性的访问器（getter 和 setter 方法）

### Fastjson

1. 简介

   * Fastjson是阿里巴巴开源的一个Java语言编写的高性能功能完善的JSON解析库，通常被用于将Java Bean和JSON 字符串之间进行转换。
   * Fastjson接口简单易用，已经被广泛使用在缓存序列化、协议交互、Web输出、Android客户端等多种应用场景。

2. 使用

   ~~~xml
   <dependency>
       <groupId>com.alibaba</groupId>
       <artifactId>fastjson</artifactId>
       <version>1.2.79</version>
   </dependency>
   ~~~

## 字符集

参考：

* [编码 隐匿在计算机软硬件背后的语言](https://www.bilibili.com/video/BV1RK41157yj/?spm_id_from=333.337.search-card.all.click&vd_source=fabefd3fabfadb9324761989b55c26ea)
* https://www.bilibili.com/video/BV1xD4y1y7yc/?spm_id_from=333.337.search-card.all.click&vd_source=fabefd3fabfadb9324761989b55c26ea

1. 字符集
   * 字符是各种文字和符号的统称，包括各个国家文字、标点符号、表情、数字等等。 
   * 字符集就是一系列字符的集合。
2. 字符编码&字符解码
   * 字符编码是一种将字符集中的字符与计算机中的二进制数据相互转换的方法。
3. 常见字符集
   * ASCII
   * GBK
   * GB2312
   * Unicode
     * UTF-32
     * UTF-8

## 链式调用

参考：

* [被问住了：如何实现链式调用？](https://mp.weixin.qq.com/s/7WeECOXuefBdB2HCeV_lCw)

## 常用cmd命令

### 网络命令

## 常见网站安全问题

### 跨站脚本攻击（SXX）

XSS：跨站脚本攻击(Cross Site Scripting)，为不和 CSS混淆，故将跨站脚本攻击缩写为XSS。XSS是指恶意攻击者往Web页面里插入恶意Script代码，当用户浏览该页时，嵌入其中Web里面的Script代码会被执行，从而达到恶意攻击用户的目的。有点类似于sql注入。

XSS攻击原理：

HTML是一种超文本标记语言，通过将一些字符特殊地对待来区别文本和标记，例如，小于符号（<）被看作是HTML标签的开始，<title>与</title>之间的字符是页面的标题等等。当动态页面中插入的内容含有这些特殊字符时，用户浏览器会将其误认为是插入了HTML标签，当这些HTML标签引入了一段JavaScript脚本时，这些脚本程序就将会在用户浏览器中执行。所以，当这些特殊字符不能被动态页面检查或检查出现失误时，就将会产生XSS漏洞。

#### AntiSamry

AntiSamy是OWASP的一个开源项目，通过对用户输入的 HTML / CSS / JavaScript 等内容进行检验和清理，确保输入符合应用规范。AntiSamy被广泛应用于Web服务对存储型和反射型XSS的防御中。

AntiSamy的maven坐标：

~~~xml
<dependency>
  <groupId>org.owasp.antisamy</groupId>
  <artifactId>antisamy</artifactId>
  <version>1.5.7</version>
</dependency>
~~~

### SQL注入攻击

### OS命令注入攻击

### HTTP首部注入攻击

### 跨站点请求伪造（CSRF）

## 浏览器安全策略

参考：https://www.bilibili.com/video/BV1pT421k7yz/?spm_id_from=333.1007.top_right_bar_window_history.content.click

### 同源策略

1. 作用：用于限制一个源的文档或者它加载的脚本如何能与另一个源的资源进行交互。

2. 定义：如果两个 URL 的协议、主机和端口都相同，我们就称这两个 URL 同源。

3. 主要表现

   - DOM 访问限制：同源策略限制了网页脚本（如 JavaScript）访问其他源的 DOM。这意味着通过脚本无法直接访问跨源页面的 DOM 元素、属性或方法。这是为了防止恶意网站从其他网站窃取敏感信息。
   - Web 数据限制：同源策略也限制了从其他源加载的 Web 数据（例如 XMLHttpRequest 或 Fetch API,Cookie、LocalStorage和IndexDB的读写）。在同源策略下，XMLHttpRequest 或 Fetch 请求只能发送到与当前网页具有相同源的目标。这有助于防止跨站点请求伪造（CSRF）等攻击。
   - 网络通信限制：同源策略还限制了跨源的网络通信。浏览器会阻止从一个源发出的请求获取来自其他源的响应。这样做是为了确保只有受信任的源能够与服务器进行通信，以避免恶意行为

4. 举例

   > 假设用户正在浏览一个银行网站，该网站的URL为`http://www.bank.com`。同时，用户在另一个标签页中打开了一个恶意网站，URL为`http://www.malicious.com`。
   >
   > 根据同源策略，由于这两个网站的协议、主机名和端口号不同，它们被认为是不同源的。因此，恶意网站无法通过JavaScript等方式直接访问或操纵银行网站的数据。

需要注意的是虽然浏览器限制从脚本内发起的跨源 HTTP 请求，XMLHttpRequest 和 Fetch API，只能从加载应用程序的同一个域请求 HTTP 资源。但同源策略并不完全禁止跨域资源共享。在一些特定的场景下，可以使用CORS（跨域资源共享）来进行控制和配置，允许某些跨域资源的访问。

### 跨域资源共享（CORS）

跨源资源共享（Cross-Origin Resource Sharing，CORS）是一种机制，允许在受控的条件下，不同源的网页能够请求和共享资源。由于浏览器的同源策略限制了跨域请求，CORS 提供了一种方式来解决在 Web 应用中进行跨域数据交换的问题。

CORS 的基本思想是，服务器在响应中提供一个标头（HTTP 头），指示哪些源被允许访问资源。浏览器在发起跨域请求时会先发送一个**预检请求**（OPTIONS 请求）到服务器，服务器通过设置适当的 CORS 标头来指定是否允许跨域请求，并指定允许的请求源、方法、标头等信息。

对于满足以下条件的请求，浏览器将认为是**简单请求**，不会CORS预检请求：

* HTTP 方法限制：只能使用 GET、HEAD、POST 这三种 HTTP 方法之一。如果请求使用了其他 HTTP 方法，就不再被视为简单请求。

* 自定义标头限制：请求的 HTTP 标头只能是以下几种常见的标头：

  * Accept
  * Accept-Language
  * Content-Language
  * Last-Event-ID
  * Content-Type（仅限于 application/x-www-form-urlencoded、multipart/form-data、text/plain）

  HTML 头部 header field 字段：DPR、Download、Save-Data、Viewport-Width、WIdth。如果请求使用了其他标头，同样不再被视为简单请求。

* 请求中没有使用 ReadableStream 对象。

* 不使用自定义请求标头：请求不能包含用户自定义的标头。

* 请求中的任意 XMLHttpRequestUpload 对象均没有注册任何事件监听器；XMLHttpRequestUpload 对象可以使用 XMLHttpRequest.upload 属性访问

## 单例模式

单例模式的常见的五种实现方式。

1. 饿汉式

   * 可以使用反射、反序列化、Unsafe三种方式破坏单例

   ```java
   public class SingletonDemo1 implements Serializable {
   
       private static final SingletonDemo1 INSTANCE = new SingletonDemo1();
   
       private SingletonDemo1(){
           //防止反射破坏单例
           if (INSTANCE!=null){
               throw new RuntimeException("对象不能重复创建");
           }
           System.out.println("构造方法。。。。。。");
       }
   
       public static SingletonDemo1 getInstance(){
           return INSTANCE;
       }
   
       public static void otherMethod(){
           System.out.println("otherMethod......");
       }
   
       /**
        * 防止反序列化破坏单例
        */
       public Object readResolve(){
           return INSTANCE;
       }
   }
   ```

2. 懒汉式

   ```java
   public static synchronized SingletonDemo2 getInstance(){
       if (INSTANCE==null){
           INSTANCE = new SingletonDemo2();
       }
       return INSTANCE;
   }
   ```

3. DCL懒汉式（双检索）

   ```java
   private static volatile SingletonDemo3 INSTANCE = null;
   
   public static SingletonDemo3 getInstance(){
       if (INSTANCE==null){
           synchronized (SingletonDemo3.class){
               if (INSTANCE == null){
                   INSTANCE = new SingletonDemo3();
               }
           };
       }
       return INSTANCE;
   }
   ```

4. 内部类懒汉式

5. 枚举

### jdk中单例模式的应用

RunTime、System中的Console对象、Collections

## 阿里巴巴Java开发手册

## <a id= "base64"> Base64&Base64URL</a>

### Base64

参考：https://c.runoob.com/front-end/693/

在线编码工具：https://c.runoob.com/front-end/693/

### Base64URL

Base64 存在以下问题：

- 使用 `+` 作为第 62 个字符，使用 `=` 作为填充字符。这两个字符在 URL 中都有特殊含义，`+` 是空格，`=` 用于通过查询字符串作为 `键=值` 发送数据；
- 使用 `/` 作为第 63 个字符，`/` 在 URL 和文件系统中都用作分隔符。

为解决能够将编码结果用作文件名或 URL 地址的问题，Base64URL 对 Base64 标准进行了修改，在以下几个方面做了稍许调整：

- 将 `+` 替换成了 `-`
- 将 `/` 替换成了 `_`
- 不再需要填充字符
- 禁止行分隔符

## URL编码

**URL 编码是为了让“任意数据”都能安全地放入“受限格式”的 URL 中，就像把不规则物品装进标准快递箱一样。**

1. 作用：确保 URL 的合法性、安全性和可传输性
	* URL 有严格的字符集限制：根据 [RFC 3986](https://tools.ietf.org/html/rfc3986)，URL 中只允许以下字符：字母数字：A-Z, a-z, 0-9，保留字符（有特殊含义），分隔符
	* 避免语法冲突
	* 支持非 ASCII 字符（如中文）
	* 防止安全漏洞：XSS攻击，SQL注入等
2. 原理
	URL 编码也叫 百分号编码（Percent-Encoding）：
	- 将字符转换为字节（通常用 UTF-8 编码）。
	- 每个字节表示为`%%` + 两位十六进制数。
	~~~shell
	示例：编码 "A b&"，最终编码结果：A%20b%26
	~~~
3. 常用场景

## 源码阅读

整体规划：

java基础（集合+泛型+注解+反射）+设计模式-->框架源码（mybatis+spring+springmvc-->springboo-->springcloud）

![图片](https://mmbiz.qpic.cn/sz_mmbiz_png/6D5fS3V8mLyrtXtThcpib9nGxHJ1JxW9rtcmicPs1ibWVtZaMfjjoxJv47e16xrMuiaGMmF9cdG3M6MbPOg2ymxfxA/640?wx_fmt=png&wxfrom=5&wx_lazy=1&wx_co=1)

计算机网络+操作系统 --> BIO + 多线程 --> NIO + 线程池 + 多路复用 -->  Netty --> Tomcat Redis Zk Dubbo —> 自定义协议RPC框架

![图片](https://mmbiz.qpic.cn/sz_mmbiz_png/6D5fS3V8mLyrtXtThcpib9nGxHJ1JxW9rzrMtMbgDMuJZjUlwM5UiaRfiagUKtsNv3G17h24h6EtiaDAr0arYaI1Bw/640?wx_fmt=png&wxfrom=5&wx_lazy=1&wx_co=1)

参考：

* https://blog.csdn.net/ma_nong33/article/details/128923602
* https://mp.weixin.qq.com/s/HZt0eT2e1T4hwNGdZMfxow

## 版权（CopyRight）与开源协议（License）

具体参考：[知识产权&法律法规](./知识产权&法律法规.md)

## Api接口设计

### RESTful API

1. api
2. Rest风格
   * Resource Representational State Transfer
3. Restful Api 规范

### API版本控制

### 统一响应对象

为了前后端协作效率的提高，后端通常会统一一个接口返回格式给前端。该返回对象格式通常如下：

常见的 HTTP 请求返回状态码：

| 状态码 | 含义                                   |
| ------ | -------------------------------------- |
| 200    | OK - 请求成功                          |
| 201    | Created - 已创建                       |
| 204    | No Content - 无内容返回                |
| 301    | Moved Permanently - 永久重定向         |
| 400    | Bad Request - 无效请求                 |
| 401    | Unauthorized - 未授权                  |
| 403    | Forbidden - 禁止访问                   |
| 404    | Not Found - 未找到资源                 |
| 405    | Method Not Allowed - 不允许的方法      |
| 500    | Internal Server Error - 服务器内部错误 |

~~~java
package com.whymechen.cloud.common.enums;

import java.util.Arrays;

/**
 * @author whymechen
 * @version 1.0
 * @date 2024/3/8 22:31
 **/
public enum ReturnCodeEnum {
    SUCCESS("200", "SUCCESS"),
    BAD_REQUEST("400", "Bad Request"),
    UNAUTHORIZED("401", "Unauthorized"),
    FORBIDDEN("403", "Forbidden"),
    NOT_FOUND("404", "URI Not Found"),
    METHOD_NOT_ALLOWED("405", "Method Not Allowed"),
    NOT_ACCEPTABLE("406", "Not Acceptable"),
    CONFLICT("409", "Resource Conflict"),
    PAYLOAD_TOO_LARGE("413", "Payload Too Large"),
    UNSUPPORTED_MEDIA_TYPE("415", "Unsupported Media Type"),
    UNAVAILABLE_FOR_LEGAL_REASONS("451", "Unavailable For Legal Reasons"),
    SERVER_ERROR("500", "Internal Server Error"),
    SERVICE_UNAVAILABLE("503", "Service Unavailable"),

    UNKNOWN_ERROR("9999", "Unknown Error");

    private final String code;

    private final String message;

    ReturnCodeEnum(String code, String message) {
        this.code = code;
        this.message = message;
    }

    public String getCode() {
        return code;
    }

    public String getMessage() {
        return message;
    }

    public static ReturnCodeEnum getReturnCodeEnum(String code) {
        if (code == null || code.isEmpty()) {
            return null;
        }
        return Arrays.stream(ReturnCodeEnum.values())
                     .filter(e -> e.getCode()
                                   .equalsIgnoreCase(code))
                     .findFirst()
                     .orElse(null);
    }

    // public static ReturnCodeEnum getReturnCodeEnum(String code) {
    //     if (code == null || code.isEmpty()) {
    //         return null;
    //     }
    //     for (ReturnCodeEnum returnCodeEnum : ReturnCodeEnum.values()) {
    //         if (returnCodeEnum.getCode()
    //                           .equals(code)) {
    //             return returnCodeEnum;
    //         }
    //     }
    //     return null;
    // }
}
~~~

~~~java
package com.whymechen.cloud.common;

import com.whymechen.cloud.common.enums.ReturnCodeEnum;
import lombok.Data;
import lombok.experimental.Accessors;

import java.time.LocalDateTime;

/**
 * @author whymechen
 * @version 1.0
 * @date 2024/3/8 22:33
 **/
@Data
@Accessors(chain = true)
public class ApiResult<T> {

    /**
     * 返回码
     */
    private String code;

    /**
     * 返回说明
     */
    private String msg;

    /**
     * 返回数据
     */
    private T data;

    private Long timestamp;

    public ApiResult(String code, String msg, T data) {
        this.code = code;
        this.msg = msg;
        this.data = data;
        this.timestamp = System.currentTimeMillis();
    }

    public ApiResult(ReturnCodeEnum returnCodeEnum, T data) {
        this(returnCodeEnum.getCode(), returnCodeEnum.getMessage(), data);
    }

    public ApiResult(ReturnCodeEnum returnCodeEnum) {
        this(returnCodeEnum, null);
    }

    public static <T> ApiResult<T> success() {
        return new ApiResult<T>(ReturnCodeEnum.SUCCESS.getCode(), ReturnCodeEnum.SUCCESS.getMessage(), null);
    }

    public static <T> ApiResult<T> success(String msg) {
        return new ApiResult<T>(ReturnCodeEnum.SUCCESS.getCode(), msg, null);
    }

    public static <T> ApiResult<T> success(T data) {
        return new ApiResult<T>(ReturnCodeEnum.SUCCESS.getCode(), ReturnCodeEnum.SUCCESS.getMessage(), data);
    }

    public static <T> ApiResult<T> success(String msg, T data) {
        return new ApiResult<T>(ReturnCodeEnum.SUCCESS.getCode(), msg, data);
    }

    public static <T> ApiResult<T> error() {
        return new ApiResult<T>(ReturnCodeEnum.UNKNOWN_ERROR.getCode(), ReturnCodeEnum.UNKNOWN_ERROR.getMessage(), null);
    }

    public static <T> ApiResult<T> error(String msg) {
        return new ApiResult<T>(ReturnCodeEnum.UNKNOWN_ERROR.getCode(), msg, null);
    }

    public static <T> ApiResult<T> error(ReturnCodeEnum returnCodeEnum) {
        return new ApiResult<T>(returnCodeEnum.getCode(), returnCodeEnum.getMessage(), null);
    }

    public static <T> ApiResult<T> error(ReturnCodeEnum returnCodeEnum, T data) {
        return new ApiResult<T>(returnCodeEnum.getCode(), returnCodeEnum.getMessage(), data);
    }
}
~~~



### 时间格式统一

对于后端返回的数据，如果涉及到时间应该尽量保持格式的统一返回给前端，例如：yyyy-MM-dd HH:mm:ss。

实现方案通常有如下几种：

1. 可以在相应的实体类的属性上使用 @JsonFormat 注解：

   ~~~xml
       /**
        * 创建时间
        */
       @Column(name = "create_time")
       @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss", timezone = "GMT+8")
       @DateTimeFormat(pattern = "yyyy-MM-dd HH:mm:ss")
       private Date createTime;
   
       /**
        * 更新时间
        */
       @Column(name = "update_time")
       @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss", timezone = "GMT+8")
       @DateTimeFormat(pattern = "yyyy-MM-dd HH:mm:ss")
       private Date updateTime;
   ~~~

2. 如果是 Spring Boot 项目，也可以在 application.yml 文件中指定：

   ~~~xml
   spring:
     jackson:
       date-format: yyyy-MM-dd HH:mm:ss
       time-zone: GMT+8
   ~~~

## 异常处理器：统一异常处理

1. 异常常见的位置
   * 框架内部抛出的异常:因使用不合规导致
   * 数据层抛出的异常:因外部服务器故障导致(例如:服务器访问超时)
     业务层抛出的异常:因业务逻辑书写错误导致(例如:遍历业务书写操作，导致索引异常等)
   * 表现层抛出的异常:因数据收集、校验等规则导致(例如:不匹配的数据类型间导致异常)
   * 工具类抛出的异常:因工具类书写不严谨不够健壮导致(例如:必要释放的连接长期未释放等)
2. 统一异常处理-aop思想
3. 项目异常分类
   * 业务异常（BusinessException）：数据不规范或规范产生的异常
   * 系统异常（SystemException）：项目运行过程中可预计无法避免的异常
   * 其他异常（Exception）：未预期的异常

## 登录校验

涉及技术：会话技术+令牌技术+过滤器/拦截器

![image-20230807230500031](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202308072305116.png)

基本思路（令牌技术）：

* 登录成功后，生成JWT令牌，并返回给前端
* 在请求到达服务器端后，对令牌进行统一拦截、校验

## 加密解密&加签验签

参考：

* [程序员必备基础：加签验签-CSDN博客](https://blog.csdn.net/woniu211111/article/details/108114402)
* [加解密、加签验签 - 知乎 (zhihu.com)](https://zhuanlan.zhihu.com/p/383170400)
* [最详细的SpringBoot实现接口校验签名调用_springboot接口加签验签-CSDN博客](https://blog.csdn.net/qq_43290318/article/details/131516099?utm_medium=distribute.pc_relevant.none-task-blog-2~default~baidujs_baidulandingword~default-0-131516099-blog-108114402.235^v40^pc_relevant_rights_sort&spm=1001.2101.3001.4242.1&utm_relevant_index=3)

> 公钥加密，私钥解密；私钥加签，公钥验签

### 基本概念

1. 明文（原文）：就是被隐藏的文字
2. 密文（伪文）：指对原文按照加密法处理过后生成的可公开传递的文字
3. 加密法：指隐藏原文的法则
4. 密钥：是一种参数，它是在明文转换为密文或将密文转换为明文的算法中输入的参数。密钥分为对称密钥与非对称密钥。在加密法中起决定性的因素，可能是数字、词汇，也可能是一些字母，或者这些东西的组合。
   * 对称密钥：在对称加密算法中，同一密钥被用于加密和解密过程。这意味着发送方和接收方必须共享这个密钥，并且必须确保密钥的安全，以防泄露给第三方。常见的对称加密算法有AES（高级加密标准）、DES（数据加密标准）等。
   * 非对称密钥：非对称加密使用一对密钥，即公钥（Public Key）和私钥（Private Key）。公钥用于加密信息，可以公开分享；而私钥必须保密，用于解密信息。这种方式解决了密钥分发的安全问题，因为即使公钥被广泛传播，只要私钥安全，信息仍然是安全的。RSA、ECC（椭圆曲线密码学）是常见的非对称加密算法。
5. 加密：将明文变为密文的过程
6. 解密：将密文变为明文的过程

### 加密解密算法

1. 分类
   * 是否使用对称密钥
     * 对称加密算法
       * 常见的对称加密算法
         * AES
         * DES
         * 3DES
         * TDEA
         * Blowfish
         * RC5
         * RC6
     * 非对称加密算法
       * 常见的非对称加密算法
         * RSA
         * ELgamal
         * DSA
         * D-H
         * ECC

## 信息脱敏

## IP直连问题处理

1. 问题描述：对于数据库或者是服务使用IP直连会造成强耦合
2. 解决方案：
   * 部署内部DNS
   * 使用注册中心

## 常见性能指标

1. QPS

## cURL

cURL全称是 Client URL，是一个利用 URL 语法在命令行或脚本中工作的工具。
