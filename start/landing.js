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
 document.title='PaperAtlas · From your first paper to your first AI research project';
 for(const el of document.querySelectorAll('[data-en]'))el.textContent=el.dataset.en;
 $('language').textContent='中文';
 $('name').placeholder='Visual cues in reasoning segmentation';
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
const steps=[
 {
  name:t('寻找问题','Find a question'),label:'CVPR 2026   /   SEGCOMPASS   ·   FIG. 1',
  file:'f3cc9f109dce311c/figure1.webp',id:'f0899c5af0162630',credit:'Zhenyu Lu et al. · SegCompass',source:'https://arxiv.org/abs/2605.22658',
  question:t('先看失败发生在哪一步。','Where does the prediction go wrong?'),
  explain:t('从图左侧的对齐方式看到右侧的定位结果。想象桌上有两只杯子，指令要求选靠近面包的那只。即使轮廓画得很准，选错杯子仍然是一次失败。','Trace the alignment methods on the left to their localization results. Now imagine two cups on a table. The query asks for the cup near the bread. A perfect outline around the other cup still fails the task.'),
  task:t('把问题写成一句能验证的话。换掉描述位置的线索，模型选对目标的比例会下降吗？','Write a testable question. If you replace the spatial cue, does the model pick the right object less often?')
 },
 {
  name:t('设计对照','Design a control'),label:'ACL 2026   /   ANCHORSEG   ·   TABLE 5',
  file:'07de17a0b3e512f8/table5.webp',id:'6a8b9c1e6c1be57d',credit:'Rui Qian et al. · AnchorSeg',source:'https://aclanthology.org/2026.acl-long.938/',
  question:t('两行之间究竟改了什么？','What changed between two rows?'),
  explain:t('在这张消融表里，先找到只差一个组件的两行，再比较对应的指标。借鉴这个比较方法，为你的问题安排三组条件。','Find two rows of this ablation table that differ by a single component. Compare the same metric in both rows. Use that logic to design three conditions for your own question.'),
  task:t('固定图片、模型和计算预算，分别给出正确线索、打乱的线索和空线索。先记录选对率，再统计选对样本的边界质量。','Fix images, model and compute. Compare correct, shuffled and missing cues. Measure object selection first, then boundary quality on correct selections.')
 },
 {
  name:t('核对证据','Check evidence'),label:'ECCV 2026   /   LAVIT   ·   FIG. 2',
  file:'c1d78e591adc1214/figure2.webp',id:'3e07ccad862047ad',credit:'Linquan Wu et al. · LaViT',source:'https://arxiv.org/abs/2601.10129',
  question:t('曲线上升，样本变了吗？','A rising curve. The same examples?'),
  explain:t('这张图按视觉聚焦分数的阈值比较推理准确率。提高阈值可能也会筛掉更难的样本。只看曲线，还不能确定提高聚焦程度就能改善推理。','This figure compares accuracy at different visual focusing thresholds. A higher threshold can exclude harder cases. The curve alone cannot tell us whether increasing visual focus causes better reasoning.'),
  task:t('每个点都标出样本量。在同一批图片上遮住关键区域和等面积随机区域，比较哪种干预影响更大。','Report the number of examples per point. On the same images, compare masking key regions with masking random regions of the same size.')
 },
 {
  name:t('组织写作','Write it up'),label:'ACL 2026   /   ANCHORSEG   ·   FIG. 2',
  file:'07de17a0b3e512f8/figure2.webp',id:'6a8b9c1e6c1be57d',credit:'Rui Qian et al. · AnchorSeg',source:'https://aclanthology.org/2026.acl-long.938/',
  question:t('读者能从图里核实哪句话？','Which claim can a reader verify?'),
  explain:t('像这张定性对比图一样，把问题、输入、多个模型的预测和真值放在同一行。选一例目标选错、一例边界画错，写清选例规则。','Line up the query, input, model outputs and ground truth, as in this qualitative comparison. Show one object error and one boundary error and disclose how the cases were selected.'),
  task:t('试写一句图注，把括号留给真实证据。With [input] held fixed, replacing [cue] changes [prediction] from [A] to [B].','Draft a caption with placeholders for evidence. With [input] held fixed, replacing [cue] changes [prediction] from [A] to [B].')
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
 $('next').textContent=step===3?t('带着问题建项目 →','Start my project →'):t('下一步 · ','Next · ')+steps[step+1].name+' →'
}
$('next').onclick=()=>{
 if(step===3){location.hash='build';$('name').focus({preventScroll:true});return}
 show(step+1);
 if(innerWidth<=870)$('tabs').scrollIntoView({block:'start'})
};
show([1,2,3,4].includes(Number(query.get('step')))?Number(query.get('step'))-1:0);
const fields=['name','idea','control'];
function persistDraft(){
 try{sessionStorage.setItem('atlas.guideFields',JSON.stringify(fields.map(k=>$(k).value)))}catch{}
}
try{const values=JSON.parse(sessionStorage.getItem('atlas.guideFields'));if(Array.isArray(values))fields.forEach((k,i)=>$(k).value=values[i]||'')}catch{}
$('starter').oninput=persistDraft;
$('fill').onclick=()=>{
 if(fields.some(k=>$(k).value.trim())&&!confirm(t('要用示例替换当前草稿吗？','Replace this draft with the example?')))return;
 $('name').value=t('视觉线索与推理分割','Visual cues in reasoning segmentation');
 $('idea').value=t('替换空间线索是否降低目标选对率？在目标选对的样本上，掩码边界质量会改变吗？','Does replacing spatial cues reduce object selection accuracy? Do mask boundaries change when object choice is correct?');
 $('control').value=t('同一批图片、相同模型和计算预算。比较正确、错配和移除线索三组，按样本配对分析，并报告每组分母。','Match images, model and compute. Compare correct, shuffled and missing cues with paired examples. Report the denominator for each condition.');
 persistDraft()
};
$('starter').onsubmit=e=>{
 e.preventDefault();
 const title=$('name').value.trim();if(!title){$('name').focus();return}
 const plan=[$('idea').value.trim(),$('control').value.trim()].filter(Boolean).join('\n\n');
 try{
  sessionStorage.setItem('atlas.starter',JSON.stringify({title,plan}));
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
