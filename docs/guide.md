# VZ 研造所 · VZ Research Studio

**论文设计与写作指南 · A guide to planning and writing a paper**

**Vince Zhao** · [项目介绍](../README.md) · [中文指南](#中文指南) · [English guide](#english-guide) · [维护与构建 / Maintenance](#maintenance) · [来源与使用权 / Attribution](#attribution)

[打开图库](https://vince0120.github.io/vz-research-studio/) · [试用示例项目](https://vince0120.github.io/vz-research-studio/#tab=projects&example=1) · [Open gallery](https://vince0120.github.io/vz-research-studio/?lang=en) · [Try the example](https://vince0120.github.io/vz-research-studio/?lang=en#tab=projects&example=1)

**公开网站与本仓库提供同一类公开数据。** 下载仓库并解压后，可离线查题录和查看随包裁图。表中的本机研究版仅用于说明覆盖差异，额外的图表和 PDF 缓存不随仓库分发。

**The site and repository use the public dataset.** Download and extract the repository to search the index and view the included crops offline. The local research build appears below for comparison only. Its additional images and cached PDFs are excluded from this distribution.

## 收录范围 · Coverage

**2025–2026** · AAAI, ACL, ACM MM, CVPR, ECCV (2026), EMNLP, ICCV (2025), ICME, ICML, ICLR, NeurIPS<br>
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

**语言选择**　首页和资料库都提供「中 / EN / 双语」。首次打开默认中英同屏，后续沿用浏览器里保存的选择。直接用 [中英同屏链接](https://vince0120.github.io/vz-research-studio/start/?lang=bi) 可以切回双语。精读与写作手册提供逐项对照，原始题录、摘要和图注按原文呈现。保存到项目后的文字属于你的草稿，切换语言不会改写内容。

### 用一个项目走完论文设计的六个环节

**3 个 AI 组队，能赢过 1 个 AI 答 3 次吗？** 在「我的项目 → 示例项目」预览 11 项参考材料。点「用这个示例建项目」才会保存独立副本。以下比较是为学习实验设计提出的教学问题，引用论文提供设计参考，结果有待实测。

1. **选题。** 搜索 `multi-agent`，先问同伴反馈能否胜过独立投票，再问增益是否来自多一次修订。先选一批能明确判定正误的题。
2. **相关工作。** 从 BELLE Fig. 1 和 Hetero-Designer Fig. 1 分别摘记任务拆分与智能体分工。区分论文使用的模型配置与本练习的同模型设定。
3. **方法设计。** 参考 Hetero-Designer Fig. 2 画流程。每题用同一模型独立生成三份初稿，三组共用这三份初稿。
   - **A · 独立投票。** 直接对三份初稿投票。
   - **B · 私下修订。** 每个答题者只读自己的初稿，各自修订一次，再对三份修订稿投票。
   - **C · 同伴反馈。** 每个答题者还可阅读另外两份初稿，各自修订一次，再对三份修订稿投票。
   - **投票规则。** 三组都取多数票。实验前为每道题随机排定三个答题者的顺序，三组共用同一顺序。若三个答案各不相同，取排在首位的答案，另报平票率。
4. **实验。** 固定题集、模型版本、采样设置、答案解析规则和每题输入加输出的 token 总上限。上限应足够完成最长流程。每组都计入生成初稿、提示、重复阅读和修订的开销，在相同并发设置下逐题记录答案、正误、实际用量和端到端延迟。配对比较 C 与 A 评估整体变化，再比较 C 与 B 检验同伴信息在额外修订之外的作用。
5. **图表。** 借鉴 Hetero-Designer Tables 1–2 和 Fig. 3。主表列三组正确率、输入与输出 token、延迟。按初稿意见一致程度分组，分别统计从 A 到 B、从 A 到 C 的错转对和对转错。纠错率以 A 组答错题数为分母，带偏率以 A 组答对题数为分母。改变预算上限，画出每题平均实际用量与正确率的关系，每个点代表一个策略与预算组合。
6. **成稿。** 用写作手册整理方法、实验和讨论。说明同伴反馈相对私下修订的正确率差值和每题用量差值，列出实测的纠错与带偏案例。区分本实验的正确率与 Zhou 等 Fig. 6 的集体智能指标。未测数字留空，结论限于测试过的模型、题集和预算。

[示例论文与图表署名](#attribution) · [返回示例项目](https://vince0120.github.io/vz-research-studio/#tab=projects&example=1)

### 打开与检索

1. **在线或本地使用。** 可直接打开上方图库，或在仓库页面选择 Code → Download ZIP，解压后保留完整目录，用启用 JavaScript 的浏览器打开 `index.html`。浏览无需安装 Python。公开快照的 4,689 张图表中有 889 张随包提供，3,800 张通过外链加载。断网时外链图与原文可能无法打开。
2. **切换语言。** 用页面顶部的语言按钮切换中文和英文。论文标题、原文图注和用户笔记保留原文。检索时可试中文领域词和英文原词。
3. **按 `/` 搜索。** 在「论文与灵感」筛选会议、年份、方向和录用状态。支持标题、作者和已收录的摘要选句。开启完整摘要检索会额外读取索引，首次加载请稍候。图表画廊还可搜图注。
4. **回查原文。** 例如输入 `Hetero-Designer`，筛选 ACL 后切到消融表，打开图卡查看同篇图表、图注和来源。可并排对比最多四项。放大后滚轮缩放、拖动平移，方向键切换条目，`Esc` 关闭弹窗。画廊无结果时可去论文库查题录。

### 从阅读到写作

- **评分**　论文库默认显示录用条目。选择「查看 ICLR 2027 全部投稿和评分」可查看其他决定。快照含 42,762 条投稿，其中 10,876 条录用、19 条有条件录用，40,777 条有决定后评分。2026-11-06 与 2026-12-21 的分数均为 1–4 分，缺失项不补零。每次均值按当次公开评分计算，顺序不能用于匹配评审人，均分变化也无法单独证明作者回复的效果。
- **灵感**　先看一句话 Idea 的依据，再点原文确认。精读之外的条目可能来自作者 TLDR、摘要选句或仅有题录。延伸方向、主题问题与建议对照实验供研究设计参考，请与论文报告的结果区分。
- **写作**　写作手册涵盖 12 个章节、38 组框架、152 个词组和 76 条英文句式。可按意图检索并查看案例出处。方括号是占位符，请用自己的实验条件、结果和证据替换。
- **项目**　在「我的项目」新建项目，用卡片的文件夹按钮收集素材，指定章节、记录用途，拖动排序。打开「论文设计稿」按六个阶段撰写内容，展开各阶段的参考素材，下载 Markdown。导出 **项目 JSON** 可在另一浏览器通过「导入项目」恢复为独立副本。Markdown 适合作为写作清单，BibTeX 用于整理引文，投稿前请核对作者、版本和出处。
- **备份与分享**　收藏用书签单独保存，在「我的收藏」另行导出和导入备份。项目、收藏和笔记保存在当前浏览器与站点，移动目录、更换浏览器或清除站点数据前请先备份。项目快照链接或口令可被持有者读取，默认不附论文设计稿、研究计划和私人笔记。分享前请检查内容。跨版本导入时，部分图片可能只保留引用。

## English guide

**Language controls.** Use 中 for Chinese, EN for English or 双语 for both on the landing page and in the library. The first visit opens in [bilingual mode](https://vince0120.github.io/vz-research-studio/start/?lang=bi). Your browser remembers your choice. The reading notes and writing handbook pair the languages. Records, abstracts, captions and saved project text retain their original wording when you switch languages.

### Plan a paper in six stages

**Can three AI agents beat one AI answering three times?** Open Projects → Example project to preview 11 references and prompts. Select **Use this example** to save an independent copy. This teaching exercise draws on the papers for design ideas. Its outcome remains to be tested.

1. **Research question.** Search for `multi-agent`. Ask whether peer feedback beats independent voting and whether an extra revision explains any gain. Pick questions with clearly scorable answers.
2. **Related work.** Compare task decomposition in BELLE Fig. 1 with the team designs in Hetero-Designer Fig. 1. Record how their model choices differ from the single base model used here.
3. **Method.** Use Hetero-Designer Fig. 2 as a diagram reference. Generate three independent drafts per question with the same model. Reuse those drafts in every condition.
   - **A · Independent voting.** Vote on the three original answers.
   - **B · Private revision.** Each agent reads only its own draft and revises once. Vote on the three revisions.
   - **C · Peer feedback.** Each agent also reads the other two drafts and revises once independently. Vote on the three revisions.
   - **Voting rule.** Take the majority in every condition. Assign a random agent order in advance for each question and reuse it across conditions. If all answers differ, take the first in that order. Report the tie rate.
4. **Experiments.** Fix the questions, model version, sampling settings, answer parser and total input-plus-output token cap per question. Allow enough tokens for the longest procedure. Charge each condition for the original drafts, prompts, repeated reads and revisions. Log answers, correctness, actual tokens and end-to-end latency per question under matched concurrency. Compare C with A for the overall change and C with B for the effect of access to peer drafts beyond a second attempt. Pair the comparisons by question.
5. **Figures and tables.** Use Hetero-Designer Tables 1–2 and Fig. 3 as references. Report accuracy, input and output tokens and latency for all three conditions. Group questions by initial agreement and tally corrections and new errors for A to B and A to C separately. Divide corrections by the number A got wrong and new errors by the number A got right. Plot accuracy against mean actual tokens per question, one point per strategy and budget cap.
6. **Manuscript.** Use the writing guide to structure methods, results and discussion. Report the accuracy and token differences between peer feedback and private revision. Show measured examples of both helpful and harmful revisions. Distinguish accuracy from the collective intelligence measure in Zhou et al. Fig. 6. Leave unmeasured values blank and limit claims to tested models, questions and budgets.

[Paper and figure credits](#attribution) · [Return to the example](https://vince0120.github.io/vz-research-studio/?lang=en#tab=projects&example=1)

### Open and search

1. **Use the site or download the repository.** Follow the gallery link above or choose Code → Download ZIP. Extract the entire folder and open `index.html` in a browser with JavaScript enabled. Browsing requires no Python installation. Of the 4,689 figure and table entries in the public snapshot, 889 are bundled and 3,800 link to external images. Linked images and original papers require a connection.
2. **Switch languages** using the language control at the top of the page. Paper titles, source captions and personal notes retain their original language. Try both English keywords and Chinese topic names.
3. **Press `/` to search.** Filter papers by venue, year, topic and decision. Search titles, authors and indexed excerpts, or enable full abstract search to load additional data. The gallery also searches available captions.
4. **Inspect the evidence.** Search for `Hetero-Designer`, filter by ACL and choose ablation tables. Open a card to see related figures, captions and source links. Compare up to four items side by side. In the enlarged view, scroll to zoom and drag to pan. Use the arrow keys to navigate and `Esc` to close. If a figure is missing, look up the paper in the full index.

| 搜索示例 · Query | 匹配方式 · Match |
| --- | --- |
| `ACL multi-agent` | 同时匹配 · Both terms |
| `"collective intelligence"` | 连续短语 · Exact phrase |
| `multi-agent -robot` | 排除指定词 · Exclude a term |
| `BELLE \| Hetero-Designer` | 任一条件 · Either expression |

### Read, write and organize

- **Ratings.** The paper view defaults to accepted records. Open all ICLR 2027 submissions to see other decisions. Of 42,762 submissions, 10,876 are marked accepted and 19 conditionally accepted. Post-decision ratings are available for 40,777 submissions. The snapshots of 6 November and 21 December 2026 use a 1–4 scale. Each mean uses the available ratings for that date. Missing scores stay missing. Rating order cannot identify reviewers across snapshots, and a change in mean score alone cannot establish a rebuttal effect.
- **Ideas.** Check the source label on each summary. Beyond the curated notes, entries may show an author TLDR, an abstract excerpt or only a bibliographic record. Treat suggested directions, research questions and experimental controls as proposals. Verify reported findings in the paper.
- **Writing.** Search 12 sections, 38 outlines, 152 phrases and 76 English sentence templates by writing goal. Follow the case-study links and replace bracketed placeholders with your actual experimental conditions, results and evidence.
- **Projects.** Create a project, click the folder icon on a card, choose a section and record how you plan to use the material. Drag items to reorder them. Open **Paper plan** to draft six stages, review the references in each stage and download a Markdown copy. Export **project JSON** and import the file in another browser to create an independent copy. Export Markdown for a writing checklist or BibTeX for citations. Check authors, versions and publication details before submission.
- **Backups and sharing.** Bookmarks have a separate export and import in the saved-items view. Projects, bookmarks and notes are stored in the current browser and site. Back them up before moving the folder, changing browsers or clearing site data. Anyone with a project link or code can read the snapshot. By default, the paper plan, research brief and private notes stay out of the snapshot. Review the contents before sharing. Some cross-edition imports may retain only a reference to an image.

<a id="maintenance"></a>
## 维护与构建 · Maintenance

**本地预览。** 如果浏览器限制直接打开文件时的存储或脚本，可在项目根目录运行以下命令，访问 [本机预览](http://127.0.0.1:8000/)。双击文件、本机预览与在线网站的浏览器存储彼此独立，切换前请导出项目和收藏 JSON。

**Local preview.** If the browser restricts scripts or storage for local files, run this command in the project root and open the [local preview](http://127.0.0.1:8000/). Files, the local server and the hosted site use separate storage. Export project and bookmark JSON before switching.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

**更新公开数据。** 以下步骤面向维护者。首次安装依赖和拉取数据需要联网。完成后刷新页面。<br>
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

Fork 后请先检查 [工作流](../.github/workflows/pages.yml)、导出文件及许可。若要在自己的公开仓库发布，启用 Actions，将 Pages 的发布来源设为 GitHub Actions，创建仓库变量 `ENABLE_PAGES` 并赋值 `true`，再从默认分支手动运行 Pages 工作流。工作流检查仓库公开状态、变量和默认分支。计划任务每六小时尝试更新公开数据，手动运行时可勾选 refresh 刷新数据，默认使用已提交的索引。推送触发的构建直接使用仓库现有索引。网站以最近一次成功部署为准，上游数据和评审快照可能更早。

Review the [workflow](../.github/workflows/pages.yml), exported files and licenses before publishing a fork. Enable Actions in your public repository, select GitHub Actions as the Pages source, set the repository variable `ENABLE_PAGES` to `true`, then run the Pages workflow manually on the default branch. The workflow checks visibility, the variable and the branch. Scheduled runs attempt a refresh every six hours. Manual runs use the checked-in index unless you select refresh. Push builds use the checked-in index. The site reflects the last successful deployment, and source data and review snapshots may be older.

<a id="attribution"></a>
## 来源与使用权 · Attribution

<a id="cover-credits"></a>
### 封面八张图表 · The eight cover figures

从左至右，先上排后下排。点击第一列，在资料库中打开该图表。封面使用原文 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 图表，已裁切、缩放并添加双语分类名。<br>
Read left to right, top row first. Use the first column to open the exact item in the gallery. The cover uses [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) crops, resized and arranged with bilingual labels.

| 画廊 · Gallery | 来源 · Source | 署名和图号 · Credit |
| --- | --- | --- |
| 1 · [任务示例 / Task](https://vince0120.github.io/vz-research-studio/?lang=bi#paper=a190297c42c206d6~figure1.webp) | [Why Are We Moral? An LLM-based Agent Simulation Approach to the Study of Moral Evolution](https://aclanthology.org/2026.acl-long.1339/) · ACL 2026 | Zhou Ziheng et al. · Figure 1 |
| 2 · [方法框架 / Method](https://vince0120.github.io/vz-research-studio/?lang=bi#paper=1d9003b6ce73d3b3~figure2.webp) | [Hetero-Designer: Automated Design of Multi-Agent Systems with Heterogeneous LLMs](https://aclanthology.org/2026.acl-long.1272/) · ACL 2026 | Zhiheng Zhang et al. · Figure 2 |
| 3 · [评测流程 / Evaluation](https://vince0120.github.io/vz-research-studio/?lang=bi#paper=03ee7e5ee6b8d8eb~figure2.webp) | [PrefIx: Understand and Adapt to User Preference in Human-Agent Interaction](https://aclanthology.org/2026.findings-acl.1506/) · Findings of ACL 2026 | Jialin Li et al. · Figure 2 |
| 4 · [可视化 / Visualization](https://vince0120.github.io/vz-research-studio/?lang=bi#paper=0526034895f8b39a~figure5.webp) | [Bringing Real-World Relations into Video Generation with Graph-Structured Knowledge](https://aclanthology.org/2026.acl-long.172/) · ACL 2026 | Joonhyung Park et al. · Figure 5 |
| 5 · [数据分布 / Dataset](https://vince0120.github.io/vz-research-studio/?lang=bi#paper=b4f59873ceb9e971~figure2.webp) | [FineState-Bench: Benchmarking State-Conditioned Grounding for Fine-grained GUI State Setting](https://aclanthology.org/2026.findings-acl.2136/) · Findings of ACL 2026 | Fengxian Ji et al. · Figure 2 |
| 6 · [实验主表 / Main results](https://vince0120.github.io/vz-research-studio/?lang=bi#paper=4b8f9f891f50c08e~table1.webp) | [Waking Up Blind: Cold-Start Optimization of Supervision-Free Agentic Trajectories for Grounded Visual Perception](https://aclanthology.org/2026.findings-acl.538/) · Findings of ACL 2026 | Ashutosh Bajpai et al. · Table 1 |
| 7 · [消融实验 / Ablations](https://vince0120.github.io/vz-research-studio/?lang=bi#paper=c98bfe2ae5f0aa18~figure4.webp) | [Beyond Length Scaling: Synergizing Breadth and Depth for Generative Reward Models](https://aclanthology.org/2026.findings-acl.709/) · Findings of ACL 2026 | Qiyuan Zhang et al. · Figure 4 |
| 8 · [扰动分析 / Robustness](https://vince0120.github.io/vz-research-studio/?lang=bi#paper=22458a18f79cca20~figure1.webp) | [How Robust is OCR-Reasoning? Evaluating OCR-Reasoning Robustness of Vision-Language Models under Visual Perturbations](https://aclanthology.org/2026.emnlp-main.226/) · EMNLP 2026 | Yuxing Cheng et al. · Figure 1 |

### 页面截图 · Interface screenshots

README 截图中的图表经过裁切、转码和缩放。以下原文链接对应截图中的作者和图表，适用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。<br>
The screenshots use cropped, re-encoded and resized figures. The following credits refer to the linked CC BY 4.0 versions.

| 论文 · Paper | 作者 · Credit | 图表 · Item |
| --- | --- | --- |
| [Hetero-Designer: Automated Design of Multi-Agent Systems with Heterogeneous LLMs](https://aclanthology.org/2026.acl-long.1272/) · ACL 2026 | Zhiheng Zhang et al. | Fig. 1, Fig. 2, Table 1, Table 2, Fig. 3 |
| [Identifying Collective Intelligence Factor in LLM Agent Groups for Generalizable Multi-Agent System Design](https://aclanthology.org/2026.findings-acl.624/) · Findings of ACL 2026 | Zhilun Zhou et al. | Fig. 6 |
| [BELLE: A Bi-Level Multi-Agent Reasoning Framework for Multi-Hop Question Answering](https://aclanthology.org/2025.acl-long.211/) · ACL 2025 | Taolin Zhang et al. | Fig. 1 |
| [Seeing is Believing? Evaluating Vision-Language Model Susceptibility in Agent-to-Agent Multimodal Persuasion](https://aclanthology.org/2026.emnlp-main.1064/) · EMNLP 2026 | Haoyi Qiu et al. | Fig. 1 |
| [DIXITWORLD: Evaluating Multimodal Abductive Reasoning in Vision-Language Models with Multi-Agent Dixit Gameplay](https://aclanthology.org/2026.acl-short.37/) · ACL 2026 | Yunxiang Mo et al. | Fig. 1 |
| [Towards Efficient LLM Grounding for Embodied Multi-Agent Collaboration](https://aclanthology.org/2025.findings-acl.84/) · Findings of ACL 2025 | Yang Zhang et al. | Fig. 1 |
| [GUICourse: From General Vision Language Model to Versatile GUI Agent](https://aclanthology.org/2025.acl-long.1065/) · ACL 2025 | Wentong Chen et al. | Fig. 2 |
| [Explorer: Scaling Exploration-driven Web Trajectory Synthesis for Multimodal Web Agents](https://aclanthology.org/2025.findings-acl.326/) · Findings of ACL 2025 | Vardaan Pahuja et al. | Fig. 1 |

仓库代码暂未另行授予开源许可。论文、图表和数据的许可分别适用。<br>
No separate open-source license has been granted for the code. Papers, images and data retain their respective terms.

- 题录与会议日程 · Metadata and programs — [mengdanzhu](https://huggingface.co/datasets/mengdanzhu/top_conference_paper_2024_2026), [ai-conferences](https://huggingface.co/ai-conferences), [Crossref](https://www.crossref.org/), [OpenAlex](https://openalex.org/) 及清单列出的会议官网 / conference sites listed in the manifest.
- ICLR 2027 — [OpenReview](https://openreview.net/), [ngocquanofficial submission snapshots](https://huggingface.co/datasets/ngocquanofficial/iclr2027-submissions), [nielsr review dataset](https://huggingface.co/datasets/nielsr/iclr-2027-reviews).
- 画廊参考与外链图 · Gallery inspiration and linked images — [Top Conference Paper Figure Gallery](https://topconf-paper-figure-gallery.cn/).
- 论文与裁图 · Papers and crops — [ACL Anthology](https://aclanthology.org/), [arXiv](https://arxiv.org/) 及各条目的原文链接 / original sources linked on individual cards.

收录受上游公开范围和更新时间影响。自动归类、作者匹配和图表裁切可能有误，审稿稿、预印本与正式版的图号、页码和结论也可能不同。引用前请核对原文。论文、图表和数据各自适用原有权利与许可。复用时注明作者、论文、图表编号、来源和改动，遵守条目标注的许可，如 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。外链或可下载并不自动授予再分发权。

Coverage depends on upstream availability and update schedules. Automated labels, author matches and crops can be wrong. Review copies, preprints and published versions may differ in numbering, pagination and conclusions. Check the original before citing. Papers, figures and datasets retain their respective rights and licenses. Credit the authors, paper, figure or table number and source, describe modifications, and follow the applicable terms such as [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). A link or download option alone does not grant redistribution rights.
