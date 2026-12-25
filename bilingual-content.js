/* Load after i18n.js, before app.js. Display and search use the same paired
   fields. Paper records, stable writing IDs, and copyable English stay intact. */
(() => {
  'use strict';

  // Chinese readings of the original writing templates, keyed by outline
  // rather than by position. These are not translations of the cited papers.
  const meanings = new Map([
    ['把设计直觉写成可检验的假设', [
      '目前尚不清楚，在什么条件下，[模态 A] 能提供 [模态 B] 单独无法还原的信息。',
      '为检验这一假设，我们交替执行 [操作 A] 和 [操作 B]，并在 [留出的测试任务] 上测量 [指标]。'
    ]],
    ['用一个混杂因素引出新基准', [
      '模型在 [基准] 上得分较低，可能是因为 [能力不足]，也可能是因为不熟悉 [领域]。',
      '我们从 [来源] 构建 [数据集]，并用 [诊断方法] 估计 [因素] 对性能的影响程度。'
    ]],
    ['给反常结果补齐对照和范围', [
      '在 [数据集] 上，使用 [筛选出的子集] 训练 [模型]，使 [指标] 从 [A] 提高至 [B]，而使用 [更大的集合] 时得分为 [C]。',
      '考虑到 [另一种解释] 后，在 [评测集] 上观察到的增益仍有 [幅度]。'
    ]],
    ['从任务定义落到一次具体失败', [
      '给定 [输入] 和 [查询]，[任务] 要求模型识别 [目标] 并返回 [输出]。',
      '即使模型能正确描述 [场景]，当答案取决于 [关键线索] 时，它仍可能误选 [干扰项]。'
    ]],
    ['把研究问题写成预算下的选择', [
      '应如何在 [策略 A] 和 [策略 B] 之间分配 [预算]，才能使 [指标] 最大化？',
      '我们固定 [资源]，考察更优的分配方案是否随 [样本属性] 而变化。'
    ]],
    ['让数据和方法各回答一个问题', [
      '在 [场景] 中，[指标] 无法揭示模型用到了哪些 [证据]，因此很难查明 [失败现象] 的原因。',
      '我们提出 [基准] 来衡量 [行为]，并设计 [方法]，使模型在 [约束] 下仍能保留 [信息]。'
    ]],
    ['沿同一条轴区分相邻任务', [
      '[任务 A] 和 [任务 B] 都要求给出 [共同输出]，但在 [阶段] 可获得的信息有所不同。',
      '在 [任务] 中，模型须根据 [线索] 推断 [目标]，并在不同 [单元] 之间保持 [性质]。'
    ]],
    ['写清与最近工作的机制差异', [
      '已有方法 [参考文献] 通过 [共同操作] 将 [输入] 映射为 [输出]。',
      '针对 [困难样本]，我们保留 [已有组件]，并在 [阶段] 之前增加 [操作]，以推断 [缺失信息]。'
    ]],
    ['让相邻两条研究路线自然衔接', [
      '一类研究 [引文] 直接从 [示范] 中学习 [映射]，将 [中间决策] 隐含在学习过程中。',
      '另一类研究 [引文] 通过 [监督方式] 显式刻画 [决策]。由此产生一个问题，如何利用 [现有信号] 获得 [收益]？'
    ]],
    ['先定义任务，再写模型接口', [
      '用 [符号] 表示 [输入] 序列，以 [索引] 编号，范围从 [起点] 到 [终点]。',
      '编码器将 [目标] 表示为 [状态]。解码器结合该状态和 [特征]，为每个 [单元] 预测 [输出]。'
    ]],
    ['把两阶段方法写成一条信息流', [
      '给定 [查询]，[阶段 A] 在 [输入] 中搜索 [候选项]，再将 [表示] 传给 [阶段 B]。',
      '通过这一接口，我们可以在保留 [共同输入] 的前提下，独立调整 [预算 A] 而不影响 [预算 B]。'
    ]],
    ['说清同一份标签怎样用两次', [
      '我们先将 [原始标签] 和 [生成的解释] 配对，按 [目标函数] 训练 [模型]。',
      '随后将每个候选项的 [输出] 与 [参考答案] 比较，为 [训练阶段] 构建偏好对。'
    ]],
    ['交代损失函数究竟优化什么', [
      '若 [策略] 调用 [工具]，下一步将同时接收 [工具输出] 和 [原始输入]。否则，模型从 [状态] 继续生成。',
      '我们对 [最终输出] 应用 [目标函数]，并用 [系数] 为 [正则项] 加权。中间 [动作] 接受 [监督类型]。'
    ]],
    ['给每个任务匹配数据和指标', [
      '对于 [任务 A]，我们在 [数据划分 A] 上评估 [指标 A]，并按 [属性] 对样本分组。',
      '对于 [任务 B]，我们报告 [数据划分 B] 上的 [指标 B]，以衡量 [指标 A] 未能反映的 [性质]。'
    ]],
    ['把指标定义写到可复算', [
      '我们先按 [单元] 计算比值，再对 [N] 个有效样本取平均，得到 [指标 A]。',
      '计算 [指标 B] 时，我们分别累加 [分子] 和 [分母] 后再相除，并按 [规则] 处理 [边界情况]。'
    ]],
    ['写清模型规模和计算量怎么配平', [
      '我们分别按 [激活参数量] 和 [计算量] 匹配稠密基线，再将 [稀疏模型] 与这两组基线比较。',
      '我们在 [硬件] 上采用 [批大小] 和 [输入尺寸] 测量 [延迟统计量]，计时包括 [预处理步骤]。'
    ]],
    ['从主表中选出一组有解释力的数字', [
      '在 [数据划分] 上，[方法] 的 [指标] 达到 [A]，比 [基线] 高 [绝对差值]。',
      '固定 [条件] 后，两者的差距从 [数据划分 A] 上的 [差值 A] 变为 [数据划分 B] 上的 [差值 B]。'
    ]],
    ['判断换骨干后结论是否成立', [
      '使用 [骨干 A] 时，[方法] 使 [指标] 从 [A1] 变为 [A2]。使用 [骨干 B] 时，对应数值为 [B1] 和 [B2]。',
      '在 [已测试的变体] 中，指标的变化方向一致，幅度则随 [因素] 而变化。'
    ]],
    ['用人类参照解释基准难度', [
      '在 [受评模型] 中，[模型] 在 [基准] 上的 [指标] 最高，达到 [数值]。',
      '人类参与者按 [评测流程] 得到 [人类得分]，与模型在 [任务] 上相差 [差值] 个百分点。'
    ]],
    ['用替换实验说明一个模块的作用', [
      '为检验 [组件] 的作用，我们用 [替代方案] 将其替换，保持 [共同设置] 不变。',
      '替换后，[越低越好的指标] 从 [A] 升至 [B]，且图 [编号] 中的 [区域] 出现了 [伪影]。'
    ]],
    ['区分局部环节和端到端效果', [
      '为单独评估 [阶段]，我们用 [参考输入] 替换 [预测输入]，并在 [符合条件的样本] 上评估 [指标]。',
      '所得 [分数] 衡量的是 [阶段] 在 [条件] 下的表现。完整流程在 [总体样本] 上得到 [总分]。'
    ]],
    ['用同一接口比较多种替代信号', [
      '我们固定 [架构和目标函数]，只改变用于计算 [权重] 的信号。',
      '在 [模型系列] 中，[所提信号] 的 [指标] 比最强替代方案高出 [幅度范围]。'
    ]],
    ['散点图中先说每个点和分母', [
      '每个点表示一个 [单元]。横轴为 [X]，纵轴为 [事件] 在 [分母所指的总体] 中所占的比例。',
      '[X] 与 [Y] 的总体相关系数为 [r]，在 [子集] 中为 [子组相关系数]。'
    ]],
    ['折线图中找两条曲线分开的时刻', [
      '训练集上的 [指标] 在第 [t] 步附近趋于平稳，测试集上的 [指标] 则持续上升至第 [u] 步。',
      '同一时段内，[对照组] 的变化量为 [差值]，提示 [现象] 可能取决于 [条件]。'
    ]],
    ['用干预实验检验注意力趋势', [
      '我们按词元数将每条回答等分为 [K] 段，在第 [k] 段后移除 [信号]，同时保留 [前缀]。',
      '若移除时间越晚，与 [未遮挡基线] 的差距越小，则说明模型在 [阶段] 对 [信号] 的敏感度可能降低。'
    ]],
    ['区分单次命中和多次采样覆盖', [
      '我们用以下概率估计 pass@[k]，即按 [解码方案] 采样 [k] 次，至少有一次解出 [问题] 的概率。',
      '当 k 为 [较小值] 时，[A] 领先 [B] 达 [差距]。当 k 为 [较大值] 时，排名反转，[B] 领先 [差距]。'
    ]],
    ['给分割案例配一个可核查的对照', [
      '第 [i] 行中，短语 [线索] 从 [候选项] 中指明了 [目标]。[基线] 选中了 [干扰项]，而 [方法] 找到了 [目标]。',
      '剩余误差位于 [边界] 附近，此处预测掩码延伸到了 [区域] 内。'
    ]],
    ['并排展示注意力热图的变化', [
      '对于相同的 [输入]，我们使用 [统一的归一化方式] 展示 [各实验条件] 下的 [测量值]。',
      '执行 [操作] 后，响应从 [干扰项] 转向与 [关系] 相关的 [区域]。'
    ]],
    ['用成对例子解释数据集类别', [
      '在子图 [a] 中，[文字线索] 提供了 [事实]，因此无需 [图像] 即可作答。',
      '在子图 [b] 中，计算 [答案] 所需的 [缺失量] 只能从 [视觉元素] 中获得。'
    ]],
    ['报告上游错误怎样传到下游', [
      '我们的方法依靠 [上游组件] 提供 [输入]，因此 [步骤] 中的错误可能影响 [下游输出]。',
      '比较 [预测输入] 和 [参考输入] 下的结果，有助于区分 [失败类型 A] 和 [失败类型 B]。'
    ]],
    ['说明覆盖不均会影响什么结论', [
      '虽然 [数据集] 总共覆盖 [N] 种语言，但 [任务] 仅包含 [子集]，限制了对 [能力] 的比较。',
      '后续版本将优先补充 [覆盖不足的语言对]，并沿用 [当前子集] 的 [质量检查流程]。'
    ]],
    ['给相关性保留其他解释', [
      '在 [N] 对匹配样本中，[X] 的变化量与 [Y] 的变化量之间的相关系数为 [系数]，不确定性估计为 [估计值]。',
      '由于 [因素] 可能同时影响这两个变量，要验证 [因果主张]，还需对 [X] 进行受控干预。'
    ]],
    ['用一条技术主线收束方法论文', [
      '针对 [任务] 中的 [约束]，我们利用 [机制] 降低了 [成本]，同时保持了 [质量]。',
      '在 [测试条件] 下的结果支持 [具体发现]。下一步可以检验换用 [新组件] 后该结论是否仍成立。'
    ]],
    ['用诊断价值收束基准论文', [
      '[基准] 分开衡量 [维度 A] 和 [维度 B]，从而揭示了总分会掩盖的 [排名变化]。',
      '评估 [应用] 时，我们建议同时报告 [各项分数] 和 [总分]，并计划将评测范围扩展到 [新场景]。'
    ]],
    ['Fig. 1 用案例和数字共同提出问题', [
      '图 [1] 展示 [任务] 上的 [核心发现]。子图 (a) 比较相同 [输入] 下的 [不同输出]。',
      '子图 (b) 固定 [控制变量]，报告启用和停用 [组件] 时在 [各数据划分] 上的 [指标]。'
    ]],
    ['Fig. 2 交代数据如何流过各阶段', [
      '图 [2] 展示 [数据集] 的构建过程。[教师模型] 标注 [种子集]，我们用这些标注训练 [标注器]。',
      '标注器处理 [剩余输入]。我们保留符合 [标准] 的 [样本]，再通过 [流程] 改进 [子集] 的标注。'
    ]],
    ['Fig. 2 区分训练与推理路径', [
      '图 [2] 的子图 (a) 中，[信号] 用于监督 [规划器]。子图 (b) 中，我们冻结 [规划器]，用其 [输出] 训练 [控制器]。',
      '推理时，[模块 A] 每隔 [时间间隔] 更新一次 [状态]，[模块 B] 根据最新的 [状态] 生成 [动作]。'
    ]],
    ['让主表离开正文也能读懂', [
      '表 [编号] 报告 [基准] 上的 [指标]，单位为 [单位]。总体列按 [汇总方法] 汇总 [各任务] 的结果。',
      '剑号（†）表示 [特殊设置]。[格式 A] 和 [格式 B] 分别标出 [比较组] 内最优和次优的结果。'
    ]]
  ]);

  const dual = typeof BI !== 'undefined' && BI;
  const english = !dual && typeof EN !== 'undefined' && EN;
  const atlas = window.ATLAS || {};
  const topics = window.TOPICS_ZH || atlas.topics || [];
  const englishTopics = window.TOPICS_EN || [];
  const outlines = new WeakMap();
  const sections = new Map();
  const searches = new WeakMap();
  for (const [index, w] of (window.WRITING || []).entries()) {
    // In English mode i18n.js keeps each original under w.other.
    const zh = w.other || w;
    const en = window.WRITING_EN?.[index];
    const pair = { zh, en, meanings: meanings.get(zh.title) || [] };
    outlines.set(w, pair);
    outlines.set(zh, pair);
    if (en?.section) sections.set(zh.section, en.section);
  }

  const titleKey = str => String(str || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const enNotes = new Map((window.NOTES_EN || []).map(n => [titleKey(n.title), n]));
  const notes = new WeakMap();
  for (const p of atlas.home || []) {
    if (!p.control) continue;
    const translation = enNotes.get(titleKey(p.t));
    const translated = translation && { i: translation.idea, d: translation.direction, control: translation.control };
    const zh = english && p.parallel ? p.parallel : p;
    const en = translated || (english ? p : p.parallel);
    notes.set(p, { zh, en });
  }

  // Only pair existing editorial fields. A source title, caption or abstract
  // with no counterpart stays in its original language.
  function plain(zh, en, separator = '\n') {
    if (!zh || !en || zh === en) return zh || en || '';
    return dual ? zh + separator + en : english ? en : zh;
  }
  function html(zh, en) {
    if (!(dual && zh && en && zh !== en)) return esc(plain(zh, en));
    return `<span class="bi-text" data-native><span class="bi-zh" lang="zh-CN">${esc(zh)}</span><span class="bi-en" lang="en">${esc(en)}</span></span>`;
  }
  function section(s) {
    return plain(s, sections.get(s), ' · ');
  }
  function topic(p) {
    const i = typeof p === 'number' ? p : p.topic;
    return plain(topics[i]?.[0], englishTopics[i]?.[0], ' · ');
  }
  function paperPair(p, key, fallback) {
    if (key === 'd' && !p.d) {
      return [topics[p.topic]?.[1] || fallback, englishTopics[p.topic]?.[1]];
    }
    const pair = notes.get(p);
    if (!pair) return [p[key] || fallback, undefined];
    return [pair.zh?.[key] || fallback, pair.en?.[key]];
  }
  function paper(p, key, fallback = '') {
    return html(...paperPair(p, key, fallback));
  }
  function text(p, key, fallback = '') {
    return plain(...paperPair(p, key, fallback));
  }
  function outline(w) {
    return outlines.get(w) || { zh: w.other || w, en: english ? w : null, meanings: [] };
  }
  function writingPair(w, field, j) {
    const {zh, en, meanings} = outline(w);
    if (field === 'phrases') return [zh.phrases[j]?.[1], en?.phrases?.[j]];
    if (field === 'templates') {
      return j == null ? [meanings.join('\n'), zh.templates.join('\n')] : [meanings[j], zh.templates[j]];
    }
    if (field === 'frame') {
      const step = v => j == null ? v?.frame?.join(' → ') : v?.frame?.[j];
      return [step(zh), step(en)];
    }
    return [zh[field], en?.[field]];
  }
  function writing(w, field, j) {
    return html(...writingPair(w, field, j));
  }
  function wtext(w, field, j) {
    return plain(...writingPair(w, field, j), field === 'section' ? ' · ' : '\n');
  }

  // The main paper index already contains raw fields. Supplement it with
  // bilingual topic names and curated notes, never generic research questions.
  const topicIndex = topics.map(([name], i) =>
    [name, englishTopics[i]?.[0]].filter(Boolean).join(' ').toLowerCase());
  function hay(p) {
    if (p.w) return whay(p.w);
    const terms = topicIndex[p.topic] || '';
    const pair = notes.get(p);
    if (!pair) return terms;
    if (!searches.has(p)) {
      const {zh, en} = pair;
      searches.set(p, [terms, zh.i, zh.d, zh.control, en?.i, en?.d, en?.control]
        .filter(Boolean).join(' ').toLowerCase());
    }
    return searches.get(p);
  }
  function whay(w) {
    if (!searches.has(w)) {
      const {zh, en, meanings} = outline(w);
      searches.set(w, [zh.section, zh.title, zh.goal, zh.frame, zh.phrases, zh.tip,
        en?.section, en?.title, en?.goal, en?.frame, en?.phrases, en?.tip,
        zh.templates, meanings, zh.paper, zh.locator, zh.venue, zh.year, zh.url]
        .flat(2).filter(Boolean).join(' ').toLowerCase());
    }
    return searches.get(w);
  }

  function example(w, j) {
    const meaning = outline(w).meanings[j];
    const gloss = meaning ? `<span class="bi-meaning" lang="zh-CN">${esc(meaning)}</span>` : '';
    return `<span class="bi-template" data-native><span lang="en">${esc(w.templates[j])}</span>${gloss}</span>`;
  }
  function cardWriting(p, open) {
    const w = p.w;
    return open + `<div class="copy">
      <div class="badges"><span class="flag" data-native>${esc(section(w.section))}</span>${esc(w.venue)} ${esc(w.year)} ${projectButton(p,null,true)}${saveBtn(p)}</div>
      <h3>${writing(w,'title')}</h3>
      <p class="snippet">${writing(w,'goal')}</p>
      <p class="snippet dir">${example(w,0)}</p>
      <div class="info"><span data-native>${w.phrases.length} 组词汇 · ${w.phrases.length} phrases<br>${w.templates.length} 个句式 · ${w.templates.length} templates</span>
      <button class="right" data-native data-act="template" data-val="${esc(p.id)}">${icon('copy')}复制英文 · Copy EN</button></div>
    </div></article>`;
  }
  function showWriting(p) {
    const w = p.w;
    const steps = w.frame.map((_, j) => `<li>${writing(w,'frame',j)}</li>`).join('');
    const phrases = w.phrases.map(([phrase], j) => `<tr>
      <td lang="en">${esc(phrase)}</td><td>${writing(w,'phrases',j)}</td>
      <td>${ib('phrase','copy','复制英文词组 · Copy phrase',p.id+'-'+j)}</td></tr>`).join('');
    const templates = w.templates.map((_, j) => `<div class="box pair">${example(w,j)}
      ${ib('template','copy','复制英文句式 · Copy template',p.id+'-'+j)}</div>`).join('');
    sheet(section(w.section), `<div class="bi-writing">
      <div class="pair"><h2>${writing(w,'title')}</h2>${saveBtn(p)}</div>
      <p>${writing(w,'goal')}</p>
      <h4 data-native>段落顺序 · Paragraph structure</h4><ol class="bi-steps">${steps}</ol>
      <h4 data-native>英文搭配与用法 · Phrases and usage</h4><table data-native><tbody>${phrases}</tbody></table>
      <h4 data-native>英文句式与中文意译 · English templates and Chinese glosses</h4>
      <p data-native><small>用实际证据替换方括号里的内容。复制时仅保留英文原句。<br>Replace the bracketed text with your evidence. Copy buttons keep only the English template.</small></p>
      ${templates}
      <h4 data-native>案例拆解 · Worked example · ${esc(w.venue)} ${esc(w.year)}</h4>
      <p>${writing(w,'tip')}</p>
      <a data-native href="${safe(w.url)}" target="_blank" rel="noopener noreferrer">${esc(w.paper)} ↗</a>
      <p data-native><small>${esc(w.locator)} · 句式为原创写作模板 · Original writing templates</small></p>
      ${projectButton(p,null)}
      <span data-native>${btn('writingAI','spark','复制写作提示词 · Copy prompt',p.id,'primary')}
      ${btn('template','copy','复制全部英文句式 · Copy all templates',p.id)}</span>
    </div>`);
  }
  window.BC = Object.freeze({ paper, text, writing, wtext, topic, section, hay, whay, cardWriting, showWriting });
})();
