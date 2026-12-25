// 句式均为原创写作模板。论文链接用于回查案例，方括号表示需按研究事实替换的内容。
window.WRITING = [
  {
    "section": "摘要",
    "locator": "Abstract",
    "title": "把设计直觉写成可检验的假设",
    "goal": "让读者知道两个模态为什么要交替出现，以及如何判断它们互补。",
    "frame": [
      "交代任务",
      "提出未知",
      "给出分工",
      "说明验证方法"
    ],
    "phrases": [
      [
        "remain unclear",
        "指出具体未知"
      ],
      [
        "play complementary roles",
        "强调互补分工"
      ],
      [
        "alternate between",
        "描述交替操作"
      ],
      [
        "on held-out tasks",
        "限定泛化范围"
      ]
    ],
    "templates": [
      "It remains unclear when [modality A] supplies information that [modality B] cannot recover on its own.",
      "We test this hypothesis by alternating [operation A] with [operation B] and measuring [metric] on [held-out tasks]."
    ],
    "tip": "Abstract · ThinkMorph 先问怎样的图文交错推理才有意义，再用图像操作和语言推导解释分工。写自己的摘要时，补上检验互补性的对照条件。",
    "venue": "ICLR",
    "year": 2026,
    "paper": "ThinkMorph: Emergent Properties in Multimodal Interleaved Chain-of-Thought Reasoning",
    "url": "https://proceedings.iclr.cc/paper_files/paper/2026/hash/e5095602ad1c6a835e2b643ec4ed97d0-Abstract-Conference.html"
  },
  {
    "section": "摘要",
    "locator": "Abstract",
    "title": "用一个混杂因素引出新基准",
    "goal": "说明已有分数混合了哪些能力，新题目如何降低其中一种能力的影响。",
    "frame": [
      "指出混杂",
      "解释后果",
      "交代题源",
      "验证难度"
    ],
    "phrases": [
      [
        "conflate A with B",
        "混淆两项能力"
      ],
      [
        "draw on",
        "说明题目来源"
      ],
      [
        "limit reliance on",
        "减少对某因素的依赖"
      ],
      [
        "span five categories",
        "交代类别覆盖"
      ]
    ],
    "templates": [
      "A low score on [benchmark] could reflect either [skill gap] or unfamiliarity with [domain].",
      "We construct [dataset] from [source] and use [diagnostic] to estimate how much [factor] affects performance."
    ],
    "tip": "Abstract · VisualPuzzles 用五类推理题降低专业知识门槛，并与 MMMU 比较。题目经过筛选只能支持“降低依赖”，彻底排除知识影响还需额外证据。",
    "venue": "ICML",
    "year": 2026,
    "paper": "VisualPuzzles: Decoupling Multimodal Reasoning Evaluation from Domain Knowledge",
    "url": "https://proceedings.mlr.press/v306/song26s.html"
  },
  {
    "section": "摘要",
    "locator": "Abstract",
    "title": "给反常结果补齐对照和范围",
    "goal": "把最吸引人的数字放进明确的模型、数据和评测条件里。",
    "frame": [
      "限定起点",
      "报告变化",
      "补强对照",
      "限定结论"
    ],
    "phrases": [
      [
        "a single selected example",
        "指出样本经过选择"
      ],
      [
        "under the same protocol",
        "说明协议一致"
      ],
      [
        "from X to Y",
        "同时报告起点和终点"
      ],
      [
        "after accounting for",
        "扣除已知因素"
      ]
    ],
    "templates": [
      "On [dataset], training [model] on [selected subset] raises [metric] from [A] to [B], compared with [C] using [larger set].",
      "After accounting for [alternative explanation], [size] of the observed gain remains on [evaluation set]."
    ],
    "tip": "Abstract · 单样本 RLVR 在 MATH500 上报告了 36.0% 到 73.6% 的变化，还给出 1.2k 子集对照和格式修正后的收益。这里的样本经过挑选，不能推成任意一条都有效。",
    "venue": "NeurIPS",
    "year": 2025,
    "paper": "Reinforcement Learning for Reasoning in Large Language Models with One Training Example",
    "url": "https://proceedings.neurips.cc/paper_files/paper/2025/file/b1ea3f93167c55f3fc2999b68a170ff3-Paper-Conference.pdf#page=1"
  },
  {
    "section": "引言",
    "locator": "Introduction · p. 1",
    "title": "从任务定义落到一次具体失败",
    "goal": "让跨方向读者能指出输入、预期输出和当前方法的错误位置。",
    "frame": [
      "界定输入输出",
      "描述已有优势",
      "指出失败表现",
      "解释改进成本"
    ],
    "phrases": [
      [
        "map a query to",
        "建立输入输出关系"
      ],
      [
        "localize the referent",
        "定位指代对象"
      ],
      [
        "struggle to distinguish",
        "说明易混淆情形"
      ],
      [
        "require region-level labels",
        "指出标注成本"
      ]
    ],
    "templates": [
      "Given [input] and [query], [task] requires the model to identify [target] and return [output].",
      "A model can correctly describe [scene] yet select [distractor] when [critical cue] determines the answer."
    ],
    "tip": "Introduction · p. 1 · GroundingAgent 的引言用图 1 连接“会描述场景”和“能否给出正确边框”，随后说明框级标注的成本。一个失败例可以提出问题，失败有多普遍还要看统计。",
    "venue": "AAAI",
    "year": 2026,
    "paper": "Connecting the Dots: Training-Free Visual Grounding via Agentic Reasoning",
    "url": "https://ojs.aaai.org/index.php/AAAI/article/download/37709/41671#page=1"
  },
  {
    "section": "引言",
    "locator": "§1 Introduction",
    "title": "把研究问题写成预算下的选择",
    "goal": "给泛泛的“怎样更强”补上可选策略、预算和比较指标。",
    "frame": [
      "限定资源",
      "列出选择",
      "引入调节因素",
      "预告验证"
    ],
    "phrases": [
      [
        "allocate a fixed budget",
        "分配固定预算"
      ],
      [
        "trade off A against B",
        "权衡两种开销"
      ],
      [
        "as a function of difficulty",
        "考察难度依赖"
      ],
      [
        "under matched compute",
        "限定等计算量比较"
      ]
    ],
    "templates": [
      "How should we allocate [budget] between [strategy A] and [strategy B] to maximize [metric]?",
      "We examine whether the preferred allocation changes with [instance property] while holding [resource] fixed."
    ],
    "tip": "§1 Introduction · Snell 等人将推理时计算量写成一个分配问题，并讨论题目难度如何改变选择。若使用模型估计难度，要交代估计开销是否计入预算。",
    "venue": "ICLR",
    "year": 2025,
    "paper": "Scaling LLM Test-Time Compute Optimally Can be More Effective than Scaling Parameters for Reasoning",
    "url": "https://proceedings.iclr.cc/paper_files/paper/2025/file/1b623663fd9b874366f3ce019fdfdd44-Paper-Conference.pdf#page=1"
  },
  {
    "section": "引言",
    "locator": "Introduction · p. 1",
    "title": "让数据和方法各回答一个问题",
    "goal": "同时发布基准和算法时，解释两者如何围绕同一个失败现象展开。",
    "frame": [
      "指出场景变化",
      "拆分两个难点",
      "对应两个贡献",
      "说明联合验证"
    ],
    "phrases": [
      [
        "trace an answer back to",
        "追溯答案依据"
      ],
      [
        "evaluate evidence quality",
        "衡量证据质量"
      ],
      [
        "retain salient frames",
        "保留关键帧"
      ],
      [
        "test the resulting model on",
        "交代验证对象"
      ]
    ],
    "templates": [
      "In [setting], [failure] is hard to diagnose because [metric] does not reveal which [evidence] the model used.",
      "We introduce [benchmark] to measure [behavior] and develop [method] to preserve [information] under [constraint]."
    ],
    "tip": "Introduction · p. 1 · 长视频工作以 EV2-Bench 检查时空证据，以 DynamicSelect 压缩冗余视觉信息。把“测什么”和“改什么”分别写清，再解释二者如何一起验证主张。",
    "venue": "AAAI",
    "year": 2026,
    "paper": "Seeing Is Believing: Grounding Long-Video Understanding in Spatio-Temporal Visual Evidence",
    "url": "https://ojs.aaai.org/index.php/AAAI/article/download/38031/41993#page=1"
  },
  {
    "section": "相关工作",
    "locator": "§3.1 · p. 3",
    "title": "沿同一条轴区分相邻任务",
    "goal": "先比较输入条件和推理时可见的信息，解释为何相邻任务的结果不能直接互换。",
    "frame": [
      "找出共同目标",
      "列出可见输入",
      "定位额外难点",
      "限定比较范围"
    ],
    "phrases": [
      [
        "share the goal of",
        "概括共同目标"
      ],
      [
        "assume access to",
        "明确额外信息"
      ],
      [
        "proceed frame by frame",
        "说明在线处理方式"
      ],
      [
        "require temporal consistency",
        "引出跨帧要求"
      ]
    ],
    "templates": [
      "Both [task A] and [task B] require [shared output], but they differ in the information available at [stage].",
      "In [task], the model must infer [target] from [cue] and maintain [property] across [units]."
    ],
    "tip": "§3.1 · p. 3 · GLUS 比较 VOS 的首帧掩码、RefVOS 的语言指令与图像分割的单帧设定。把输入条件写清后，整段定位与跨帧一致性这两个难点就有了依据。",
    "venue": "CVPR",
    "year": 2025,
    "paper": "GLUS: Global-Local Reasoning Unified into A Single Large Language Model for Video Segmentation",
    "url": "https://openaccess.thecvf.com/content/CVPR2025/papers/Lin_GLUS_Global-Local_Reasoning_Unified_into_A_Single_Large_Language_Model_CVPR_2025_paper.pdf#page=3"
  },
  {
    "section": "相关工作",
    "locator": "§2 末段 · p. 4",
    "title": "写清与最近工作的机制差异",
    "goal": "围绕一条具体信息路径梳理文献，让人能指出新设计插在何处。",
    "frame": [
      "概括主流路径",
      "举代表方法",
      "限定困难输入",
      "引出新增环节"
    ],
    "phrases": [
      [
        "build on",
        "说明继承部分"
      ],
      [
        "refine candidate masks",
        "描述已有能力"
      ],
      [
        "rely on explicit descriptions",
        "揭示输入假设"
      ],
      [
        "insert a reasoning stage",
        "点明新增操作"
      ]
    ],
    "templates": [
      "Prior pipelines [references] map [input] to [output] through [shared operation].",
      "For [hard cases], we retain [existing component] and introduce [operation] before [stage] to infer [missing information]."
    ],
    "tip": "§2 末段 · p. 4 · RSVP 在方法节前从检测再分割的流程谈到隐式问题缺少推理环节，随后交代区域提议如何接入分割。引用时只把这一局限归给采用相应假设的方法。",
    "venue": "ACL",
    "year": 2025,
    "paper": "RSVP: Reasoning Segmentation via Visual Prompting and Multi-modal Chain-of-Thought",
    "url": "https://aclanthology.org/2025.acl-long.715.pdf#page=4"
  },
  {
    "section": "相关工作",
    "locator": "§2.1–2.2 · Related Works",
    "title": "让相邻两条研究路线自然衔接",
    "goal": "先说明一类工作缺什么，再看另一类工作补足这点需要付出什么代价。",
    "frame": [
      "归纳直接预测方法",
      "转向显式规划",
      "指出监督成本",
      "提出待解问题"
    ],
    "phrases": [
      [
        "predict actions directly",
        "概括直接预测路线"
      ],
      [
        "incorporate intermediate goals",
        "引入中间目标"
      ],
      [
        "depend on curated traces",
        "说明过程标注依赖"
      ],
      [
        "leave open the question of",
        "引出未决问题"
      ]
    ],
    "templates": [
      "One line of work [citations] learns [mapping] directly from [demonstrations], leaving [intermediate decision] implicit.",
      "A second line [citations] makes [decision] explicit through [supervision], raising the question of how to obtain [benefit] with [available signal]."
    ],
    "tip": "§2.1–2.2 · Related Works · ThinkAct 先梳理视觉语言动作模型，再讨论显式中间规划的训练成本。两个小节都围绕“如何从观察得到动作”展开，后一个小节延续前文留下的问题。",
    "venue": "NeurIPS",
    "year": 2025,
    "paper": "ThinkAct: Vision-Language-Action Reasoning via Reinforced Visual Latent Planning",
    "url": "https://papers.nips.cc/paper_files/paper/2025/file/7749f9c0d5ff109231be21e910a3ced2-Paper-Conference.pdf"
  },
  {
    "section": "方法",
    "locator": "§3.1–3.2 · Eqs. 1–2",
    "title": "先定义任务，再写模型接口",
    "goal": "让读者能区分任务要求的输出、网络内部的表示和最终解码结果。",
    "frame": [
      "定义输入索引",
      "指定目标输出",
      "引出中间表示",
      "说明如何解码"
    ],
    "phrases": [
      [
        "denote the sequence by",
        "为序列命名"
      ],
      [
        "for each time step",
        "明确时间范围"
      ],
      [
        "encode the target as",
        "定义目标表示"
      ],
      [
        "decode a mask from",
        "说明解码输入"
      ]
    ],
    "templates": [
      "Let [symbol] denote the sequence of [inputs], indexed by [index] from [start] to [end].",
      "The encoder represents [target] as [state], which the decoder combines with [features] to predict [output] for each [unit]."
    ],
    "tip": "§3.1–3.2 · Eqs. 1–2 · GLUS 先用式 1 定义整段视频和表达式到逐帧掩码的映射，再用式 2 介绍 LISA 的分割标记。中间的标记和像素掩码应使用不同符号。",
    "venue": "CVPR",
    "year": 2025,
    "paper": "GLUS: Global-Local Reasoning Unified into A Single Large Language Model for Video Segmentation",
    "url": "https://openaccess.thecvf.com/content/CVPR2025/papers/Lin_GLUS_Global-Local_Reasoning_Unified_into_A_Single_Large_Language_Model_CVPR_2025_paper.pdf"
  },
  {
    "section": "方法",
    "locator": "Abstract · SPARC",
    "title": "把两阶段方法写成一条信息流",
    "goal": "让第二阶段读取什么、哪一部分可以独立扩展一目了然。",
    "frame": [
      "说明瓶颈",
      "描述搜索",
      "传递结果",
      "交代资源分配"
    ],
    "phrases": [
      [
        "identify candidate regions",
        "选择候选区域"
      ],
      [
        "condition the answer on",
        "说明预测依据"
      ],
      [
        "allocate more tokens to",
        "区分预算去向"
      ],
      [
        "at a lower resolution",
        "限定处理尺度"
      ]
    ],
    "templates": [
      "Given [query], [stage A] searches [input] for [candidates] and passes [representation] to [stage B].",
      "This interface lets us vary [budget A] independently of [budget B] while preserving [shared input]."
    ],
    "tip": "Abstract · SPARC · SPARC 在低分辨率输入上搜索，再对选中区域分配更高分辨率。两阶段的价值在于可分开调预算，写作时要说明哪些信息会传给下一阶段。",
    "venue": "ICML",
    "year": 2026,
    "paper": "SPARC: Separating Perception And Reasoning Circuits for Test-time Scaling of VLMs",
    "url": "https://proceedings.mlr.press/v306/avogaro26a.html"
  },
  {
    "section": "方法",
    "locator": "Abstract · two-stage training",
    "title": "说清同一份标签怎样用两次",
    "goal": "逐阶段交代监督信号的来源和训练目标，防止读者把答案正确等同于推理过程正确。",
    "frame": [
      "说明原始标注",
      "构造训练样本",
      "生成偏好对",
      "明确监督粒度"
    ],
    "phrases": [
      [
        "augment short answers with",
        "补充解释"
      ],
      [
        "sample candidate solutions",
        "采样多条解答"
      ],
      [
        "form preference pairs",
        "构建偏好对"
      ],
      [
        "use as an outcome signal",
        "用作结果监督"
      ]
    ],
    "templates": [
      "We first pair [original labels] with [generated explanations] to train [model] on [objective].",
      "We then compare each candidate’s [output] with [reference] and form preference pairs for [training stage]."
    ],
    "tip": "Abstract · two-stage training · Zhang 等人先补充推理文本，再用短答案判别候选并进行 DPO。结果标签可以筛选答案，逐步正确性仍需要过程级验证。",
    "venue": "ACL",
    "year": 2025,
    "paper": "Improve Vision Language Model Chain-of-thought Reasoning",
    "url": "https://aclanthology.org/2025.acl-long.82.pdf#page=1"
  },
  {
    "section": "方法",
    "locator": "Eq. 2 · p. 5",
    "title": "交代损失函数究竟优化什么",
    "goal": "写明训练阶段模型可以走哪些路径、什么输出接受监督、哪些中间量仅作条件。",
    "frame": [
      "定义策略和输入",
      "描述可选分支",
      "列出目标项",
      "指明监督对象"
    ],
    "phrases": [
      [
        "invoke a tool",
        "调用工具"
      ],
      [
        "condition on the edited input",
        "使用编辑后的输入"
      ],
      [
        "penalize divergence from",
        "限制偏离参照"
      ],
      [
        "apply the loss to",
        "指明损失对象"
      ]
    ],
    "templates": [
      "If [policy] invokes [tool], the next step receives [tool output] alongside [original input]. Otherwise, generation continues from [state].",
      "We apply [objective] to [final output] and weight [regularizer] by [coefficient]. Intermediate [actions] receive [type of supervision]."
    ],
    "tip": "Eq. 2 · p. 5 · VTool-R1 在式 2 后分别写出调用工具和直接回答的条件，说明最终回答进入目标函数，中间工具请求没有单独的直接优化项。",
    "venue": "ICLR",
    "year": 2026,
    "paper": "VTool-R1: VLMs Learn to Think with Images via Reinforcement Learning on Multimodal Tool Use",
    "url": "https://proceedings.iclr.cc/paper_files/paper/2026/file/7e6f445a74cdb71931aac64f1e3f49c9-Paper-Conference.pdf#page=5"
  },
  {
    "section": "实验设置",
    "locator": "Datasets and Evaluation Metrics · p. 6",
    "title": "给每个任务匹配数据和指标",
    "goal": "用一张清楚的对应关系解释为何要列多个数据集。",
    "frame": [
      "按任务分组",
      "说明测试切分",
      "指定指标",
      "交代分组维度"
    ],
    "phrases": [
      [
        "evaluate separately on",
        "分开评估"
      ],
      [
        "stratify by difficulty",
        "按难度分层"
      ],
      [
        "assess boundary accuracy",
        "衡量边界精度"
      ],
      [
        "follow the official split",
        "遵循官方划分"
      ]
    ],
    "templates": [
      "For [task A], we evaluate [metric A] on [split A], grouping examples by [attribute].",
      "For [task B], we report [metric B] on [split B] to capture [property] that [metric A] does not measure."
    ],
    "tip": "Datasets and Evaluation Metrics · p. 6 · FastReasonSeg 用 JiTBench 与 RVTBench 评视频，用 ReasonSeg 与 LLM-Seg40K 评图像。视频的区域与轮廓指标和图像的两种 IoU 各有定义，跨任务比较时应分别解读。",
    "venue": "CVPR",
    "year": 2026,
    "paper": "Fast Reasoning Segmentation for Images and Videos",
    "url": "https://openaccess.thecvf.com/content/CVPR2026/papers/Shen_Fast_Reasoning_Segmentation_for_Images_and_Videos_CVPR_2026_paper.pdf#page=6"
  },
  {
    "section": "实验设置",
    "locator": "§4.1 · Metrics",
    "title": "把指标定义写到可复算",
    "goal": "名称相近的指标并列出现时，说明先算比例还是先累加，谁贡献的权重更大。",
    "frame": [
      "指定评测单位",
      "定义分子分母",
      "说明聚合顺序",
      "交代异常样本"
    ],
    "phrases": [
      [
        "average over images",
        "按图像平均"
      ],
      [
        "pool the counts",
        "汇总计数"
      ],
      [
        "weight each instance equally",
        "每个实例等权"
      ],
      [
        "exclude invalid cases",
        "排除无效样本"
      ]
    ],
    "templates": [
      "We compute [metric A] by averaging the per-[unit] ratios over [N] valid examples.",
      "For [metric B], we sum [numerator] and [denominator] separately before division and handle [edge case] by [rule]."
    ],
    "tip": "§4.1 · Metrics · RSVP 分别定义了逐图 IoU 均值和交并面积先累加再求比的 cIoU。后一种方式给并集大的图更高权重，自己的实现还应说明并集为空如何处理。",
    "venue": "ACL",
    "year": 2025,
    "paper": "RSVP: Reasoning Segmentation via Visual Prompting and Multi-modal Chain-of-Thought",
    "url": "https://aclanthology.org/2025.acl-long.715.pdf#page=6"
  },
  {
    "section": "实验设置",
    "locator": "Abstract · dense comparisons",
    "title": "写清模型规模和计算量怎么配平",
    "goal": "稀疏模型、蒸馏和推理加速都需要一个明确的资源比较口径。",
    "frame": [
      "列总容量",
      "列激活量",
      "设置对照组",
      "说明实测成本"
    ],
    "phrases": [
      [
        "total parameter count",
        "报告总容量"
      ],
      [
        "active parameters per token",
        "报告每个词元的激活量"
      ],
      [
        "match the compute budget",
        "对齐计算预算"
      ],
      [
        "measure end-to-end latency",
        "实测端到端时延"
      ]
    ],
    "templates": [
      "We compare [sparse model] with dense baselines matched separately for [active parameters] and [computation].",
      "We measure [latency statistic] on [hardware] with [batch size] and [input size], including [preprocessing steps]."
    ],
    "tip": "Abstract · dense comparisons · Time-MoE 明确区分按激活参数和等计算预算进行的比较。实际延迟还受硬件和路由开销影响，声称运行更快时需要另测。",
    "venue": "ICLR",
    "year": 2025,
    "paper": "Time-MoE: Billion-Scale Time Series Foundation Models with Mixture of Experts",
    "url": "https://proceedings.iclr.cc/paper_files/paper/2025/hash/558d48c1f08675daa636e09bfe94a89e-Abstract-Conference.html"
  },
  {
    "section": "主实验",
    "locator": "Image reasoning segmentation · p. 7",
    "title": "从主表中选出一组有解释力的数字",
    "goal": "先报告最能回答研究问题的比较，再检查同一模式是否出现在另一个切分。",
    "frame": [
      "限定条件",
      "给出原值",
      "计算绝对差",
      "检查另一切分"
    ],
    "phrases": [
      [
        "exceed the baseline by",
        "报告绝对差"
      ],
      [
        "on the long-query split",
        "限定长问题切分"
      ],
      [
        "a comparable margin",
        "描述相近增幅"
      ],
      [
        "in absolute terms",
        "明确绝对增量"
      ]
    ],
    "templates": [
      "On [split], [method] scores [A] on [metric], exceeding [baseline] by [absolute difference].",
      "The margin changes from [delta A] on [split A] to [delta B] on [split B], with [condition] held fixed."
    ],
    "tip": "Image reasoning segmentation · p. 7 · FastReasonSeg-8B 和 JiT 的 API 版本在 ReasonSeg 短问题上的 gIoU 分别为 0.746 和 0.618。差值是 0.128，换到百分制相差 12.8 个百分点，直接写提高 12.8% 会混淆量纲。",
    "venue": "CVPR",
    "year": 2026,
    "paper": "Fast Reasoning Segmentation for Images and Videos",
    "url": "https://openaccess.thecvf.com/content/CVPR2026/papers/Shen_Fast_Reasoning_Segmentation_for_Images_and_Videos_CVPR_2026_paper.pdf#page=7"
  },
  {
    "section": "主实验",
    "locator": "Table 2(a) · p. 7",
    "title": "判断换骨干后结论是否成立",
    "goal": "每个骨干和自己的基线比，区分改动带来的增量与骨干本身的强弱。",
    "frame": [
      "建立成对基线",
      "分别计算增益",
      "检查方向",
      "限定外推范围"
    ],
    "phrases": [
      [
        "relative to its own baseline",
        "相对于各自基线"
      ],
      [
        "across both backbones",
        "覆盖两种骨干"
      ],
      [
        "of similar magnitude",
        "说明量级相近"
      ],
      [
        "within the tested range",
        "限定实测范围"
      ]
    ],
    "templates": [
      "With [backbone A], [method] changes [metric] from [A1] to [A2]. With [backbone B], the corresponding values are [B1] and [B2].",
      "The direction of the change is consistent across [tested variants], although its magnitude varies with [factor]."
    ],
    "tip": "Table 2(a) · p. 7 · LaVer 在 ReasonSeg 上将 SigLIP 2 的总体 gIoU 从 51.53 提至 52.89，将 CLIP 的结果从 48.26 提至 49.43。两组相对各自基线都有收益，证据范围是这两种编码器。",
    "venue": "CVPR",
    "year": 2026,
    "paper": "Unleashing the Intrinsic Visual Representation Capability of Multimodal Large Language Models",
    "url": "https://openaccess.thecvf.com/content/CVPR2026/papers/Li_Unleashing_the_Intrinsic_Visual_Representation_Capability_of_Multimodal_Large_Language_CVPR_2026_paper.pdf#page=7"
  },
  {
    "section": "主实验",
    "locator": "Abstract · RBench-V",
    "title": "用人类参照解释基准难度",
    "goal": "把模型排名转换为可解释的能力差距，避免混用不同评测口径。",
    "frame": [
      "点明任务",
      "给出模型值",
      "交代参照",
      "说明剩余难点"
    ],
    "phrases": [
      [
        "the highest score among",
        "限定参评模型"
      ],
      [
        "a human reference score",
        "引入人工参照"
      ],
      [
        "trail by",
        "量化落后幅度"
      ],
      [
        "leave room for improvement in",
        "定位改进空间"
      ]
    ],
    "templates": [
      "Among [evaluated models], [model] achieves the highest [metric] at [value] on [benchmark].",
      "Human participants score [human score] under [protocol], leaving a gap of [difference] percentage points on [task]."
    ],
    "tip": "Abstract · RBench-V · RBench-V 摘要并列呈现 o3 的 25.8% 和人的 82.3%。复用这种写法时，应交代人和模型是否答同一批题、是否可用工具、如何计分。",
    "venue": "NeurIPS",
    "year": 2025,
    "paper": "RBench-V: A Primary Assessment for Visual Reasoning Models with Multimodal Outputs",
    "url": "https://papers.nips.cc/paper_files/paper/2025/file/f0430903a14db90e5ce96f101902d6d7-Paper-Datasets_and_Benchmarks_Track.pdf#page=1"
  },
  {
    "section": "消融实验",
    "locator": "§4.3 · Table 3 / Figure 6",
    "title": "用替换实验说明一个模块的作用",
    "goal": "定义每个变体实际执行什么操作，量化变化后再用局部图解释症状。",
    "frame": [
      "确认完整模型",
      "定义替换路径",
      "报告劣化",
      "关联局部现象"
    ],
    "phrases": [
      [
        "replace A with B",
        "定义替代实现"
      ],
      [
        "keep the rest fixed",
        "固定其他设置"
      ],
      [
        "a lower score is better",
        "说明指标方向"
      ],
      [
        "introduce visible artifacts",
        "描述可见失真"
      ]
    ],
    "templates": [
      "To test [component], we replace it with [alternative] while keeping [shared settings] fixed.",
      "This raises [lower-is-better metric] from [A] to [B] and introduces [artifact] in [region] of Figure [number]."
    ],
    "tip": "§4.3 · Table 3 / Figure 6 · VideoScene 的表 3 与图 6 共同呈现变体。移除 DDPNet 后 FVD 从 97.53 增至 106.28，数值上升代表性能变差。另一个变体改用常规蒸馏，正文明确解释了替换内容。",
    "venue": "CVPR",
    "year": 2025,
    "paper": "VideoScene: Distilling Video Diffusion Model to Generate 3D Scenes in One Step",
    "url": "https://openaccess.thecvf.com/content/CVPR2025/papers/Wang_VideoScene_Distilling_Video_Diffusion_Model_to_Generate_3D_Scenes_in_CVPR_2025_paper.pdf"
  },
  {
    "section": "消融实验",
    "locator": "Abstract · selection accuracy",
    "title": "区分局部环节和端到端效果",
    "goal": "替换中间输入时标清哪些样本进入下一环，防止把理想化表现当成整体收益。",
    "frame": [
      "标明被测环节",
      "替换中间输入",
      "定义分母",
      "限定解释"
    ],
    "phrases": [
      [
        "at the selection stage",
        "限定被测阶段"
      ],
      [
        "substitute a reference for",
        "用参照输入替换"
      ],
      [
        "conditional on",
        "说明入选条件"
      ],
      [
        "end-to-end accuracy",
        "标注全流程准确率"
      ]
    ],
    "templates": [
      "To isolate [stage], we replace [predicted input] with [reference input] and evaluate [metric] on [eligible examples].",
      "The resulting [score] measures [stage] under [condition]. The full pipeline achieves [overall score] on [population]."
    ],
    "tip": "Abstract · selection accuracy · GroundingAgent 的摘要同时给出平均定位准确率 65.1% 和替换描述后约 90% 的候选选择准确率。两者对应不同环节，不能直接相减来估算模块贡献。",
    "venue": "AAAI",
    "year": 2026,
    "paper": "Connecting the Dots: Training-Free Visual Grounding via Agentic Reasoning",
    "url": "https://ojs.aaai.org/index.php/AAAI/article/download/37709/41671#page=1"
  },
  {
    "section": "消融实验",
    "locator": "NeurIPS 2026 会议海报 · §3",
    "title": "用同一接口比较多种替代信号",
    "goal": "回答改进究竟依赖选定信号，还是任意额外加权都能奏效。",
    "frame": [
      "提出替代解释",
      "保留训练框架",
      "替换信号",
      "跨模型检查"
    ],
    "phrases": [
      [
        "use a common training recipe",
        "固定训练配方"
      ],
      [
        "swap the weighting signal",
        "替换权重信号"
      ],
      [
        "a random subset of equal size",
        "等量随机子集"
      ],
      [
        "hold across model families",
        "检查跨模型趋势"
      ]
    ],
    "templates": [
      "We keep [architecture and objective] fixed and vary only the signal used to compute [weight].",
      "Across [model families], [proposed signal] exceeds the strongest alternative by [range] on [metric]."
    ],
    "tip": "NeurIPS 2026 会议海报 · §3 · RECAP 的会议海报在同一框架中把视觉回看信号与词元熵、logit 间隔、隐状态范数比较，还给出等量随机注意力头对照。这里引用的是海报中的实验表。",
    "venue": "NeurIPS",
    "year": 2026,
    "paper": "RECAP: Looking Once Is Not Enough for Vision-Language Reasoning",
    "url": "https://neurips.cc/media/neurips-2026/Slides/152270.pdf"
  },
  {
    "section": "机制分析",
    "locator": "Figure 7 · p. 9",
    "title": "散点图中先说每个点和分母",
    "goal": "说明右移、上移各代表什么，再解释总体趋势和分组差异。",
    "frame": [
      "指定观测单位",
      "定义两轴",
      "报告相关性",
      "限定解释"
    ],
    "phrases": [
      [
        "each dot represents",
        "定义单个点"
      ],
      [
        "among incorrect predictions",
        "明确条件分母"
      ],
      [
        "a positive association",
        "描述正相关"
      ],
      [
        "within the subgroup",
        "限定子群体"
      ]
    ],
    "templates": [
      "Each dot represents [unit]. The horizontal axis shows [X], and the vertical axis shows the share of [event] among [denominator].",
      "The correlation between [X] and [Y] is [r] overall and [r subgroup] within [subset]."
    ],
    "tip": "Figure 7 · p. 9 · 这张图每个点代表一个模型。越往右，正确率越高。越往上，所有错误中误答美国情境的比例越高。这个比例上升，仍可能伴随错误总数下降。",
    "venue": "ACL",
    "year": 2026,
    "paper": "Location Not Found: Exposing Implicit Local and Global Biases in Multilingual LLMs",
    "url": "https://aclanthology.org/2026.acl-long.1344.pdf#page=9"
  },
  {
    "section": "机制分析",
    "locator": "Figure 2 · p. 5",
    "title": "折线图中找两条曲线分开的时刻",
    "goal": "区分训练表现饱和与测试表现停止改善，明确观察区间。",
    "frame": [
      "指定横轴",
      "指出平台期",
      "比较后续变化",
      "检查对照曲线"
    ],
    "phrases": [
      [
        "level off near",
        "进入平台期"
      ],
      [
        "continue to improve beyond",
        "在某点之后仍提升"
      ],
      [
        "over the same interval",
        "统一比较区间"
      ],
      [
        "diverge after",
        "说明趋势开始分离"
      ]
    ],
    "templates": [
      "Training [metric] levels off near step [t], while test [metric] continues to rise through step [u].",
      "Over the same interval, [control] changes by [delta], suggesting that [pattern] depends on [condition]."
    ],
    "tip": "Figure 2 · p. 5 · 这篇 RLVR 论文的两条单样本训练曲线都在第 100 步前趋于饱和，但测试表现继续提高。图中还提供 1.2k 样本对照，避免把这个现象推广到所有训练规模。",
    "venue": "NeurIPS",
    "year": 2025,
    "paper": "Reinforcement Learning for Reasoning in Large Language Models with One Training Example",
    "url": "https://proceedings.neurips.cc/paper_files/paper/2025/file/b1ea3f93167c55f3fc2999b68a170ff3-Paper-Conference.pdf#page=5"
  },
  {
    "section": "机制分析",
    "locator": "Figures 1–2 · pp. 2–3",
    "title": "用干预实验检验注意力趋势",
    "goal": "将可视化现象和模型行为联系起来，明确遮蔽发生在什么位置。",
    "frame": [
      "观察注意力",
      "定义干预点",
      "固定前缀",
      "比较行为"
    ],
    "phrases": [
      [
        "mask visual tokens",
        "遮蔽视觉词元"
      ],
      [
        "at a fixed cutoff",
        "在指定位置截断"
      ],
      [
        "preserve the prefix",
        "保留前文"
      ],
      [
        "measure sensitivity to",
        "衡量对干预的敏感性"
      ]
    ],
    "templates": [
      "We split each response into [K] equal intervals by token count and remove [signal] after interval [k], retaining [prefix].",
      "A smaller gap from [unmasked baseline] at later cutoffs suggests reduced sensitivity to [signal] during [stage]."
    ],
    "tip": "Figures 1–2 · pp. 2–3 · TVC 将输出按长度分为八段，保留前缀并移除图像后续写，再结合分层注意力曲线解读。横轴若是长度比例，就不能把每一段都认作固定的语义步骤。",
    "venue": "ACL",
    "year": 2025,
    "paper": "Mitigating Visual Forgetting via Take-along Visual Conditioning for Multi-modal Long CoT Reasoning",
    "url": "https://aclanthology.org/2025.acl-long.257.pdf#page=2"
  },
  {
    "section": "机制分析",
    "locator": "Abstract · pass@k",
    "title": "区分单次命中和多次采样覆盖",
    "goal": "当方法排序随预算变化时，解释两个区间分别衡量什么。",
    "frame": [
      "定义采样成功",
      "给定两档预算",
      "报告排序变化",
      "限制能力结论"
    ],
    "phrases": [
      [
        "at a small sampling budget",
        "限定低预算"
      ],
      [
        "solve at least once",
        "界定成功事件"
      ],
      [
        "reverse the ranking",
        "描述排名反转"
      ],
      [
        "within the sampled set",
        "限定可观察范围"
      ]
    ],
    "templates": [
      "We estimate pass@[k] as the probability that at least one of [k] samples solves [problem] under [decoding protocol].",
      "At [small k], [A] leads [B] by [gap]. At [large k], the ranking reverses, with [B] ahead by [gap]."
    ],
    "tip": "Abstract · pass@k · Yue 等人报告部分对照中 RLVR 在小 k 领先、基础模型在大 k 反超。应同时给出采样设置和验证方式，有限预算下没采到正确解无法证明能力不存在。",
    "venue": "NeurIPS",
    "year": 2025,
    "paper": "Does Reinforcement Learning Really Incentivize Reasoning Capacity in LLMs Beyond the Base Model?",
    "url": "https://proceedings.neurips.cc/paper_files/paper/2025/hash/537d5aa768c2d534016a4d06f87bc8fb-Abstract-Conference.html"
  },
  {
    "section": "可视化",
    "locator": "Figure 1 · p. 1",
    "title": "给分割案例配一个可核查的对照",
    "goal": "让读者从指令定位目标、分辨错选对象与边界不准，再回到整体指标。",
    "frame": [
      "引用关键线索",
      "对齐多列预测",
      "区分错误类型",
      "对应数据集结果"
    ],
    "phrases": [
      [
        "the target object",
        "指明目标"
      ],
      [
        "a nearby distractor",
        "指出干扰对象"
      ],
      [
        "the ground-truth mask",
        "引入标注掩码"
      ],
      [
        "spill into the background",
        "描述背景溢出"
      ]
    ],
    "templates": [
      "In row [i], the phrase [cue] identifies [target] among [candidates]. [Baseline] selects [distractor], while [method] captures [target].",
      "The remaining error lies along [boundary], where the predicted mask extends into [region]."
    ],
    "tip": "Figure 1 · p. 1 · RSVP 图 1 将预测掩码与标注并排展示，并补充推理开关下的 cIoU。写图像分割时，选错对象与选对对象但漏掉边界应分开描述。",
    "venue": "ACL",
    "year": 2025,
    "paper": "RSVP: Reasoning Segmentation via Visual Prompting and Multi-modal Chain-of-Thought",
    "url": "https://aclanthology.org/2025.acl-long.715.pdf#page=1"
  },
  {
    "section": "可视化",
    "locator": "Figure 1 · p. 1",
    "title": "并排展示注意力热图的变化",
    "goal": "让读者能沿同一句问题里的物体、关系和属性读图。",
    "frame": [
      "固定图文输入",
      "列出可见关系",
      "对照处理条件",
      "检查颜色标尺"
    ],
    "phrases": [
      [
        "highlight the region around",
        "标出高响应区"
      ],
      [
        "shift toward",
        "描述重心转移"
      ],
      [
        "use a shared color scale",
        "采用共用色标"
      ],
      [
        "align with the queried relation",
        "与提问关系吻合"
      ]
    ],
    "templates": [
      "For the same [input], we visualize [quantity] under [conditions] using [shared normalization].",
      "After [operation], the response shifts from [distractor] toward [region] associated with [relation]."
    ],
    "tip": "Figure 1 · p. 1 · CTGR 图 1 从窗帘和椅子的关系出发，比较无过滤、只过滤问题和图文都过滤的注意力。若各图独立归一化，颜色只能比较相对位置，不能直接比较强度。",
    "venue": "AAAI",
    "year": 2025,
    "paper": "Core-to-Global Reasoning for Compositional Visual Question Answering",
    "url": "https://ojs.aaai.org/index.php/AAAI/article/download/33170/35325#page=1"
  },
  {
    "section": "可视化",
    "locator": "Figure 2 · p. 3",
    "title": "用成对例子解释数据集类别",
    "goal": "让类别边界落在读者能自己判断的题目条件上。",
    "frame": [
      "展示两类题目",
      "定位已有信息",
      "指出缺失线索",
      "交代分类依据"
    ],
    "phrases": [
      [
        "recover from text alone",
        "仅凭文本可得"
      ],
      [
        "encode a missing value",
        "图中提供缺失数值"
      ],
      [
        "be essential to solving",
        "是求解必要条件"
      ],
      [
        "differ in the availability of",
        "按信息可得性区分"
      ]
    ],
    "templates": [
      "In panel [a], [textual cue] supplies [fact], so the question can be solved without [image].",
      "In panel [b], only [visual element] specifies [missing quantity], which is required to compute [answer]."
    ],
    "tip": "Figure 2 · p. 3 · SeePhys 对照可省去图像与必须看图的物理题。说明图中哪一个数值或连接关系无法从文字恢复，比笼统说“需要视觉能力”更有说服力。",
    "venue": "NeurIPS",
    "year": 2025,
    "paper": "SeePhys: Does Seeing Help Thinking? – Benchmarking Vision-Based Physics Reasoning",
    "url": "https://papers.nips.cc/paper_files/paper/2025/file/86a472735333e2a9195b9c04eb324dea-Paper-Datasets_and_Benchmarks_Track.pdf#page=3"
  },
  {
    "section": "讨论与局限",
    "locator": "§6 Limitations · p. 9",
    "title": "报告上游错误怎样传到下游",
    "goal": "具体说明方法依赖哪个输入、错在何处、下一步如何区分故障来源。",
    "frame": [
      "列明依赖",
      "定位错误来源",
      "说明影响",
      "提出检测方法"
    ],
    "phrases": [
      [
        "be sensitive to the quality of",
        "指出输入质量依赖"
      ],
      [
        "propagate to",
        "描述错误传递"
      ],
      [
        "under ambiguous instructions",
        "指定高风险场景"
      ],
      [
        "with oracle proposals",
        "使用理想候选作诊断"
      ]
    ],
    "templates": [
      "Our method relies on [upstream component] to provide [input], so errors in [step] can affect [downstream output].",
      "A comparison between [predicted input] and [reference input] would help separate [failure A] from [failure B]."
    ],
    "tip": "§6 Limitations · p. 9 · RSVP 在局限中讨论多模态模型的推理与定位质量，也提到多步推理可能引入延迟。把诊断性对照写成未来可做的实验，避免暗示已经测过。",
    "venue": "ACL",
    "year": 2025,
    "paper": "RSVP: Reasoning Segmentation via Visual Prompting and Multi-modal Chain-of-Thought",
    "url": "https://aclanthology.org/2025.acl-long.715.pdf#page=9"
  },
  {
    "section": "讨论与局限",
    "locator": "§6 Limitations · p. 10",
    "title": "说明覆盖不均会影响什么结论",
    "goal": "区分数据集总体覆盖和每项子任务实际覆盖，给出可操作的扩展计划。",
    "frame": [
      "列出总体范围",
      "举覆盖不均的子集",
      "限制解释",
      "说明补齐方式"
    ],
    "phrases": [
      [
        "coverage varies across",
        "说明覆盖差异"
      ],
      [
        "underrepresented languages",
        "指出覆盖不足的语言"
      ],
      [
        "restrict comparisons to",
        "限定可比范围"
      ],
      [
        "retain the same review criteria",
        "保持审核标准"
      ]
    ],
    "templates": [
      "Although [dataset] covers [N] languages overall, [task] includes only [subset], limiting comparisons of [capability].",
      "Future releases will prioritize [underrepresented pairs] and apply the same [quality checks] used for [current subset]."
    ],
    "tip": "§6 Limitations · p. 10 · GaoYao 将数据的静态时点、专业领域缺口和任务语言不均分开说明。总共覆盖 26 种语言，无法据此推定每个子任务都覆盖 26 种。",
    "venue": "ACL",
    "year": 2026,
    "paper": "The GaoYao Benchmark: A Comprehensive Framework for Evaluating Multilingual and Multicultural Abilities of Large Language Models",
    "url": "https://aclanthology.org/2026.acl-long.977.pdf#page=10"
  },
  {
    "section": "讨论与局限",
    "locator": "Figure 6 · p. 9",
    "title": "给相关性保留其他解释",
    "goal": "分开报告方向、大小和不确定性，区分线索与已验证的因果机制。",
    "frame": [
      "说明配对差值",
      "报告统计量",
      "承认替代解释",
      "提出验证方案"
    ],
    "phrases": [
      [
        "paired differences",
        "配对差值"
      ],
      [
        "be associated with",
        "表述相关性"
      ],
      [
        "remain inconclusive",
        "说明证据尚不明确"
      ],
      [
        "rule out a confound",
        "排除混杂因素"
      ]
    ],
    "templates": [
      "Across [N] matched pairs, changes in [X] correlate with changes in [Y] at [coefficient], with [uncertainty estimate].",
      "Because [factor] may influence both variables, a controlled intervention on [X] would be needed to establish [causal claim]."
    ],
    "tip": "Figure 6 · p. 9 · 图 6 分别对比回答数量变化和两类偏差变化。其中一组报告 r 为 0.47、p 为 0.146。这里可写关联证据有限，不能据此断言两者无关。",
    "venue": "ACL",
    "year": 2026,
    "paper": "Location Not Found: Exposing Implicit Local and Global Biases in Multilingual LLMs",
    "url": "https://aclanthology.org/2026.acl-long.1344.pdf#page=9"
  },
  {
    "section": "结论",
    "locator": "§5 Conclusion · p. 8",
    "title": "用一条技术主线收束方法论文",
    "goal": "从开篇的问题回到核心操作，总结最有判断力的证据，再点明下一项可测改进。",
    "frame": [
      "重提约束",
      "压缩设计",
      "回扣证据",
      "指出下一步"
    ],
    "phrases": [
      [
        "reduce the number of steps",
        "说明效率来源"
      ],
      [
        "preserve structural consistency",
        "描述保留的质量"
      ],
      [
        "be limited by",
        "点明当前制约"
      ],
      [
        "evaluate alternative backbones",
        "给出后续验证"
      ]
    ],
    "templates": [
      "We addressed [constraint] in [task] by using [mechanism] to reduce [cost] while preserving [quality].",
      "Our results on [test setting] support [specific finding]. A practical next step is to test whether it holds with [new component]."
    ],
    "tip": "§5 Conclusion · p. 8 · VideoScene 的结论围绕一步生成、三维约束和一致性组织，接着指出底层模型仍限制质量和速度。展望换用新骨干时，质量与时延都可作为下一轮验证指标。",
    "venue": "CVPR",
    "year": 2025,
    "paper": "VideoScene: Distilling Video Diffusion Model to Generate 3D Scenes in One Step",
    "url": "https://openaccess.thecvf.com/content/CVPR2025/papers/Wang_VideoScene_Distilling_Video_Diffusion_Model_to_Generate_3D_Scenes_in_CVPR_2025_paper.pdf#page=8"
  },
  {
    "section": "结论",
    "locator": "§5 Conclusion · p. 9",
    "title": "用诊断价值收束基准论文",
    "goal": "让读者记住新基准能区分哪些能力、这些差别会改变什么判断。",
    "frame": [
      "说明评测维度",
      "引用具体反例",
      "提炼使用建议",
      "交代扩展范围"
    ],
    "phrases": [
      [
        "distinguish between abilities",
        "区分能力"
      ],
      [
        "mask differences across",
        "掩盖子任务差异"
      ],
      [
        "report disaggregated scores",
        "建议分项报告"
      ],
      [
        "extend coverage to",
        "说明后续覆盖范围"
      ]
    ],
    "templates": [
      "By separating [dimension A] from [dimension B], [benchmark] reveals [ranking change] that an aggregate score would obscure.",
      "We recommend reporting [subscores] alongside [aggregate] when evaluating [application] and plan to extend coverage to [setting]."
    ],
    "tip": "§5 Conclusion · p. 9 · GaoYao 将一般多语能力、跨文化和单文化任务分开，表 1 中同一模型在三层上的排名并不一致。这样的反例能说明保留分项成绩的理由。",
    "venue": "ACL",
    "year": 2026,
    "paper": "The GaoYao Benchmark: A Comprehensive Framework for Evaluating Multilingual and Multicultural Abilities of Large Language Models",
    "url": "https://aclanthology.org/2026.acl-long.977.pdf#page=9"
  },
  {
    "section": "图表标题与图注",
    "locator": "Figure 1 · p. 1",
    "title": "Fig. 1 用案例和数字共同提出问题",
    "goal": "让读者只看首图就知道问题是什么、比较了什么、现象在何处重复。",
    "frame": [
      "用短句点题",
      "解释案例面板",
      "解释汇总面板",
      "补充控制变量"
    ],
    "phrases": [
      [
        "motivating example",
        "点出动机"
      ],
      [
        "representative predictions",
        "说明代表性预测"
      ],
      [
        "with and without",
        "介绍开关对照"
      ],
      [
        "with the decoder fixed",
        "说明固定解码器"
      ]
    ],
    "templates": [
      "Figure [1]. [Core finding] on [task]. Panel (a) compares [outputs] for the same [input].",
      "Panel (b) reports [metric] across [splits] with [component] enabled or disabled, keeping [control] fixed."
    ],
    "tip": "Figure 1 · p. 1 · RSVP 的首图一侧是指令与分割掩码，另一侧是推理开关对 cIoU 的影响。写图注时先解释两侧怎样回答同一个问题，再说明条形图的单位和切分。",
    "venue": "ACL",
    "year": 2025,
    "paper": "RSVP: Reasoning Segmentation via Visual Prompting and Multi-modal Chain-of-Thought",
    "url": "https://aclanthology.org/2025.acl-long.715.pdf#page=1"
  },
  {
    "section": "图表标题与图注",
    "locator": "Figure 2 · p. 5",
    "title": "Fig. 2 交代数据如何流过各阶段",
    "goal": "把流程图中每次传递的产物和质量检查写出来，避免只复述模块名。",
    "frame": [
      "指明数据来源",
      "交代标注角色",
      "说明如何扩量",
      "标出筛选出口"
    ],
    "phrases": [
      [
        "initial annotations",
        "初始标注"
      ],
      [
        "train a smaller annotator",
        "训练小型标注模型"
      ],
      [
        "scale up data collection",
        "扩大数据规模"
      ],
      [
        "filter candidate examples",
        "筛选候选样本"
      ]
    ],
    "templates": [
      "Figure [2]. Construction of [dataset]. [Teacher] labels [seed set], which we use to train [annotator].",
      "The annotator processes [remaining inputs]. We retain [examples] that pass [criterion] and refine [subset] using [procedure]."
    ],
    "tip": "Figure 2 · p. 5 · VGR 图 2 用大模型生成初始标注，再训练较小的标注器扩量，最后交代拒绝采样与修正。图 2 的实际内容是数据流程，图号本身不能决定它的作用。",
    "venue": "ICLR",
    "year": 2026,
    "paper": "VGR: Visual Grounded Reasoning",
    "url": "https://proceedings.iclr.cc/paper_files/paper/2026/file/90aeee6dfe75ab6b5d6958bce40d3e16-Paper-Conference.pdf#page=5"
  },
  {
    "section": "图表标题与图注",
    "locator": "Figure 2 · p. 4",
    "title": "Fig. 2 区分训练与推理路径",
    "goal": "让读者从图上看清哪些权重会更新、模块之间传什么、部署时谁仍在运行。",
    "frame": [
      "说明训练信号",
      "标出冻结组件",
      "命名中间表示",
      "交代推理顺序"
    ],
    "phrases": [
      [
        "keep the encoder frozen",
        "冻结编码器"
      ],
      [
        "pass a latent plan to",
        "传递隐式规划表示"
      ],
      [
        "at inference time",
        "标明推理阶段"
      ],
      [
        "operate asynchronously",
        "说明异步执行"
      ]
    ],
    "templates": [
      "Figure [2]. In panel (a), [signal] supervises [planner]. In panel (b), we freeze [planner] and use its [output] to train [controller].",
      "At inference time, [module A] updates [state] every [interval], while [module B] consumes the latest [state] to produce [action]."
    ],
    "tip": "Figure 2 · p. 4 · ThinkAct 用两个面板拆开规划学习和动作学习，并注明推理时两部分可异步运行。只有实测或实现中明确规定了频率，才适合进一步写具体间隔。",
    "venue": "NeurIPS",
    "year": 2025,
    "paper": "ThinkAct: Vision-Language-Action Reasoning via Reinforced Visual Latent Planning",
    "url": "https://papers.nips.cc/paper_files/paper/2025/file/7749f9c0d5ff109231be21e910a3ced2-Paper-Conference.pdf#page=4"
  },
  {
    "section": "图表标题与图注",
    "locator": "Table 3 · p. 7",
    "title": "让主表离开正文也能读懂",
    "goal": "把单位、统计范围、特殊标记和比较分组放进简短表注。",
    "frame": [
      "说明任务和单位",
      "定义汇总列",
      "解释模型分组",
      "说明标记含义"
    ],
    "phrases": [
      [
        "accuracy in percent",
        "明确百分制"
      ],
      [
        "averaged across tasks",
        "说明平均方式"
      ],
      [
        "denote by a dagger",
        "解释剑号标记"
      ],
      [
        "within each group",
        "指定排名范围"
      ]
    ],
    "templates": [
      "Table [number]. [Metric] on [benchmark] in [units]. The overall column reports [aggregation] across [tasks].",
      "A dagger marks [special setting]. [Formatting A] and [formatting B] indicate the best and second-best results within [comparison group]."
    ],
    "tip": "Table 3 · p. 7 · RBench-V 表 3 给出了百分数、模型类别、长推理标记和前两名的颜色约定。黑白印刷时可将颜色换成粗体与下划线，记得同步改表注。",
    "venue": "NeurIPS",
    "year": 2025,
    "paper": "RBench-V: A Primary Assessment for Visual Reasoning Models with Multimodal Outputs",
    "url": "https://papers.nips.cc/paper_files/paper/2025/file/f0430903a14db90e5ce96f101902d6d7-Paper-Datasets_and_Benchmarks_Track.pdf#page=7"
  }
];
