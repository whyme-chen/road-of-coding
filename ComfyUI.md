# ComfyUI

官网：[Comfy - Professional Control of Visual AI](https://comfy.org/)

模型下载

* 镜像站：[HF-Mirror](https://hf-mirror.com/)
* Comfy Org主页：[Comfy-Org (Comfy Org)](https://hf-mirror.com/Comfy-Org)

参考

* [comfyui 最基础的入门知识教程](https://space.bilibili.com/3706955862378568/channel/collectiondetail?sid=8748976)

## 简介

1. 是什么
   * ComfyUI 是一个基于节点（node）的 Stable Diffusion **图像生成工具**。
   * 特点：把“加载模型 → 编码提示词 → 采样 → 解码 → 保存图片”这一整套流程拆成一个个可视化节点，用户自己连线搭出工作流（workflow）。
   * 相比 WebUI 那种固定表单界面，ComfyUI 更灵活，也更适合批量、自动化和复杂管线。
2. 模型类型
   * 大语言模型（文字类）：GPT、Deepseek
   * 图像模型（Image model）：
     * Stable Diffusion系列：SD1.5、SD2.x、SDXL
     * Flux系列：Flux Dev
     * Qwen系列
     * Z-Image系列
     * Anima系列
   * 视频模型（Video model）：
     * Wan系列：Text to Viedo(T2V)、Image to Video(I2V)、Video Control（VACE）
     * LTX-V
       * 混元（HunyuanVideo）
   * 语音模型（Audio model）：GPT-SoVITS、Fish Speech、CosyVoice

## 基础知识

主要理解以下相关知识点和基本概念。

* 模型类型：图像模型、视频模型、语音模型
* 家族：Flux、Qwen、Wan、Anima
* 版本：1、2.2、2509、v1.0
* 任务：T2V、I2V、Edit、Kontext、Inpaint
* 规模：2B、7B、14B、A14B
* 精度：FP16、BF16、FP8
* 量化：Q8、Q6、Q5、Q4
* 格式：safetensors、GGUF
* 模型体系：主模型、LoRA、VAE、文本编码器

## 实例

1. 类型

2. 包含内容

   * **程序本体** ：ComfyUI 代码

   * **运行环境** ：Python + PyTorch + 对应 CUDA 版本

   * **模型存放目录** ：checkpoints、loras、vae、controlnet 等

   * **配置与端口** ：监听地址、端口号、启动参数

     **状态数据** ：工作流、队列、输出图片、日志

3. 注意事项

   * **端口必须错开** ：默认 8188，第二个实例启动时加 `--port 8189`，否则冲突。
   * **模型目录可共享** ：用 `--base-directory` 或软链接指向同一份模型库，避免每个实例都复制几百 GB 的模型。

## 节点

1. 分类
   * 核心节点
   * 自定义节点
2. 组成
   * 输入
   * 输出
   * 参数：比如步数、CFG

### 核心节点

| 节点                     | 作用                                         | 动作                                                         |
| ------------------------ | -------------------------------------------- | ------------------------------------------------------------ |
| Load Checkpoint          | 加载大模型，同时输出 MODEL / CLIP / VAE 三路 | 在 `ckpt_name` 下拉框选模型；默认工作流通常带一个 SD 1.5 示例模型 |
| CLIP Text Encode（正向） | 把正向提示词编码成条件                       | 填你想要的画面                                               |
| CLIP Text Encode（负向） | 把负向提示词编码成条件                       | 填不想要的内容                                               |
| Empty Latent Image       | 生成一张指定尺寸的空白潜空间图               | 设宽、高、批次                                               |
| KSampler                 | 核心：在潜空间反复去噪                       | 调 seed、步数、CFG、采样器                                   |
| VAE Decode               | 把潜空间结果解码成真实像素图                 | 一般不用改                                                   |
| Save Image               | 保存结果到 `output` 目录                     | 设文件名前缀                                                 |

+++

KSampler 参数说明：

| 参数                   | 含义                   | 起步建议                               |
| ---------------------- | ---------------------- | -------------------------------------- |
| seed                   | 随机种子，决定初始噪声 | 先随意，满意后固定下来微调             |
| control_after_generate | 生成后如何处理种子     | 想复现选 `fixed`，想抽卡选 `randomize` |
| steps                  | 去噪迭代步数           | 20–30；太低会糊，太高收益递减          |
| cfg                    | 提示词约束强度         | 6–8；太高画面容易过饱和、发硬          |
| sampler_name           | 采样算法               | 先用 `euler` 或 `dpmpp_2m`             |
| scheduler              | 噪声衰减策略           | 先用 `normal` 或 `karras`              |
| denoise                | 去噪强度               | 文生图必须是 `1.00`；图生图才调低      |

噪声：指训练数据里影响模型学习的错误或无关信息，分几类：

* 标签噪声 ：标注错误

* 特征噪声 ：输入数据本身的误差或异常值

* 随机噪声（高斯噪声） ：人为加入的扰动，如 Diffusion 模型的前向加噪过程

扩散模型的工作方式：生成图 = 从一团噪声开始，一步步把它“擦”成图像 。

* 初始噪声（seed）：文生图时，latent（潜空间）一开始就是一张完全随机的噪声图。seed 就是生成这团噪声的随机数种子：
  * 同一个 seed + 同一模型 + 同一提示词 → 初始噪声一模一样 → 出图可复现 
  * 所以表里说“满意后固定下来微调”，就是为了锁住这团噪声，只改其他参数看效果  
* “去噪迭代步数”（steps）：采样器每跑一步，就从潜空间里“减掉一点噪声”，图像逐渐成型。20-30 步是常见区间；步数太少噪声没去干净，画面就发糊；太高则每步收益递减。 
* “噪声衰减策略”（scheduler）：决定了每一步 减噪的幅度怎么分配 ——是前面猛减后面细修（karras 就是这种思路），还是均匀递减（normal）。它控制的是“噪声去除曲线”。 
* “去噪强度”（denoise）：指从初始噪声状态开始，走完多少比例的去噪过程：
  * 1.00：从纯噪声走到头，完整生成（文生图必须）
  * 低于 1.00：只跑一部分，保留输入图的原貌（图生图/重绘时才需要） 

一句话总结 ：这里的噪声不是“脏东西”，而是生成的“原材料”。seed 决定原料是什么，steps 和 scheduler 决定怎么加工，denoise 决定加工多少。

## 连线与数据类型

1. 作用：连线负责在节点之间传递数据。关键规则：**只有数据类型匹配的端口才能连上**。

| 数据类型               | 颜色     | 常见来源                     |
| ---------------------- | -------- | ---------------------------- |
| 扩散模型（MODEL）      | 薰衣草色 | Load Checkpoint              |
| CLIP 模型              | 黄色     | Load Checkpoint              |
| VAE 模型               | 玫瑰色   | Load Checkpoint              |
| 条件化（CONDITIONING） | 橙色     | CLIP Text Encode             |
| 潜在图像（LATENT）     | 粉色     | Empty Latent Image、KSampler |
| 像素图像（IMAGE）      | 蓝色     | VAE Decode、Load Image       |

## 工作流

1. 说明
   * 工作流就是一个完整的节点图，可以保存成 .json 文件，也可以导出成内嵌了工作流的 PNG 图片。
   * **工作流文件不包含模型**。分享给别人的只是节点结构和参数，对方没有对应模型照样跑不起来。
   * **把别人给的 PNG 直接拖进画布**，如果图里内嵌了工作流，ComfyUI 会自动还原整张图；只有普通图片则不会。