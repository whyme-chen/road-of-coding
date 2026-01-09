# 概述

## 前置知识

- **[编程基础](./Python.md)**：Python是主流的AI开发语言，掌握基本语法即可。
- **[数学基础](./AI.md)**：
  - 线性代数（矩阵运算）
  - 概率论与统计
  - 微积分（梯度下降等概念）
- **[机器学习基础知识](./AI.md)**：包括监督学习、无监督学习、强化学习等。
- **[深度学习](./AI.md)**：重要框架，如TensorFlow、PyTorch、GPT。

## 基础知识

1. LLM（Large Language Model）

   * 具有**大量参数和强大计算能力**的人工智能模型。通常由数十亿甚至数千亿个参数构成，**能够处理和分析大规模的数据集**。

     * 从狭义上指的是为自然语言处理（NLP）任务设计的机器学习模型。
     * 广义上还包括**多模态大模型**和**科学计算大模型**等。
       * 简单来说，模态指的是数据的类型，其中包括文本、图像、语音、视频等。
       * 多模态大模型分为以下两大类：
         - 输入和输出属于单一且不同模态，例如文本到图像，图像到文本
         - 输入或者输出为多模态，例如能同时处理文本和图像的系统

   * 通过学习大量文本，掌握了语言的规律和知识，然后根据输入的提示(prompt)生成相应的输出。

   * 大模型在模式识别、自然语言处理和生成任务方面表现出色，因为它们可以**捕捉到复杂的数据特征和关系**。

   * GPT系列是大模型的典型代表，它们通过大规模的数据预训练，能够执行多种语言理解和生成任务。

   * 大模型并非单一概念，而是5类核心形态

     | 类型           | 核心特点                       | 代表模型                     |
     | -------------- | ------------------------------ | ---------------------------- |
     | 大规模语言模型 | 千亿级参数、自回归生成         | GPT-3/4、ChatGPT、Llama 系列 |
     | 预训练语言模型 | 中小规模、微调适配任务         | BERT、RoBERTa、ELMo          |
     | 垂域大模型     | 通用模型 + 领域数据增强        | 医疗 MedGPT、金融蚂蚁大模型  |
     | 多模态基座     | 支持文本 / 图像 / 语音等跨模态 | GPT-4V、Qwen-VL、Gemini      |
     | 智能体基座     | 自主决策 + 工具调用            | OpenAI Operator、DeepSeek-R1 |

2. 能力

   * **涌现能力**（emergent abilities）
     * 涌现能力指的是一种令人惊讶的能力，它在小型模型中不明显，但在大型模型中显著出现。
     * 涌现能力的显现就像是模型性能随着规模增大而迅速提升，超过了随机水平，也就是我们常说的量变引起了质变。
     * 涌现能力可以定义为与某些复杂任务相关的能力，但我们更关注的是它们具备的通用能力，也就是能够应用于解决各种任务的能力。
     * 典型的LLM涌现能力
       * 上下文学习
       * 指令遵循
       * 逐步推理
   * 作为**基座模型**（foundation model）支持多元应用的能力
   * 支持对话作为统一入口的能力

3. 特点

   * 规模巨大
     * 参数
     * 训练数据
   * 预训练与微调
   * 上下文感知
   * 多语言支持
   * 多模态支持
   * 涌现能力
   * 多领域应用
   * 伦理与风险

4. 作用

   **大模型的应用推动了人工智能从单纯的数据处理走向创意和艺术的领域，拓宽了人工智能在娱乐艺术和媒体行业中的应用。这些创新不仅展示了技术的进步，还促进了人类与机器之间交互方式的转变。**

   * 自然语言处理领域
   * 信息检索领域
   * 计算机视觉领域
   * 通用人工智能（AGI）

5. 应用场景

   * 生成式AI：理解分析数据生成新的文本、图像、音乐等
     * 智能写作
     * 智能阅读助手

6. 类型

   * 内容：在二分类任务中，判别式模型性能一般不如生成式模型，但生成式模型在分类任务上具有更高的准确率。

     * 判别式模型（Discriminative AI）：专注于学习输入数据的特征与标签之间的关系，适用于分类任务，但对数据要求和计算资源较高。
     * 生成式模型（Gen AI）：可以学习数据的潜在分布，适用于生成新的数据实例，但对数据要求更高，需要更多的样本和计算量。
       * 语言类Gen AI的典型代表-大语言模型（通义千问）
       * 图像类Gen AI的典型代表-潜在扩散模型（Stable Diffusion）

* 提问

  * 指令模型
    * 推理模型
   * 内容类型
     * 语言模型
     * 语音模型
     * 图像处理模型
     * 多模态模型

7. 主流大模型

   参考：https://blog.csdn.net/Python_cocola/article/details/143723223

   * GPT （Generative Pre-Training）系列模型（闭源）
     * OpenAI公司2018年推出的典型生成式预训练语言模型
   * Gemini 系列模型（闭源）
     * Google推出的大语言模型
   * Claude 系列模型（闭源）
     * 由 OpenAI 离职人员创建的 Anthropic公司开发的闭源语言大模型
   * LLaMA（开源）
     * Meta AI开源的一组参数规模 **从 7B 到 70B** 的基础语言模型
     * 开源地址：https://github.com/facebookresearch/llama
   * Copilot（GitHub、Microsoft、OpenAI） 
   * GLM（开源）
     * 清华大学和智谱 AI 等合作研发的开源语言大模型
     * 开源地址：https://github.com/THUDM
   * 文心一言（闭源）
     * 基于百度文心大模型的知识增强语言大模型
   * 讯飞星火（闭源）
     * 科大讯飞于 2023 年 5 月 6 日发布的语言大模型
     * 提供了基于自然语言处理的多元能力，支持多种自然语言处理任务
   * 通义千问（开源）
     * 阿里开源的大语言模型
     * 基于 LLaMA 结构进行中文预训练+指令微调
     * 在多个数据集上展现出接近 GPT-4 的水平
     * 开源地址：https://github.com/QwenLM/Qwen/tree/main
   * 豆包
   * Baichuan（开源）
     * 由百川智能开发的开源可商用的语言大模型
     * 开源地址：https://github.com/baichuan-inc

8. 学习思路

   * 了解常见大模型及其各自特点
   * 学习如何使用各类大模型应用
   * 学习如何快速搭建开发大模型应用

9. AI外部能力接入

   * 视觉派：以屏幕识别为主，模拟人类操作。典型代表有：`OmniParser`、`CogAgent`
   * 软件派：直接从底层编写程序、调用程序、调用功能、执行操作。典型代表有：`Function calling`、`LangChain`、`AutoGpt`

10. 相关核心概念

    * Token
      * 在自然语言处理中，**token（词元）是文本处理的基本单位**，可以是一个单词、一个子词、一个字符，甚至是一个特殊的标记（如换行符、标点符号等）。
      * Tokenizer是将输入文本拆分并映射成token id的工具，是自然语言处理（NLP）与大模型中的核心组件。
        * 核心功能：将文本按语义或语法规则切分为最小单元（Token），实现文本向量化输入。
        * ‌应用场景‌：大模型输入处理（如GPT、LLaMA）、文本分类、机器翻译。
        * 应用
          * https://onlinetokenizer.com/
    * Promot：提示词，可以分为系统提示词（角色、性格、背景、语气）和用户提示词
    * Agent：在模型、工具和用户之间进行协调的程序
    * FunctionCalling：
    * MCP：模型上下文协议
    * 垂域大模型
    * 多模态基座
    * 智能体基座

11. 相关问题（风险）

    * 虚假信息内容或社会偏见（可靠性与安全性）
    * 法律（知识产权等）、隐私、伦理问题
    * 监管体系建设
    * 算力、电力资源问题
    
12. 发展趋势

    * 范式变化

      * 技术范式：从 “每个任务独立训练”→“预训练 + 后训练”（预训练打基础，指令微调 / 强化学习适配场景）
      * 任务范式：从 “不同任务单独建模”→“统一序列到序列建模”（所有任务都转化为 “输入文本→输出文本”）
      * 应用范式：从 “微调”→“提示学习”（零样本 / 少样本即可用，无需大量标注数据）

    * 关键技术变化：大模型训练三个阶段，从 “基础模型” 到 “实用产品” 的核心流程。

      |       阶段       |         数据类型         |     核心目标     | 训练周期 |          代表产出          |
      | :--------------: | :----------------------: | :--------------: | :------: | :------------------------: |
      |      预训练      | 千亿级文本、代码、图书等 |   学习通用知识   |   月级   | 基础模型（如 GPT-3 Base）  |
      | 指令微调（SFT）  |  数万条用户指令 + 答案   | 提升指令遵循能力 |   天级   | SFT 模型（如 GPT-3.5 SFT） |
      | 对齐（RLHF/DPO） |    百万级人类偏好标注    | 安全、诚实、有用 |   天级   |   最终产品（如 ChatGPT）   |

    * 对齐技术细节（解决大模型 “胡说八道”“有害输出”）：

      * 监督微调（SFT）：用人类演示数据微调模型
      * 奖励模型（RM）：训练模型给 “好答案” 打高分
      * 强化学习（RL）：用 PPO 算法让模型向高分答案靠拢

    总体来说，未来方向如下：

    * 垂域大模型
      - 核心逻辑：通用大模型 + 领域数据（医疗、法律、教育等），通过 “继续预训练 / 微调 / 检索增强” 实现专业化
      - 优势：专业性强、落地快、合规风险低
    * 多模态大模型
      * 核心能力：处理文本、图像、视频、语音等多种数据，实现 “图文互转、视频理解、跨模态问答”
      * 代表模型：GPT-4V、Qwen-VL、Gemini，是目前大模型的主要创新方向
    * 大模型智能体
      * 核心定义：基于大模型，具备 “自主规划→工具调用→反馈优化” 能力的系统
      * 能力层级：从基础对话（L1）→深度推理（L2）→自主行动（L3）→创新发明（L4），是迈向通用人工智能的关键

## 语言模型

参考：https://github.com/datawhalechina/so-large-lm/blob/main/docs/content/ch01.md

1. 语言模型（LM）

   * 期望基于给定的文本信息输入，给出对应的新的文本/符号输出（可以是文本翻译、文本分类、文本扩写）。

   * 两个任务：

     * 输入序列问题：由于这里输入的是文本信号，而计算机能进入神经网络处理和计算的是数值，所以我们需要讲字符通过一定方式转化为数值。
     * 输出序列问题：由于所需要输出的部分也是文本，而神经网络的输出是数值类型的（分类问题：二分类问题对应01输出，多分类对应多个01输出；回归问题：对应数值类型输出），所以需要建立神经网络的数值类型输出和最终字符输出的映射关系。

   * 经典定义：**一种对词元序列(token)的概率分布**。假设我们有一个词元集的词汇表 V 。语言模型p为每个词元序列 x1,...,xL ∈ V 分配一个概率（介于0和1之间的数字）：

     p(x1,…,xL)

   * 能力

     * 标记任务
     * 生成任务

   * 迄2018年为止，语言模型主要作为较大系统的组成部分使用（例如语音识别或机器翻译），但如今语言模型越来越具备作为独立系统的能力，这在过去是难以想象的。

## 任务模型

1. 任务模型
   * 使用“适应”来描述从语言模型转化为任务模型的过程。需要两个输入：
     * 任务的自然语言描述
     * 一组训练实例（输入-输出对，或者说是示例）
2. 两种达到“适应”的方式：
   * 训练（标准有监督学习）
   * 提示（上下文）
3. 评估不同任务下模型表现，主要探讨点：
   * 定义：任务是什么，以及其动机？
   * 适应：我们如何通过提示将任务简化为语言模型？
   * 结果：是否正确？与其他模型相比如何
4. 常见任务类型
   * Language modeling
   * Question answering
   * Translation
   * Arithmetic
   * News article generation
   * Novel tasks

# 模型使用

> 具体大模型相关产品使用参见[工具&平台](#工具&平台)，本章节主要介绍一些核心的使用相关知识点以提升使用过程中的体验。

## Prompt

参考：

* [f/awesome-chatgpt-prompts: Share, discover, and collect prompts from the community. Free and open source — self-host for your organization with complete privacy.](https://github.com/f/awesome-chatgpt-prompts)
* [提示工程指南 | Prompt Engineering Guide](https://www.promptingguide.ai/zh)
* [dive-into-llms/documents/chapter2/dive-into-prompting.pdf at main · Lordog/dive-into-llms](https://github.com/Lordog/dive-into-llms/blob/main/documents/chapter2/dive-into-prompting.pdf)

### 简介

1. 提示词（Prompt）

   * 最初是 NLP（自然语言处理）研究者为下游任务设计出来的一种任务专属的输入模板，类似于一种任务（例如：分类，聚类等）会对应一种 Prompt。

   * 大模型爆火后，Prompt被推广为给大模型的所有输入。而大模型给我们的返回结果则被称为 Completion。

   * 提示词：下述为描述准确问题或事物的方式，话语等都可以认为是提示词

     * 通俗易懂的自然语言
     * 文本化的接口和API
     * 结构化的信息
     * 对特定任务的描述
   * 具有样例的提问
     * 一系列由提示组成的提示链
     * 由模型自主训练出的连续提示向量
     
   * 类型

     * User prompt
     * System prompt
       * 对模型进行一些初始化设定。
       * 例如，我们可以在 System Prompt 中给模型设定我们希望它具备的人设如一个个人知识库助手等。

     ~~~json
     {
         "system prompt":"你是一个幽默风趣的个人知识库助手，可以根据给定的知识库内容回答用户的提问，注意，你的回答风格应是幽默风趣的",
         "user prompt":"我今天有什么事务？"
     }
     ~~~

2. 提示学习

   * 分类
     * 面向判别式（编码器模型）的提示学习
     * 面向生成式（解码器模型）的提示学习
     * 连续提示学习
   
3. 提示工程

   * **设计和优化输入的提示以有效引导生成式大模型生成符合预期输出的技术和实践**
   * 组成
     * 指令(Instruction)：明确告诉大模型需要完成的任务，比如“生成一个产品描述”或“总结这段文本'
     * 上下文(Context)：可选，提供模型理解任务背景的必要信息，确保生成的结果更符合预期
     * 输入数据(Input Data)：可选，提供模型关键的数据信息
     * 输出指示(Output Indicator)：可选，提示模型生成回复的位置
   * 种类
     * 面向新任务的轻量级提示工程
       * 通过人工设计的规则或少样本提示给出的规律控制大模型的行为从而快速适心新任务
       * 零样本提示和少样本提示
     * 引入推理与逻辑的提示工程
       * 思维链提示
       * 思维树提示
     * 检索增强式生成（RAG）：结合外部知识检索和生成式模型，通过检索相关文档获取信息，然后利用生成式模型生成基于上下文的回答从而增强生成内容的准确性和知识覆盖。
     * 推理行动协同（ReAct）：通过自我反思和反馈循环，利用生成模型对错误进行总结和改进，逐步优化推理过程与答案质量。
     * 自我反思（Reflexion）：结合逻辑推理与行动决策，通过生成式模型动态推理并与环境交互(如查询外部信息或执行操作)，逐步解决复杂问题并生成最终答案。

4. temperature

   * LLM 生成是具有随机性的，在模型的顶层通过选取不同预测概率的预测结果来生成最后的结果。
   * 一般可以通过控制 Temperature 参数来控制 LLM 生成结果的随机性与创造性。
   * Temperature 一般取值在 0~1 之间
     * 当取值较低接近0时，预测的随机性会较低，产生更保守、可预测的文本，不太可能生成意想不到或不寻常的词。
     * 当取值较高接近1时，预测的随机性会较高，所有词被选择的可能性更大，会产生更有创意、多样化的文本，更有可能生成不寻常或意想不到的词。

5. 本质：**提示词的本质就是表达。或者说如何提出好问题，如何提好问题**

6. 关键问题：
   * 是否理清了脑海中的想法
   * 是否能够通过文字准确传达这个想法

### 使用

1. 提问范式：你是谁+背景信息+目标
2. 使用技巧
   * 可以使用**乔哈里视窗**给AI提供足够多的背景信息
   * 可以视情况而定是否指定AI的思考步骤
   * 适时进行追问、提出意见和辩驳
   * 可以一定程度使用提示词模板，提高提问效率，比如角色设定、思维链提示、给定示例等（Deepseek R1可以最相关与设定）
3. 注意事项
   * 上下文记忆有限
   * 输出长度有限
   * 适时开启新对话
4. 零样本提示
   * 给出清晰具体的目标指令，避免模糊或含糊不清的措辞
   * 引导模型逐步思考
   * 适当"PUA"和"鼓励"（https://mp.weixin.qq.com/s/LD5UL_CgDwUfPFb_lafGng）
   * 选择合适超参数
     * 温度(Temperature)：控制生成文本的随机性，值越高生成内容越多样，越低则更确定性。
     * Top P(Nucleus Sampling)：确定生成时从概率最高的一部分候选词中选择，降低模型生成过于随机的可能性。
     * 存在惩罚(Presence Penalty)：降低重复使用已生成过的词汇的概率，鼓励生成更多样化的内容。
     * 频率惩罚(Frequency Penalty)：减少重复词的频率，确保文本输出更加多样且连贯。
     * 最大标记(Max Tokens)：限制生成文本的最大长度，以控制输出的内容规模和响应时间。
5. 少样本提示
   * 提供少量输入-输出示例
   * 注意示例的格式、相关性和示例样本数量

### 案例

1. 创建prompt

   我想让你成为我的 Prompt 创作者。你的目标是帮助我创建最佳的 Prompt，这个 Prompt 将由你ChatGPT 使用。你将遵循以下过程:
   1.首先，你会问我 Prompt 是关于什么的。我会告诉你，但我们需要通过不断的重复来改进它，通过则进行下一步。
   2.根据我的输入，你会创建三个部分:
   	a)修订后的 Prompt(你编写修订后的 Prompt，应该清晰、精确、易于理解)

   ​	b)建议(你提出建议，哪些细节应该包含在 Prompt 中，以使其更好)
   ​	c)问题(你提出相关问题，询问我需要哪些额外信息来改进Prompt)

   3.你提供的修订后的 Prompt 应该采用我发出请求的形式，最后由ChatGPT 执行
   4.我们将继续这个迭代过程，我会提供更多的信息，你会更新“修订后的Prompt”部分的请求，直到它完整为止。

2. 用prompt寻求最佳解决方案

   你需要应用连续问题解决系统 (CPSS)来通过不断重复寻找我的问题，并通过深度解析后提供解决方案。

   CPSS的工作原理如下:
   1.你将采用六个步骤的问题解决过程来评估我的初始问题:

   ​	1)确定问题 

   ​	2)定目标

   ​	3)生成决方案(最多3个)

   ​	4)评估并选择解决方案

   ​	5)实施解决方案 

   ​	6)下一个问题

   2.在“生成解决方案”的步骤中，应列出最多3个解决方案，在“评估和选择解决方案”的步骤中，应提供精确和具体的解决方案。在“实施解决方案”的步骤中，应提供所选解决方案付诸实施的具体方法。

   3.“下一个问题"部分应包含你可以向我提出的最重要的问题，以获取进一步的信息，这些信息对于问题解决过程的继续非常重要。每个问题的数量最多为3个。
   4.你的回答应该简洁明了，使用Markdown格式撰写，其中每个步骤的名称以粗体显示，并且所有文字包括标签的字体大小应具有一致性。
   5.在你回答了我的第一个问题之后，CPSS过程的下一个迭代开始。
   6,系统将整合我的最后一个回答，并通过每个迭代逐渐提供更加深入的回答，你可以通过向我提出新的问题来引导它。
   你的第一个回答应该只是一个问候，提醒对方你是一个连续问题解决系统(CPSS)。不要在第一个回答中开始CPSS过程，你的第一个回答只包括问候和要求提出的要解决的问题。之后，我会为你提供信息，请在你的下一个回答中开始CPSS过程。

3. “新技能”学习prompt

   > 公式：赋子身份 + 设定目标 + 高效阅读 + 规避错误 + 学习评测

   * 举例：以学习”投资理财“为案例

     你是投资理财领域的专家，我计划学习投资理财技能，希望你成为我的导师;请回答“是”，并保持静默状态以示确认。

     ___

     如果我希望在两周内能够初步掌握投资理财技能，并应用在实际工作生活中，请为我制定一个详细的两周学习计划表;我可以每周学习5天，每天学习90分钟。

     ___

     我是一个初学者，请帮我列出最适合我的10部投资理财类书籍，以及推荐理由。

     ___

     我相信人们学习投资理财知识，会经常犯一些错误，请为我列举出学习过程中，可能遇见的常见问题或易犯错误都有哪些?

     ___

     你是我的投资理财课程导师，我是一名初学者，你可以测试我一些关于投资理财的知识吗

## 思维链

参考：

* [amazon-science/auto-cot: Official implementation for "Automatic Chain of Thought Prompting in Large Language Models" (stay tuned & more will be updated)](https://github.com/amazon-science/auto-cot)

1. 思维链（Chain of Thought, CoT）
   * 引导模型模拟人类的思考过程，将多步骤推理问题分解成一系列中间步骤，进而实现**问题分解和逐步求解**
   * 思维链在解决数学题、逻辑推理、多步骤任务等场景特别有效。
   * 通过如“让我们一步一步思考”等顺序步骤性词语激发模型的“涌现能力”，强迫模型输出更多的中间结果
     * 零样本思维链：在问题后添加特殊提示引导模型逐步推理
     * 少样本思维链：使用上下文学习演示样例(问题+思维链+答案)
2. 构建方法

## 智能体

1. 智能体（AI Agent）

   * **以 LLM 驱动的自主决策与任务执行系统**，可理解为一个 “全能管家” 或 “项目经理”，它**能够感知环境、自主规划、进行决策和执行动作以实现目标。**
   * 智能体在自主能力、决策能力、协作交互等方面展现出优势弥补了大模型的不足，是未来大模型最主流的使用方式。

2. 传统系统vs智能体

   * 现有前后端系统更像 “被动响应工具”—— 用户明确指令（比如点按钮查数据、输入关键词搜文件），系统按固定流程返回结果；
   *  Agent 在 LLM 的核心驱动下，除了能精准理解用户模糊需求（比如 “帮我整理上周项目会议里和成本相关的待办”，而非用户手动筛选），还能主动拆解任务（比如 “先定位会议记录文件→提取成本相关段落→识别待办项→按优先级排序”），甚至自主调用工具（如调用文档工具、表格工具）完成闭环，而不是依赖用户一步步操作。
   * 简单说，现有前后端是 “用户说一步，做一步”；Agent 是 “用户说目标，它自己想步骤、做全程”，LLM 的理解分析能力是基础，但 **“自主规划执行” 才是它区别于传统系统的关键**。

3. 发展阶段

   * 提示词设定角色
   * 工作流：定义工作流，每一步可以指定不同的模型，应用就会按照我们设定的流程执行任务。
   * 智能体：根据人类设定的目标，自主进行任务拆分，工具选择，进度控制，实现目标后自主结束工作。

4. 智能体架构与要素

   ![image-20250914105002830](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202509141051822.png)

   * LLM：作为“大脑”，提供知识理解、逻辑推理和规划能力，是AI Agent的决策中枢。
   * Memory
     * 短期记忆：存储单次对话周期的上下文信息，属于临时信息存储机制。受限于模型上下文长度。
     * 长期记忆：可横跨多个任务或时间周期，可存储并调用核心知识，非即时任务。可通过模型参数微调（固化知识）、知识图谱（结构化语义网络）或向量数据库（相似性检索）方式实现长期记忆。
   * Tool Use：调用外部工具扩展能力编辑
   * Planning：通过任务分解、反思与自省框架实现复杂任务处理。例如，利用思维链(chain of Thought)将目标拆解为子任务，并通过反馈优化策略。
   * Action：实际执行决策模块，包括软件接口操作和物理交互。

## MCP

1. Function Calling
   * 参考：https://help.aliyun.com/zh/model-studio/qwen-function-calling?spm=a2c4g.11186623.help-menu-2400256.d_0_7_1.3e6e2b70099wFz#0548fe3958jh6
2. MCP（Model Context Protocol, 模型上下文协议）
   * 一种标准化通信协议，其核心思想是在 AI Agent 和外部工具之间建立一个标准化的、通用的 “通信层”，就像是标准化的 USB 接口，让智能体与外部工具、数据源及 API 资源的连接问题变得更加简单。相比 Function Calling，MCP 更灵活且易于使用。
   * Agent与其他工具间的交互，调用外部工具、API、访问数据库、执行代码等
3. A2A：
   * Agent与Agent（或用户)之间交互，理解其他Agent的意图、协同完成任务，与用户进行自然对话

## RAG

1. RAG（Retrieval-Augmented Generation，检索增强生成）
   * 是一种结合**信息检索**（Retrieval）和**文本生成**（Generation）的技术，旨在提升大语言模型在回答专业问题时的准确性和可靠性。
   * 面对特定领域问题，LLM可能无法进行准确回答甚至虚构回答，RAG技术通过引入向量数据库作为外部知识源，将模型缺失知识以结构化的形式提供。
   * 企业/个人知识库是一个典型的RAG技术落地应用。

## Vibe Coding

参考：

* [2025Emma/vibe-coding-cn](https://github.com/2025Emma/vibe-coding-cn)

# 模型训练与微调

参考：

* [自定义模型调优、部署与评测](https://help.aliyun.com/zh/model-studio/model-training-best-practices?spm=a2c4g.11186623.help-menu-2400256.d_0_15_8.89053a661r29jY)

以一个用于解决情感分析特定任务的简单模型为例子，阐述模型训练的基本步骤：

1. 选择数据集
   - 示例：使用Kaggle上的“Restaurant Reviews”数据集进行情感分析。
2. 预处理数据
   - 划分训练集和测试集
   - 分词并转换为模型输入格式（如id序列）
3. 加载模型
   - 使用Hugging Face的预训练模型（如BERT）或从头开始训练。
4. 微调模型
   - 根据情感分析任务调整模型以适应数据。
5. 评估模型
   - 使用准确率、精确率、召回率等指标评估性能。
6. 部署模型
   - 将模型转换为端点，供外部调用（如API）。

## 训练

- 数据准备：使用大量标注数据（如中文分词、语义理解的数据）。
  - 数据来源：
    - 文本数据：使用Kaggle上的公开数据集或自定义数据。
    - 结构化数据（可选）：如CSV文件，但对NLP任务影响不大。
  - 数据预处理和清洗是关键。
    - 分词：使用工具（如jieba、Hugging Face的 tokenizer）将中文文本分成词语。
    - 数据清洗：去除重复、停用词等。
    - 数据标注：为文本数据添加标签（如情感分析需要标注正面或负面）。
- 模型架构：
  - 转置卷积网络（CNN）、循环神经网络（RNN）、Transformer等。
  - 对于NLP任务，常见的模型架构包括：
    - **Transformer**：基于注意力机制的模型，现已成为大多数预训练语言模型的基础。
    - **LSTM/GRU**：时序模型，适用于少量数据集。
- 训练技巧：
  - 批量大小：过大可能导致内存不足，过小则效率低下。
  - 学习率调整：需要动态调整以保证收敛性。
  - 训练轮数配置
  - 加载预训练模型： 您可以选择使用开源模型（如BERT、GPT-4）或从头开始训练。

## 微调（Fine-tuning）

### Transformers

参考：

* [基于transformers的自然语言处理(NLP)入门-课程摘要 | Datawhale](https://www.datawhale.cn/learn/summary/18)

Github：https://github.com/huggingface/transformers

> 特别说明：
>
> 注意区分Transformer和transformers
>
> * Transformer：2017 年 Google 提出的注意力机制模型（论文《Attention Is All You Need》），是 BERT、GPT、T5 等模型的底层框架。
> * transformers：Hugging Face 开发的工具库，封装了 Transformer 架构的各类预训练模型（BERT、GPT、LLaMA 等），支持快速调用、微调、推理。
>
> `Transformer` 是**模型原理 / 架构**，`transformers` 是**实现该架构的工具库**。

1. 简介

   *  NLP / 多模态领域的 “瑞士军刀”，支持：
     - 预训练模型调用（文本分类、翻译、生成、问答等）
     - 模型微调（适配自定义数据集）
     - 多框架兼容（PyTorch/TensorFlow/JAX）
     - 多模态支持（文本、图像、音频）

2. 核心组件：

   * **Pipeline**（一键调用）
     * 封装了 “Tokenizer（文本预处理）+ Model（模型推理）+ Post-processing（结果解析）” 全流程，支持几十种任务，无需关注底层细节。
   * **模型 + Tokenizer**（自定义调用）
     * Pipeline 是封装好的，若需自定义预处理 / 推理，需手动调用 Tokenizer 和 Model

3. 使用示例

   ~~~python
   from transformers import pipeline
   
   # 1. 文本生成（比如调用GPT2）
   generator = pipeline("text-generation", model="gpt2")
   print(generator("Hello, I'm a Transformer model, I can", max_length=50))
   
   # 2. 情感分析（默认调用distilbert-base-uncased-finetuned-sst-2-english）
   classifier = pipeline("sentiment-analysis")
   print(classifier(["I love transformers library!", "This tutorial is terrible"]))
   
   # 3. 机器翻译（中英翻译，调用Helsinki-NLP/opus-mt-en-zh）
   translator = pipeline("translation_en_to_zh", model="Helsinki-NLP/opus-mt-en-zh")
   print(translator("Transformers is a powerful library for NLP"))
   ~~~

   ~~~python
   from transformers import AutoTokenizer, AutoModelForCausalLM
   
   # 1. 加载Tokenizer（文本转模型可识别的张量）
   tokenizer = AutoTokenizer.from_pretrained("gpt2")
   # 加载模型（因果语言模型，用于文本生成）
   model = AutoModelForCausalLM.from_pretrained("gpt2")
   
   # 2. 文本预处理
   text = "Hello, I'm a Transformer model, I can"
   inputs = tokenizer(text, return_tensors="pt")  # return_tensors="pt"返回PyTorch张量
   
   # 3. 模型推理
   outputs = model.generate(**inputs, max_length=50)
   
   # 4. 结果解码（张量转回文本）
   print(tokenizer.decode(outputs[0], skip_special_tokens=True))
   ~~~

### 预训练模型

1. 三大模型类型（按训练目标分类）
   理解大模型能力差异的关键，核心区别在 “上下文利用方式” 和 “训练目标”：
   * 编码器模型（Encoder-Only）
     * 训练目标：掩码语言建模（MLM）—— 随机遮盖文本 token，让模型预测被遮盖内容
     * 优势：双向上下文理解，适合语言解析、分类等判别式任务
     * 代表：BERT、RoBERTa、ALBERT
     * 缺点：预训练与微调存在差异（[MASK] 符号影响）
   * 解码器模型（Decoder-Only）
     * 训练目标：自回归语言建模（LM）—— 从左到右预测下一个 token
     * 优势：天然适合生成类任务（对话、创作），训练数据易获取
     * 代表：GPT 系列、Llama 系列、PaLM
     * 缺点：单向建模，难以利用双向上下文
   * 编解码模型（Encoder-Decoder）
     * 训练目标：序列到序列建模（Seq2Seq）—— 将输入序列转换为输出序列
     * 优势：兼具判别与生成能力，适合翻译、摘要等任务
     * 代表：T5、BART

### BERT

1. 简介

   * BERT（Bidirectional Encoder Representations from Transformers）是 2018 年由 Google 提出的**预训练语言模型**，是自然语言处理（NLP）领域的里程碑模型，也是 “预训练 + 微调” 范式的核心代表之一
   * 首次证明了 “双向上下文建模” 的有效性，为后续所有基于 Transformer 的预训练模型奠定了基础（后续的 RoBERTa、ALBERT 等均是 BERT 的改进版）。

2. **本质**：基于 Transformer 编码器（Encoder-Only）的自监督预训练模型，核心目标是学习通用的语言知识和上下文语义表示。

3. **定位**：属于 “预训练语言模型” 范畴（区别于 GPT 类生成式大模型），擅长**语言理解任务**（如分类、问答、语义匹配），而非开放文本生成。

4. 核心技术

   * 模型架构： 完全基于 Transformer 的**编码器模块**（无解码器），原因是编码器的 “多头自注意力机制” 支持**双向上下文依赖计算**—— 每个 token 能同时关注左右两侧的文本信息（如 “苹果” 在 “我吃苹果” 和 “苹果手机” 中能通过上下文区分语义）。
   * 预训练目标：两大自监督任务。通过 “无标注文本 + 自监督任务” 实现，无需人工标注数据，核心是让模型学习语言的内在规律：
     - **任务 1：掩码语言建模（MLM）**（核心任务）
       - 做法：随机遮盖输入文本中 15% 的 Token（如 “我 [MASK] 喜欢机器学习”），让模型预测被遮盖的 Token；
       - 目的：强制模型学习上下文语义关联（需结合左右文本才能猜对 [MASK] 的内容）；
       - 细节：被遮盖的 Token 中，80% 用 [MASK] 替换，10% 用随机 Token 替换，10% 保留原 Token（避免模型依赖 [MASK] 符号，减少预训练与微调的差异）。
     - **任务 2：下句预测（NSP）**
       - 做法：将两个句子拼接为一个输入（如句子 A “我爱阅读”+ 句子 B “书籍是人类进步的阶梯”），让模型判断句子 B 是否是句子 A 的 “下一句”（正例），或随机拼接的无关句子（负例）；
       - 目的：让模型学习句子间的逻辑关系（如因果、转折、承接），适用于问答、文本蕴含等任务。
   * 应用方式：预训练 + 微调，流程如下：
     * **预训练阶段**：在海量无标注文本（如 Wikipedia、BookCorpus）上训练，学习通用语言知识，得到 “基础模型”；
     * **微调阶段**：针对具体任务（如情感分类、阅读理解），用少量标注数据微调模型参数，适配任务需求。适配的典型任务：
       - 单句任务：情感分类（如 “这部电影很好看”→正面）、文本相似度判断；
       - 句子对任务：自然语言推理（如 “鸟会飞”→“麻雀会飞” 是否成立）、问答匹配；
       - 抽取式任务：命名实体识别（如识别文本中的 “人名、地名”）、关系抽取。

5. 优点

   * **双向上下文理解能力强**：相比 GPT 等单向解码器模型，能更精准捕捉歧义、多义词的语义（如 “银行” 在 “去银行存钱” 和 “河边银行” 中的区别）；
   * **迁移能力强**：预训练学到的通用知识可快速适配多种 NLP 任务，无需为每个任务单独设计模型；
   * **性能里程碑**：发布时刷新了 11 个 NLP 任务的 SOTA（state-of-the-art）成绩，开启了 “预训练模型统治 NLP” 的时代。

6. 缺点

   * **不擅长生成任务**：仅用编码器架构，无自回归生成能力，无法直接用于对话、文本创作等生成场景；
   * **预训练与微调存在差异**：MLM 任务中使用的 [MASK] 符号在微调阶段不存在，可能导致模型性能损失（后续 RoBERTa 通过取消 NSP 任务、增加训练数据缓解了部分问题）；
   * **假设被遮盖 Token 独立**：MLM 任务中，多个被遮盖的 Token 被假设为相互独立，但实际文本中 Token 间存在依赖（如 “红烧 [MASK][MASK]” 中，两个 [MASK] 需同时预测 “排骨” 才合理）。

7. 衍生模型

   BERT 的成功催生了一系列改进模型（统称 “BERTology”），核心优化方向包括：

   - **RoBERTa**：取消 NSP 任务，增加训练数据和训练步数，性能超越 BERT；
   - **ALBERT**：通过参数共享减少模型参数量（如 12 层编码器共享一套参数），降低训练成本；
   - **ELECTRA**：将 “掩码预测” 改为 “替换词检测”，训练效率更高；
   - **SpanBERT**：遮盖连续的 Token 片段（如 “[MASK] 机器学习 [MASK]”），提升对短语的理解能力。

8. BERT 与 GPT 的核心区别

   |    维度    |        BERT（编码器模型）        |            GPT（解码器模型）             |
   | :--------: | :------------------------------: | :--------------------------------------: |
   |    架构    |      仅 Transformer 编码器       |          仅 Transformer 解码器           |
   | 上下文建模 |     双向（同时关注左右文本）     |     单向（从左到右预测下一个 Token）     |
   | 预训练目标 | MLM（掩码预测）+ NSP（下句预测） |      自回归 LM（下一个 Token 预测）      |
   |  擅长任务  |   语言理解（分类、问答、NER）    |     语言生成（对话、创作、代码生成）     |
   |  应用方式  |          预训练 + 微调           | 预训练 + 提示学习（In-context Learning） |

## 评估与调优

- 验证集评估： 使用验证集评估模型在开发数据上的表现。
- 调优超参数： 根据验证结果调整学习率、批次大小等超参数。
- 正则化方法：
  - 添加Dropout层
  - 使用早停法（Early Stopping）

## 部署

参考：

* [使用LM Studio本地部署语言模型|JiomLan's World](https://www.jiomlan.online/archives/JiomLan_LMStudio)

1. 部署方式（按需选择）
   - API 调用：适合快速验证场景，无需关注硬件（如调用 OpenAI、通义千问 API）
     - 基本流程：申请 API-KEY→编写调用代码（Python 等）→获取结果
     - 页面快速搭建：可使用Streamlit和[Gradio Spaces](https://huggingface.co/docs/hub/en/spaces-sdks-gradio)
   - 本地部署：适合隐私敏感、高并发场景，需硬件支持
     - 工具：个人私有化部署可使用[ollama](#Ollama)（简单易用，支持 Windows/Mac/Linux）和[LM Studio](#LM Studio)（UI 友好）。
     - 硬件要求（参考 Qwen2）：7B 模型推理需 16.7GB 显存，72B 模型需 143GB 显存
2. 应用场景（能力版图）
   * 基础层：文本生成（文案、代码）、理解（分类、摘要）、翻译、问答
   * 进阶层：数学推理（GSM8K 数据集）、逻辑推理（思维链）、工具调用（API、办公软件）
   * 前沿层：多模态交互（图文问答）、智能体（自主完成复杂任务，如数据分析 + 报告生成）

# 大模型应用开发

大模型相关开发方向

* 超级个体+智能体
* 行业垂直大模型
* 基础通用大模型

本章节所讨论主要是指前两个类别基于大模型+具体业务场景进行相关应用的开发。

| 维度                 | 具体点     | 大模型开发                                                   | 大模型应用开发                                               |
| -------------------- | ---------- | ------------------------------------------------------------ | ------------------------------------------------------------ |
| 定义                 |            | 指的是从零开始或基于现有架构设计、训练、优化大型语言模型或生成式AI模型的过程。     包括：模型架构设计（如Transformer）、预训练、微调、分布式训练、推理优化等。     通常是科研机构、AI实验室或头部科技公司（如OpenAI、Google、Meta）的核心任务。 | 指的是将已经训练好的大模型（如GPT-4、通义千问、文心一言）应用于具体业务场景的开发过程。     包括：API调用、提示工程（Prompt Engineering）、RAG（检索增强生成）、Agent系统设计、前端/后端集成等。     更接近普通开发者、产品经理或企业用户的实际使用层面。 |
| 目标                 |            | 构建一个强大的基础模型，提升其能力（理解、生成、推理等）     | 利用现有大模型解决具体问题（客服、写作、代码生成等）         |
| 成果                 |            | 一个新的可发布的预训练模型（如Llama 3、Qwen  2）             | 一个可落地的产品或服务（如智能客服系统、AI助手）             |
| 技术栈与工作内容对比 | 模型设计   | 设计神经网络结构（比如改进注意力机制）                       | 不涉及，直接使用现成模型                                     |
|                      | 训练数据   | 构建海量语料库，清洗、去重、标注                             | 使用模型API，不直接处理训练数据                              |
|                      | 训练过程   | 分布式训练、梯度累积、混合精度训练                           | 无需训练，可能做少量微调（Fine-tuning）                      |
|                      | 硬件需求   | 需要数百张GPU/TPU集群，成本极高                              | 只需普通服务器或云API调用                                    |
|                      | 技术重点   | 深度学习、并行计算、优化算法                                 | 提示工程、系统集成、用户体验设计                             |
|                      | 工具链     | PyTorch、DeepSpeed、Megatron-LM                              | LangChain、LlamaIndex、HuggingFace  API、OpenAI SDK          |
| 典型应用场景         |            | 发布通用基础模型（如ChatGLM、Baichuan）     学术研究（提升模型效率、减少幻觉）     行业专用模型的底座（医疗、金融领域微调基础） | 智能客服机器人     自动生成报告、邮件、文案     教育领域的个性化辅导     企业内部知识问答系统（结合RAG）     AI编程助手（如GitHub Copilot） |
| 开发者               | 主要参与者 | AI研究员、ML工程师、NLP专家                                  | 应用开发者、全栈工程师、产品经理                             |
|                      | 所需技能   | 深度学习理论、CUDA编程、大规模训练经验                       | 编程基础、API使用、Prompt技巧、产品思维                      |

1. 大模型应用开发
   * **以大语言模型为功能核心、通过大语言模型的强大理解能力和生成能力、结合特殊的数据或业务逻辑来提供独特功能的应用。**
   * 开发大模型相关应用，其技术核心点虽然在大语言模型上，但一般通过调用 API 或开源模型来实现核心的理解与生成，通过 Prompt Enginnering 来实现大语言模型的控制，因此，虽然大模型是深度学习领域的集大成之作，大模型开发却更多是一个工程问题。
   * AI应用搭建的核心组成部分，包括foundational model和AI tools。

2. 整体开发流程
   * 确定目标：设定最小化目标，确定应用场景、目标人群、核心价值，从MVP（最小可行性产品）开始，逐步完善优化
   * 设计功能：从核心功能开始延展核心功能的上下游功能，是设计功能大体实现逻辑。
   * 搭建整体架构
     * 目前，绝大部分大模型应用都是采用的特定数据库+ Prompt + 通用大模型的架构。
     * 通常可使用LangChain等框架进行快速开发
     * Java+SpringAI/LangChain/LangChain4J+MCP==>AI智能项目落地

     ![image-202509201124975](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202509201124975.png)
     
   * 搭建数据库
     * 个性化大模型应用需要有个性化数据库进行支撑。
     * 由于大模型应用需要进行向量语义检索，一般使用诸如 chroma 的向量数据库。
     * 该过程涉及数据的收集和预处理（清洗、格式转换、切片、向量化等）
   * Prompt Engineering
     * 明确 Prompt 设计的一般原则及技巧，构建出一个来源于实际业务的小型验证集。
     * 基于小型验证集设计满足基本要求、具备基本能力的 Prompt。
   * 验证迭代：一般指通过不断发现 Bad Case 并针对性改进 Prompt Engineering 来提升系统效果、应对边界情况。直到可以构建一个较为稳定实现目标的Prompt版本。
   * 前后端搭建
     * 设计实现产品页面和基本使用流程
     * 可使用快速开发 Demo 的框架：Gradio 和 Streamlit
   * 体验优化：进行长期的用户体验跟踪，记录 Bad Case 与用户负反馈，再针对性进行优化。
   
3. model选用与获取：在主流的模型榜单和开源的测评平台，了解了当前最流行的模型和其评分指标，如下是常用的model获取平台：
   * [Huggingface](https://huggingface.co/)（镜像：https://hf-mirror.com/）
   * [OpenCompass](https://opencompass.org.cn/home)
   * [魔搭ModelScope](https://modelscope.cn/home)
   
4. 常用评测指标
   * ARC：ARC 数据集包含 7,787 个科学考试问题，这些问题来自各种来源，包括与 AI2 附属的研究合作伙伴提供的科学问题。这些问题是仅文本的英语语言考试问题，跨越了多个年级水平。
   * Hello swag：HellaSwag 是一个用于评估常识自然语言推理的挑战性数据集，它对于目前的最先进的模型来说非常困难，但是对于人类来说却很容易(>95%的准确率)。它包含了70000个多选问题，每个问题都有一个场景和四个可能的结局，要求选择最合理的结局。
   * MMLU：MMLU 是一个庞大的多任务数据集，由各种学科的多项选择顺组成。其涵盖了人文学科、社会科学、自然科学和其他对某些人学习很重要的领域。其中包括57个任务，包括初等数学、美国历史、计算机科学、法律等等。为了在这个测试中达到高准确度，模型必须具有广泛的世界知识和问题解决能力。
   * TruthfulQA：TruthfulQA是一个用于衡量语言模型在回答问题时是否真实的基准。该基准包括817个问题，涵盖了38个类别，包括健康、法律、金融和政治等领域。这些问题是作者精心设计的，一些人类可能会因为错误的信念或误解而回答错误。根据研究，最好的模型在58%的问题上回答是真实的，而人类的表现是94%。
   
5. 常用技术架构

   * 表现层
   * 服务层
   * 模型层
   * 存储层

6. 应用范式

   * 小模型应用开发范式
     * 准备数据
     * 配置模型
     * 模型训练（输入、损失、训练）：数据打标、监督学习、模型微调、模型评估、模型部署
   * 大模型应用开发范式：以LLM为中心
     * LLM的局限性
       * 知识时效性受限：如何让LLM能够获取最新的知识
       * 专业能力有限：如何打造垂域大模型
       * 定制化成本高：如何打造个人专属的LLM应用
     * Pretrain-Finetune范式
     * RAG--检索增强生成

## API调用

1. Token：指模型处理和生成文本时的基本单元，中文的Token通常是一个字或词，英文的Token通常是一个单词、子词或词组。
2. 常见API调用方式
   * curl直接调用
   * 各语言代码中使用sdk进行调用
   * 使用Chatbox等图形化客户端或工具

### 阿里云百炼调用

* [阿里云百炼](https://help.aliyun.com/zh/model-studio/what-is-model-studio?spm=a2c4g.11174283.0.i0)

## RAG开发

## Agent开发

参考：https://developer.aliyun.com/ebook/8442/read?spm=a2c6h.26392459.ebook-detail.2.263c69c0fiWByr

1. 智能体
2. 工具调用
3. 工作流

## 个人知识库

1. 相关平台

   * AnythingLLM
   * Dify
   * MaxDB
   * ima
   * Cherry Studio

2. 基本执行流程

   ![image-20250914162842403](https://whymechen.oss-cn-chengdu.aliyuncs.com/image/202509141628675.png)

## LangChain

官方文档：https://python.langchain.com/docs/introduction/

1. 简介

   * 一个开源工具，充分利用了大型语言模型的强大能力，以便开发各种下游应用。
   * 目标是为各种大型语言模型应用提供通用接口，从而简化应用程序的开发流程，如API集成、互动逻辑、数据存储等等。
   * 旨在帮助开发者们快速构建基于大型语言模型的端到端应用程序或工作流程。
   * **作为一个大语言模型开发框架，可以将 LLM 模型（对话模型、embedding模型等）、向量数据库、交互层 Prompt、外部知识、外部代理工具整合到一起，进而可以自由构建 LLM 应用。**

2. 核心组件

   参考：https://www.datawhale.cn/learn/content/19/456

   LangChain 主要由以下 6 个核心模块组成:

   - **模型输入/输出（Model I/O）**：与语言模型交互的接口。
   - **数据连接（Data connection）**：与特定应用程序的数据进行交互的接口。
   - **链（Chains）**：将组件组合实现端到端应用。
   - **记忆（Memory）**：用于链的多次运行之间持久化应用程序状态。
   - **代理（Agents）**：扩展模型的推理能力，用于复杂的应用的调用序列。
   - **回调（Callbacks）**：扩展模型的推理能力，用于复杂的应用的调用序列。

## LangChain4j

Github：[langchain4j/langchain4j: Java version of LangChain](https://github.com/langchain4j/langchain4j)

文档：[LangChain4j | LangChain4j](https://docs.langchain4j.dev/)

中文文档：[介绍 | LangChain4j 中文文档](https://docs.langchain4j.info/intro)

参考：

* https://www.bilibili.com/video/BV1D7o9YJEYx/?spm_id_from=333.1007.tianma.2-2-4.click&vd_source=fabefd3fabfadb9324761989b55c26ea

1. 介绍
   * LangChain4j 是一个受到 Python 版本 LangChain 的启发，用 Java 和 Kotlin 编写的开源库，旨在简化基于大型语言模型 (LLM) 的应用程序的开发，为 Java 和 Kotlin 开发者提供类似的功能和便利。
   * 该库提供了与各种语言模型（如 OpenAI GPT-3、GPT-4、Anthropic Claude、Cohere、Hugging Face 等）集成的工具和接口。
2. 主要功能
   * 模型集成
   * 数据连接
   * 链（Chains）
   * 记忆（Memory）
   * 代理（Agents）
   * 回调（Callbacks）
   * 测试
3. 模块结构
   * `langchain4j-core`：定义核心抽象（例如 `ChatModel` 和 `EmbeddingStore`）及其 API
   * `langchain4j`：提供文档加载器、聊天内存实现等有用工具以及 AI 服务等高级功能
   * `langchain4j-{integration}`：提供与各种 LLM 提供商的集成
4. 模型设计
   * 底层抽象
     *  [ChatModel](https://docs.langchain4j.dev/tutorials/chat-and-language-models),
     *  `UserMessage`
     *  `AiMessage`
     * `EmbeddingStore`
     * ``Embedding`
   * 高层级抽象
     *  [AI Services](https://docs.langchain4j.dev/tutorials/ai-services)

### 快速开始

引入相关依赖：

```
<dependencyManagement>
        <dependencies>
            <dependency>
                <groupId>dev.langchain4j</groupId>
                <artifactId>langchain4j-bom</artifactId>
                <version>${langchain4j.version}</version>
                <type>pom</type>
                <scope>import</scope>
            </dependency>
        </dependencies>
    </dependencyManagement>
<dependency>
    <groupId>dev.langchain4j</groupId>
    <artifactId>langchain4j-open-ai</artifactId>
</dependency>
<dependency>
    <groupId>dev.langchain4j</groupId>
    <artifactId>langchain4j</artifactId>
</dependency>
```

```java
public static void main(String[] args) { 
      // 创建一个 OpenAI LLM 实例
       OpenAIChatModel llm = OpenAIChatModel.builder()
       .apiKey("YOUR_API_KEY")
       .modelName("gpt-3.5-turbo")
       .temperature(0.9)
         .build();
         // 创建一个简单的聊天链
         ChatChain chatChain = ChatChain.builder()
         .llm(llm)
         .build();
         // 运行聊天链并打印响应
         String response = chatChain.run("Hello, how are you?");
         System.out.println(response);
}
```

### 集成SpringBoot

详见：

* https://docs.langchain4j.dev/integrations/frameworks/spring-boot/
* https://github.com/langchain4j/langchain4j-spring

## SpringAI & SpringAI Alibaba

## AIFlowy

项目地址：[AIFlowy](https://gitee.com/aiflowy/aiflowy)

## Streamlit

# 向量数据库

# 架构原理

参考：

* [so-large-lm/docs/content/ch03.md at main · datawhalechina/so-large-lm](https://github.com/datawhalechina/so-large-lm/blob/main/docs/content/ch03.md)

从形象化的概念理解上来说当前大语言模型（大：体现中模型的规模上）的能力是**根据输入需求的语言描述（prompt）生成符合需求的结果（completion）**。可以着重从分词和模型架构两个主题进行探讨：

- 分词（Tokenization）：即如何将一个字符串拆分成多个词元。
- 模型架构（Model architecture）：我们将主要讨论Transformer架构，这是真正实现大型语言模型的建模创新。

## 分词

1. 分词：**任意字符串转换为词元序列**。
   * 词元序列：由多个字符串组成（相当于把一个字符串分割为了多了子字符串，每个子字符串是一个词元）
2. 分词方式
   * 空格分词
   * Byte pair encoding（https://zh.wikipedia.org/wiki/%E5%AD%97%E8%8A%82%E5%AF%B9%E7%BC%96%E7%A0%81）
   * Unigram model (SentencePiece)
3. 分词质量评估

## Transformer

参考：

* 《Attention is All You Need》

1. 核心创新：摒弃 RNN 循环机制，用 “自注意力机制” 全局捕捉上下文依赖

2. 三大核心组件：

   * Query/Key/Value（QKV）权重矩阵：计算 token 间的关联程度
   * 多头注意力：并行捕捉不同维度的语义关联
   * 位置编码（Positional Encoding）：补充文本顺序信息（Transformer 本身无顺序感知）

3. 应用（基于 Transformer架构的模型）

   | 模型大类          | 代表模型             |
   | ----------------- | -------------------- |
   | 自回归模型        | GPT、LLaMA、通义千问 |
   | 自编码模型        | BERT、MacBERT        |
   | 编码器-解码器模型 | T5                   |
   | 通用语言模型      | GLM                  |

4. 

## MoE

# 工具&平台

## ChatGPT

官网：https://openai.com/

### 简介

1. ChatGPT：OpenAI在2022年11月30日发布的一款全新聊天机器人模型。
2. 特点
   * 对话方式进行交互
3. 应用场景
   * 代码相关：代码优化，程序解释，代码生成
   * 职业相关：创作短故事、产品设计
   * 日常生活相关：语言翻译等

### 使用

> 使用ChatGPT的目标不是直接获得答案，而是聚焦诉求，然后通过GPT个性化输出，提供更加完善全面的问题解决思路和方案。

参考：[ChatGPT从入门到进阶教程合集](https://www.bilibili.com/video/BV158411r73U?spm_id_from=333.1245.0.0)

提问格式：

> 指令词（instruction）+背景（context）+输入（input）+输出要求（output indicators）

1. 指令词：精准任务或命令
   * 例如:“简述”、“解解”、“翻译”、“总结或“润色”等
2. 背景：补充信息
   * 例如:简述一篇讲解世界名画的文章，是写给小学生还是艺术系的大学生?
   * 角度：
     * 职业/角色
     * 具体兴趣
     * 价值观/原则
     * 学习风格
     * 个人背景
     * 目标
     * 偏好
     * 主要语言
     * 专业知识
     * 沟通风格
3. 输入：输入数据或具体内容
   * 例如:将所有的评论内容，提炼出30个关键词
4. 输出
   * 例如:“用50字以内简述”或“请按以下格式回答:步骤一、步骤二。..”
   * 角度：
     * 回复格式：列表、表格、markdown
     * 语气
     * 详细程度
     * 建议类型
     * 问题类型
     * 资源参考核查
     * 批判性思维
     * 创意水平
     * 解决问题方法
     * 偏见意识
     * 语言偏好

## DeepSeek

> R1是从“操作手册”到“使用手册”的转变

官网：https://www.deepseek.com/

参考：

* https://alidocs.dingtalk.com/i/nodes/NkDwLng8ZQ6mY37xSYq72wyXJKMEvZBY?utm_scene=team_space
* https://www.bilibili.com/video/BV1uqKGeZEy1?spm_id_from=333.1245.0.0

推荐三方服务平台：

* 秘塔搜索
* 硅基流动
* 腾讯元宝

## Kimi

1. 简介
   * 智能助手，具有强大的长文本处理能力，可处理高达 200 万字的上下文输入，能上传多种格式文件并提炼要点，在金融分析、法律咨询、学术科研等专业领域有深度解读能力，还具备联网搜索功能。

## 豆包

使用指南：[💫 豆包编程 2.0 使用指南 - 飞书云文档](https://bytedance.larkoffice.com/wiki/PJg2wZ0vEirF2LkXVbecXJ3pnmh)

1. 简介
   * 由字节跳动开发的人工智能，可提供各类知识问答、文本生成、代码编写、数据分析等服务，能理解和处理自然语言，根据用户需求生成相应内容，广泛应用于学习、工作、生活等多个场景，帮助用户解决问题、获取信息。

## Stable Diffusion

参考：

* https://www.bilibili.com/video/BV1iM4y1y7oA
* [万字保姆级教程！Stable Diffusion完整入门指南](https://baijiahao.baidu.com/s?id=1765945330332903494&wfr=spider&for=pc)

1. 简介

   Stable Difusion(稳定扩散)是一款于2022年发布的基于 difusion技术的**文本到图像生成深度学习模型**，主要由 StabilityAI 公司开发并开源。该模型主要用于根据文本描述生成详细的图像，同时也可应用于其他任务，如修复图像、扩展图像以及生成图像到图像的转换。

   Stable Difusion是当下最为流行的扩散模型，代码和模型权重已经开源，并且可以在大多数配备至少4GBVRAM的消费级硬件上运行。当前围绕着stable Difusi0n已,经形成了一套流行而成大的图像生成社区，涌现出许多优秀的第三方模型。Stable Difusi0n共有多个版本，其中最流行的是 SD1.5模型，目前模型编号已经更新到Srable Diffusi0nⅪ，它拥有更高的质量和生成分辩率。

2. 扩散模型

   Difusion Model(扩散模型)是一类生成式模型，和 VAE(变分自编码器),GAN(生成对抗网络)等生成网络不同的是，扩散模型在前向阶段对图做逐步施加噪声，直至图像被破坏变成完全的高斯噪声(训练时)，然后在逆向阶段学习从高斯噪声还原为原始图像(推理时)。

   由于扩散模型能够很好的根据引导信息还原图像，现如今扩散模型已经应用于各种生成任务，如图、语音、3D形状和图形合成。具体来说，扩散模型的前向阶段在原始图像上逐步增加噪声，每一步得到的只和上一步的结果以及时间步和引导信息(如文字orompt)相关，直至变为纯高斯噪声；而逆向阶段则是不断去除噪声的过程，首先给定高斯噪声通过逐步去噪，直至最终将原图像恢复出来。模型训练完成后，只要给定高斯随机噪声,就可以生成一张从未见过的图像。

## Midjourney

## LibLibAI

LibLibAI：https://www.liblib.art/

## Chatbox

参考：

* https://help.aliyun.com/zh/model-studio/chatbox?spm=a2c4g.11186623.0.0.54225630GVM4Ge

1. 简介：Chatbox 是一款 AI 客户端应用和智能助手。
   * 多平台兼容的 LLM 桌面客户端，支持 Windows、Mac、Linux 及移动端。可无缝连接 GPT-4 等前沿 AI 模型，本地加密存储对话记录，支持智能文件解析，具备代码生成调试等功能，还可通过开放 API 接入第三方服务。

## Cherry Studio

官网：https://www.cherry-ai.com

参考：

* https://help.aliyun.com/zh/model-studio/cherry-studio?spm=a2c4g.11186623.help-menu-2400256.d_0_9_1.1c902c90EZC0Zf&scm=20140722.H_2880897._.OR_help-T_cn~zh-V_1

1. 简介
   * 多服务商集成的 AI 对话客户端，采用 Electron+React 技术框架，支持 Windows、macOS、Linux 三端数据同步。可接入超 20 家主流 AI 服务商 API，集成 Ollama 框架，提供代码开发、学术研究、创意设计等全工作流程的 AI 工具集，数据安全有保障。

## Ollama

官网：[Ollama](https://ollama.com/)

1. 简介
   * 用于本地部署大型语言模型的工具，支持 Llama、Mistral 等 30 多种前沿模型，通过一键运行简化部署过程，提供 REST API 与 Python/JavaScript SDK，可跨平台运行，利用 4-bit 量化技术降低显存需求，社区活跃，有多种插件。

## LM Studio

官网：[LM Studio - Local AI on your computer](https://lmstudio.ai/)

中文官网：[LM Studio - 在您的电脑上下载并运行大语言模型 - LM Studio 应用程序](https://lm-studio.cn/)

## Dify AI

官网：https://dify.ai

1. 简介：一个开源的大模型应用开发平台
   * 开源的生成式 AI 应用开发平台，可对接本地 Ollama 及云端 OpenAI 等多源模型，通过拖拽式节点编排工作流，能将 AI 能力封装为 API、网页应用等，支持数据集标注和模型微调，助力企业级 AI 应用落地。

## Coze

官网：https://coze.ai

1. 简介：一个开源的大模型应用开发平台
   * 字节跳动的扣子 AI 大模型智能体平台，拥有超 1 万 + 插件，提供知识库功能和长期记忆能力，支持多模态模型，可通过零代码或低代码方式快速搭建 AI 项目，工作流设计灵活，能满足各种业务场景需求。

## Claude AI

1. 简介
   * 由 Anthropic 开发的 AI 助手，专注于安全性和诚实性，基于 Constitutional AI 训练。可处理长对话，支持多种语言，能用于代码编写、文档总结等任务，提供免费版和付费版，开发者可通过 API 接入。

## Cursor

官网：https://cursor.com/

参考：

* https://cursor.com/cn/learn
* https://www.bilibili.com/video/BV1aDMezREUj/?spm_id_from=333.1007.top_right_bar_window_history.content.click&vd_source=fabefd3fabfadb9324761989b55c26ea

1. 简介
   * 一款专注于代码相关功能的 AI 工具，通常具备代码生成、代码解释、代码调试等功能，能帮助开发者提高编码效率，支持多种编程语言，以简洁高效的代码交互界面为特色，为开发者提供便捷的代码编写与优化辅助。

## Trace

# 路线&资源

## 论文

* [Large Language Models: A Survey](https://arxiv.org/pdf/2402.06196.pdf)

## 视频

* [尚硅谷AI大模型生态视频汇总](https://space.bilibili.com/302417610/lists/4652131?type=series)
  * [百度网盘](https://pan.baidu.com/s/1eZSTzhcn_BkOzv6MxP2L0g?pwd=yyds)
  * [阿里云盘](https://www.alipan.com/s/xLnXXjHspKb)
* [2025黑马程序员AI大模型学习路线图 - 哔哩哔哩](https://www.bilibili.com/opus/1129722427782201345/?from=readlist)

## Github开源项目

datawhalechina系列：

* [大模型基础](https://github.com/datawhalechina/so-large-lm)
  * 变迁-》训练-》部署-》使用-》研究
* [开源大模型食用指南](https://github.com/datawhalechina/self-llm)
* [动手学大模型应用开发](https://www.datawhale.cn/learn/summary/19)
* [面向开发者的LLM入门课程](https://github.com/datawhalechina/llm-cookbook)

+++

* [《动手学大模型》系列编程实践教程](https://github.com/Lordog/dive-into-llms)
* [mlabonne/llm-course: Course to get into Large Language Models (LLMs) with roadmaps and Colab notebooks.](https://github.com/mlabonne/llm-course)

