/* Project paper plan for VZ Research Studio. No external services. */
(() => {
  'use strict';
  const LIMIT = 3000;
  const bilingual = () => typeof BI !== 'undefined' && BI;
  const tr = (zh, en, separator = ' / ') => bilingual() ? zh + separator + en : EN ? en : zh;
  const paired = (primary, other, separator = '\n') =>
    bilingual() && other && primary && primary !== other ? primary + separator + other : primary || other || '';
  const stacked = (zh, en) => bilingual() ? zh + '<em lang="en">' + en + '</em>' : tr(zh, en);
  const planTitle = () => tr('论文设计稿', 'Paper plan');
  const stages = () => [
    ['选题','Research question','Question','写清你想回答的问题、比较对象和判断标准。','State the question, the alternatives and what would count as a win.'],
    ['相关工作','Related work','Related work','已有工作解决了什么？哪些差异让现有结果难以直接比较？','What have previous studies tested? Which differences make their results hard to compare?'],
    ['方法设计','Method','Method','说明输入、处理步骤和输出，明确哪些条件保持不变。','Describe the inputs, steps and outputs. Specify what stays fixed.'],
    ['实验','Experiments','Experiments','列出基线、对照、评价指标和可能推翻假设的结果。','List baselines, controls, metrics and results that would challenge the hypothesis.'],
    ['图表','Figures and tables','Figures','每张图表回答哪个问题？需要哪些数据、坐标轴和对照组？','What question does each figure or table answer? Specify data, axes and comparison groups.'],
    ['成稿','Manuscript','Manuscript','写下论证顺序、证据出处和结论边界，标记待补的结果。','Outline the argument, cite the evidence and state the limits. Flag any missing results.']
  ].map(([zh,en,short,hint,guide]) => [
    tr(zh,en), tr(hint,guide,'\n'), stacked(zh,short)
  ]);

  function normalize(value) {
    return Array.from({length: 6}, (_, i) => {
      const raw = Array.isArray(value) && typeof value[i] === 'string' ? value[i] : '';
      return raw.replace(/\r\n?/g, '\n').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '')
        .slice(0, LIMIT).replace(/[\ud800-\udbff]$/, '');
    });
  }

  function demo() {
    const en = [
      'Can 3 AI agents beat 3 solo attempts?\n\nUse three instances of the same model. Under a common cap on input and output tokens, does reading peers’ drafts improve accuracy over a vote on three independent answers? This is a proposed study. No results have been collected.',
      'Use Hetero-Designer (ACL 2026, Figs. 1–2) to frame the collaboration process. Read Zhou et al., Identifying Collective Intelligence Factor (Findings of ACL 2026, Fig. 6), for ideas on analyzing group behavior. Consult BELLE (ACL 2025, Fig. 1) for how to introduce the problem. Check each caption and its surrounding discussion before citing it. These references motivate the design and do not establish the outcome of this comparison.',
      'For each question, independently generate three drafts with the same model. Reuse these drafts in all three conditions.\n\nA · Direct voting. Vote on the three original answers.\nB · Private revision. Each agent revises once using only its own draft. Vote on the three revisions.\nC · Peer feedback. Each agent also reads both peer drafts, then revises its own answer once independently. Vote on the three revisions.\n\nUse the same majority rule throughout. If all three answers differ, take the first in a fixed order shared across conditions. Report the tie rate in each condition.',
      'Fix the question set, model version, sampling settings, answer parser and total input-plus-output token cap per question. Count every prompt, draft, repeated read and revision, including the original drafts in every condition. Reserve enough budget for the longest protocol and record actual usage.\n\nCompare C with A to estimate the overall change. Compare C with B to assess peer information while holding the number of revisions fixed. Report paired accuracy differences, actual token usage and latency under the same concurrency settings. For each comparison, count wrong answers corrected by C and correct answers lost in C. Report the denominators for both rates.',
      'Fig. 1 · Show a question and its three drafts branching into the three voting procedures. Label which answers each agent can read.\nFig. 2 · Trace one correction and one harmful switch using real evaluation examples.\nTable 1 · Compare sample sizes, token caps, accuracy, actual input and output tokens, latency and tie rates for A, B and C.\nTable 2 · Break down corrections and harmful switches by initial agreement for C vs. A and C vs. B.\nAnalysis · Plot accuracy against mean tokens per question. Each point represents one strategy and budget cap. Use Hetero-Designer (ACL 2026, Tables 1–2 and Fig. 3) and Zhou et al. (Fig. 6) as presentation references. Populate all panels with new measurements.',
      'Start with the question of whether peer feedback is worth its cost. Explain the three shared drafts and the information each agent can access. Report both paired comparisons and examine beneficial and harmful revisions.\n\nDraft conclusion pending evaluation. On [dataset], peer feedback (C) changed accuracy by [x] percentage points relative to direct voting (A). Relative to private revision (B), it changed accuracy by [y] percentage points and mean usage by [z] tokens per question. Report uncertainty and limit claims to the model, questions and budgets tested.'
    ];
    const zh = [
      '3 个 AI 组队，能赢过 1 个 AI 答 3 次吗？\n\n让同一个模型扮演三个独立答题者。在每题读写 token 总上限相同的条件下，检验看过同伴初稿再作答，能否提高最终正确率。这是一份待验证的研究设计，尚无实验结果。',
      '参考 Hetero-Designer（ACL 2026，图 1、图 2）梳理协作流程。阅读 Zhou 等人的 Identifying Collective Intelligence Factor（Findings of ACL 2026，图 6），思考如何分析群体行为。参考 BELLE（ACL 2025，图 1）学习怎样引出研究问题。引用前逐一核对图注与对应正文。三篇论文提供设计参考，本次比较的结果仍需实测。',
      '每道题先用同一模型独立生成三份初稿，三组共用完全相同的初稿。\n\nA 组 · 直接投票。对三份初稿的答案投票。\nB 组 · 私下修订。每个答题者只看自己的初稿，独立修订一次，再用三份修订稿投票。\nC 组 · 同伴反馈。每个答题者还可以阅读另外两份初稿，独立修订自己的答案一次，再用三份修订稿投票。\n\n三组采用相同的多数票规则。若三个答案各不相同，则按预先固定的顺序取第一份答案，三组共用同一顺序。报告各组的平票率。',
      '固定题集、模型版本、采样设置、答案解析规则和每题输入加输出的 token 总上限。每组都计入原始初稿的生成成本，以及提示、重复阅读和修订用掉的全部 token。预留足以完成最长流程的预算，并记录实际用量。\n\n比较 C 与 A，衡量协作流程带来的整体变化。比较 C 与 B，检验修订次数相同时同伴信息的作用。报告逐题配对的正确率差值、实际 token 用量和相同并发设置下的延迟。分别以 A 和 B 为参照，统计 C 组把错题改对、把对题改错的题数及比例，注明各自的分母。',
      '图 1 · 从一道题与三份初稿出发，画出三组投票流程，标出每个人可以阅读的答案。\n图 2 · 从实测样本中各选一次纠错和一次带偏，呈现修订前后的变化。\n表 1 · 并列三组的样本量、token 上限、正确率、实际输入与输出 token、延迟和平票率。\n表 2 · 按初稿意见一致程度分组，列出 C 相对 A、C 相对 B 的纠错率和带偏率。\n机制分析 · 画散点图，横轴为每题平均 token 用量，纵轴为正确率，每个点代表一种策略与预算上限的组合。版式参考 Hetero-Designer（ACL 2026，表 1、表 2、图 3）及 Zhou 等人（图 6）。图表数值均由本实验产生。',
      '先问同伴意见是否值得额外的阅读成本，再交代三组共用的初稿和各自能看到的信息。接着报告两组配对比较，结合纠错和带偏案例解释原因。\n\n结论草稿，待实验后填写。在［题集］上，相对直接投票（A），同伴反馈（C）使正确率变化了［x］个百分点。相对私下修订（B），同伴反馈使正确率变化了［y］个百分点，每题平均用量变化了［z］个 token。说明估计的不确定性，并将结论限定在实测模型、题集与预算范围内。'
    ];
    return zh.map((value, i) => tr(value, en[i], '\n\n'));
  }

  function markdown(b) {
    const text = normalize(b.plan);
    return '## ' + planTitle() + '\n\n' + stages().map(([title], i) =>
      '### ' + (i + 1) + '. ' + title + '\n\n' + (text[i].trim() || tr('［待填写］','[To be drafted]'))
    ).join('\n\n');
  }

  const progress = text => text.filter(s => s.trim()).length;
  function button(b) {
    const count = progress(normalize(b.plan));
    return '<button type="button" data-native data-act="project-plan" class="btn pp-open" aria-label="' + planTitle() +
      ' · ' + tr('已填写 ' + count + '/6', count + ' of 6 drafted') +
      '"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="M5 3h10l4 4v14H5zM14 3v6h5M8 13h8M8 17h6"/></svg>' +
      '<b>' + tr('论文设计稿','Paper plan','<wbr> ') + '</b><span>' + count + '/6</span></button>';
  }

  const uses = [[0,1,8],[0,9,16],[2,10],[3,4,5,11,12],[1,2,3,4,5,6,15],[7,8,9,10,11,12,13,14,15]];
  function figureLabel(value) {
    const match = /^(fig(?:ure)?\.?|tab(?:le)?\.?|图|表)\s*([A-Z]?\d+[a-z]?)$/i.exec(value);
    if (!match) return value;
    const table = /^(t|表)/i.test(match[1]);
    return tr((table ? '表 ' : '图 ') + match[2], (table ? 'Table ' : 'Figure ') + match[2]);
  }
  const referenceText = (heading, text) => text
    ? '<div class="pp-memo"><small>' + heading + '</small>' + esc(text) + '</div>' : '';
  function references(b, i) {
    const refs = (b.items || []).filter(item => uses[i].includes(groups.indexOf(item.group)));
    if (!refs.length) return '<span class="pp-empty">' + tr('暂无匹配素材，可在项目里调整参考用途。','No matches yet. Assign a purpose to a project reference.') + '</span>';
    const names = ['Ideas','Fig. 1 · Motivation','Fig. 2 · Method','Main results','Ablations','Analysis','Visualization','Abstract','Introduction','Related work','Method','Setup','Results','Discussion','Conclusion','Captions','Other'];
    return '<details class="pp-refs" data-native><summary>' + tr('参考素材','References') + ' · ' + refs.length + '</summary><div>' +
      refs.map(item => {
        const pair = getPair(item.ref || ''), p = pair?.p, a = pair?.a;
        const url = p?.w?.url || p?.u || item.url || '';
        const w = p?.w;
        const translated = w && bilingual() ? window.WRITING_EN?.[Number(item.ref.slice(1))] || w.other : null;
        const title = paired(w?.title || p?.t || item.title, translated?.title, ' / ');
        const label = w ? paired(w.section || item.label, translated?.section, ' / ') : figureLabel(a?.n || item.label || '');
        const image = a?.f ? '<a href="' + esc(a.f) + '" target="_blank" rel="noopener noreferrer"><img loading="lazy" src="' + esc(a.f) + '" alt="' + esc(label || title) + '"></a>' : '';
        const memo = referenceText(tr('借鉴点','Notes'), item.memo);
        const source = w
          ? referenceText(tr('写作目的','Writing goal'),paired(w.goal, translated?.goal)) +
            referenceText(tr('句式','Template'), w.templates?.[0])
          : a?.cap
            ? referenceText(tr('原文题注','Original caption'), a.cap)
            : referenceText(tr('论文思路','Paper idea'), paired(p?.i, p?.parallel?.i));
        return '<div class="pp-ref">' + image + '<div><small>' + esc(tr(item.group, names[groups.indexOf(item.group)])) +
          (label ? ' · ' + esc(label) : '') + '</small>' +
          (safe(url) !== '#' ? '<a href="' + safe(url) + '" target="_blank" rel="noopener noreferrer">' + esc(title) + ' ↗</a>' : '<b>' + esc(title) + '</b>') +
          memo + source + '</div></div>';
      }).join('') + '</div></details>';
  }

  function open(b) {
    if (!b) return;
    const values = normalize(b.plan);
    const steps = stages();
    const note = tr('已存至此浏览器','Saved in this browser');
    const body = '<div class="pp-editor' + (bilingual() ? ' pp-bi' : '') + '" data-native><div class="pp-tools"><div><strong>' + esc(b.name) +
      '</strong><small data-pp-status aria-live="polite"></small></div><button type="button" data-native class="btn" data-pp-download>' +
      stacked('下载 Markdown', 'Download Markdown') + '</button>' +
      '<button type="button" data-native class="btn primary" data-pp-done>' + stacked('保存并返回','Save and return') + '</button></div>' +
      '<div class="pp-jump">' + steps.map(([title,,short], i) =>
        '<button type="button" data-native aria-label="' + title + '" data-pp-jump="' + i + '"><span>0' + (i+1) + '</span>' + short + '</button>').join('') + '</div>' +
      steps.map(([title, hint], i) =>
        '<section class="pp-part"><div class="pp-label"><label for="pp-text-' + i + '"><span>0' + (i+1) +
        '</span>' + title + '</label><small data-pp-length></small></div><div id="pp-hint-' + i + '" class="pp-hint">' + hint +
        '</div><textarea id="pp-text-' + i + '" data-pp-text maxlength="' + LIMIT + '" aria-describedby="pp-hint-' + i +
        '" rows="' + (values[i].length > 200 ? 7 : 4) + '" placeholder="' + tr('写下你的思路…','Draft your thoughts…') +
        '"></textarea>' + references(b,i) + '</section>').join('') + '</div>';
    sheet(planTitle(), body, true);
    const dialog = $('#sheet');
    const root = dialog.querySelector('.pp-editor');
    const fields = [...root.querySelectorAll('[data-pp-text]')];
    const counters = root.querySelectorAll('[data-pp-length]');
    const jump = root.querySelectorAll('[data-pp-jump]');
    const status = root.querySelector('[data-pp-status]');
    let changed = false;
    function report(message) {
      status.textContent = tr('已填','Drafted') + ' ' + progress(values) + '/6 · ' + message;
      fields.forEach((field,i) => {
        counters[i].textContent = values[i].length + '/' + LIMIT;
        counters[i].setAttribute('aria-label',tr('字数','Characters') + ' ' + counters[i].textContent);
        jump[i].classList.toggle('pp-filled', !!values[i].trim());
      });
    }
    function save() {
      b.plan = normalize(fields.map(field => field.value));
      changed = true;
      const ok = storeBoards();
      report(ok ? note : tr('未能保存，请下载备份','Save failed. Download a backup.'));
      return ok;
    }
    fields.forEach((field,i) => {
      field.value = values[i];
      if (field.value) field.style.height = Math.min(field.scrollHeight + 2, Math.max(170, dialog.clientHeight * .65)) + 'px';
      field.addEventListener('input', () => {
        values[i] = field.value;
        save();
      });
      jump[i].onclick = () => {
        field.focus({preventScroll:true});
        field.closest('.pp-part').scrollIntoView({block:'start', behavior:'instant'});
      };
    });
    report(tr('编辑时自动保存','Autosaves as you type'));
    root.querySelector('[data-pp-done]').onclick = () => {
      if (save()) dialog.close();
    };
    root.querySelector('[data-pp-download]').onclick = () => {
      const name = String(b.name || 'Project').replace(/[\\/:*?"<>|]/g,'-').slice(0,100);
      const suffix = bilingual() ? '-论文设计稿-paper-plan.md' : tr('-论文设计稿.md','-paper-plan.md');
      download(name + suffix, '# ' + b.name + '\n\n' + markdown({...b,plan:values}) + '\n');
    };
    dialog.addEventListener('close', () => {
      if (changed && currentBoard() === b) renderBoard();
    }, {once:true});
  }
  window.paperPlan = {button, open, normalize, markdown, demo};
})();
