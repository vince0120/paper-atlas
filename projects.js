/* Project boards live in the browser. Share links encode an explicit, read-only snapshot. */
const groups=['灵感与选题','Fig. 1 · 动机','Fig. 2 · 方法','实验主表','消融实验','机制分析','可视化','摘要','引言','相关工作','方法','实验设置','主实验','讨论与局限','结论','图表标题与图注','其他'];
let boards=[],current='',pendingRef='',projectFilter='',sharedBoard=null;
const currentBoard=()=>boards.find(b=>b.id===current);
const uid=()=>Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,10);
function storeBoards(){
 try{localStorage.setItem('atlas.boards',JSON.stringify(boards));localStorage.setItem('atlas.current',current);return true}
 catch{toast('浏览器存储不可用，请导出项目备份');return false}
}
function initBoards(){
 boards=load('boards',[]);if(!Array.isArray(boards))boards=[];
 try{current=localStorage.getItem('atlas.current')||''}catch{}
 if(!currentBoard())current=boards[0]?.id||'';
 const hash=new URLSearchParams(location.hash.slice(1));return hash.get('board')
}
function suggested(pair){
 const {p,a}=pair;
 if(p.w)return groups.includes(p.w.section)?p.w.section:'其他';
 if(!a)return '灵感与选题';
 return a.b.includes('main')?'实验主表':a.b.includes('ablation')?'消融实验':a.b.includes('plot')?'机制分析':a.b.includes('visual')?'可视化':a.b.includes('fig1')?groups[1]:a.b.includes('fig2')?groups[2]:'方法'
}
function projectButton(p,a,mini=false){
 const id=idOf(p,a),b=currentBoard(),yes=b?.items.some(i=>i.ref===id);
 return mini?ib('project-add',yes?'check':'folder',yes?'已在「'+b.name+'」 · 管理项目归属':'加入项目',id,yes?'projectYes':''):btn('project-add',yes?'check':'folder',yes?'已加入项目':'加入项目',id,yes?'projectYes':'')
}
function selGroup(group){return `<label class="field">参考用途<select id="pGroup">${groups.map(g=>`<option ${g===group?'selected':''}>${esc(g)}</option>`).join('')}</select></label>`}
function renderBoard(){
 const b=currentBoard(),res=$('#results');
 $('#q').placeholder='在项目中搜索素材、用途、笔记…';
 $('#heading').textContent='我的项目';
 $('#intro').textContent=boards.length+' 个论文项目　·　'+boards.reduce((s,x)=>s+x.items.length,0)+' 条参考素材　·　自动保存在此浏览器';
 $('#kinds').innerHTML=btn('project-new','plus','新建项目','','primary')+boards.map(x=>`<button class="${x===b?'on':''}" data-act="project-select" data-val="${esc(x.id)}">${icon('folder')}${esc(x.name)} <em>${x.items.length}</em></button>`).join('')+btn('project-import','download','导入项目')+btn('project-example','book',EN?'Example project':'示例项目');
 $('#bar').innerHTML='';$('#more').innerHTML='';$('#context').innerHTML='';hits=[];res.className='board';
 if(!b){
  res.innerHTML=`<div class="empty welcome">${icon('folder')}<h2>为一篇论文建立项目</h2><p>把参考图、实验表格、论文和英文句式放在一起，记录每项素材准备怎么用。</p>${btn('project-new','plus','新建第一个项目','','primary')} ${btn('project-example','book',EN?'Explore example':'查看示例')}</div>`;
  return
 }
 $('#bar').innerHTML=`<div class="boardTitle"><h2>${esc(b.name)}</h2><small>${b.items.length} 条素材 · ${new Set(b.items.map(i=>i.ref.split('~')[0])).size} 个条目</small></div><div class="actions push">${btn('project-edit','pen','编辑项目')}${btn('project-ai','spark','给 AI 的材料')}${btn('project-share','link','分享')}${btn('project-export','download','导出')}</div>`;
 const list=groups.filter(g=>b.items.some(x=>x.group===g));
 if(!list.includes(projectFilter))projectFilter='';
 $('#context').innerHTML=`${b.desc?`<p class="desc">${esc(b.desc)}</p>`:''}<div class="actions boardBar">${btn('project-pick','plus','选取图表','gallery','primary')}${btn('project-pick','pen','选取写作素材','writing')}${btn('project-pick','book','选取论文','papers')}${btn('project-pick','save','从收藏选取','saved')}${list.length?`<select class="btn" id="purpose"><option value="">全部用途</option>${list.map(g=>`<option ${g===projectFilter?'selected':''}>${esc(g)}</option>`).join('')}</select>`:''}</div>`;
 if($('#purpose'))$('#purpose').onchange=e=>{projectFilter=e.target.value;renderBoard()};
 const match=matcher(st.q);let html='';
 for(const g of list){
  if(projectFilter&&g!==projectFilter)continue;
  const items=b.items.filter(i=>i.group===g&&match([i.title,i.group,tr(i.group),i.memo,i.label,getPair(i.ref)?.p.t,getPair(i.ref)?.p.i].join(' ').toLowerCase()));
  if(!items.length)continue;
  html+=`<section><h3>${esc(g)}　<small>${items.length} 项</small></h3><div class="grid boardGrid">`;
  for(const i of items){
   const pair=getPair(i.ref),exists=pair&&(!i.ref.includes('~')||pair.a);
   const idx=hits.length;if(exists)hits.push(pair);
   const p=pair?.p,a=pair?.a;
   html+=`<article class="boardCard" draggable="true" data-ref="${esc(i.ref)}">
    <div ${exists?'data-hit="'+idx+'" role="button" tabindex="0"':''}>
    ${a?`<div class="thumb"><img loading="lazy" src="${esc(a.f)}" alt="${esc(i.label)}"></div>`:''}
    <div class="copy"><small>${esc(i.label)}</small><h3>${esc(p?.w?.title||i.title)}</h3>
    ${p?.w?`<p class="snippet">${esc(p.w.templates[0])}</p>`:!a&&p?.i?`<p class="snippet clamp">${esc(p.i)}</p>`:''}
    ${exists?'':`<a href="${safe(i.url)}" target="_blank" rel="noreferrer" class="textlink">此版本未含该素材 · 打开原文 ↗</a>`}</div></div>
    <div class="boardBottom"><button class="memo" data-act="project-item" data-val="${esc(i.ref)}">${icon('pen')}<span>${esc(i.memo||'记录借鉴点…')}</span></button><div class="actions">${ib('project-left','prev','向前移动',i.ref)}${ib('project-right','next','向后移动',i.ref)}${btn('project-item','','调整用途',i.ref)}${ib('project-remove','x','从项目移除',i.ref)}</div></div>
   </article>`
  }
  html+='</div></section>'
 }
 res.classList.toggle('lanes',list.length>1&&!projectFilter&&!st.q);
 res.innerHTML=html||`<div class="empty"><h2>${st.q?'没有匹配的参考素材':'项目已建好，开始收集素材'}</h2><p>${st.q?'更换检索词或清空搜索框。':'在素材卡片点击文件夹图标，可指定论文章节和具体用途。'}</p>${btn('project-pick','image','去图表画廊','gallery','primary')}</div>`;
 let drag='';
 res.ondragstart=e=>{drag=e.target.closest('[data-ref]')?.dataset.ref||''};
 res.ondragover=e=>{if(drag)e.preventDefault()};
 res.ondrop=e=>{if(!drag)return;e.preventDefault();const id=e.target.closest('[data-ref]')?.dataset.ref;
  if(id&&id!==drag){const item=b.items.find(i=>i.ref===drag),target=b.items.find(i=>i.ref===id);if(item&&target){b.items.splice(b.items.indexOf(item),1);item.group=target.group;b.items.splice(b.items.indexOf(target),0,item);storeBoards();renderBoard()}}
  drag=''
 }
}
function projectEditor(b=null,ref=''){
 pendingRef=ref;
 sheet(b?'编辑项目':'新建论文项目',`<form id="boardForm"><label class="field">项目名称<input required maxlength="90" id="pName" value="${esc(b?.name)}" placeholder="如：视觉证据引导的推理分割"></label><label class="field">研究问题与计划<textarea id="pDesc" maxlength="2400" rows="3" placeholder="目标会议、研究假设、准备补充的证据…">${esc(b?.desc)}</textarea></label><div class="pair"><button type="submit" class="btn primary">${b?'保存修改':ref?'创建并选择用途':'创建项目'}</button>${b?btn('project-delete','','删除项目',b.id,'danger'):''}</div></form>`);
 $('#pName').focus();
 $('#boardForm').onsubmit=e=>{
  e.preventDefault();const name=$('#pName').value.trim(),desc=$('#pDesc').value.trim();
  if(!name||boards.some(x=>x!==b&&x.name===name))return toast('请输入不同的项目名称');
  if(!b){b={id:uid(),items:[]};boards.unshift(b)}
  Object.assign(b,{name,desc});current=b.id;storeBoards();projectFilter='';
  if(ref)pickProject(ref);else{$('#sheet').close();section('projects')}
 }
}
function pickProject(ref){
 const pair=getPair(ref);if(!pair)return;
 const {p,a}=pair;if(!boards.length)return projectEditor(null,ref);
 sheet('加入论文项目',`<p><b>${esc(a?shot(a)+' · ':'')}${esc(p.t)}</b></p><div class="pair"><label class="field grow">选择项目<select id="pPick">${boards.map(b=>`<option data-native value="${esc(b.id)}" ${b.id===current?'selected':''}>${esc(b.name)}${b.items.some(i=>i.ref===ref)?tr(' · 已加入'):''}</option>`).join('')}</select></label>${btn('project-new','plus','新建',ref)}</div><div id="placement"></div>`);
 const refresh=()=>{
  const b=boards.find(b=>b.id===$('#pPick').value),i=b.items.find(i=>i.ref===ref);
  $('#placement').innerHTML=selGroup(i?.group||suggested(pair))+`<label class="field">我想借鉴什么<textarea id="pMemo" maxlength="2400" rows="3" placeholder="如：保留主表分组方式，补上等预算对照。">${esc(i?.memo)}</textarea></label><div class="actions">${btn('project-commit','check',i?'保存修改':'加入项目',ref,'primary')}${btn('project-commit-open','folder','保存并打开项目',ref)}</div>`
 };$('#pPick').onchange=refresh;refresh()
}
function refreshProjectButtons(){
 $$('button[data-act="project-add"]').forEach(el=>{let pair=getPair(el.dataset.val);if(pair)el.outerHTML=projectButton(pair.p,pair.a,el.classList.contains('icon'))});
 if(st.tab==='projects')renderBoard();
 if($('#collecting'))$('#collecting').textContent=currentBoard()?.name||''
}
function projectText(b){
 let rows=[`# ${b.name}`,b.desc,'Vince Zhao · PaperAtlas'];
 for(const group of groups){
  const part=b.items.filter(i=>i.group===group);if(!part.length)continue;rows.push('## '+tr(group));
  for(const i of part){
   let pair=getPair(i.ref);rows.push('### '+(pair?.p.w?.title||i.title)+'\n\n'+tr(i.label)+'\n\n'+i.url+(i.memo?tr('\n\n借鉴点 · ')+i.memo:''));
   if(pair){const {p,a}=pair;if(p.w)rows.push(p.w.frame.join(' → ')+'\n\n'+p.w.templates.join('\n\n')+'\n\n'+p.w.paper);else rows.push([p.i,a?.cap,pageURL(p,a)].filter(Boolean).join('\n\n'))}
  }
 }
 return rows.filter(Boolean).join('\n\n')
}
function restoreBoard(b){
 if(b?.format!=='PaperAtlasProject/1'||!b.name?.trim()||!Array.isArray(b.items)||b.items.length>5000)throw Error('invalid');
 const list=new Set();
 const items=b.items.map(i=>{
  if(typeof i.ref!=='string'||i.ref.length>500||list.has(i.ref)||!groups.includes(i.group))throw Error('invalid');
  list.add(i.ref);return {ref:i.ref,group:i.group,title:String(i.title).slice(0,1000),label:String(i.label).slice(0,150),url:safe(i.url)==='#'?'':i.url,memo:String(i.memo||'').slice(0,2400)}
 });
 return {name:b.name.trim().slice(0,90),desc:String(b.desc||'').slice(0,2400),id:uid(),items}
}
function shareBoard(b,notes=true){
 return {format:'PaperAtlasProject/1',name:b.name,desc:notes?b.desc:'',items:b.items.map(i=>({...i,memo:notes?i.memo:''}))}
}
function importBoardPanel(b){
 sharedBoard=restoreBoard(b);
 sheet('导入项目副本',`<h2 data-native>${esc(sharedBoard.name)}</h2><p data-native>${esc(sharedBoard.desc)}</p><p>共 ${sharedBoard.items.length} 条素材。导入后生成独立副本，保留已有项目。</p>${btn('project-accept','plus','导入到我的项目','','primary')}`)
}
function decodeBoard(raw){
 try{
  if(raw.length>1000000)throw Error();
  const bytes=Uint8Array.from(atob(raw.replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0));
  importBoardPanel(JSON.parse(new TextDecoder().decode(bytes)))
 }catch{toast('项目链接不完整，请改用 JSON 备份导入')}
}
function projectAction(k,v){
 const b=currentBoard(),i=b?.items.find(i=>i.ref===v);
 if(k==='project-example')return exampleProject();
 if(k==='project-new')return projectEditor(null,v);
 if(k==='project-edit')return projectEditor(b);
 if(k==='project-select'){current=v;storeBoards();projectFilter='';section('projects');return}
 if(k==='project-add')return pickProject(v);
 if(k==='project-pick'){section(v);return}
 if(k==='project-commit'||k==='project-commit-open'){
  const dest=boards.find(x=>x.id===$('#pPick').value),{p,a}=getPair(v);
  const item={ref:v,group:$('#pGroup').value,memo:$('#pMemo').value.trim(),title:p.t,url:p.u,label:p.v+' '+p.y+' · '+(a?shot(a)+(a.p?' · p. '+a.p:''):p.w?p.w.section:'论文')};
  let existing=dest.items.find(i=>i.ref===v);
  if(existing)Object.assign(existing,item);else dest.items.push(item);
  current=dest.id;projectFilter='';const ok=storeBoards();$('#sheet').close();refreshProjectButtons();
  if($('#modal').open&&k==='project-commit-open')$('#modal').close();
  if(k==='project-commit-open')section('projects');else if(ok)toast('已保存至「'+dest.name+'」');return
 }
 if(k==='project-item'&&i){
  sheet('编辑借鉴点',`<h3>${esc(i.title)}</h3>${selGroup(i.group)}<label class="field">我想借鉴什么<textarea rows="5" id="pMemo" maxlength="2400">${esc(i.memo)}</textarea></label>${btn('project-save','check','保存',v,'primary')}`);return
 }
 if(k==='project-save'&&i){i.group=$('#pGroup').value;i.memo=$('#pMemo').value.trim();projectFilter='';storeBoards();$('#sheet').close();renderBoard();return}
 if(['project-left','project-right'].includes(k)&&i){
  const part=b.items.filter(x=>x.group===i.group),other=part[part.indexOf(i)+(k==='project-left'?-1:1)];
  if(!other)return toast('已到本组边界');
  const x=b.items.indexOf(i),y=b.items.indexOf(other);[b.items[x],b.items[y]]=[b.items[y],b.items[x]];storeBoards();renderBoard();return
 }
 if(k==='project-remove'||k==='project-delete'){
  sheet(k==='project-delete'?'删除整个项目':'移除参考素材',`<p>${esc(i?.title||b.name)}</p><p>${k==='project-delete'?'将移除这个项目及其专属笔记，建议先导出 JSON 备份。':'仅从本项目移除，不影响收藏和其他项目。'}</p>${btn(k+'-yes','x','确认移除',v,'danger')} ${btn('closeSheet','','取消')}`);return
 }
 if(k==='project-remove-yes'||k==='project-delete-yes'){
  if(k==='project-delete-yes'){boards=boards.filter(x=>x.id!==v);current=boards[0]?.id||''}else b.items=b.items.filter(x=>x.ref!==v);
  storeBoards();$('#sheet').close();render();return
 }
 if(k==='project-export')sheet('导出项目',`<p>${esc(b.name)} · ${b.items.length} 条参考素材</p><div class="actions">${btn('project-json','download','项目 JSON','','primary')}${btn('project-md','download','写作清单 Markdown')}${btn('project-bib','download','引文 BibTeX')}${btn('project-print','image','打印图文清单')}</div><p><small>JSON 备份可在另一设备导入。导出文件包含项目备注，图片按出处引用。</small></p>`);
 if(k==='project-json')download('VinceZhao-Project.json',JSON.stringify(shareBoard(b),null,2),'application/json');
 if(k==='project-md')download('VinceZhao-Project.md',projectText(b));
 if(k==='project-print'){
  $('#sheet').close();st.q='';projectFilter='';renderBoard();
  const imgs=$$('.boardCard img');imgs.forEach(im=>im.loading='eager');
  Promise.allSettled(imgs.map(im=>im.decode())).then(()=>window.print());return
 }
 if(k==='project-bib'){
  const papers=[...new Set(b.items.map(i=>getPair(i.ref)?.p).filter(p=>p&&!p.w))];
  if(!papers.length)return toast('需要至少一条论文或图表');
  download('VinceZhao-Project.bib',papers.map(citation).join('\n\n'),'text/plain')
 }
 if(k==='project-ai'){
  const items=b.items.filter(i=>(!projectFilter||i.group===projectFilter)&&getPair(i.ref));const pairs=items.map(i=>getPair(i.ref)).filter(Boolean);
  if(!pairs.length)return toast('请先向项目加入素材');
  ai(pairs);$('#project').value=[b.name,b.desc,...items.map((i,j)=>'['+(j+1)+'] '+tr(i.group)+' · '+i.memo)].filter(Boolean).join('\n');$('#prompt').value=aiText()
 }
 if(k==='project-share'){
  sheet('分享项目快照',`<p>将当前项目复制给另一位读者。对方可自行导入，后续编辑互不影响。链接包含项目名称、题录与用途，任何拿到链接的人都可以读取。</p><label><input id="includeNotes" type="checkbox"> 一并分享研究计划和借鉴笔记</label><div class="actions" style="margin:16px 0">${btn('project-link','link',location.protocol==='file:'?'复制项目口令':'复制分享链接','','primary')}${btn('project-json','download','完整 JSON 备份')}</div><small>${location.protocol==='file:'?'离线版可通过「导入项目」粘贴口令。发布到 GitHub Pages 后可生成在线链接。':'接收方需能打开本网站。过长的项目建议用备份文件传递。'}</small>`)
 }
 if(k==='project-link'){
  const bytes=new TextEncoder().encode(JSON.stringify(shareBoard(b,$('#includeNotes').checked)));
  if(bytes.length>31000)return toast('项目较大，请改用 JSON 备份分享');
  const code=btoa(String.fromCharCode(...bytes)).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
  copy(location.protocol==='file:'?'VZ1.'+code:location.href.split('#')[0]+'#board='+code)
 }
 if(k==='project-import'){
  sheet('导入项目',`<label class="field">项目备份文件<input id="projectFile" type="file" accept=".json"></label><label class="field">或粘贴分享链接 / 项目口令<textarea id="shareRaw" rows="3"></textarea></label>${btn('project-paste','plus','读取口令','','primary')}`);
  $('#projectFile').onchange=async e=>{try{importBoardPanel(JSON.parse(await e.target.files[0].text()))}catch{toast('无法读取此项目文件')}}
 }
 if(k==='project-paste')decodeBoard($('#shareRaw').value.trim().split('#board=').pop().replace(/^VZ1\./,''));
 if(k==='project-accept'&&sharedBoard){
  const baseName=sharedBoard.name;let n=1;while(boards.some(b=>b.name===sharedBoard.name))sharedBoard.name=baseName+' ('+(++n)+')';
  boards.unshift(sharedBoard);current=sharedBoard.id;sharedBoard=null;storeBoards();projectFilter='';$('#sheet').close();section('projects')
 }
}

// A read-only preview. Nothing enters storage until the reader explicitly imports a copy.
function exampleProject(){
 const title=EN?'Which visual evidence changes the mask?':'哪些视觉证据会改变分割结果？';
 const desc=EN?'Hold the backbone, training data and inference budget fixed. Compare matched, shuffled and missing cues on the same images. Score target choice separately from boundary quality.':'固定骨干、训练数据和推理预算，在同一批图上比较匹配、错配和移除线索，分别评估目标选取与掩码边界。';
 const seg='f0899c5af0162630',anchor='6a8b9c1e6c1be57d',lavit='3e07ccad862047ad';
 const refs=[
  [seg,0,'区分模型读到了什么，以及分割头最终用到了什么。','Distinguish what the model reads from what the mask head uses.'],
  [seg+'~figure1.webp',1,'用同一张图和同一句指令，对照多个对齐方案，标出第一次选错目标的位置。','Hold image and query fixed across alignment methods. Mark where target selection first goes wrong.'],
  [seg+'~figure2.webp',2,'沿推理过程、概念表示和分割输入画数据流，注明可替换线索的接口。','Follow reasoning, concept representation and mask input. Mark the interface where a cue can be replaced.'],
  [anchor+'~table1.webp',3,'参考 ReasonSeg 主表脚注。区分官方引用、复现和微调结果，同时报告 cIoU 与 gIoU。','Use the ReasonSeg footnotes to distinguish published, reproduced and fine-tuned results. Report both cIoU and gIoU.'],
  [anchor+'~table5.webp',4,'借鉴按组件拆开的列结构。另做等长度错配对照，检查增益能否由更多查询解释。','Use one column per component. Add an equal-length shuffled control to isolate the effect of extra queries.'],
  [lavit+'~figure2.webp',5,'阈值变化会改变样本集合。每个点标出样本量，另在相同样本上做遮挡干预。','Thresholds change the sample set. Show the count per point and run masking on the same examples.'],
  ['d7cbec9178175639~figure1.webp',5,'借鉴效率与效果散点图。横轴改为同硬件单图延迟，纵轴用 gIoU，点形区分骨干。','Use an efficiency scatter plot. Put latency on fixed hardware on x, gIoU on y and use marker shapes for backbones.'],
  [anchor+'~figure2.webp',6,'同一场景并排呈现原图、真值和模型预测，各保留一组目标错误与边界错误。','Align input, ground truth and predictions. Include both a wrong-object case and a boundary error.'],
  ['w3',8,'先给一个语言条件改变、目标随之改变的案例，再引出要检验的假设。','Start with a pair where a changed language condition changes the target, then state the hypothesis.'],
  ['w21',4,'明确固定的接口、被替换的证据和相同的计算预算。','Name the fixed interface, replaced evidence and matched compute budget.'],
  ['w26',6,'仅描述图中可以核实的差异，标注失败类型与样本选择规则。','Describe visible differences and disclose failure types and case-selection criteria.']
 ];
 const items=[];
 for(const [ref,slot,zh,en] of refs){
  const pair=getPair(ref);if(!pair||(ref.includes('~')&&!pair.a))continue;
  const {p,a}=pair;
  items.push({ref,group:groups[slot],title:p.t,url:p.u,label:p.v+' '+p.y+' · '+(a?shot(a)+' · p. '+a.p:p.w?.section||'论文'),memo:EN?en:zh})
 }
 if(!items.length)return toast(EN?'Example references unavailable':'此版本缺少示例素材');
 sharedBoard=restoreBoard({name:title,desc,format:'PaperAtlasProject/1',items});
 sheet(EN?'Example project':'示例项目',`<h2>${esc(title)}</h2><p>${esc(desc)}</p><div class="actions">${btn('project-accept','plus',EN?'Use this example':'用这个示例建项目','','primary')}<small>${EN?'Creates a separate, editable copy.':'创建独立副本，可随时修改。'}</small></div><div class="sampleList">${items.map(i=>{const {a}=getPair(i.ref);return `<div>${a?`<img src="${esc(a.f)}" alt="">`:icon(i.ref.startsWith('w')?'pen':'book')}<div><small>${esc(i.group)} · ${esc(i.label)}</small><strong>${esc(i.title)}</strong><p>${esc(i.memo)}</p></div></div>`}).join('')}</div>`)
}

