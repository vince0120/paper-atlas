<div align="center">

<a href="https://vince0120.github.io/paper-atlas/start/"><img src="docs/cover.jpg" alt="PaperAtlas by Vince Zhao — a visual library for AI research" width="100%"></a>

# PaperAtlas · 顶会论文素材库

**第一次做 AI 研究？从一张图读懂论文，给自己的实验列一张清单。**  
Explore a paper through its figures. Plan your first AI experiment.

**[开始探索](https://vince0120.github.io/paper-atlas/start/)　·　[逛图库](https://vince0120.github.io/paper-atlas/)　·　[试用示例项目](https://vince0120.github.io/paper-atlas/#tab=projects&example=1)　·　[新建项目](https://vince0120.github.io/paper-atlas/#tab=projects&new=1)**

[Start here](https://vince0120.github.io/paper-atlas/start/?lang=en) · [Gallery](https://vince0120.github.io/paper-atlas/?lang=en) · [Try the example](https://vince0120.github.io/paper-atlas/?lang=en#tab=projects&example=1) · [New project](https://vince0120.github.io/paper-atlas/?lang=en#tab=projects&new=1) · [English guide](docs/guide.md#english-guide)

免费使用 · 无需注册 · 项目保存在浏览器  
Free to use · No account required · Projects stay in your browser

[下载 ZIP · Download ZIP](https://github.com/vince0120/paper-atlas/archive/refs/heads/main.zip) · [分发版使用说明 · Setup](docs/guide.md#maintenance)

</div>

## 先试一个问题 · Try a research question

**模型把杯子分割错了。它选错了杯子，还是只画错了边界？**

打开 [11 项示例项目](https://vince0120.github.io/paper-atlas/#tab=projects&example=1)，点「用这个示例建项目」，保存一份可编辑的参考清单。你可以先读其中三项。

**The model got the cup mask wrong. Did it pick the wrong cup or trace the right cup poorly?**  
[Open the 11-item example](https://vince0120.github.io/paper-atlas/?lang=en#tab=projects&example=1) and select **Use this example** to make an editable copy. Start with these three references.

| 看哪里 · Reference | 带着什么问题读 · What to look for |
| --- | --- |
| [SegCompass · Fig. 1](https://openaccess.thecvf.com/content/CVPR2026/html/Lu_SegCompass_Exploring_Interpretable_Alignment_with_Sparse_Autoencoders_for_Enhanced_Reasoning_CVPR_2026_paper.html) | 同一张图和同一句指令下，哪种方法选错了目标？<br>With the same image and instruction, which method picks the wrong object? |
| [AnchorSeg · Table 5](https://aclanthology.org/2026.acl-long.938/) | 找出只差一个组件的两行，比较前后分数。<br>Look for two rows that differ by one component. How do the scores change? |
| [LaViT · Fig. 2](https://eccv.ecva.net/virtual/2026/poster/5864) | 阈值变化时，每个点统计的是同一批样本吗？<br>As the threshold changes, does each point represent the same examples? |

**试着写下你的对照实验**　固定图片、模型和计算预算，分别给出正确线索、打乱的线索和空线索。先统计选对目标的比例，再看选对时边界画得怎样。这是一个待验证的实验设计。

**Design a control.** Keep the images, model and compute budget fixed. Compare correct, shuffled and missing cues. Measure how often the model picks the right object, then check boundary quality on those correct selections. This is a proposed experiment.

[![视觉证据与推理分割示例项目 · Example project on reasoning segmentation](docs/board.jpg)](https://vince0120.github.io/paper-atlas/#tab=projects&example=1)

## 从图表到初稿 · From figures to a first draft

[![按用途检索顶会论文图表 · Search figures and tables by purpose](docs/gallery.jpg)](https://vince0120.github.io/paper-atlas/)

| 我想做什么 · Goal | 从这里开始 · Try this |
| --- | --- |
| 讲清研究动机 · Explain the problem | [Fig. 1](https://vince0120.github.io/paper-atlas/#kind=fig1) 找失败案例，再看 [Fig. 2](https://vince0120.github.io/paper-atlas/#kind=fig2) 怎么画方法流程。<br>Find a failure case, then trace the method diagram. |
| 设计消融实验 · Plan an ablation | [搜分割消融表](https://vince0120.github.io/paper-atlas/#kind=ablation&q=segmentation)，并排比较最多四张表，记录每行改变了什么。<br>Compare up to four tables and note what changed in each row. |
| 找研究方向 · Explore ideas | [论文与灵感](https://vince0120.github.io/paper-atlas/#tab=papers&kind=curated) 提供双语精读、延伸问题与建议实验。<br>Read bilingual paper notes and explore possible follow-up experiments. |
| 写第一段英文 · Draft a paragraph | [写作手册](https://vince0120.github.io/paper-atlas/#tab=writing) 按 12 个章节整理 38 组框架、76 条英文句式。<br>Pick an outline and fill each placeholder with your own evidence. |

点卡片上的文件夹按钮，把素材和用途存进项目。用 **Markdown** 导出写作清单，**BibTeX** 整理引文，**JSON** 备份或迁移项目。更换浏览器或清除数据前请先备份。

Use the folder icon on a card to save it with a note. Export **Markdown** for a writing checklist, **BibTeX** for references or **JSON** to restore a project. Back up before switching browsers or clearing site data.

## 收录了什么 · Coverage

**11 个会议 / venues** · AAAI, ACL, ACM MM, CVPR, ECCV, EMNLP, ICCV, ICME, ICML, ICLR, NeurIPS

2025–2026 年论文及 ICLR 2027 公开投稿与评分快照。2026-12-25 公开版有 **110,814 条题录**（含未录用投稿）、**4,001 篇配图论文**、**4,689 张图表**。其中 889 张随仓库提供，3,800 张通过外链加载。下载仓库并解压后，打开 `index.html` 即可离线查题录和看随包图表。

The 25 December 2026 public snapshot covers 2025–2026 papers plus ICLR 2027 submissions and available ratings. It indexes **110,814 records** including unaccepted submissions, with **4,689 figures and tables from 4,001 papers**. Download and extract the repository, then open `index.html` to browse the index and 889 bundled images offline. The other 3,800 images require a connection.

[完整指南](docs/guide.md) · [Search and backups](docs/guide.md#english-guide) · [更新与部署 / Updates and deployment](docs/guide.md#maintenance) · [数据清单 / Manifest](data/public/manifest.json)

## 来源与贡献 · Credits and contributions

画廊灵感与部分图片来自 [Top Conference Paper Figure Gallery](https://topconf-paper-figure-gallery.cn/)。题录、评分与图表来源包括 [OpenReview](https://openreview.net/)、[ACL Anthology](https://aclanthology.org/)、[arXiv](https://arxiv.org/) 等。引用时请回到原论文，核对图表编号、版本和许可。

The [original gallery](https://topconf-paper-figure-gallery.cn/) inspired PaperAtlas and hosts many linked images. Cite the original paper and check its version, figure number and reuse terms. [完整来源与许可 / Sources and reuse](docs/guide.md#attribution)

发现裁图不全、标签有误或链接失效？[提交 Issue](https://github.com/vince0120/paper-atlas/issues)，附上论文链接、图表编号和建议修改。欢迎通过 Pull Request 改进检索和双语指南。

Found a clipped figure, incorrect tag or broken link? [Open an issue](https://github.com/vince0120/paper-atlas/issues) with the paper URL, figure or table number and suggested fix. Pull requests improving search or the bilingual guides are welcome.

**如果它帮你设计了第一个实验，欢迎点亮 Star。**  
If PaperAtlas helped you plan your first experiment, give the project a ★ on GitHub.

Built by **Vince Zhao**.
