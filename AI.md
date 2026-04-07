# 基础通识

## 基本概念

1. 定义：AI，即人工智能，是一种模拟人类智能过程的技术。它包括学习（获取信息并规则以使用信息）、推理（使用规则来达到近似或确定的结论）和自我修正。
   * 让计算机模拟人脑，使计算机可以像人类一样理性的思考和行动。
   * 人工智能之父：约翰·麦卡锡
   * AI发展三要素：**数据、算法、算力**三要素相互作用
     * CPU：主要适合I\0密集型的任务
     * GPU：主要适合计算密集型任务
     * TPU：专门针对大型网络训练而设计的一款处理器
2. 应用领域
   * 专家系统
   * 自然语言处理
   * 语音识别
   * 机器视觉
   * 机器人技术
3. 图灵测试：一种模拟人类对话的技术，主要用于测试机器的智能程度。

## 技术发展

1. 四次浪潮
   * 符号主义：以符号处理为基础，旨在模拟人类的思维过程
   * 机器学习与神经网络
     * 1997年，BM 深蓝战胜卡斯帕罗夫(人工智能第二次浪潮)
   * 深度学习：可以处理非结构化复杂数据
     * 2016年，Google AlphaGO 战胜李世石(人工智能第三次浪潮)
   * GPT&大型预训练模型
2. 机器学习
   * 机器学习是人工智能领域的一个核心分支，通过从数据中学习模式和规律，使计算机能够进行预测和决策。
   * 监督学习、非监督学习和强化学习是机器学习的不同方法。
   * 支持向量机是一种复杂的分类技术，在处理高维数据时表现出色。
   * 风险预测和推荐系统是机器学习在金融领域的应用。
3. 深度学习
   * 深度学习是机器学习的子集，利用多层神经网络模拟人类学习过程。
   * 卷积神经网络和递归神经网络是两种常见的深度学习架构，分别适用于图像数据和序列数据。
   * Pytorch和TensorFlow是两种流行的深度学习框架，广泛应用于视觉、语音和围棋等领域。
4. 大模型
   * 大模型是指具有大量参数和强大计算能力的人工智能模型，能够处理和分析大规模数据集。
   * 大模型技术中出现的技术突破包括attention机制和transformer框架，提高了模型的学习效率和能力。
   * 大模型在生成式AI中的应用场景包括文本生成、图像生成和视频制作等，推动了人工智能在娱乐艺术和媒体行业中的应用。

**机器学习是实现人工智能的一种途径，深度学习是机器学习的一种方法。**

## 数学基础

> * 高等数学：导数
> * 线性代数：矩阵、向量
> * 概率与统计：概率分布、贝叶斯定理

### 高等数学

#### 导数

导数是微积分的基础概念，用于描述**函数在某一点的瞬时变化率**，在机器学习（如梯度下降）、物理（如速度、加速度）等领域有广泛应用。 

**导数的定义** 

1. 函数在某点的导数 

   设函数 $y=f(x)$ 在点 $x_0$ 的某邻域内有定义，当自变量 $x$ 在 $x_0$ 处取得增量 $\Delta x$（点 $x_0+\Delta x$ 仍在该邻域内）时，相应的函数取得增量 $\Delta y = f(x_0+\Delta x) - f(x_0)$。

   如果 $\Delta y$ 与 $\Delta x$ 的比值当 $\Delta x \to 0$ 时的极限存在，则称函数 $y=f(x)$ 在点 $x_0$ 处**可导**，并称这个极限为函数 $y=f(x)$ 在点 $x_0$ 处的导数，记为 $f'(x_0)$。

    $$ f'(x_0) = \lim_{\Delta x \to 0}\frac{\Delta y}{\Delta x} = \lim_{\Delta x \to 0}\frac{f(x_0+\Delta x)-f(x_0)}{\Delta x} $$ 

   导数的常见记法： $$ f'(x_0) = y'\big|_{x=x_0} = \frac{dy}{dx}\big|_{x=x_0} = \frac{df(x)}{dx}\big|_{x=x_0} $$ 

2. 导函数

   如果函数 $y=f(x)$ 在区间 $(a,b)$ 内每一点都可导，则称 $f(x)$ 在区间 $(a,b)$ 内可导。

   此时，对于区间内每一个 $x$，都对应一个确定的导数 $f'(x)$，称 $f'(x)$ 为 $f(x)$ 的**导函数**，简称为导数。

   $$ f'(x) = \lim_{\Delta x \to 0}\frac{f(x+\Delta x)-f(x)}{\Delta x} $$ 

**导数的几何意义**

函数 $y=f(x)$ 在点 $x_0$ 处的导数 $f'(x_0)$，表示曲线 $y=f(x)$ 在点 $P(x_0, f(x_0))$ 处的**切线斜率**。 

根据直线的点斜式方程，曲线在点 $P$ 处的切线方程为： $$ y - f(x_0) = f'(x_0)(x - x_0) $$ 

**基本导数公式**

一元函数中最常用的基本导数公式，其中 \( C \) 为常数，\( a>0且a$\neq1 $)，三角函数自变量为弧度制。 

1. 常数函数：   $y = C$（$C$为常数）   $y' = 0$ 
2. 幂函数：   $y = x^n$（$n$为实数）   $y' = nx^{n-1}$   特例：$y=x$时，$y'=1$；$y=\frac{1}{x}$时，$y'=-\frac{1}{x^2}$ 
3. 指数函数：   $y = a^x$（$a>0且a≠1$）   $y' = a^x \ln a$ 
4. 自然指数函数：   $y = e^x$   $y' = e^x$ 
5. 对数函数：   $y = \log_a x$（$x>0,a>0且a≠1$）   $y' = \frac{1}{x \ln a}$ 
6. 自然对数函数：   $y = \ln x$（$x>0$）   $y' = \frac{1}{x}$ 
7. 正弦函数：   $y = \sin x$   $y' = \cos x$ 
8.  余弦函数：   $y = \cos x$   $y' = -\sin x$
9. 正切函数：   $y = \tan x = \frac{\sin x}{\cos x}$   $y' = \sec^2 x = \frac{1}{\cos^2 x}$ 
10. 余切函数：    $y = \cot x = \frac{\cos x}{\sin x}$    $y' = -\csc^2 x = -\frac{1}{\sin^2 x}$

**导数的四则运算法则**

 设函数 $u=u(x)$ 和 $v=v(x)$ 均可导，则：

1. **和差法则**：$(u \pm v)' = u' \pm v'$ 
2. **乘法法则**：$(uv)' = u'v + uv'$    - 推论（常数因子）：$(Cu)' = Cu'$（$C$ 为常数） 
3. **除法法则**：$\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}$（$v \neq 0$）

**复合函数求导法则（链式法则）**

若 $y=f(u)$，$u=g(x)$，且 $f(u)$ 和 $g(x)$ 均可导，则复合函数 $y=f[g(x)]$ 可导，其导数为：

 $$ \frac{dy}{dx} = \frac{dy}{du} \cdot \frac{du}{dx} $$ 

示例：求 $y=(2x+1)^3$ 的导数 

* 令 $u=2x+1$，则 $y=u^3$
* 由链式法则：$\frac{dy}{dx} = \frac{dy}{du} \cdot \frac{du}{dx} = 3u^2 \cdot 2 = 6(2x+1)^2$ 

**导数的应用** 

1. 函数的单调性判断

   设函数 $y=f(x)$ 在区间 $(a,b)$ 内可导：

   * 若 $\forall x \in (a,b), f'(x) > 0$，则 $f(x)$ 在 $(a,b)$ 内**单调递增**；
   * 若 $\forall x \in (a,b), f'(x) < 0$，则 $f(x)$ 在 $(a,b)$ 内**单调递减**。

2. 函数的极值与最值 

   * 极值的必要条件**：若函数 $f(x)$ 在 $x_0$ 处可导，且在 $x_0$ 处取得极值，则 $f'(x_0)=0$（满足 $f'(x_0)=0$ 的点称为**驻点**）。**
   * **极值的充分条件**：设 $f(x)$ 在 $x_0$ 处连续，在 $x_0$ 附近可导（$x_0$ 可除外）：  
     * 若 $x < x_0$ 时 $f'(x) > 0$，$x > x_0$ 时 $f'(x) < 0$，则 $f(x_0)$ 是**极大值**；  
     * 若 $x < x_0$ 时 $f'(x) < 0$，$x > x_0$ 时 $f'(x) > 0$，则 $f(x_0)$ 是**极小值**。 
   * 机器学习中的梯度下降 
     * 梯度是导数在多元函数中的推广，梯度下降算法通过沿着**梯度的反方向**迭代更新参数，最小化损失函数。
     * 对一元损失函数 $J(\theta)$，参数更新公式：$\theta = \theta - \alpha \cdot J'(\theta)$（$\alpha$ 为学习率）。

**可导与连续的关系**

- **可导必连续**：若函数 $f(x)$ 在 $x_0$ 处可导，则 $f(x)$ 在 $x_0$ 处一定连续；
- **连续不一定可导**：反例：$y=|x|$ 在 $x=0$ 处连续，但不可导（左导数为 $-1$，右导数为 $1$，左右导数不相等）。

#### 偏导数

偏导数是导数概念在**多元函数**中的推广，是机器学习中梯度下降、多元线性回归参数求解的数学基础，用于描述一个自变量变化、其他自变量固定时，函数的瞬时变化率。 

**偏导数的定义**

1. 二元函数的偏导数

   设二元函数 $z=f(x,y)$ 在点 $(x_0,y_0)$ 的某邻域内有定义，固定 $y=y_0$，将 $z$ 看作关于 $x$ 的一元函数。 若极限 $$ \lim_{\Delta x \to 0}\frac{f(x_0+\Delta x,y_0)-f(x_0,y_0)}{\Delta x} $$ 存在，则称此极限为函数 $z=f(x,y)$ 在点 $(x_0,y_0)$ 处对 $x$ 的**偏导数**，记为： $$ f_x'(x_0,y_0) = \frac{\partial z}{\partial x}\bigg|_{(x_0,y_0)} = \frac{\partial f}{\partial x}\bigg|_{(x_0,y_0)} = z_x'\bigg|_{(x_0,y_0)} $$ 

   同理，固定 $x=x_0$，对 $y$ 的偏导数定义为：

   $$ f_y'(x_0,y_0) = \lim_{\Delta y \to 0}\frac{f(x_0,y_0+\Delta y)-f(x_0,y_0)}{\Delta y} = \frac{\partial z}{\partial y}\bigg|_{(x_0,y_0)} $$ 

2. 偏导函数

   若函数 $z=f(x,y)$ 在区域 $D$ 内每一点 $(x,y)$ 处对 $x$（或 $y$）的偏导数都存在，则称这个偏导数为**偏导函数**，简称为偏导数，记为： $$ f_x'(x,y) = \frac{\partial z}{\partial x},\quad f_y'(x,y) = \frac{\partial z}{\partial y} $$ 

3. 推广到 $n$ 元函数

   对于 $n$ 元函数 $u=f(x_1,x_2,\dots,x_n)$，固定 $x_2,x_3,\dots,x_n$ 不变，对 $x_1$ 的偏导数为： $$ \frac{\partial u}{\partial x_1} = \lim_{\Delta x_1 \to 0}\frac{f(x_1+\Delta x_1,x_2,\dots,x_n)-f(x_1,x_2,\dots,x_n)}{\Delta x_1} $$ 

**偏导数的几何意义**

二元函数 $z=f(x,y)$ 的图像是空间中的一张曲面。 

 $f_x'(x_0,y_0)$：表示曲面被平面 $y=y_0$ 所截得的曲线，在点 $(x_0,y_0,f(x_0,y_0))$ 处的**切线对 $x$ 轴的斜率**。

$f_y'(x_0,y_0)$：表示曲面被平面 $x=x_0$ 所截得的曲线，在点 $(x_0,y_0,f(x_0,y_0))$ 处的**切线对 $y$ 轴的斜率**。 

**偏导数的计算方法**

计算多元函数对某一自变量的偏导数，只需将**其他自变量视为常数**，然后按照一元函数的求导法则和公式计算即可。 

示例 1.  求 $z=x^2y + 3xy^3$ 的偏导数 $\frac{\partial z}{\partial x}$ 和 $\frac{\partial z}{\partial y}$   

对 $x$ 求偏导（将 $y$ 视为常数）：      $$      \frac{\partial z}{\partial x} = 2xy + 3y^3      $$   

 对 $y$ 求偏导（将 $x$ 视为常数）：      $$      \frac{\partial z}{\partial y} = x^2 + 9xy^2      $$ 

示例2.  机器学习中常见场景：求损失函数 $J(\theta_0,\theta_1)=\frac{1}{2m}\sum_{i=1}^m(\hat{y}_i-y_i)^2$ 对 $\theta_1$ 的偏导数（其中 $\hat{y}_i=\theta_0+\theta_1x_i$） 

代入 $\hat{y}_i$ 得 $J(\theta_0,\theta_1)=\frac{1}{2m}\sum_{i=1}^m(\theta_0+\theta_1x_i-y_i)^2$   

对 $\theta_1$ 求偏导（$\theta_0,y_i,x_i$ 视为常数），结合链式法则：      $$      \frac{\partial J}{\partial \theta_1} = \frac{1}{m}\sum_{i=1}^m(\theta_0+\theta_1x_i-y_i)x_i      $$    这个公式就是**单特征线性回归梯度下降的参数更新依据**。

**高阶偏导数** 

二元函数 $z=f(x,y)$ 的偏导数 $\frac{\partial z}{\partial x}$ 和 $\frac{\partial z}{\partial y}$ 仍然是 $x,y$ 的二元函数，若对它们再求偏导数，就得到**二阶偏导数**，共有四种： 

1. 对 $x$ 求两次偏导：$\frac{\partial^2 z}{\partial x^2} = \frac{\partial}{\partial x}\left(\frac{\partial z}{\partial x}\right)$ 
2. 先对 $x$ 再对 $y$ 求偏导：$\frac{\partial^2 z}{\partial x\partial y} = \frac{\partial}{\partial y}\left(\frac{\partial z}{\partial x}\right)$ 
3. 先对 $y$ 再对 $x$ 求偏导：$\frac{\partial^2 z}{\partial y\partial x} = \frac{\partial}{\partial x}\left(\frac{\partial z}{\partial y}\right)$ 
4. 对 $y$ 求两次偏导：$\frac{\partial^2 z}{\partial y^2} = \frac{\partial}{\partial y}\left(\frac{\partial z}{\partial y}\right)$

重要定理：若二阶混合偏导数 $\frac{\partial^2 z}{\partial x\partial y}$ 和 $\frac{\partial^2 z}{\partial y\partial x}$ 在区域 $D$ 内**连续**，则在该区域内两者相等，即 $$ \frac{\partial^2 z}{\partial x\partial y} = \frac{\partial^2 z}{\partial y\partial x} $$ 这意味着求导顺序不影响结果。

**梯度（Gradient）——偏导数的核心应用**

梯度是偏导数的向量形式，是机器学习优化算法的核心概念。

1. 梯度的定义

   对于 $n$ 元函数 $f(x_1,x_2,\dots,x_n)$，其**梯度**是一个由所有一阶偏导数组成的向量，记为 $\nabla f$ 或 $\text{grad} \, f$：

   $$ \nabla f = \left( \frac{\partial f}{\partial x_1}, \frac{\partial f}{\partial x_2}, \dots, \frac{\partial f}{\partial x_n} \right)^T $$ 

2. 梯度的几何意义

   梯度向量 $\nabla f$ 的方向是函数 $f$ 在该点**增长最快的方向**，其模长就是函数在该方向上的最大变化率。

   反之，**负梯度方向** $-\nabla f$ 是函数 $f$ 下降最快的方向 —— 这就是**梯度下降算法**的数学原理。 

3. 机器学习中的梯度下降应用

   以多元线性回归的损失函数为例：

   损失函数 $J(\theta_0,\theta_1,\dots,\theta_n)=\frac{1}{2m}\sum_{i=1}^m(\hat{y}_i-y_i)^2$，其中 $\hat{y}_i=\sum_{j=0}^n\theta_j x_{ij}$（$x_{i0}=1$）。 

   参数向量 $\theta=(\theta_0,\theta_1,\dots,\theta_n)^T$ 的更新公式为： $$ \theta_j = \theta_j - \alpha \cdot \frac{\partial J}{\partial \theta_j} \quad (j=0,1,\dots,n) $$ 

   其中： 

   *  $\alpha$ 是学习率（步长）； 
   * $\frac{\partial J}{\partial \theta_j}$ 是损失函数对参数 $\theta_j$ 的偏导数；
   * 整个更新过程就是沿着**负梯度方向**迭代，直到损失函数收敛到最小值。

**偏导数与连续的关系**

与一元函数不同，多元函数存在**偏导数存在但不连续**的情况。 

* 结论：偏导数存在 $\nRightarrow$ 函数连续；函数连续 $\nRightarrow$ 偏导数存在。
* 只有当函数的**所有偏导数在某点连续**时，才能推出函数在该点连续。

### 线性代数

#### 矩阵与向量

- **标量（Scalar）**：一个独立存在的数，只有大小
- **向量（Vector）**：1 维数组（行向量 / 列向量），比如 `np.array([1,2,3])` 是行向量，`np.array([[1],[2],[3]])` 是列向量；
- **矩阵（Matrix）**：2 维数组（m 行 n 列，记为 m×n 矩阵），比如 `np.array([[1,2],[3,4]])` 是 2×2 **方阵（行数 = 列数）**；
- **张量（Tensor）**：基于向量和矩阵的推广
- **单位矩阵**：对角线元素为 1，其余为 0 的方阵（如 `np.eye(3)`），性质：`A @ 单位矩阵 = A`（矩阵乘法不变）。
- **范数（Norm）**
  - 数学中的一种基本概念，具有长度的意义
  - 1范数(L1范数)：向量中各个元素绝对值之和
  - 2范数(L2范数)：向量的模长，每个元素平方求和，再开平方根
  - p-范数：向量中每一个元素p幂求和，在开p次根

#### 矩阵乘法

- **定义**：若 A 是 m×k 矩阵，B 是 k×n 矩阵，则乘积 C=A@B 是 m×n 矩阵，其中 C 的第 i 行第 j 列元素 = A 的第 i 行与 B 的第 j 列的「点积」（对应元素相乘再求和）。

- **关键前提**：前一个矩阵的「列数」= 后一个矩阵的「行数」（否则无法相乘）。

- 示例：

  ```plaintext
  A = [[a11, a12],  # 2×2 矩阵
       [a21, a22]]
  B = [[b11, b12],  # 2×2 矩阵
       [b21, b22]]
  A@B = [[a11*b11 + a12*b21, a11*b12 + a12*b22],
         [a21*b11 + a22*b21, a21*b12 + a22*b22]]
  ```

- **与元素级乘法的区别**：`A*B` 是逐元素相乘（形状必须完全一致），`A@B` 是矩阵乘法（满足维度匹配规则）。

#### 逆矩阵

- **定义**：对于 n 阶方阵 A，若存在 n 阶方阵 B，使得 `A@B = B@A = 单位矩阵`，则 B 是 A 的逆矩阵（记为 A⁻¹）。
- **存在条件**：矩阵的「行列式≠0」（此时矩阵称为「可逆矩阵」或「非奇异矩阵」）。
- **用途**：求解线性方程组 `A@X = B` → 解为 `X = A⁻¹@B`（NumPy 中 `np.linalg.solve(A,B)` 更高效，避免直接求逆的数值误差）。

#### 行列式

- **定义**：**仅方阵有行列式（记为 det (A)），是一个标量值，反映矩阵的「缩放能力」。**
- **2 阶方阵行列式**：`det([[a,b],[c,d]]) = a*d - b*c`（对角线乘积减非对角线乘积）。
- **意义**：行列式为 0 → 矩阵不可逆（列向量线性相关）；行列式绝对值越大 → 矩阵对向量的缩放效果越强。

#### 特征值与特征向量

- **定义**：对于 n 阶方阵 A，若存在标量 λ（特征值）和非零向量 v（特征向量），满足 `A@v = λ@v`，则 λ 和 v 是 A 的一组特征值和特征向量。
- **意义**：特征向量是矩阵 A 作用后「方向不变」的向量，特征值是对应方向上的「缩放系数」（机器学习中 PCA 降维的核心原理）。

### 概率

## 语言基础

>需要掌握一门或多门编程语言。
>
>[Python](Python.md)或[Java](Java.md)

## 认知树立

1. AI并不会抢走你的饭碗，时代只会淘汰不会使用AI的人。
2. 我们应该提升自己的系统设计与架构能力以应对AI时代的冲击，针对特定业务场景的权衡（Trade-off）、对高可用高并发系统的宏观把控、对线上复杂故障的敏锐嗅觉是AI在短时间内无法替代的。

# 自然语言处理（NLP）

1. 简介
2. 常见任务
   * 文本分类
   * 序列标注
   * 问答任务——抽取式问答和多选问答
   * 生成任务——语言模型、机器翻译和摘要生成
3. 常见术语
   * seq2seq框架
     * 一种常见的NLP模型结构，全称是：sequence to sequence，翻译为“序列到序列”。
     * 顾名思义：从一个文本序列得到一个新的文本序列。
     * 典型的任务有：机器翻译任务，文本摘要任务。
     * seq2seq模型由编码器（Encoder）和解码器（Decoder）组成

## transformers

参考：

* [基于transformers的自然语言处理(NLP)入门-课程摘要 | Datawhale](https://www.datawhale.cn/learn/summary/18)
* [Speech and Language Processing](https://web.stanford.edu/~jurafsky/slp3/)

Github：https://github.com/huggingface/transformers

# 机器学习（ML）

> 具体见：[机器学习](./机器学习.md)

# 深度学习（DL）

参考：

* [A friendly introduction to Recurrent Neural Networks](https://www.youtube.com/watch?v=UNmqTiOnRfg)

## 概述

1. 行业应用
   * 视觉：人脸识别技术
   * 语音：语音识别、舆情分析

## 框架

### PyTorch

官网：http://pytorch.org/

PyTorch由 Facebook开发，以其直观 的API和动态计算图而受到研究人员的青睐。它支持 GPU加速，适用于快速原型开发。
PyTorch以其易用性和灵活性而著称，特别适合于研究和开发，当需要频繁更改模型时尤其有用。

### Tensorflow

官网：http://tensorflow.org/

1. 简介：TensorFlow由Google开发，以其强大的扩展性和生产环境的支持而广泛应用于工业界。
   * TensorFlow不仅支持深度学习，还支持广泛的机器学习算法。
   * TensorFlow适用需要高效的模型服务和分布式训练的生产环境大规模部署。

## 应用

### 图像识别

### 自然语言处理（NLP）

### 推荐系统

# 大模型

> 具体参考：[AI大模型](AI大模型.md)

# 路线&资源

## 书籍

* 《机器学习》- 周志华
* 《统计学方法》- 李航
* 《深度学习》

## 资源

* [GitHub - harvard-edge/cs249r_book: Introduction to Machine Learning Systems](https://github.com/harvard-edge/cs249r_book?tab=readme-ov-file)

* [AI-For-Beginners](https://github.com/microsoft/AI-For-Beginners)
* [huggingface/transformers](https://github.com/huggingface/transformers/tree/main/examples)
* [Stanford CS324 LLM Course](https://github.com/mlfoundations/cs324)
* [OpenBMB/Tutorials](https://github.com/OpenBMB/Tutorials)
* [full-stack-deep-learning/llm-bootcamp](https://github.com/full-stack-deep-learning/llm-bootcamp)
* [deeplearning-ai LLM Courses](https://github.com/deeplearning-ai)
* [microsoft/LLM-Practical-Guide](https://github.com/microsoft/LLM-Practical-Guide)
* [动手学大模型应用开发](https://github.com/datawhalechina/llm-universe)
* [AI Agents for Beginners - A Course](https://github.com/microsoft/ai-agents-for-beginners)
* [开源大模型食用指南](https://github.com/datawhalechina/self-llm)
* https://machinelearningmastery.com/

| 项目名称                      | 特点                           | 核心内容                            | 适用阶段   | 项目地址                                                     |
| ----------------------------- | ------------------------------ | ----------------------------------- | ---------- | ------------------------------------------------------------ |
| HuggingFace Transformers      | 官方多模态教程，Colab集成      | 文本分类/生成、模型微调与部署       | 入门到进阶 | [Github](https://github.com/huggingface/transformers)        |
| Stanford CS324                | 顶尖高校课程，理论实践结合     | Transformer实现、RLHF技术、推理优化 | 系统学习   | [Github](https://github.com/mlfoundations/cs324)             |
| OpenBMB Tutorials             | 中文大模型技术栈，国产模型实践 | MiniGPT实现、分布式训练、高效微调   | 中文开发者 | [Github](https://github.com/OpenBMB/Tutorials)               |
| LLM Bootcamp                  | 全栈开发训练营，真实业务场景   | RAG优化、多模型路由、知识问答系统   | 工程化实践 | [Github](https://github.com/full-stack-deep-learning/llm-bootcamp) |
| DeepLearning.AI Short Courses | 吴恩达团队短课，Jupyter实践    | Prompt工程、模型微调、系统构建      | 快速上手   | [Github](https://github.com/deeplearning-ai)                 |
| LLM Practical Guide           | 企业级方案，Azure集成          | 架构设计模式、成本控制、安全防护    | 企业部署   | [Github](https://github.com/microsoft/LLM-Practical-Guide)   |
| Prompt Engineering Guide      | 系统化提示手册，领域模板       | 基础技巧→高级模式→自修正策略        | 全阶段     | [Github](https://github.com/dair-ai/Prompt-Engineering-Guide) |
| AI For Beginners              | 微软12周课程，多语言支持       | 大模型专题+伦理讨论+行业应用        | 系统入门   | [Github](https://github.com/microsoft/AI-For-Beginners)      |

项目选择建议：

1. **快速上手** → 从 **HuggingFace教程** 或 **DeepLearning.AI短课** 开始
2. **系统学习** → **Stanford CS324** 或 **微软12周课程**
3. **中文友好** → **OpenBMB教程** 或 **datawhalechina项目**
4. **企业实践** → **LLM Bootcamp** 或 **微软实用指南**

~~~mermaid
graph TD
    A[学习目标] --> B{方向选择}
    B -->|理论研究| C[Stanford CS324]
    B -->|应用开发| D[LLM Bootcamp]
    B -->|中文场景| E[OpenBMB]
    C --> F[精读论文+复现代码]
    D --> G[构建RAG系统]
    E --> H[领域模型微调]
~~~

## 站点|社区

* [Datawhale-学用AI，从此开始](https://www.datawhale.cn/)
* [Hugging Face – The AI community building the future.](https://huggingface.co/)
  * [Hugging Face - 文档 - Hugging Face 文档](https://hugging-face.cn/docs)
  * [Hub 上的 Git 操作不再支持使用密码验证](https://huggingface.co/blog/zh/password-git-deprecation)
  * 镜像：https://hf-mirror.com
* [机器之心SOTA！模型](https://sota.jiqizhixin.com/)

## 路线

* https://developer.aliyun.com/learning/roadmap/ai
* [2025年人工智能学习路线图 - 哔哩哔哩](https://www.bilibili.com/opus/367926006888018872?from=articleDetail)
* [2025黑马程序员AI大模型学习路线图 - 哔哩哔哩](https://www.bilibili.com/opus/1129722427782201345/?from=readlist)
* [Datawhale人工智能培养方案-课程摘要 | Datawhale](https://www.datawhale.cn/learn/summary/40?from=12learn)

三大阶段：

* 基础技能
* 大模型技术
* 工程化实践

1. Python快速掌握
   * 重点库：NumPy/Pandas（数据处理）、Requests（API调用）、FastAPI/Flask（Web服务）
2. 机器学习基础
   * 核心概念：监督学习/非监督学习、评估指标、特征工程
   * 实践工具：Scikit-learn（用Python实现经典算法）
3. 深度学习基础
   * 核心框架：PyTorch（动态图更符合Java开发者思维）
   * 关键实践：手写数字识别、简单文本分类
4. Transformer架构
   * 核心突破：Self-Attention机制、位置编码
   * 实践建议：用PyTorch实现简化版Transformer
5. 大模型生态&微调
   * 商业API：OpenAI GPT系列、文心一言API调用
   * 开源模型：LLaMA2微调、LoRA/P-Tuning高效微调、ChatGLM本地部署
   * 工具链：LangChain（应用开发框架）
   * 实践项目：使用Alpaca数据集微调LLaMA
6. 模型服务化
   * 部署方案：
     * Triton Inference Server（高并发场景）
     * FastAPI+Transformer（轻量级服务）
     * 性能优化：模型量化（bitsandbytes）、注意力优化（FlashAttention）
   * 架构设计
     * Java工程化集成：
       * Spring Boot对接Python服务（gRPC/HTTP）
       * 分布式推理集群管理（结合Java微服务经验）
     * 扩展方案：
       * 模型版本管理（MLflow）
       * 请求编排（Cadence/Temporal工作流引擎）