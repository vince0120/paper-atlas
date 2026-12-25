"""Bilingual topic routes. A route is an editorial question, never a paper result."""
import re
ROWS = [
('推理分割', r'reasoning segment|reasonseg|reasoning.{0,20}mask|segment.{0,25}reasoning|referring.{0,18}segment|grounded segment', '怎样把语言中的隐含条件落实到目标掩码，并分别验证选对对象和画准边界？'),
('潜在推理',r'latent.{0,17}(?:reason|thought|thinking|cot)|(?:think|reason).{0,18}latent|continuous (?:chain|thought|reasoning)|soft thinking|hidden.state reasoning','连续隐状态能否承担中间推理，并在相同推理预算下保留可检验的证据？'),
('视觉推理',r'visual.{0,22}(?:reason|thinking|thought)|(?:reasoning|thinking).{0,16}(?:image|visual|vision)|multimodal reasoning|multi-modal reasoning|thinking with|\bvqa\b|visual question|chart question|diagram reason','图像中的哪些信息真正改变了模型的推理路径和最终答案？'),
('空间推理',r'spatial (reasoning|understand|intelligence|cognition)|3d reason|spatio.temporal reason|spatial relation|perspective taking','如何让模型在视角、参照物或坐标系发生变化后仍能推断空间关系？'),
('定位与指代',r'grounding|grounded|referring|object locali[sz]|visual search|pixel.level|region.level','如何利用关系词和局部线索把文本指令对齐到正确区域？'),
('分割',r'segment|mask decoder|segment anything|\bsam[23]?\b|mask prediction','面对新类别和复杂边界，模型怎样生成更可靠的像素级预测？'),
('视觉语言模型',r'\b(?:mllm|vlm|lvlm)s?\b|vision.language|large (?:vision|multi.modal|multimodal)|multimodal large|multi-modal large|vision and language','如何在视觉编码、跨模态对齐与语言生成之间保留任务需要的细节？'),
('视频理解',r'video.{0,25}(?:comprehen|reason|understand|caption|retrieval|question|qa|ground)|long.video|temporal grounding|video.languag','在有限上下文里如何找到决定答案的帧，并保留事件的先后关系？'),
('多模态学习',r'multi.modal|multimodal|cross.modal|multi.modalit|image.text|text.image|audio.visual|multisensory','不同模态在什么条件下互补，又在什么时候让预测偏向错误线索？'),
('评测与基准',r'benchmark|evaluat|\b[a-z0-9]+bench\b|dataset|test suite|assessment','哪些受控样本和评估指标能区分真实能力、记忆与数据捷径？'),
('蒸馏与压缩',r'distill|teacher.student|compress|quanti[sz]|pruning|sparsif|low.bit|binariz','怎样在小模型或低精度预算内保留教师模型的关键行为？'),
('可解释性',r'interpretab|mechanis|explainab|steering|attribution|probing|sparse autoencoder|circuit|activation patch|feature visualization|saliency','哪些中间表征与输出相关，干预这些表征后预测是否随之变化？'),
('因果与反事实',r'causal|counterfactual|intervention|confound|causality','能否通过控制混杂因素和反事实干预识别真正影响结果的变量？'),
('幻觉与可信度',r'hallucin|calibrat|uncertaint|factuality|faithful|trustworth|overconfiden|reliability','模型何时会在缺乏证据时给出高置信预测，怎样识别并降低风险？'),
('智能体',r'agent|tool.use|tool.call|web navigation|computer use|gui |function calling|tool.integrat','智能体如何选择工具、保留任务状态，并从中间步骤的错误中恢复？'),
('机器人与具身',r'robot|embodied|dexterous|manipulation|navigation|vision.language.action|\bvla\b|locomotion|grasp','如何让感知和语言指令转化为能跨场景执行的动作序列？'),
('自动驾驶',r'autonomous driv|motion planning|trajectory prediction|self.driving|vehicle|traffic|lidar|driving scen','复杂道路环境中怎样联合建模感知、行为预测和安全决策？'),
('偏好与对齐',r'preference|rlhf|reward model|\bdpo\b|alignment|aligning|human feedback|constitutional','反馈中的哪些偏差会被模型放大，怎样使奖励与任务目标一致？'),
('强化学习',r'reinforcement|policy gradient|\b(?:rl|ppo|grpo|rlvr)\b|policy optim|markov decision|offline rl|bandit|reward shap','如何分配延迟奖励，让策略稳定学习并迁移到新环境？'),
('长链推理',r'chain.of.thought|reason|\bcot\b|test.time (?:scal|compute)|thinking|theorem|math|deliberation|verifier','额外推理计算在什么任务上带来收益，又在什么条件下产生冗余步骤？'),
('检索与记忆',r'retriev|\brag\b|memory|long.context|context window|long sequence|information seeking','模型如何在大量上下文中保留关键证据，并在生成时正确引用？'),
('代码与程序',r'code generat|program synthesis|software engineer|debugging|code language|coding|program repair|code model|code completion','如何用执行反馈和测试约束提高生成程序的功能正确性？'),
('视频生成',r'video (?:synthesis|generat|editing|diffusion|model)|text.to.video|image.to.video|world model|video prediction','怎样在动态场景中同时保持主体身份、运动连续性和物理一致性？'),
('三维视觉',r'3d|4d |gaussian splat|nerf|radiance field|novel view|point cloud|multi.view|depth estim|reconstruct|scene represent|camera pose|\bslam\b','如何从稀疏或含噪观测恢复几何结构与跨视角一致的外观？'),
('图像生成与编辑',r'image (?:generation|editing|synthesis|manipulation)|text.to.image|image.to.image|image generat|controllable generation|personalized generat','如何让生成结果服从指定修改，同时保留无关区域和主体身份？'),
('扩散与生成模型',r'diffusion|flow matching|generative|score.based|normalizing flow|rectified flow|variational autoencoder|\bgan\b','如何在采样成本、条件控制和生成分布覆盖之间取得更好的平衡？'),
('检测与识别',r'detection|tracking|recognition|re.identification|bounding box|recognizing|classification|open.vocabulary','面对长尾类别、遮挡和分布变化，怎样定位并识别目标？'),
('图像复原',r'denois|deblur|super.resolution|image (?:enhancement|restoration)|low.light|degrad|inverse problem|inpainting','如何从退化观测恢复细节，同时辨别生成纹理和真实信号？'),
('高效推理',r'accelerat|inference|efficien|token merg|token reduc|kv.cache|speculative|throughput|latency|early.exit|token prun','在相同硬件和质量约束下，哪些计算或缓存可以安全省去？'),
('模型架构',r'transformer|state.space|attention|architectur|mixture.of.expert|\bmoe\b|mamba|recurrent|convolutional','信息应当怎样在层、令牌和专家之间流动，才能兼顾表达力和计算成本？'),
('数据与训练',r'data (?:selection|curation|filter|mix|synth|augment|attribution)|synthetic data|data quality|pre.training|pretraining|instruction tuning|supervised fine|post.training','训练数据的选择、配比和顺序如何改变模型的样本效率与泛化？'),
('泛化与迁移',r'generaliz|generalis|adaptation|out.of.distribution|distribution shift|few.shot|zero.shot|continual|forgetting|transfer learning|fine.tuning|unlearn','在域偏移和连续学习中，怎样适应新任务并保持已有能力？'),
('安全与隐私',r'safety|privacy|adversarial|attack|watermark|jailbreak|fairness|backdoor|bias|toxic|robust|federated|defen[sc]e','不同威胁与数据分布下，模型的保护措施和正常任务性能如何变化？'),
('语言模型',r'\bllms?\b|language model|large language|in.context|chatbot|natural language|prompt|language generation|text generation|instruction follow|dialogue|gpt','语言模型如何理解上下文约束并在生成中保持一致？'),
('语言学与翻译',r'translation|linguist|multilingual|cross.lingual|low.resource|syntactic|morpholog|corpus|summariz|question answer|relation extract|tokenization|entity|text |language|sentiment|semantic','如何在不同语言、文体和资源条件下保持语义与结构信息？'),
('图学习',r'graph|network embedding|\bgnn|hypergraph|node classification|link prediction','图结构中的哪些邻域和关系有助于预测，哪些会引入噪声？'),
('医学与科学',r'medical|clinical|health|protein|molecul|drug |brain|anatom|disease|biolog|chemic|scientific|weather|climate|physics|material|equation|cell |patient','怎样将领域约束与观测数据结合，并在独立样本上验证可迁移性？'),
('语音与音频',r'speech|audio|sound|music|acoustic|voice|speaker','模型如何分离声音中的内容、说话人和环境信息？'),
('时间序列',r'time series|time.series|temporal|forecast|anomaly|signal processing|time varying','面对非平稳变化时，怎样区分可复用的动态规律与局部噪声？'),
('推荐与排序',r'recommend|ranking|click.through|user modeling|personaliz','如何结合用户反馈与长期行为，避免推荐结果受短期偏好主导？'),
('优化与理论',r'optim|gradient|convergence|sample complexity|theory|theoretical|asymptotic|estimat|statistic|bayes|regret|bound|sampling|stochastic|convex|linear|regression|approximation','在哪些假设下算法能以更少样本和计算获得稳定的解？'),
('表示学习',r'representation|embedding|self.supervis|contrastive|cluster|feature|pre.train|unsupervis|supervised learning|metric learning|latent space','什么样的训练信号可以分离任务相关特征与无关变化？'),
('视觉感知',r'visual|vision|image|video|pixel|pose|motion|scene|camera|object|human|face|optical|action','视觉表示应保留哪些尺度、位置或外观信息才能支持下游任务？'),
('机器学习',r'learning|model|prediction|network|neural|predict|design|multi.task|decision|training','改变训练假设、模型结构或评估条件后，方法的优势是否仍然存在？'),
('交叉研究',r'.','该问题的关键约束是什么，现有方法在哪些条件下会失效？'),
]
PAT=[re.compile(p,re.I) for _,p,_ in ROWS]
def classify(title,abstract=''):
 for j,pattern in enumerate(PAT):
  if pattern.search(title):
   if j>=len(ROWS)-2 and abstract:
    for k,p in enumerate(PAT[:-2]):
     if p.search(abstract[:440]):return k
   return j
 return len(ROWS)-1
