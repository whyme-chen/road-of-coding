---
title: ComfyUI
category:
  - AI与数据
tag:
  - AI数据
  - ComfyUI
---

# ComfyUI

官网：[Comfy - Professional Control of Visual AI](https://comfy.org/)

模型下载

* 镜像站：[HF-Mirror](https://hf-mirror.com/)
* Comfy Org主页：[Comfy-Org (Comfy Org)](https://hf-mirror.com/Comfy-Org)

参考

* https://hf-mirror.com/learn/diffusion-course
* [comfyui 最基础的入门知识教程](https://space.bilibili.com/3706955862378568/channel/collectiondetail?sid=8748976)

## 简介

1. 是什么
   * ComfyUI 是一个基于节点（node）的 Stable Diffusion **图像生成工具**。
   * 特点：把“加载模型 → 编码提示词 → 采样 → 解码 → 保存图片”这一整套流程拆成一个个可视化节点，用户自己连线搭出工作流（workflow）。
   * 相比 WebUI 那种固定表单界面，ComfyUI 更灵活，也更适合批量、自动化和复杂管线。

## 基础知识

模型按照承载信息的形式（模态）通常分为以下几大类：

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

模型体系：主模型、LoRA、VAE、文本编码器

### 图像模型

1. 领域内任务分层

   * **生成**：文生图、图生图、批量风格化出图

   - **编辑**：局部重绘（Inpaint）、扩图（Outpaint）、指令式编辑、换装/换背景

   - **增强**：超分、修复、去噪、人脸修复

   - **理解**：分类、检测、分割、OCR、看图问答（归到跨模态理解层）

   - **控制**：姿态/线稿/深度约束类插件生态（ControlNet 等），属于生成模型的可控性配套

2. 主要家族与典型系列

   | 家族                             | 典型系列                                                     | 定位                                        | 能力边界                                             | 典型场景                               | 成熟度   |
   | -------------------------------- | ------------------------------------------------------------ | ------------------------------------------- | ---------------------------------------------------- | -------------------------------------- | -------- |
   | Stable Diffusion（Stability AI） | SD 1.5、SD 2.x、SDXL、SD3 / SD3.5                            | 开源可本地部署的事实底座，生态与插件最丰富  | 老版本语义与文字渲染弱；画质上限依赖微调模型与工作流 | 定制风格、电商图、私有化部署、二次开发 | 公认常见 |
   | FLUX（Black Forest Labs）        | FLUX.1 [schnell / dev / pro]、Kontext、Fill                  | 开源权重里的高画质与文字渲染代表            | 不同变体许可不同；对显存/硬件要求较高                | 海报、带字物料、产品图、高质量出图     | 公认常见 |
   | OpenAI 图像                      | DALL·E 3、GPT Image（4o 原生图像）                           | 语义跟随与对话式迭代，开箱即用              | 闭源、可控性弱于本地工作流                           | 创意草图、多轮对话改图、内容配图       | 公认常见 |
   | Midjourney                       | v6 / v7 系列                                                 | 审美与艺术质感标杆                          | 闭源、参数与可控性有限、企业集成不便                 | 概念设计、插画、灵感稿、封面           | 公认常见 |
   | Google                           | Imagen、Gemini 图像（俗称 Nano Banana）                      | 写实度与多轮一致性，和 Gemini 生态打通      | 主要通过 API / 产品入口使用                          | 广告物料、角色一致性、图文混排         | 公认常见 |
   | Adobe Firefly                    | Firefly 图像线                                               | 商用授权与版权安全取向，嵌入 Creative Cloud | 创意自由度较保守                                     | 企业设计、合规素材、Adobe 工作流       | 公认常见 |
   | 文字渲染专用                     | Ideogram、Recraft                                            | 图中文字、Logo、矢量感图形                  | 通用写实与艺术表现不是强项                           | Logo、标语图、图标、包装文字           | 较新细分 |
   | 国产商业                         | Seedream / SeedEdit（字节）、Kolors 可图（快手）、HunyuanImage（腾讯） | 中文语义、本土审美、与自家创作平台打通      | 多以平台/API 形式提供                                | 中文海报、电商素材、本土营销           | 公认常见 |
   | 国产开源                         | 通义万相（图像）、Qwen-Image / Qwen-Image-Edit、GLM-Image    | 可本地部署，中文文字渲染与编辑能力突出      | 社区生态规模仍在追赶 SD                              | 中文带字图、指令编辑、私有化           | 较新细分 |
   | 增强/修复配套                    | Real-ESRGAN、GFPGAN、SAM                                     | 放大、人脸修复、精准分割抠图                | 只是配套件，不负责创意生成                           | 老图修复、抠图、素材预处理             | 公认常见 |

3. 命名规则（图像模型）

   * 常见构成：`家族 + 代际 / 变体 + 精度 + 格式`，如 `flux1-dev-fp8.safetensors`、`sd_xl_base_1.0.safetensors`、`v1-5-pruned-emaonly.ckpt`。
   * 家族：Flux、Qwen、Wan、Anima
   * 版本：1、2.2、2509、v1.0

   - 变体词：`schnell`（快）、`dev`（开放权重开发版）、`pro`（闭源高质量）、`base / refiner`（基础/精修）、`turbo / lightning`（步数压缩加速）。
   - 规模：2B、7B、14B、A14B

   - 任务词：`edit`、`inpaint`、`fill`、`kontext`、`img2img`、`controlnet`、`lora`。

   - 精度词：`fp16`、`bf16`、`fp8`、`int8`、`Q4`（量化）。

   - 格式词：`.safetensors`（主流）、`.ckpt` / `.bin`（老格式）、`.gguf`（社区量化用法）。

4. 共性能力边界

   - 图中长文本、小字、非拉丁文字仍易出错（虽有专用家族明显改善）。

   - 多角色/多图之间的**主体一致性**需要额外控制手段，不是一次提示词能稳住。

   - 手指、肢体重叠、复杂空间关系、精确数量是长期难点。

   - 生成结果不等于可用素材：商用授权、肖像权、品牌元素需单独确认。

   - 本地开源模型强在可控与私有化，闭源模型强在开箱即用与语义理解，二者常混用而非二选一。

### 视频模型

1. 领域内任务分层

   - **文生视频（T2V）**、**图生视频（I2V）**、**首尾帧/参考视频生成**

   - **视频编辑**：风格化、局部替换、续写、插帧

   - **数字人与口型**：照片 + 音频 → 说话人视频、唇形同步

   - **视频理解**：摘要、问答、动作识别（多由 VLM / 全模态模型承担）

   - **后期配套**：插帧、超分、去抖、音画对齐

2. 主要家族与典型系列

   | 家族                                          | 典型系列                                                  | 定位                                                | 能力边界                            | 典型场景                       | 成熟度   |
   | --------------------------------------------- | --------------------------------------------------------- | --------------------------------------------------- | ----------------------------------- | ------------------------------ | -------- |
   | Sora（OpenAI）                                | Sora / Sora 2 系列                                        | 闭源标杆，物理感与镜头叙事                          | 通过产品/API 使用，可控性与成本受限 | 创意短片、概念预演             | 公认常见 |
   | Veo（Google）                                 | Veo 2 / Veo 3 系                                          | 与 Google 生态、Flow 等创作工具整合，音画一体化方向 | 主要走云端与 API                    | 广告分镜、影视预演             | 公认常见 |
   | Runway                                        | Gen-2 / Gen-3 / Gen-4 系                                  | 创作者工具链最成熟，编辑与镜头控制齐全              | 订阅制、按额度计费                  | 专业短视频、后期工作流         | 公认常见 |
   | Kling 可灵（快手）                            | Kling 1.x / 2.x 系                                        | 国产商业旗舰，长时长与运动表现                      | 平台/API 为主                       | 营销视频、短剧、电商动态素材   | 公认常见 |
   | Seedance / 即梦（字节）                       | Seedance 1.0 Pro / Fast 等                                | 多镜头叙事与多模态输入，接入即梦创作平台            | 平台/API 为主                       | 广告片、多镜头内容             | 较新细分 |
   | Hailuo 海螺（MiniMax）                        | Hailuo 系列                                               | 复杂动作与画面表现，海外用户量大                    | 平台/API 为主                       | 创意短视频                     | 公认常见 |
   | Pika / Luma / Vidu                            | Pika 系、Dream Machine、Vidu 系                           | 轻量快速、风格化与动漫向各有侧重                    | 时长与一致性有限                    | 社交内容、快速试错             | 公认常见 |
   | Wan 通义万相（阿里，开源）                    | Wan2.1 / 2.2 T2V-1.3B、14B，I2V、TI2V                     | 开源视频生成主力，中文优化、可本地部署              | 需较高显存；长视频与一致性仍有限    | 私有化部署、二次开发、批量生成 | 公认常见 |
   | HunyuanVideo / CogVideoX（腾讯 / 智谱，开源） | HunyuanVideo、CogVideoX-5B / 2B                           | 开源可研究可改造的视频底座                          | 生态与工具链不如 Wan 完整           | 研究、定制、本地实验           | 公认常见 |
   | 轻量开源                                      | LTX-Video、Stable Video Diffusion、AnimateDiff、Open-Sora | 低门槛图生视频、短镜头、动画化                      | 画质与时长有限，偏组件              | 图生动画、局部动效、插件       | 公认常见 |
   | 数字人 / 口型配套                             | Wav2Lip、SadTalker、Hallo、EMO、RIFE                      | 让静态人像说话、补帧                                | 只做单一环节，依赖上游素材          | 数字人播报、口播视频、慢动作   | 公认常见 |

3. 命名规则（视频侧）

   以 `wan2.1_t2v_14B_720p_fp16.safetensors` 为例：

   | 片段           | 含义                                                         |
   | -------------- | ------------------------------------------------------------ |
   | `wan2.1`       | 家族 + 代际版本                                              |
   | `t2v`          | 任务：文生视频；同类还有 `i2v`（图生视频）、`ti2v`（图文联合）、`v2v`（视频转视频） |
   | `14B`          | 参数规模；`1.3B` 为轻量档，`14B` 为旗舰档                    |
   | `720p`         | 原生输出分辨率档（常见 `480p` / `720p` / `1080p`）           |
   | `fp16`         | 权重精度（`bf16`、`fp8`、`fp8_scaled` 等，直接影响显存）     |
   | `.safetensors` | 权重文件格式                                                 |

   商业侧常见词：`Pro / Fast / Turbo / Lite`（质量与速度档）、`v2 / 2.0`（代际）、`Audio / Sound`（是否原生带音频）、`Extend`（续写）。

4. 共性能力边界

   - **时长**：主流仍是数秒到十几秒的片段，长片靠拼接与分镜工作流，不是一次生成。

   - **一致性**：跨镜头的人物、服装、道具一致性是最常见的失败点。

   - **物理与文字**：复杂交互、手部动作、画面内文字仍不可靠。

   - **音画**：原生同步音频属于较新能力，多数流程仍需后期配音/配乐。

   - **成本**：生成耗时与算力开销远高于图像，批量生产前必须算清单条成本。

### 语音与音频模型

1. 领域内任务分层

   - **识别（ASR/STT）**：语音转文字、字幕、实时转写

   - **合成（TTS）**：文字转语音、朗读、配音

   - **克隆 / 变声**：少量样本复刻音色、歌声转换

   - **语音交互**：端到端听说、实时打断

   - **音乐与音效**：歌曲、BGM、音效生成、分轨

   - **音频处理**：降噪、人声分离、静音检测（VAD）、说话人分离（Diarization）

   - **配音与翻译**：跨语种配音，通常是「识别 → 翻译 → 克隆合成」的流水线

2. 主要家族与典型系列

   | 家族                           | 典型系列                                                     | 定位                                        | 能力边界                                         | 典型场景                             | 成熟度   |
   | ------------------------------ | ------------------------------------------------------------ | ------------------------------------------- | ------------------------------------------------ | ------------------------------------ | -------- |
   | Whisper（OpenAI，开源）        | tiny / base / small / medium / large / large-v3 / turbo      | 语音识别的默认底座，多语种、鲁棒性好        | 中文方言、强口音、专业术语需额外优化；非实时原生 | 字幕、会议转写、语料预处理           | 公认常见 |
   | 中文 ASR 系（阿里 / 小红书等） | SenseVoice、Paraformer、FunASR、Qwen-ASR、FireRedASR         | 中文与方言、热词、工业级部署                | 生态相对分散，需按场景选型                       | 客服质检、直播字幕、方言转写         | 公认常见 |
   | 开源中文 TTS                   | CosyVoice、ChatTTS、Fish-Speech、F5-TTS、GPT-SoVITS、MaskGCT | 可本地部署，中文自然度与零样本克隆          | 长文本稳定性、情绪控制、商用许可需逐个确认       | 短视频配音、有声书、私有化播报       | 公认常见 |
   | 通用开源 TTS                   | VITS、XTTS、Kokoro、Bark                                     | 轻量、多语种、易集成                        | 表现力与中文自然度不及上面的专用线               | 原型验证、多语种朗读、嵌入式         | 公认常见 |
   | 商业 TTS                       | ElevenLabs、MiniMax Speech、OpenAI TTS、Azure / Google TTS、Seed-TTS | 自然度、稳定性、多语种与 API 成熟度         | 闭源按量计费，音色授权需确认                     | 商业配音、产品内嵌语音、多语种本地化 | 公认常见 |
   | 端到端语音对话                 | GPT-4o Realtime / Audio、Gemini Live、Qwen-Omni、GLM-4-Voice | 听说一体，低延迟、可打断                    | 语音能力常弱于顶级纯文本模型；成本与延迟需评估   | 语音助手、实时客服、口语陪练         | 较新细分 |
   | 音乐 / 音效                    | Suno、Udio、MusicGen / AudioCraft、Stable Audio、Lyria、MiniMax Music | 文生歌曲 / BGM / 音效                       | 可控编曲、版权与商用条款是主要约束               | 短视频配乐、广告音乐、游戏音效       | 公认常见 |
   | 音频工具件                     | Silero VAD、pyannote、DeepFilterNet / FRCRN、Demucs、RVC     | 单一环节的专业小模型                        | 不是生成模型，只做预处理/后处理                  | 降噪、分轨、说话人标注、变声         | 公认常见 |
   | 全模态家族                     | Qwen-Omni、GPT-4o、Gemini、Ming-Omni                         | 一个模型同时吃文本/图/音/视频并直接输出语音 | 语音输出质量与专用 TTS 各有长短                  | 一体化交互入口                       | 较新细分 |

3. 命名规则（语音侧）

   - `whisper-large-v3-turbo`：`家族 - 尺寸档 - 版本 - 加速变体`，尺寸档从 `tiny` 到 `large`，`turbo` 表示速度优化版。

   - `cosyvoice2-0.5B`：`家族 + 代际 - 参数量`。

   - `SenseVoiceSmall`、`Qwen3-TTS`、`Fish-Speech-1.5`：家族名 + 代际 + 任务/尺寸。

   - 常见后缀：`-zh / -en / multilingual`（语种）、`16k / 24k / 48k`（采样率）、`streaming / realtime`（流式）、`zero-shot`（零样本克隆）、`emotion`（情感控制）。

   - 商业侧多用代际词（v2 / v3）与档位词（Flash / Turbo / HD），语义与图像、视频侧一致。

4. 共性能力边界

   - **识别**：方言、口音、嘈杂环境、多人重叠、专业词汇仍需定制或热词表。

   - **合成**：长文本韵律会漂移；情绪、停顿、重音的精细控制仍不稳定。

   - **克隆**：几秒样本即可复刻音色，因此**授权与合规是硬约束**，商业使用必须拿到声音授权。

   - **实时**：低延迟交互需要整条链路协同，任一环节串行都会累积延迟。

   - **跨语种配音**：口型、时长对齐、文化语境通常仍需人工校对。

### 其他领域

| 领域                | 公认常见家族 / 系列                                      | 一句话定位                                          |
| ------------------- | -------------------------------------------------------- | --------------------------------------------------- |
| 通用文本 LLM        | GPT、Claude、Gemini、Llama、Qwen、DeepSeek、GLM、Mistral | 绝大多数 AI 应用的推理与编排核心                    |
| 视觉语言理解（VLM） | LLaVA、Qwen-VL、InternVL、CogVLM、GPT-4V、Claude、Gemini | 多模态输入 + 文本输出，看图问答、文档理解、GUI 操作 |
| 全模态 Omni         | GPT-4o/5、Gemini、Qwen-Omni、Ming-Omni                   | 图文音视频统一入口，部分可直接输出语音/图像         |
| 理解与生成统一      | Chameleon、Janus-Pro、BAGEL                              | 同一模型既能看图又能画图，属较新方向                |
| 嵌入与检索          | BGE、text-embedding、CLIP / SigLIP、Gemini Embedding     | RAG 与跨模态检索的底座                              |
| 3D / 空间           | Tripo、Hunyuan3D、TRELLIS、Meshy、Gaussian Splatting     | 文/图生 3D 资产，仍在快速演进                       |
| 推理与代码专用      | o 系列、DeepSeek-R、QwQ、各类 Coder 变体                 | 同一家族里按能力分出的专用产品线                    |
| 感知判别小模型      | YOLO、SAM、ResNet / ViT 系                               | 典型单模态专用模型，工业视觉与预处理的常客          |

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

---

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

### 自定义节点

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

## 开源项目

图库素材与动作图片生成

* [澜姿](https://github.com/wzc520pyfm/gen-ai-pose-image )
* [RuiC-PoseAtlas](https://github.com/HRuiCcc/RuiC-PoseAtlas )
* [衣姿](https://github.com/atuizz/posewear)

<svg viewBox="0 0 680 305" width="100%" role="img" xmlns="http://www.w3.org/2000/svg">
<title>三个姿势参考项目的关系</title>
<desc>三个项目均独立创建、非 fork，共享同一批上游素材；PoseWear 明确致谢 gen-ai-pose-image 为灵感来源。</desc>
<style>text{font-family:var(--font-sans);}</style>
<defs>
<marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
<path d="M2 1L8 5L2 9" fill="none" stroke="context-stroke" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</marker>
</defs>
<rect x="40" y="20" width="600" height="88" rx="20" fill="#F1EFE8" stroke="#5F5E5A" stroke-width="0.5"/>
<text x="340" y="42" text-anchor="middle" font-size="13" font-weight="500" fill="#2C2C2A">共同上游素材 · ギア (@giaaibusi) / あぎ (@agi_aibusi)</text>
<rect x="56" y="54" width="148" height="40" rx="8" fill="#FFFFFF" stroke="#B4B2A9" stroke-width="0.5"/>
<text x="130" y="68" text-anchor="middle" font-size="12" font-weight="500" fill="#2C2C2A">POSE-DB-01</text>
<text x="130" y="84" text-anchor="middle" font-size="11" fill="#5F5E5A">288 组 / 1439 张线稿</text>
<rect x="266" y="54" width="148" height="40" rx="8" fill="#FFFFFF" stroke="#B4B2A9" stroke-width="0.5"/>
<text x="340" y="68" text-anchor="middle" font-size="12" font-weight="500" fill="#2C2C2A">COSTUME-DB-01</text>
<text x="340" y="84" text-anchor="middle" font-size="11" fill="#5F5E5A">1407 套无人衣装</text>
<rect x="476" y="54" width="148" height="40" rx="8" fill="#FFFFFF" stroke="#B4B2A9" stroke-width="0.5"/>
<text x="550" y="68" text-anchor="middle" font-size="12" font-weight="500" fill="#2C2C2A">Portrait Gallery</text>
<text x="550" y="84" text-anchor="middle" font-size="11" fill="#5F5E5A">1499 张人像 · CC0</text>
<path d="M130 108 L130 147" fill="none" stroke="#5F5E5A" stroke-width="1" marker-end="url(#arrow)"/>
<path d="M340 108 L340 147" fill="none" stroke="#5F5E5A" stroke-width="1" marker-end="url(#arrow)"/>
<path d="M550 108 L550 147" fill="none" stroke="#5F5E5A" stroke-width="1" marker-end="url(#arrow)"/>
<rect x="40" y="150" width="180" height="104" rx="12" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.5"/>
<text x="130" y="172" text-anchor="middle" font-size="14" font-weight="500" fill="#0C447C">RuiC-PoseAtlas</text>
<text x="130" y="192" text-anchor="middle" font-size="11" fill="#185FA5">10-28 · 纯静态三语图鉴</text>
<text x="130" y="212" text-anchor="middle" font-size="11" fill="#185FA5">零依赖 · 图片镜像入仓</text>
<text x="130" y="232" text-anchor="middle" font-size="11" fill="#185FA5">1936 stars / 398 forks</text>
<rect x="250" y="150" width="180" height="104" rx="12" fill="#E6F1FB" stroke="#185FA5" stroke-width="0.5"/>
<text x="340" y="172" text-anchor="middle" font-size="14" font-weight="500" fill="#0C447C">gen-ai-pose-image</text>
<text x="340" y="192" text-anchor="middle" font-size="11" fill="#185FA5">10-29 · 澜姿工作室</text>
<text x="340" y="212" text-anchor="middle" font-size="11" fill="#185FA5">固定角色生图 + Harness 插件</text>
<text x="340" y="232" text-anchor="middle" font-size="11" fill="#185FA5">1035 stars / 76 forks</text>
<rect x="460" y="150" width="180" height="104" rx="12" fill="#E1F5EE" stroke="#0F6E56" stroke-width="0.5"/>
<text x="550" y="172" text-anchor="middle" font-size="14" font-weight="500" fill="#085041">posewear 衣姿</text>
<text x="550" y="192" text-anchor="middle" font-size="11" fill="#0F6E56">10-31 · 12 库 5700+ 条</text>
<text x="550" y="212" text-anchor="middle" font-size="11" fill="#0F6E56">AI 试穿 / 生图工作台</text>
<text x="550" y="232" text-anchor="middle" font-size="11" fill="#0F6E56">2159 stars / 477 forks</text>
<text x="445" y="272" text-anchor="middle" font-size="11" fill="#5F5E5A">README 致谢：灵感来自 gen-ai-pose-image</text>
<path d="M340 282 L546 282" fill="none" stroke="#5F5E5A" stroke-width="1" marker-end="url(#arrow)"/>
</svg>