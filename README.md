<div align="center">

<a href="https://vince0120.github.io/paper-atlas/start/?lang=bi"><img src="docs/cover.jpg" alt="VZ Research Studio by Vince Zhao — from a research question to a paper draft" width="100%"></a>

# VZ 研造所 · VZ Research Studio

**你的第一篇 AI 论文，先从一个好问题开始。**<br>
Start with a question. Build a paper around the evidence.

选题 → 相关工作 → 方法设计 → 实验 → 图表 → 成稿<br>
Research question → Related work → Method → Experiments → Figures & tables → Manuscript

**[开始探索](https://vince0120.github.io/paper-atlas/start/?lang=bi)　·　[逛图库](https://vince0120.github.io/paper-atlas/)　·　[试用示例项目](https://vince0120.github.io/paper-atlas/#tab=projects&example=1)　·　[新建项目](https://vince0120.github.io/paper-atlas/#tab=projects&new=1)**

[Start here](https://vince0120.github.io/paper-atlas/start/?lang=en) · [Gallery](https://vince0120.github.io/paper-atlas/?lang=en) · [Try the example](https://vince0120.github.io/paper-atlas/?lang=en#tab=projects&example=1) · [New project](https://vince0120.github.io/paper-atlas/?lang=en#tab=projects&new=1) · [English guide](docs/guide.md#english-guide)

免费使用 · 无需注册 · 项目保存在浏览器<br>
Free to use · No account required · Projects stay in your browser

[下载 ZIP · Download ZIP](https://github.com/vince0120/paper-atlas/archive/refs/heads/main.zip) · [分发版使用说明 · Setup](docs/guide.md#maintenance)

</div>

**[中英同屏 · Bilingual view](https://vince0120.github.io/paper-atlas/start/?lang=bi)**　·　[中文](https://vince0120.github.io/paper-atlas/start/?lang=zh)　·　[English](https://vince0120.github.io/paper-atlas/start/?lang=en)

首次打开默认中英同屏。152 篇精读、38 套写作框架和 76 条英文句式都有中英对照。复制句式时只取英文，方便放进论文草稿。原始题录、摘要、图注和个人笔记保留原文。

Chinese and English appear side by side by default. Explore 152 bilingual readings, 38 writing frameworks and 76 English templates with Chinese explanations. Copy the English sentence straight into a draft. Source records, abstracts, captions and personal notes retain their original wording.

## 3 个 AI 组队，能赢过 1 个 AI 答 3 次吗？

**Can three AI agents beat one AI answering three times?**

[打开 11 项示例项目](https://vince0120.github.io/paper-atlas/#tab=projects&example=1)，点「用这个示例建项目」，再打开 **论文设计稿**。六个环节都能改，每步下方都能展开参考素材，写完可下载 Markdown。下面的对比是教学提案，胜负要靠你做实验来判断。

[Open the 11-item example](https://vince0120.github.io/paper-atlas/?lang=en#tab=projects&example=1) and select **Use this example** to keep an editable copy. Open **Paper plan** to revise all six stages, check the sources for each one and download your outline as Markdown. The comparison below is a teaching exercise. The outcome is an open question.

每道题都由同一模型独立生成三份初稿。**三组共用这三份初稿**，只改变修订方式。<br>
Generate three independent drafts per question with the same model. **Reuse those drafts in all three conditions.**

| 组别 · Condition | 投票前做什么？ · What happens before the vote? |
| --- | --- |
| **A · 独立投票**<br>Independent voting | 直接对三份初稿投票。<br>Vote on the three original answers. |
| **B · 私下修订**<br>Private revision | 每人只看自己的初稿，独立修订一次。<br>Each agent revises once using only its own draft. |
| **C · 同伴反馈**<br>Peer feedback | 每人还可以读另外两份初稿，再独立修订一次。<br>Each agent also reads both peer drafts before revising once independently. |

**为什么需要 B 组？** C 与 A 比，能看出整个协作流程的得失。C 与 B 都修订一次，两者的差异才更能说明同伴信息有没有帮助。三组使用相同的每题读写 token 上限、多数票和平票规则。用[实验指南](docs/guide.md#中文指南)记录正确率、实际用量、延迟，以及改对和改错的题数。

**Why include B?** C versus A measures the overall change. C versus B tests whether seeing peers’ drafts helps beyond an extra revision. Match the token cap per question, counting both input and output. Use the same majority vote and tie rule throughout. [Track accuracy, actual tokens, latency, corrections and newly introduced errors](docs/guide.md#english-guide).

[![多智能体协作示例项目 · Multi-agent collaboration project](docs/board.jpg)](https://vince0120.github.io/paper-atlas/#tab=projects&example=1)

## 一篇论文，六个环节 · Six stages of a paper

[![可编辑的论文设计稿和分阶段参考素材 · Edit each stage of your paper plan and review its sources](docs/plan.jpg)](https://vince0120.github.io/paper-atlas/#tab=projects&example=1)

| 环节 · Stage | 在研造所里试一试 · Try this in the studio |
| --- | --- |
| **01 选题**<br>Research question | 在[论文库](https://vince0120.github.io/paper-atlas/#tab=papers&q=multi-agent)搜多智能体。把“组队有用吗”改成“同样预算下，讨论能提高正确率吗”。<br>Turn a broad topic into a testable question about accuracy under a fixed budget. |
| **02 相关工作**<br>Related work | 对照 [BELLE Fig. 1](https://aclanthology.org/2025.acl-long.211/) 和 [Hetero-Designer Fig. 1](https://aclanthology.org/2026.acl-long.1272/)，分别记下任务如何拆分、模型如何分工。<br>Compare how the papers divide the task and assign work to models. |
| **03 方法设计**<br>Method | 参考 [Hetero-Designer Fig. 2](https://aclanthology.org/2026.acl-long.1272/)，画出三份初稿如何分流到 A、B、C，标清谁能看到哪些答案。<br>Trace the three drafts through A, B and C. Mark what each agent can read. |
| **04 实验**<br>Experiments | 对照[主表和消融表](https://vince0120.github.io/paper-atlas/#q=Hetero-Designer)，按 Table 1 和 Table 2 的分工，把组间比较和逐项检验分开。<br>Separate the main comparison from tests of individual design choices. |
| **05 图表**<br>Figures & tables | 看 [Hetero-Designer Fig. 3](https://aclanthology.org/2026.acl-long.1272/) 如何展示 HumanEval 效果与推理成本，再读 [Zhou 等的 Fig. 6](https://aclanthology.org/2026.findings-acl.624/)，检查组队方式与成本是否同时变化。<br>Read performance alongside inference cost. Check whether team structure and cost vary together. |
| **06 成稿**<br>Manuscript | 在[写作手册](https://vince0120.github.io/paper-atlas/#tab=writing)按章节选框架。先交代预算和投票规则，再用真实结果说明哪些题改对了、哪些题改错了。<br>Choose a section outline. State the budget and voting rule, then report both kinds of answer changes using your results. |

[![检索论文图表和实验设计 · Browse figures, tables and experimental designs](docs/gallery.jpg)](https://vince0120.github.io/paper-atlas/)

点卡片上的文件夹按钮，把素材和用途存进项目。用 **Markdown** 导出写作清单，**BibTeX** 整理引文，**JSON** 备份或迁移项目。更换浏览器或清除数据前请先备份。

Use the folder icon on a card to save it with a note. Export **Markdown** for a writing checklist, **BibTeX** for references or **JSON** to restore a project. Back up before switching browsers or clearing site data.

## 收录了什么 · Coverage

**11 个会议 / venues** · AAAI, ACL, ACM MM, CVPR, ECCV, EMNLP, ICCV, ICME, ICML, ICLR, NeurIPS

2025–2026 年论文及 ICLR 2027 公开投稿与评分快照。2026-12-25 公开版有 **110,814 条题录**（含未录用投稿）、**4,001 篇配图论文**、**4,689 张图表**。其中 889 张随仓库提供，3,800 张通过外链加载。下载仓库并解压后，打开 `index.html` 即可离线查题录和看随包图表。

The 25 December 2026 public snapshot covers 2025–2026 papers plus ICLR 2027 submissions and available ratings. It indexes **110,814 records** including unaccepted submissions, with **4,689 figures and tables from 4,001 papers**. Download and extract the repository, then open `index.html` to browse the index and 889 bundled images offline. The other 3,800 images require a connection.

[完整指南](docs/guide.md) · [Search and backups](docs/guide.md#english-guide) · [更新与部署 / Updates and deployment](docs/guide.md#maintenance) · [数据清单 / Manifest](data/public/manifest.json)

## 来源与贡献 · Credits and contributions

画廊灵感与部分图片来自 [Top Conference Paper Figure Gallery](https://topconf-paper-figure-gallery.cn/)。题录、评分与图表来源包括 [OpenReview](https://openreview.net/)、[ACL Anthology](https://aclanthology.org/)、[arXiv](https://arxiv.org/) 等。引用时请回到原论文，核对图表编号、版本和许可。

The [original gallery](https://topconf-paper-figure-gallery.cn/) inspired VZ Research Studio and hosts many linked images. Cite the original paper and check its version, figure number and reuse terms. [完整来源与许可 / Sources and reuse](docs/guide.md#attribution)

发现裁图不全、标签有误或链接失效？[提交 Issue](https://github.com/vince0120/paper-atlas/issues)，附上论文链接、图表编号和建议修改。欢迎通过 Pull Request 改进检索和双语指南。

Found a clipped figure, incorrect tag or broken link? [Open an issue](https://github.com/vince0120/paper-atlas/issues) with the paper URL, figure or table number and suggested fix. Pull requests improving search or the bilingual guides are welcome.

**如果研造所帮你推进了论文，欢迎点亮 Star。**<br>
If VZ Research Studio helped you move your paper forward, give the project a ★ on GitHub.

Built by **Vince Zhao**.
