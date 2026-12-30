![AI Collection Atlas](cover.svg)

<div align="center">

**AI 合集的合集 · 16 项任务 · 89 份资源库**

A collection of collections, organized by what you want to do.

</div>

## Tasks

| 我想做什么 | 可以找什么 | 合集数 |
| :--- | :--- | ---: |
| [生成视频](#generate-video) | 样片、运镜、分镜 | 10 |
| [剪片与修复](#edit-footage) | 剪辑、稳像、补帧、去物 | 13 |
| [做数字人](#animate-people) | 口型、表情、动作 | 4 |
| [看懂长视频](#analyze-video) | 摘要、字幕描述、事件定位 | 6 |
| [生成与修改图片](#create-images) | 参考图、提示词、局部重绘 | 8 |
| [搭图像工作流](#build-workflows) | 模板、节点、工作流文件 | 5 |
| [生成三维内容](#generate-3d) | 物体与场景 | 2 |
| [做配乐与音效](#score-video) | 画面配乐、音乐、环境声 | 3 |
| [处理人声](#process-speech) | 合成、转换、识别 | 4 |
| [写对话提示词](#write-prompts) | 提示技巧与范例 | 3 |
| [辅助编程](#code-with-ai) | 终端、编辑器、规则 | 5 |
| [搭建智能体](#build-agents) | 技能、工具接入、任务示例 | 5 |
| [开发模型应用](#build-apps) | 知识库问答、API、集成 | 9 |
| [本地部署](#run-locally) | 硬件比较、运行框架、加速 | 4 |
| [训练与评测](#train-and-evaluate) | 训练示例、测试用例、指标 | 3 |
| [研究视频生成](#study-video-generation) | 可控生成、扩散、世界模型 | 5 |

**第一次来？试试这三条路线。**

- 做旅行短片　[找运镜参考](#generate-video) → [修手持抖动](#edit-footage) → [按画面配乐](#score-video)
- 把参考图做成自己的作品　[找相似案例](#create-images) → [挑工作流模板](#build-workflows)
- 做一个能查资料的助手　[搭知识库](#build-apps) → [接工具](#build-agents) → [挑测试题](#train-and-evaluate)

> 每行链接都通向一组可浏览的资源。这里也收作者整理的样片集、官方示例库、工作流模板、论文目录和评测用例。仓库名称不限，跨任务合集只在主要用途下计一次。

## Generate video

**生成视频** · 样片、运镜、分镜

| 合集 | 从这里能找到什么 |
| :--- | :--- |
| [Multi-model gallery](https://github.com/Li-Evan/awesome-ai-video-prompts) | 跨模型找样片，按拍摄主题挑提示词 |
| [Muse Video Prompts](https://github.com/apimodels/muse-video-prompts) | 浏览从 X 整理的 Muse 视频提示词案例 |
| [Seedance](https://github.com/LearnPrompt/awesome-seedance) | 看原片和复跑效果，拆解商品、纪实和广告镜头 |
| [Seedance 2.0](https://github.com/YouMind-OpenLab/awesome-seedance-2-prompts) | 按案例查分镜、时长和完整提示词 |
| [Kling 可灵](https://github.com/DSeaStar/awesome-kling) | 从图生视频到带对白的 Vlog，另有俯拍美食示例 |
| [Hailuo 海螺](https://github.com/Reviral-ai/awesome-hailuo-prompts) | 15 条镜头运动练习，适合试推拉和跟拍 |
| [Veo 3 showcase](https://github.com/jax-explorer/awesome-veo3-videos) | 先看片，比较镜头风格 |
| [Veo 3 prompts](https://github.com/liu-kaining/Awesome-Veo3-Prompts) | 中文提示词，按场景找写法 |
| [Sora 2](https://github.com/zhangchenchen/awesome_sora2_prompt) | 查看视频生成提示词和场景描述 |
| [Video generation](https://github.com/backblaze-labs/awesome-video-generation) | 比较生成模型、服务和开发资源 |

[↑ 任务目录](#tasks)

## Edit footage

**剪片与修复** · 剪辑、稳像、补帧、去物

| 合集 | 从这里能找到什么 |
| :--- | :--- |
| [AI video creation](https://github.com/ZanePoe/awesome_ai_video_creation) | 按制作环节找开源剪辑台和自动化项目 |
| [AI video editing](https://github.com/Supersynergy/awesome-ai-video-editing) | 比较智能剪辑、后期与开发工具 |
| [Video agents](https://github.com/vargHQ/awesome-ai-video-agents) | 找 Codex、Claude Code 可用的视频技能和 MCP 服务 |
| [AI filmmaking](https://github.com/pawapawa007/awesome-ai-filmmaking) | 从电影制作流程找工具和视觉特效资源 |
| [Video production](https://github.com/ad-si/awesome-video-production) | 补齐录制、素材、制作和交付环节，含传统工具 |
| [Wan 2.1](https://github.com/KyujinHan/Awesome-Training-Free-WAN2.1-Editing) | 免训练视频编辑，查方法与实现 |
| [Cinematic editing](https://github.com/wentianli/awesome-video-editing) | 从电影剪辑角度研究镜头选择和衔接 |
| [Object segmentation](https://github.com/suhwan-cho/awesome-video-object-segmentation) | 逐帧分离主体，为局部处理做准备 |
| [Inpainting](https://github.com/suhwan-cho/awesome-video-inpainting) | 遮掉路人或物体后，研究怎样补回背景 |
| [Stabilization](https://github.com/yaochih/awesome-video-stabilization) | 手持镜头抖动，比较稳像方法 |
| [Frame interpolation](https://github.com/CMLab-Korea/Awesome-Video-Frame-Interpolation) | 在相邻帧间补画面，研究慢动作 |
| [Super resolution](https://github.com/yjsunnn/Awesome-video-super-resolution-diffusion) | 用扩散模型提升视频分辨率 |
| [Face restoration](https://github.com/kepengxu/Awesome-Video-Face-Restoration) | 专看视频人脸细节修复 |

[↑ 任务目录](#tasks)

## Animate people

**做数字人** · 口型、表情、动作

| 合集 | 从这里能找到什么 |
| :--- | :--- |
| [Talking heads](https://github.com/Kedreamix/Awesome-Talking-Head-Synthesis) | 先看能跑的开源说话头像项目，再查数据集 |
| [Audio-driven faces](https://github.com/KangweiiLiu/Awesome_Audio-driven_Talking-Face-Generation) | 研究如何用声音驱动嘴型与表情 |
| [3D motion](https://github.com/Run542968/Awesome-3D-Human-Motion-Generation) | 查人体动作序列的生成方法 |
| [Digital humans](https://github.com/weihaox/awesome-digital-human) | 查着装人体建模和数字人研究 |

[↑ 任务目录](#tasks)

## Analyze video

**看懂长视频** · 摘要、字幕描述、事件定位

| 合集 | 从这里能找到什么 |
| :--- | :--- |
| [Summarization](https://github.com/fjchange/Awesome_Video_Summarization) | 从长素材中挑关键片段 |
| [Captioning](https://github.com/tgc1997/Awesome-Video-Captioning) | 视频描述基础文献，覆盖 2015–2020 年 |
| [Long video](https://github.com/ttengwang/Awesome_Long_Form_Video_Understanding) | 研究长片中的事件关系与时间定位 |
| [Video LLMs](https://github.com/yoloytang/Awesome-LLMs-for-Video-Understanding) | 比较多模态模型怎样看懂视频 |
| [Video agents](https://github.com/zjuruizhechen/Awesome-Video-Agent) | 查多步视频推理和智能体论文 |
| [Datasets](https://github.com/xiaobai1217/Awesome-Video-Datasets) | 按任务查评测和训练素材 |

[↑ 任务目录](#tasks)

## Create images

**生成与修改图片** · 参考图、提示词、局部重绘

| 合集 | 从这里能找到什么 |
| :--- | :--- |
| [Open Image Prompts](https://github.com/NanmiCoder/open-image-prompts) | 按图找提示词，再看同类案例 |
| [Image Prompts](https://github.com/songguoxs/gpt4o-image-prompts) | 比较豆包、Grok 和 Nano Banana 等模型的提示词写法 |
| [Nano Banana](https://github.com/PicoTrex/Awesome-Nano-Banana-images) | 参考成图和改图提示词 |
| [GPT-4o Images](https://github.com/jamez-bondos/awesome-gpt4o-images) | 对照提示词与生成效果 |
| [Qwen-Image 2.1](https://github.com/wildminder/awesome-qwen-image) | 查权重、量化和 LoRA |
| [FLUX.1](https://github.com/AINativeLab/awesome-flux-ai) | 看模型版本、演示与风格资源 |
| [Stable Diffusion](https://github.com/doanbactam/awesome-stable-diffusion) | 选择界面、工具和开发库 |
| [Image editing](https://github.com/FudanCVL/Awesome-Image-Editing) | 研究文字和多模态条件下的局部改图 |

[↑ 任务目录](#tasks)

## Build workflows

**搭图像工作流** · 模板、节点、工作流文件

| 合集 | 从这里能找到什么 |
| :--- | :--- |
| [ComfyUI Templates](https://github.com/Comfy-Org/workflow_templates) | 直接查官方工作流模板和子图蓝图 |
| [Yolain Workflows](https://github.com/yolain/ComfyUI-Yolain-Workflows) | 从基础文生图开始，按预览挑工作流 JSON |
| [ZHO Workflows](https://github.com/ZHO-ZHO-ZHO/ComfyUI-Workflows-ZHO) | 对照成图选 ComfyUI 工作流 |
| [ComfyUI](https://github.com/lucianosb/awesome-comfyui) | 入门资源、扩展和工作流 |
| [Custom nodes](https://github.com/ComfyUI-Workflow/awesome-comfyui) | 已有工作流缺节点时找插件 |

[↑ 任务目录](#tasks)

## Generate 3D

**生成三维内容** · 物体与场景

| 合集 | 从这里能找到什么 |
| :--- | :--- |
| [3D generation](https://github.com/justimyhxu/awesome-3D-generation) | 查三维表示与生成方法 |
| [3D scenes](https://github.com/hzxie/Awesome-3D-Scene-Generation) | 从单个物体扩展到完整场景 |

[↑ 任务目录](#tasks)

## Score video

**做配乐与音效** · 画面配乐、音乐、环境声

| 合集 | 从这里能找到什么 |
| :--- | :--- |
| [Vision to music](https://github.com/wzk1015/Awesome-Vision-to-Music-Generation) | 研究如何根据画面内容和节奏生成配乐 |
| [Music generation](https://github.com/juhayna-zh/Awesome-Music-Generation-Papers) | 查音乐生成论文与方法 |
| [Text to audio](https://github.com/xiquan-li/Awesome-Audio-Generation) | 研究用文字生成音效和环境声 |

[↑ 任务目录](#tasks)

## Process speech

**处理人声** · 合成、转换、识别

| 合集 | 从这里能找到什么 |
| :--- | :--- |
| [ChatTTS](https://github.com/libukai/Awesome-ChatTTS) | 中文对话语音合成工具与资源 |
| [Voice conversion](https://github.com/JeffC0628/awesome-voice-conversion) | 查语音转换论文与代码 |
| [Singing voice](https://github.com/guan-yuan/Awesome-Singing-Voice-Synthesis-and-Singing-Voice-Conversion) | 查歌声合成与转换项目 |
| [ASR & TTS](https://github.com/zzw922cn/awesome-speech-recognition-speech-synthesis-papers) | 从语音识别到语音合成的研究索引 |

[↑ 任务目录](#tasks)

## Write prompts

**写对话提示词** · 提示技巧与范例

| 合集 | 从这里能找到什么 |
| :--- | :--- |
| [Prompt Engineering Guide](https://github.com/dair-ai/Prompt-Engineering-Guide) | 对照提示方法、应用和论文选写法 |
| [Qwen](https://github.com/langgptai/awesome-qwen-prompts) | 中文对话提示词 |
| [Llama](https://github.com/langgptai/awesome-llama-prompts) | 按场景查看提示词样例 |

[↑ 任务目录](#tasks)

## Code with AI

**辅助编程** · 终端、编辑器、规则

| 合集 | 从这里能找到什么 |
| :--- | :--- |
| [Codex CLI](https://github.com/RoggeOhta/awesome-codex-cli) | 终端扩展、插件和子智能体 |
| [Claude Code](https://github.com/hesreallyhim/awesome-claude-code) | 查开发工作流和社区工具 |
| [Gemini CLI](https://github.com/Piebald-AI/awesome-gemini-cli) | 扩展终端开发环境 |
| [Cursor Rules](https://github.com/PatrickJS/awesome-cursorrules) | 按技术栈找项目规则 |
| [DeepSeek Agent](https://github.com/deepseek-ai/awesome-deepseek-agent) | 为编程助手配置 DeepSeek |

[↑ 任务目录](#tasks)

## Build agents

**搭建智能体** · 技能、工具接入、任务示例

| 合集 | 从这里能找到什么 |
| :--- | :--- |
| [GenAI Agents](https://github.com/NirDiamant/GenAI_Agents) | 按实际用途拆解智能体示例 |
| [Anthropic Skills](https://github.com/anthropics/skills) | 看文档处理、设计等任务的技能包与目录结构 |
| [Codex Skills](https://github.com/composio-community/awesome-codex-skills) | 按工作任务挑技能 |
| [Claude Skills](https://github.com/ComposioHQ/awesome-claude-skills) | 找可复用的任务技能 |
| [MCP servers](https://github.com/punkpeye/awesome-mcp-servers) | 给不同客户端接入外部工具 |

[↑ 任务目录](#tasks)

## Build apps

**开发模型应用** · 知识库问答、API、集成

| 合集 | 从这里能找到什么 |
| :--- | :--- |
| [RAG Techniques](https://github.com/NirDiamant/RAG_Techniques) | 用示例笔记本比较检索增强方法 |
| [OpenAI Cookbook](https://github.com/openai/openai-cookbook) | 从可运行代码中挑 API 调用与应用示例 |
| [Gemini API Cookbook](https://github.com/google-gemini/cookbook) | 从入门笔记本到多模态应用示例 |
| [Claude Cookbooks](https://github.com/anthropics/claude-cookbooks) | 按任务查 Claude 的代码与实现指南 |
| [Hugging Face Cookbook](https://github.com/huggingface/cookbook) | 参考社区用开源模型搭应用的实例 |
| [Google Cloud Gen AI](https://github.com/GoogleCloudPlatform/generative-ai) | 查云端部署和生成式 AI 应用示例 |
| [DeepSeek](https://github.com/deepseek-ai/awesome-deepseek-integration) | 查哪些应用支持接入 |
| [Gemini](https://github.com/ZeroLu/awesome-gemini-ai) | 浏览应用和开发资源 |
| [GPT](https://github.com/formulahendry/awesome-gpt) | 通用项目与工具 |

[↑ 任务目录](#tasks)

## Run locally

**本地部署** · 硬件比较、运行框架、加速

| 合集 | 从这里能找到什么 |
| :--- | :--- |
| [GPU Benchmarks](https://github.com/XiongjieDai/GPU-Benchmarks-on-LLM-Inference) | 比较 NVIDIA 多卡与 Apple Silicon 的大模型推理记录 |
| [Local LLM](https://github.com/rafska/awesome-local-llm) | 比较本地运行平台 |
| [Ollama](https://github.com/EndoTheDev/Awesome-Ollama) | 找兼容的客户端和开发框架 |
| [Inference](https://github.com/xlite-dev/Awesome-LLM-Inference) | 研究推理速度与显存优化 |

[↑ 任务目录](#tasks)

## Train and evaluate

**训练与评测** · 训练示例、测试用例、指标

| 合集 | 从这里能找到什么 |
| :--- | :--- |
| [PyTorch Examples](https://github.com/pytorch/examples) | 对照不同任务的训练示例 |
| [OpenAI Evals](https://github.com/openai/evals) | 查已有评测用例注册表，选可复用的测试 |
| [LM Evaluation Harness](https://github.com/EleutherAI/lm-evaluation-harness) | 查评测任务库，选择数据集和计分方式 |

[↑ 任务目录](#tasks)

## Study video generation

**研究视频生成** · 可控生成、扩散、世界模型

| 合集 | 从这里能找到什么 |
| :--- | :--- |
| [Controllable video](https://github.com/Tonyiyi/Awesome-Controllable-Video-Generation) | 研究如何控制主体、动作和镜头 |
| [Text to video](https://github.com/soraw-si/Awesome-Text-to-Video-Generation) | 只看文字驱动的视频生成研究 |
| [Video generation studies](https://github.com/AlonzoLeeeooo/awesome-video-generation) | 按研究方向浏览生成论文 |
| [Video diffusion](https://github.com/showlab/Awesome-Video-Diffusion) | 从扩散模型看生成、编辑和恢复 |
| [World models](https://github.com/knightnemo/Awesome-World-Models) | 延伸到环境动态预测和交互模拟 |

[↑ 任务目录](#tasks)

---

### Recommend a collection · 推荐合集

[提交推荐](https://github.com/qianjinhao/awesome-model-lists/issues/new)时，请写明要完成的任务、合集地址，以及其中两个值得看的条目。只有单个工具、单篇文章或单条提示词的项目不单独收录。欢迎指正失效链接和分类错误。

When submitting a collection, include the task, URL and two useful entries. Please disclose affiliations. Collections in any language are welcome.

**2026-12-30** · Reviewed repository status and README scope. Individual tools, prompts and benchmark results have not been independently tested.
