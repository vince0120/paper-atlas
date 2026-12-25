# PaperAtlas · 使用指南 / User guide

**Vince Zhao** · [项目介绍](../README.md) · [中文指南](#中文指南) · [English guide](#english-guide) · [维护与构建 / Maintenance](#maintenance) · [来源与使用权 / Attribution](#attribution)

[打开图库](https://vince0120.github.io/paper-atlas/) · [试用示例项目](https://vince0120.github.io/paper-atlas/#tab=projects&example=1) · [Open gallery](https://vince0120.github.io/paper-atlas/?lang=en) · [Try the example](https://vince0120.github.io/paper-atlas/?lang=en#tab=projects&example=1)

**公开网站与本仓库提供同一类公开数据。** 下载仓库并解压后，可离线查题录和查看随包裁图。表中的本机研究版仅用于说明覆盖差异，额外的图表和 PDF 缓存不随仓库分发。

**The site and repository use the public dataset.** Download and extract the repository to search the index and view the included crops offline. The local research build appears below for comparison only. Its additional images and cached PDFs are excluded from this distribution.

## 收录范围 · Coverage

**2025–2026** · AAAI, ACL, ACM MM, CVPR, ECCV (2026), EMNLP, ICCV (2025), ICME, ICML, ICLR, NeurIPS  
**ICLR 2027** · 另收录投稿、决定及可获取的两次评分快照。Submission records, decisions and two snapshots of available ratings are also included.

| 2026-12-25 快照 · Snapshot | 本机研究版 · Local research build | 公开版 · Public build |
| --- | ---: | ---: |
| 题录总数（含投稿） · Indexed records incl. submissions | 110,814 | 110,814 |
| 标为录用 · Marked accepted | 78,928 | 78,928 |
| 可检索完整摘要 · Searchable full abstracts | 108,244 | 51,269 |
| 有配图的论文 · Papers with figures or tables | 4,357 | 4,001 |
| 图表总数 · Figure and table entries | 6,228 | 4,689 |
| 其中需联网加载 · Images loaded from external sites | 0 | 3,800 |
| Fig. 1 / Fig. 2 | 1,321 / 1,475 | 982 / 1,146 |
| 主实验表 / 消融表 · Main results / ablations | 710 / 302 | 276 / 99 |
| 机制分析图 / 可视化 · Analysis plots / qualitative figures | 305 / 213 | 116 / 64 |
| 已核对折线图 / 散点图 · Checked line / scatter plots | 204 / 47 | 63 / 20 |
| 精读条目 · Curated paper notes | 152 | 152 |

统计来自 `data/local/manifest.json` 和 `data/public/manifest.json`，外链图数量按各版 `atlas.js` 中的图片地址统计。图表标签可重叠，折线图和散点图属于机制分析图。更新后的数字请看对应版本的「来源、范围与更新」。

Counts come from each edition’s `manifest.json`. External images are counted by URL in its `atlas.js`. Tags can overlap. Line and scatter plots are subsets of analysis plots. The sources panel shows the figures for the build you are using.

## 中文指南

### 打开与检索

1. **在线或本地使用。** 可直接打开上方图库，或在仓库页面选择 Code → Download ZIP，解压后保留完整目录，用启用 JavaScript 的浏览器打开 `index.html`。浏览无需安装 Python。公开快照的 4,689 张图表中有 889 张随包提供，3,800 张通过外链加载。断网时外链图与原文可能无法打开。
2. **切换语言。** 用页面顶部的语言按钮切换中文和英文。论文标题、原文图注和用户笔记保留原文。检索时可试中文领域词和英文原词。
3. **按 `/` 搜索。** 在「论文与灵感」筛选会议、年份、方向和录用状态。支持标题、作者和已收录的摘要选句。开启完整摘要检索会额外读取索引，首次加载请稍候。图表画廊还可搜图注。
4. **回查原文。** 例如输入 `"visual reasoning" -video`，筛选会议后切到消融表，打开图卡查看同篇图表、图注和来源。可并排对比最多四项。放大后滚轮缩放、拖动平移，方向键切换条目，`Esc` 关闭弹窗。画廊无结果时可去论文库查题录。

### 从阅读到写作

**快速体验**　点开「我的项目 → 示例项目」，预览一份关于视觉证据与推理分割的 11 项参考清单。点「用这个示例建项目」才会保存为独立副本，项目里的干预设计是建议实验。

- **评分**　论文库默认显示录用条目。选择「查看 ICLR 2027 全部投稿和评分」可查看其他决定。快照含 42,762 条投稿，其中 10,876 条录用、19 条有条件录用，40,777 条有决定后评分。2026-11-06 与 2026-12-21 的分数均为 1–4 分，缺失项不补零。每次均值按当次公开评分计算，顺序不能用于匹配评审人，均分变化也无法单独证明作者回复的效果。
- **灵感**　先看一句话 Idea 的依据，再点原文确认。精读之外的条目可能来自作者 TLDR、摘要选句或仅有题录。延伸方向、主题问题与建议对照实验供研究设计参考，请与论文报告的结果区分。
- **写作**　写作手册涵盖 12 个章节、38 组框架、152 个词组和 76 条英文句式。可按意图检索并查看案例出处。方括号是占位符，请用自己的实验条件、结果和证据替换。
- **项目**　在「我的项目」新建项目，用卡片的文件夹按钮收集素材，指定章节、记录用途，拖动排序。导出 **项目 JSON** 可在另一浏览器通过「导入项目」恢复为独立副本。Markdown 适合作为写作清单，BibTeX 用于整理引文，投稿前请核对作者、版本和出处。
- **备份与分享**　收藏用书签单独保存，在「我的收藏」另行导出和导入备份。项目、收藏和笔记保存在当前浏览器与站点，移动目录、更换浏览器或清除站点数据前请先备份。项目快照链接或口令可被持有者读取，默认不附私人笔记。分享前请检查内容。跨版本导入时，部分图片可能只保留引用。

## English guide

**Try it first.** Open Projects → Example project for an 11-item reasoning segmentation board. Select Use this example to create an editable copy. The interventions in the notes are proposed experiments.

### Open and search

1. **Use the site or download the repository.** Follow the gallery link above or choose Code → Download ZIP. Extract the entire folder and open `index.html` in a browser with JavaScript enabled. Browsing requires no Python installation. Of the 4,689 figure and table entries in the public snapshot, 889 are bundled and 3,800 link to external images. Linked images and original papers require a connection.
2. **Switch languages** using the language control at the top of the page. Paper titles, source captions and personal notes retain their original language. Try both English keywords and Chinese topic names.
3. **Press `/` to search.** Filter papers by venue, year, topic and decision. Search titles, authors and indexed excerpts, or enable full abstract search to load additional data. The gallery also searches available captions.
4. **Inspect the evidence.** Search for `"visual reasoning" -video`, filter by venue and choose ablation tables. Open a card to see related figures, captions and source links. Compare up to four items side by side. In the enlarged view, scroll to zoom and drag to pan. Use the arrow keys to navigate and `Esc` to close. If a figure is missing, look up the paper in the full index.

| 搜索示例 · Query | 匹配方式 · Match |
| --- | --- |
| `MM segmentation` | 同时匹配 · Both terms |
| `"visual reasoning"` | 连续短语 · Exact phrase |
| `segmentation -video` | 排除指定词 · Exclude a term |
| `推理分割 \| "reasoning segmentation"` | 任一条件 · Either expression |

### Read, write and organize

- **Ratings.** The paper view defaults to accepted records. Open all ICLR 2027 submissions to see other decisions. Of 42,762 submissions, 10,876 are marked accepted and 19 conditionally accepted. Post-decision ratings are available for 40,777 submissions. The snapshots of 6 November and 21 December 2026 use a 1–4 scale. Each mean uses the available ratings for that date. Missing scores stay missing. Rating order cannot identify reviewers across snapshots, and a change in mean score alone cannot establish a rebuttal effect.
- **Ideas.** Check the source label on each summary. Beyond the curated notes, entries may show an author TLDR, an abstract excerpt or only a bibliographic record. Treat suggested directions, research questions and experimental controls as proposals. Verify reported findings in the paper.
- **Writing.** Search 12 sections, 38 outlines, 152 phrases and 76 English sentence templates by writing goal. Follow the case-study links and replace bracketed placeholders with your actual experimental conditions, results and evidence.
- **Projects.** Create a project, click the folder icon on a card, choose a section and record how you plan to use the material. Drag items to reorder them. Export **project JSON** and import the file in another browser to create an independent copy. Export Markdown for a writing checklist or BibTeX for citations. Check authors, versions and publication details before submission.
- **Backups and sharing.** Bookmarks have a separate export and import in the saved-items view. Projects, bookmarks and notes are stored in the current browser and site. Back them up before moving the folder, changing browsers or clearing site data. Anyone with a project link or code can read the snapshot. Private notes are excluded by default. Review the contents before sharing. Some cross-edition imports may retain only a reference to an image.

<a id="maintenance"></a>
## 维护与构建 · Maintenance

**本地预览。** 如果浏览器限制直接打开文件时的存储或脚本，可在项目根目录运行以下命令，访问 [本机预览](http://127.0.0.1:8000/)。双击文件、本机预览与在线网站的浏览器存储彼此独立，切换前请导出项目和收藏 JSON。

**Local preview.** If the browser restricts scripts or storage for local files, run this command in the project root and open the [local preview](http://127.0.0.1:8000/). Files, the local server and the hosted site use separate storage. Export project and bookmark JSON before switching.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

**更新公开数据。** 以下步骤面向维护者。首次安装依赖和拉取数据需要联网。完成后刷新页面。  
**Refresh the public dataset.** These steps are for maintainers. Installing dependencies and fetching data require a connection. Reload the page after a successful update.

```sh
python -m pip install -r requirements.txt
python tools/update.py --public --dry-run
python tools/update.py --public
```

| 按需选择 · Optional command | 作用 · Purpose |
| --- | --- |
| `python tools/update.py --public --loop` | 进程运行时每六小时检查一次，按 Ctrl+C 停止 · Check every six hours until stopped with Ctrl+C |
| `python tools/update.py --public --offline` | 仅用已初始化的缓存重建 · Rebuild from an initialized cache |
| `python tools/release.py --out EMPTY_FOLDER` | 导出可分发项目 · Export a distributable project |
| `python tools/release.py --out EMPTY_FOLDER --site` | 仅导出静态网站 · Export the static site only |

将 `EMPTY_FOLDER` 换成独立的空目录。`--public` 刷新公开索引，沿用已审核裁图清单，不下载论文 PDF。只运行导出命令会在本地生成文件。

Replace `EMPTY_FOLDER` with a separate empty directory. The `--public` option refreshes the public index using the existing list of approved crops without downloading paper PDFs. Export commands write files locally.

### Fork 与发布 · Publishing a fork

Fork 后请先检查 [工作流](../.github/workflows/pages.yml)、导出文件及许可。若要在自己的公开仓库发布，启用 Actions，将 Pages 的发布来源设为 GitHub Actions，创建仓库变量 `ENABLE_PAGES` 并赋值 `true`，再从默认分支手动运行 PaperAtlas Pages。工作流检查仓库公开状态、变量和默认分支。计划任务每六小时尝试更新公开数据，手动运行时可勾选 refresh 刷新数据，默认使用已提交的索引。推送触发的构建直接使用仓库现有索引。网站以最近一次成功部署为准，上游数据和评审快照可能更早。

Review the [workflow](../.github/workflows/pages.yml), exported files and licenses before publishing a fork. Enable Actions in your public repository, select GitHub Actions as the Pages source, set the repository variable `ENABLE_PAGES` to `true`, then run PaperAtlas Pages manually on the default branch. The workflow checks visibility, the variable and the branch. Scheduled runs attempt a refresh every six hours. Manual runs use the checked-in index unless you select refresh. Push builds use the checked-in index. The site reflects the last successful deployment, and source data and review snapshots may be older.

<a id="attribution"></a>
## 来源与使用权 · Attribution

README 截图中的图表经过裁切、转码和缩放。以下原文链接对应截图中的作者和图表，适用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。  
The screenshots use cropped, re-encoded and resized figures. The following credits refer to the linked CC BY 4.0 versions.

| 论文 · Paper | 作者 · Credit | 图表 · Item |
| --- | --- | --- |
| [SegCompass](https://arxiv.org/abs/2605.22658) | Zhenyu Lu et al. | Fig. 1, Fig. 2 |
| [LaViT](https://arxiv.org/abs/2601.10129) | Linquan Wu et al. | Fig. 1, Fig. 2 |
| [PLUME](https://arxiv.org/abs/2604.02073) | ChenWei He et al. | Fig. 1, Fig. 2 |
| [AnchorSeg](https://aclanthology.org/2026.acl-long.938/) | Rui Qian et al. | Fig. 2, Table 1, Table 5 |
| [Spatial 3D-LLM](https://arxiv.org/abs/2507.16524) | Xiaoyan Wang et al. | Fig. 1 |
| [SPARC](https://arxiv.org/abs/2602.06566) | Niccolò Avogaro et al. | Fig. 1 |
| [VITAL](https://aclanthology.org/2026.emnlp-main.97/) | Qiaoru Li et al. | Fig. 1 |
| [ReferDINO](https://arxiv.org/abs/2501.14607) | Tianming Liang et al. | Fig. 1 |

仓库代码暂未另行授予开源许可。论文、图表和数据的许可分别适用。  
No separate open-source license has been granted for the code. Papers, images and data retain their respective terms.

- 题录与会议日程 · Metadata and programs — [mengdanzhu](https://huggingface.co/datasets/mengdanzhu/top_conference_paper_2024_2026), [ai-conferences](https://huggingface.co/ai-conferences), [Crossref](https://www.crossref.org/), [OpenAlex](https://openalex.org/) 及清单列出的会议官网 / conference sites listed in the manifest.
- ICLR 2027 — [OpenReview](https://openreview.net/), [ngocquanofficial submission snapshots](https://huggingface.co/datasets/ngocquanofficial/iclr2027-submissions), [nielsr review dataset](https://huggingface.co/datasets/nielsr/iclr-2027-reviews).
- 画廊参考与外链图 · Gallery inspiration and linked images — [Top Conference Paper Figure Gallery](https://topconf-paper-figure-gallery.cn/).
- 论文与裁图 · Papers and crops — [ACL Anthology](https://aclanthology.org/), [arXiv](https://arxiv.org/) 及各条目的原文链接 / original sources linked on individual cards.

收录受上游公开范围和更新时间影响。自动归类、作者匹配和图表裁切可能有误，审稿稿、预印本与正式版的图号、页码和结论也可能不同。引用前请核对原文。论文、图表和数据各自适用原有权利与许可。复用时注明作者、论文、图表编号、来源和改动，遵守条目标注的许可，如 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。外链或可下载并不自动授予再分发权。

Coverage depends on upstream availability and update schedules. Automated labels, author matches and crops can be wrong. Review copies, preprints and published versions may differ in numbering, pagination and conclusions. Check the original before citing. Papers, figures and datasets retain their respective rights and licenses. Credit the authors, paper, figure or table number and source, describe modifications, and follow the applicable terms such as [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). A link or download option alone does not grant redistribution rights.
