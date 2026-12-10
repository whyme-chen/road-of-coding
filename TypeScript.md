---
title: TypeScript
category:
  - 编程语言
tag:
  - 编程语言
  - TypeScript
---

# TypeScript

## 简介

1. 简介

   * TypeScript（简称 TS）是 JavaScript（简称 JS）的超集，在 JS 的基础上增加了「静态类型系统」
   * 类比：这就像 Java 与 Java 字节码的关系，TS 是「源码」，JS 是「编译后的可执行代码」。

2. 核心价值

   * **对后端开发者友好**：后端开发者习惯了 Java/Golang 等静态类型语言的「类型安全」，而原生 JS 是动态类型语言，变量类型可以随时改变，容易在运行时出现错误。
     * 提供静态类型检查：在代码编写 / 编译阶段（而非运行时）发现类型错误，提前规避 bug（如传递参数类型错误、访问不存在的对象属性）
     * 增强代码可读性和可维护性：通过类型注解，清晰看到变量、函数、对象的类型定义，便于团队协作和后续维护（类似后端接口文档的作用）
     * 向下兼容 JS：所有合法的 JS 代码都是合法的 TS 代码，可逐步迁移，无需一次性重构

3. 运行核心流程

   * 编写 TS 代码（文件后缀为 `.ts`，若涉及 Vue 组件则为 `.vue` 中的 `<script setup lang="ts">`）
   * 通过 `tsc`（TypeScript 编译器，安装 TS 后自带）或构建工具（Vite、Webpack，VuePress 已集成）将 `.ts` 编译为 `.js` 代码
   * 浏览器 / Node.js 执行编译后的 `.js` 代码
   * 关键：**类型检查仅发生在「编译阶段」，运行阶段不存在类型约束**（这是 TS 与 Java 等纯静态类型语言的核心区别）

4. 安装

   ~~~shell
   # 全局安装 TypeScript（提供 tsc 编译器）
   npm install -g typescript
   
   # 验证安装（查看版本）
   tsc -v
   ~~~

5. 简单示例

   ~~~typescript
   // 创建 ts 文件，编写源码
   echo "let a: number = 10; console.log(a)" > demo.ts
   // 编译：生成 demo.js 文件（原生 JS
   tsc test.ts 
   // 运行
   node test.js
   
   
   // TS 代码（带类型注解）
   function add(a: number, b: number): number {
     return a + b;
   }
   
   // 正确调用
   add(1, 2); // 正常运行，返回 3
   
   // 错误调用（编译阶段报错，无需运行）
   add("1", 2); // TS 提示：类型 "string" 的参数不能赋给类型 "number" 的参数
   
   
   ~~~

## 静态类型系统

### 基础类型

TS 提供了一系列基础类型，对应 JS 的原生类型，加上少量 TS 专属类型，核心如下（无需死记，类比 Java 类型即可）：

|   TS 类型   |                    说明                     |                             示例                             |  对应 Java 近似类型  |
| :---------: | :-----------------------------------------: | :----------------------------------------------------------: | :------------------: |
|  `number`   |        数字（整数、浮点数、NaN 等）         |        `let age: number = 28; let pi: number = 3.14;`        |    `int`/`double`    |
|  `string`   |      字符串（单引号、双引号、反引号）       | `let name: string = "VuePress"; let desc: string = `Hello ${name}`;` |       `String`       |
|  `boolean`  |      布尔值（true/false，无其他取值）       |               `let isSuccess: boolean = true;`               |      `boolean`       |
|   `array`   |            数组（两种声明方式）             | `let arr1: number[] = [1, 2, 3]; let arr2: Array<string> = ["a", "b"];` |      `List<T>`       |
|  `object`   |      对象（非原始类型，描述复杂数据）       |         `let user: object = { id: 1, name: "Tom" };`         |       `Object`       |
| `undefined` |          未定义（变量声明未赋值）           |               `let u: undefined = undefined;`                |  无（Java 无对应）   |
|   `null`    |         空值（表示变量指向空对象）          |                    `let n: null = null;`                     |        `null`        |
|   `void`    |       表示函数无返回值（仅用于函数）        |       `function log(): void { console.log("Hello"); }`       | `void`（Java 方法）  |
|    `any`    | 任意类型（关闭 TS 类型检查，等同于原生 JS） |             `let data: any = "123"; data = 456;`             | 无（不推荐过度使用） |

说明：

- 「类型注解」语法：`变量名: 类型 = 赋值;`，冒号后面跟类型，等号后面跟具体值。

- TS 支持「类型推断」：若变量声明时直接赋值，可省略类型注解，TS 会自动推断变量类型（推荐使用，简化代码）：

  ```
  // 省略类型注解，TS 自动推断 age 为 number 类型
  let age = 28; 
  age = "30"; // 编译报错：类型 "string" 不能赋值给类型 "number"
  ```

- 避免滥用 `any`：`any` 会失去 TS 类型检查的意义，仅在兼容老旧 JS 代码时临时使用。

### 函数类型

函数类型的核心是「**给函数的参数添加类型注解，给函数的返回值添加类型注解**」，类比 Java 的方法签名。

#### 普通函数类型注解

```typescript
// 语法：function 函数名(参数1: 类型1, 参数2: 类型2): 返回值类型 { ... }
function add(a: number, b: number): number {
  return a + b; // 正确：返回值为 number 类型
}

// 正确调用
const result = add(1, 2);

// 错误调用（编译阶段报错，无需运行）
add(1, "2"); // 报错：参数 "2" 是 string 类型，不能赋值给 number 类型
add(1); // 报错：缺少必需的参数 b
```

#### 无返回值函数（返回值类型为 `void`）

```typescript
function printInfo(name: string): void {
  console.log(`姓名：${name}`);
  // 无需 return，或仅 return;（不能 return 具体值）
  return; 
}
```

#### 箭头函数类型注解

```typescript
// 语法：const 函数名 = (参数1: 类型1, 参数2: 类型2): 返回值类型 => { ... }
const multiply = (x: number, y: number): number => {
  return x * y;
};

// 简化版（单行返回，可省略大括号和 return）
const subtract = (x: number, y: number): number => x - y;
```

### 接口（Interface）：描述复杂对象 / 数据结构

当我们需要描述一个复杂对象（如用户信息、配置项）时，基础类型无法满足需求，此时可以使用「接口」—— 它用于**定义对象的「形状」（即对象包含哪些属性，每个属性的类型是什么）**，类比 Java 的 `interface` 或 POJO 类。

#### 基础用法（定义对象形状）

```typescript
// 定义接口（首字母通常大写，约定俗成）
interface User {
  id: number; // 必选属性（必须存在）
  name: string; // 必选属性
  age?: number; // 可选属性（加 ?，表示可以不存在）
  readonly gender: string; // 只读属性（加 readonly，赋值后不可修改）
}

// 使用接口约束对象类型
const user1: User = {
  id: 1,
  name: "张三",
  gender: "男" // 只读属性，必须赋值（若为可选则可省略）
};

const user2: User = {
  id: 2,
  name: "李四",
  age: 30, // 可选属性，可添加
  gender: "女"
};

// 错误示例
user1.gender = "女"; // 报错：只读属性不可修改
const user3: User = {
  id: 3,
  // 报错：缺少必选属性 name
  gender: "男"
};
```

####  配置项接口示例（VuePress）

VuePress 的配置项本质就是一个复杂对象，用接口可以清晰描述其结构（即使你不手动定义，TS 也会自动推断）：

```typescript
// 定义 VuePress 站点配置接口
interface VuePressConfig {
  title: string; // 站点标题（必选）
  description?: string; // 站点描述（可选）
  base?: string; // 站点基础路径（可选）
  themeConfig?: { // 嵌套对象（主题配置）
    nav?: Array<{ text: string; link: string }>; // 导航栏配置（数组+对象）
    sidebar?: Array<{ text: string; items: Array<{ text: string; link: string }> }>; // 侧边栏配置
  };
}

// 使用接口约束 VuePress 配置
const config: VuePressConfig = {
  title: "我的文档网站",
  description: "使用 VuePress + TS 搭建",
  themeConfig: {
    nav: [{ text: "首页", link: "/" }, { text: "指南", link: "/guide/" }]
  }
};
```

### 类型别名（Type Alias）：复用类型定义

类型别名用于**给一个类型起一个新名字，方便复用复杂类型（如数组、联合类型）**，与接口功能有重叠，但更灵活（接口主要用于对象，类型别名可用于所有类型）。

#### 基础用法

```typescript
// 定义类型别名（使用 type 关键字）
type NumberArray = number[]; // 数组类型别名
type UserName = string; // 基础类型别名
type Status = "success" | "error" | "loading"; // 联合类型别名（只能取这三个值之一）

// 使用类型别名
const arr: NumberArray = [1, 2, 3];
const username: UserName = "VuePress";
const currentStatus: Status = "success";

// 错误示例
const wrongStatus: Status = "pending"; // 报错：不存在该类型值
```

#### 联合类型（Union Type）

联合类型是 TS 常用特性，用 `|` 分隔多个类型，表示变量可以是其中任意一种类型：

```typescript
// 联合类型：变量可以是 number 或 string 类型
let value: number | string;
value = 100; // 正确
value = "200"; // 正确
value = true; // 报错：类型 boolean 不能赋值给 number | string
```