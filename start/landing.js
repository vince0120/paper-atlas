'use strict';
const $=id=>document.getElementById(id);
const query=new URLSearchParams(location.search);
const validLang=value=>['bi','zh','en'].includes(value);
let lang=query.get('lang');
if(!validLang(lang)){
 try{lang=localStorage.getItem('atlas.lang')}catch{}
 if(!validLang(lang))lang='bi'
}
const t=(zh,en)=>[zh,en];
const app=(hash='')=>'../index.html?lang='+lang+hash;
const text=(pair,sep='\n',mode=lang)=>mode==='bi'?pair.join(sep):pair[mode==='en'?1:0];
const strings=new Map(Array.from(document.querySelectorAll('[data-en]'),el=>[el,t(el.textContent,el.dataset.en)]));
function write(el,pair){
 if(lang!=='bi'){el.textContent=text(pair);return}
 const lines=pair.map((value,i)=>{
  const span=document.createElement('span');
  span.lang=i?'en':'zh-CN';span.textContent=value;return span
 });
 el.replaceChildren(lines[0],document.createTextNode(' '),lines[1])
}
const fields=['name','idea','control'];
const examples={
 name:t('同伴反馈','Peer feedback'),
 idea:t('相同 token 上限下，阅读同伴初稿能提高正确率吗？哪些题会被带偏？','Under the same token cap, does reading peer drafts improve accuracy? Which answers get worse?'),
 control:t('固定模型、题集、初稿和总 token 上限。比较 A 独立投票、B 私下修订、C 同伴反馈。记录正确率、实际用量、延迟、纠错与带偏。','Match the model, questions, drafts and total token cap. Compare A independent voting, B private revision and C peer feedback. Track accuracy, tokens, latency, corrections and regressions.')
};
const exampleFields=new Set();
const sample=k=>text(examples[k],k==='name'?' · ':'\n');
function fitFields(){
 for(const id of ['idea','control']){
  const el=$(id);
  el.style.height='auto';
  if(el.value)el.style.height=Math.min(el.scrollHeight+3,450)+'px'
 }
}
function persistDraft(){
 try{
  sessionStorage.setItem('atlas.guideFields',JSON.stringify(fields.map(k=>$(k).value)));
  sessionStorage.setItem('atlas.guideExample',JSON.stringify([...exampleFields]))
 }catch{}
}
try{
 const values=JSON.parse(sessionStorage.getItem('atlas.guideFields'));
 const filled=JSON.parse(sessionStorage.getItem('atlas.guideExample'));
 if(Array.isArray(values))fields.forEach((k,i)=>{
  $(k).value=values[i]||'';
  if(Array.isArray(filled)&&filled.includes(k)&&['bi','zh','en'].some(mode=>$(k).value===text(examples[k],k==='name'?' · ':'\n',mode)))exampleFields.add(k)
 })
}catch{}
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
  question:t('每位答题者能读到哪些初稿？','Which drafts can each agent read?'),
  explain:t('每题由同一模型独立生成三份初稿，三组共用。A 组直接投票。B 组只读自己的初稿，C 组还可读另外两份初稿。','Generate three independent drafts per question with the same model. Reuse them in all groups. A votes directly. Each agent in B sees its own draft. Each agent in C also sees both peer drafts.'),
  task:t('B 和 C 各自修订一次。三组都取多数票。若三份答案都不同，按每题预先随机排定的同一顺序取第一份，并记录平票率。','B and C each revise once. Use majority voting in all groups. Break ties using the same preassigned random order per question. Report the tie rate.')
 },
 {
  ...source(design,'table2','TABLE 2'),name:t('实验','Experiments'),
  question:t('如果只是多想一轮，也会变好吗？','Would one more self-review work as well?'),
  explain:t('参考这张消融表拆分组件。比较 C 同伴反馈与 A 独立投票，衡量整体变化。再比较 C 与 B 私下修订，检验多看两份同伴初稿是否有帮助。','Borrow the ablation structure. Compare C (peer feedback) with A (independent voting) for the overall change. Compare C with B (private revision) to test the value of seeing peer drafts.'),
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
  task:t('先写一句结果，再补方法、限制和摘要。在 [题集] 上，相对私下修订，同伴反馈使准确率改变 [数值] 个百分点，每题用量改变 [数值] 个 token。','Draft one result before the abstract. On [dataset], peer feedback changed accuracy by [x] percentage points and usage by [y] tokens per question relative to private revision.')
 }
];

let step=0;
const tabs=steps.map((s,i)=>{
 const b=document.createElement('button'),n=document.createElement('b'),title=document.createElement('span');
 n.textContent='0'+(i+1);b.append(n,title);b.onclick=()=>show(i);$('tabs').append(b);return b
});
function show(index){
 step=index;const s=steps[step];
 tabs.forEach((b,i)=>b.setAttribute('aria-pressed',i===index?'true':'false'));
 $('label').textContent=s.label;
 write($('question'),s.question);write($('explain'),s.explain);write($('try'),s.task);
 $('asset').src='../assets/papers/'+s.file;$('asset').alt=s.label;
 $('credit').href=s.source;$('credit').textContent=s.credit+' ↗';
 $('view').href=app('#paper='+s.id+'~'+s.file.split('/')[1]);
 const next=steps[step+1];
 write($('next'),next?t('下一步 · '+next.name[0],'Next · '+next.name[1]):t('带着问题建项目','Start my project'));
 $('next').append(' →')
}
function renderLanguage(){
 document.documentElement.dataset.language=lang;
 document.documentElement.lang=lang==='en'?'en':'zh-CN';
 document.title=lang==='bi'?'VZ 研造所 · VZ Research Studio':text(t('VZ 研造所 · 从选题到成稿的 AI 论文设计工作台','VZ Research Studio · From a question to a complete paper'));
 for(const [el,pair] of strings)write(el,pair);
 for(const link of document.querySelectorAll('a[data-app]'))link.href=app(link.hash);
 for(const btn of document.querySelectorAll('.languages button')){
  btn.setAttribute('aria-pressed',String(btn.dataset.mode===lang));
  btn.removeAttribute('id')
 }
 document.querySelector('[data-mode="'+(lang==='en'?'zh':'en')+'"]').id='language';
 $('name').placeholder=text(t('例如，同伴反馈','Peer feedback'),' · ');
 $('idea').placeholder=text(t('如果改变……，模型还会……吗？','If I change … will the model still …?'));
 $('control').placeholder=text(t('数据、模型、预算、对照条件……','Data, model, budget, controls…'));
 for(const k of exampleFields)$(k).value=sample(k);
 tabs.forEach((b,i)=>write(b.lastElementChild,steps[i].name));
 show(step);fitFields()
}
for(const btn of document.querySelectorAll('.languages button'))btn.onclick=()=>{
 lang=btn.dataset.mode;
 try{localStorage.setItem('atlas.lang',lang)}catch{}
 renderLanguage();persistDraft();
 const url=new URL(location.href);
 url.searchParams.set('lang',lang);url.searchParams.set('step',step+1);
 try{history.replaceState(null,'',url.href)}catch{}
};
$('next').onclick=()=>{
 if(step===steps.length-1){location.hash='build';$('name').focus({preventScroll:true});return}
 show(step+1);
 if(innerWidth<=870)$('tabs').scrollIntoView({block:'start'})
};
const initial=Number(query.get('step'));
if(Number.isInteger(initial)&&initial>=1&&initial<=steps.length)step=initial-1;
renderLanguage();
window.addEventListener('resize',fitFields);
$('starter').oninput=e=>{exampleFields.delete(e.target.id);fitFields();persistDraft()};
$('fill').onclick=()=>{
 if(fields.some(k=>!exampleFields.has(k)&&$(k).value.trim())&&!confirm(text(t('要用示例替换当前草稿吗？','Replace this draft with the example?'))))return;
 for(const k of fields){exampleFields.add(k);$(k).value=sample(k)}
 fitFields();persistDraft()
};
$('starter').onsubmit=e=>{
 e.preventDefault();
 const title=$('name').value;if(!title.trim()){$('name').focus();return}
 const idea=$('idea').value,control=$('control').value;
 const plan=[idea,control].filter(s=>s.trim()).join('\n\n');
 try{
  sessionStorage.setItem('atlas.starter',JSON.stringify({title,plan,stages:[idea,'','',control,'','']}));
  sessionStorage.removeItem('atlas.guideFields');
  sessionStorage.removeItem('atlas.guideExample');
  location.assign(app('#tab=projects&new=1&draft=1'))
 }catch{
  write($('privacy'),t('浏览器存储不可用。请先复制草稿，在资料库的「我的项目」中新建。','Browser storage unavailable. Copy your draft before opening Projects in the library.'))
 }
};
$('copy').onclick=async()=>{
 const p=$('textPrompt');
 try{await navigator.clipboard.writeText(text(strings.get(p),'\n\n'));write($('copy'),t('已复制 ✓','Copied ✓'))}
 catch{const r=document.createRange();r.selectNodeContents(p);const sel=getSelection();sel.removeAllRanges();sel.addRange(r);write($('copy'),t('已选中，请复制','Selected. Copy the highlighted text.'))}
};
if(location.protocol!=='file:'){
 fetch('../data/public/manifest.json',{cache:'no-cache'}).then(r=>r.ok?r.json():null).then(m=>{
  if(!m?.public)return;
  const c=m.counts;
  for(const [k,v] of Object.entries({records:c.index,figures:c.art,readings:c.ideas.curated}))$(k).textContent=v.toLocaleString('en-US')
 }).catch(()=>{})
}
