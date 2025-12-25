# 基础通识

## 基本概念

1. 定义：AI，即人工智能，是一种模拟人类智能过程的技术。它包括学习（获取信息并规则以使用信息）、推理（使用规则来达到近似或确定的结论）和自我修正。
   * 让计算机模拟人脑，使计算机可以像人类一样理性的思考和行动。
   * 人工智能之父：约翰·麦卡锡
   * AI发展三要素：数据、算法、算力三要素相互作用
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

## 语言基础

>需要掌握一门或多门编程语言。
>
>[Python](Python.md)或[Java](Java.md)

## 认知树立

1. AI并不会抢走你的饭碗，时代只会淘汰不会使用AI的人。

# 自然语言处理（NLP）

## transformers

Github：https://github.com/huggingface/transformers

# 机器学习

> 具体见：[机器学习](./机器学习.md)

# 深度学习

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

## 路线

* https://developer.aliyun.com/learning/roadmap/ai
* https://www.bilibili.com/opus/367926006888018872?from=articleDetail
* [2025黑马程序员AI大模型学习路线图 - 哔哩哔哩](https://www.bilibili.com/opus/1129722427782201345/?from=readlist)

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