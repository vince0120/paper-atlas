'use strict';
const $=id=>document.getElementById(id);
const query=new URLSearchParams(location.search);
let lang=query.get('lang');
try{lang=lang||localStorage.getItem('atlas.lang')}catch{}
const en=lang==='en'||(!lang&&!navigator.language.toLowerCase().startsWith('zh'));
const t=(zh,eng)=>en?eng:zh;
const app=(hash='')=>'../index.html?lang='+t('zh','en')+hash;
if(en){
 document.documentElement.lang='en';
 document.title='VZ Research Studio · From a question to a complete paper';
 for(const el of document.querySelectorAll('[data-en]'))el.textContent=el.dataset.en;
 $('language').textContent='中文';
 $('name').placeholder='Agent debate vs. independent voting';
 $('idea').placeholder='If I change … will the model still …?';
 $('control').placeholder='Inputs, model, compute budget and comparison groups…';
}
for(const link of document.querySelectorAll('a[data-app]'))link.href=app(link.hash);
$('language').onclick=()=>{
 const newLang=t('en','zh');
 persistDraft();
 try{localStorage.setItem('atlas.lang',newLang)}catch{}
 const url=new URL(location.href);url.searchParams.set('lang',newLang);url.searchParams.set('step',step+1);location.assign(url.href)
};
const design='228e12e4a8036a63',team='6ff3cd6214d2af92',belle='2e458f8cbe2810f0';
const sources={
 [design]:['1d9003b6ce73d3b3','Zhiheng Zhang et al. · Hetero-Designer','2026.acl-long.1272','ACL 2026  /  HETERO-DESIGNER'],
 [team]:['852a261bde6af5b5','Zhilun Zhou et al. · LLM Agent Groups','2026.findings-acl.624','FINDINGS OF ACL 2026  /  AGENT GROUPS'],
 [belle]:['437c8719df774533','Taolin Zhang et al. · BELLE','2025.acl-long.211','ACL 2025  /  BELLE']
};
function source(key,filename,label){
 const [id,credit,ref,prefix]=sources[key];
 return {id,credit,source:'https://aclanthology.org/'+ref+'/',file:key+'/'+filename+'.webp',label:prefix+'  ·  '+label}
}
const steps=[
 {
  ...source(design,'figure1','FIG. 1'),name:t('选题','Question'),
  question:t('赢在讨论，还是多答了几次？','Better teamwork or just more attempts?'),
  explain:t('图中不同模型可以承担不同角色。假如一个团队打败了单个模型，可能是讨论起了作用，也可能只是团队多花了算力。要把两种解释分开，先把问题问窄。','The figure shows different models taking different roles. A team might outperform one model because of communication or because it spends more compute. Design a question that separates the two.'),
  task:t('限定同一基础模型和相同的总 token 上限。让三个智能体交换意见，会比三次独立作答后投票更准确吗？','Use the same model and total token cap. Does sharing peer answers improve accuracy over voting on three independent attempts?')
 },
 {
  ...source(belle,'figure1','FIG. 1'),name:t('相关工作','Related work'),
  question:t('最接近的论文，解决了哪一部分？','What does prior work actually test?'),
  explain:t('BELLE 对比了多跳问答的不同解题路径，Hetero-Designer 研究如何搭配模型、角色和连接方式。读这两篇时，记下它们各自改变了什么。','BELLE compares different ways to tackle multi-hop questions. Hetero-Designer studies the choice of models, roles and connections. Track which variables change in each paper.'),
  task:t('建一张对照表，列出模型、通信方式、预算和任务。再搜“多智能体讨论”和“自洽投票”，确认已有研究能否直接回答你的问题。','Make columns for model, communication, budget and task. Search for multi-agent debate and self-consistency voting before making a novelty claim.')
 },
 {
  ...source(design,'figure2','FIG. 2'),name:t('方法设计','Method'),
  question:t('把“讨论”画成一次可替换的操作。','Turn discussion into a switch.'),
  explain:t('沿着方法图读输入、角色和信息流。这里提出一个简化方案。给每道题生成三份初稿，一组只能看自己的答案，另一组还能看同伴的两份答案。','Trace the inputs, roles and information flow. For this exercise, generate three initial answers per question. In one condition, agents see only their own draft. In another, each also sees the two peer drafts.'),
  task:t('两组都修订一轮，再用相同的多数票规则。若三份答案都不同，预先约定按固定顺序取第一份，并记录平票率。','Allow one revision per agent and use the same majority rule. For three different answers, take the first in a fixed order and report the tie rate.')
 },
 {
  ...source(design,'table2','TABLE 2'),name:t('实验','Experiments'),
  question:t('如果只是多想一轮，也会变好吗？','Would one more self-review work as well?'),
  explain:t('参考这张消融表拆分组件。A 组直接对三份初稿投票，B 组各自复查后投票，C 组互看初稿后修订再投票。B 与 C 的差异最能检验同伴信息的作用。','Borrow the ablation structure. A votes on three independent drafts. B revises each draft privately before voting. C revises with peer feedback. The B–C contrast is the cleanest test of peer information.'),
  task:t('三组复用同一批题和初稿，固定模型与总 token 上限。计入读写开销，逐题记录正确率、实际用量、延迟和改错方向。','Reuse questions and drafts across groups. Fix the model and total token cap, counting input and output. Log correctness, actual usage, latency and answer changes per item.')
 },
 {
  ...source(design,'figure3','FIG. 3'),name:t('图表','Figures'),
  question:t('多花的计算，换来了多少准确率？','How much accuracy did the extra compute buy?'),
  explain:t('这张 HumanEval 散点图把性能和推理成本放在一起。给你的论文也配一张成本图。先看花费相近的点，再问哪一种策略更准。','This HumanEval scatter plot compares performance with inference cost. For your own study, examine points at similar cost before comparing accuracy.'),
  task:t('主表列出三组结果、实际 token 和延迟。散点图横轴放每题平均用量，纵轴放准确率，每个点代表一种策略和预算组合。','Report all three groups, actual tokens and latency in the main table. Plot mean tokens per question on x and accuracy on y, one point per strategy and budget.')
 },
 {
  ...source(team,'figure6','FIG. 6'),name:t('成稿','Manuscript'),
  question:t('把结论写到证据能支持的位置。','Write only what the evidence supports.'),
  explain:t('这张图比较不同团队的成本和集体智能指标。写作时把你的准确率与论文里的指标分开，说明结论适用的模型、题集和预算。对照还没跑，就保留空位。','This figure compares team cost and a collective intelligence measure. Distinguish that measure from your own accuracy. Scope the conclusion to the models, tasks and budgets you tested. Leave missing values blank.'),
  task:t('先写一条结果句，再补方法、限制和摘要。例句：在 [题集] 上，相对独立复查，交换意见使准确率改变 [数值] 个百分点，每题用量改变 [数值]。','Draft one result before the abstract. On [dataset], peer feedback changed accuracy by [x] percentage points and usage by [y] tokens per question relative to private revision.')
 }
];

let step=0;
const tabs=steps.map((s,i)=>{
 const b=document.createElement('button'),n=document.createElement('b');n.textContent='0'+(i+1);b.append(n,s.name);b.onclick=()=>show(i);$('tabs').append(b);return b
});
function show(index){
 step=index;const s=steps[step];
 tabs.forEach((b,i)=>b.setAttribute('aria-pressed',i===index?'true':'false'));
 $('label').textContent=s.label;$('question').textContent=s.question;$('explain').textContent=s.explain;$('try').textContent=s.task;
 $('asset').src='../assets/papers/'+s.file;$('asset').alt=s.label;
 $('credit').href=s.source;$('credit').textContent=s.credit+' ↗';
 $('view').href=app('#paper='+s.id+'~'+s.file.split('/')[1]);
 $('next').textContent=step===steps.length-1?t('带着问题建项目 →','Start my project →'):t('下一步 · ','Next · ')+steps[step+1].name+' →'
}
$('next').onclick=()=>{
 if(step===steps.length-1){location.hash='build';$('name').focus({preventScroll:true});return}
 show(step+1);
 if(innerWidth<=870)$('tabs').scrollIntoView({block:'start'})
};
show([1,2,3,4,5,6].includes(Number(query.get('step')))?Number(query.get('step'))-1:0);
const fields=['name','idea','control'];
function persistDraft(){
 try{sessionStorage.setItem('atlas.guideFields',JSON.stringify(fields.map(k=>$(k).value)))}catch{}
}
try{const values=JSON.parse(sessionStorage.getItem('atlas.guideFields'));if(Array.isArray(values))fields.forEach((k,i)=>$(k).value=values[i]||'')}catch{}
$('starter').oninput=persistDraft;
$('fill').onclick=()=>{
 if(fields.some(k=>$(k).value.trim())&&!confirm(t('要用示例替换当前草稿吗？','Replace this draft with the example?')))return;
 $('name').value=t('多智能体讨论与独立投票','Agent debate vs. independent voting');
 $('idea').value=t('固定总 token 预算，交换同伴意见能否比三次独立投票更准确？哪些题会被同伴带偏？','Does peer feedback outperform voting on three independent attempts under the same token cap? Which answers get worse?');
 $('control').value=t('固定模型、题集、初稿和总 token 上限。比较直接投票、自我复查、同伴讨论。记录准确率、用量、延迟、纠错与带偏。','Match the model, questions, drafts and total token cap. Compare direct voting, private revision and peer feedback. Record accuracy, tokens, latency, corrections and regressions.');
 persistDraft()
};
$('starter').onsubmit=e=>{
 e.preventDefault();
 const title=$('name').value.trim();if(!title){$('name').focus();return}
 const plan=[$('idea').value.trim(),$('control').value.trim()].filter(Boolean).join('\n\n');
 try{
  sessionStorage.setItem('atlas.starter',JSON.stringify({title,plan,stages:[$('idea').value.trim(),'','',$('control').value.trim(),'','']}));
  sessionStorage.removeItem('atlas.guideFields');
  location.assign(app('#tab=projects&new=1&draft=1'))
 }catch{
  $('privacy').textContent=t('浏览器存储不可用。请先复制草稿，在资料库的「我的项目」中新建。','Browser storage unavailable. Copy your draft before opening Projects in the library.')
 }
};
$('copy').onclick=async()=>{
 const p=$('textPrompt');
 try{await navigator.clipboard.writeText(p.textContent);$('copy').textContent=t('已复制 ✓','Copied ✓')}
 catch{const r=document.createRange();r.selectNodeContents(p);const sel=getSelection();sel.removeAllRanges();sel.addRange(r);$('copy').textContent=t('已选中，请复制','Selected. Copy the highlighted text.')}
};
if(location.protocol!=='file:'){
 fetch('../data/public/manifest.json',{cache:'no-cache'}).then(r=>r.ok?r.json():null).then(m=>{
  if(!m?.public)return;
  const c=m.counts;
  for(const [k,v] of Object.entries({records:c.index,figures:c.art,readings:c.ideas.curated}))$(k).textContent=v.toLocaleString('en-US')
 }).catch(()=>{})
}
