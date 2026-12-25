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
 if(!mini)return btn('project-add',yes?'check':'folder',yes?'已加入项目':'加入项目',id,yes?'projectYes':'');
 if(!yes)return ib('project-add','folder','加入项目',id);
 const label=localPair('管理项目归属','Manage projects')+' · '+b.name;
 return ib('project-add','check',label,id,'projectYes').replace('<button ','<button data-native ')
}
// Keep canonical group values stable across languages and shared snapshots.
function purposeLabel(group){
 if(group===groups[1])return 'Fig. 1 · '+tr('动机');
 if(group===groups[2])return 'Fig. 2 · '+tr('方法');
 return tr(group)
}
function purposeOptions(list,selected){
 return list.map(g=>`<option data-native value="${esc(g)}" ${g===selected?'selected':''}>${esc(purposeLabel(g))}</option>`).join('')
}
function selGroup(group){return `<label class="field">参考用途<select id="pGroup">${purposeOptions(groups,group)}</select></label>`}
function boardRefLabel(i,p,a){
 if(!p||(!a&&i.ref?.includes('~')))return i.label||'';
 let kind;
 if(a){
  const number=/^(fig(?:ure)?\.?|tab(?:le)?\.?)\s*(\S+)$/i.exec(shot(a));
  kind=number?localPair((/^t/i.test(number[1])?'表 ':'图 ')+number[2],shot(a),' / '):shot(a);
  if(a.p)kind+=' · p. '+a.p;
 }else if(p.w)kind=BI?BC.wtext(p.w,'section'):p.w.section;
 else kind=localPair('论文','Paper');
 return [[p.v,p.y].filter(Boolean).join(' '),kind].filter(Boolean).join(' · ')
}
function boardRefTitle(i,p){
 return BI&&p?.w?BC.writing(p.w,'title'):esc(p?.w?.title||i.title||p?.t||'')
}
function boardRefSearch(i){
 const {p,a}=getPair(i.ref)||{};
 const fields=[i.title,i.group,purposeLabel(i.group),i.memo,i.label,boardRefLabel(i,p,a),p?.t,p?.i,a?.cap];
 if(p?.w)fields.push(BI?BC.whay(p.w):JSON.stringify(p.w));
 else if(BI&&p)fields.push(BC.hay(p));
 return fields.join(' ').toLowerCase()
}
function renderBoard(){
 const b=currentBoard(),res=$('#results');
 $('#q').placeholder='在项目中搜索素材、用途、笔记…';
 $('#heading').textContent='我的项目';
 $('#intro').textContent=boards.length+' 个论文项目　·　'+boards.reduce((s,x)=>s+x.items.length,0)+' 条参考素材　·　自动保存在此浏览器';
 $('#kinds').innerHTML=btn('project-new','plus','新建项目','','primary')+boards.map(x=>`<button data-native class="${x===b?'on':''}" data-act="project-select" data-val="${esc(x.id)}">${icon('folder')}${esc(x.name)} <em>${x.items.length}</em></button>`).join('')+btn('project-import','download','导入项目')+btn('project-example','book','示例项目');
 $('#bar').innerHTML='';$('#more').innerHTML='';$('#context').innerHTML='';hits=[];res.className='board';
 if(!b){
  res.innerHTML=`<div class="empty welcome">${icon('folder')}<h2>为一篇论文建立项目</h2><p>把参考图、实验表格、论文和英文句式放在一起，记录每项素材准备怎么用。</p>${btn('project-new','plus','新建第一个项目','','primary')} ${btn('project-example','book','查看示例')}</div>`;
  return
 }
 $('#bar').innerHTML=`<div class="boardTitle"><h2 data-native>${esc(b.name)}</h2><small>${b.items.length} 条素材 · ${new Set(b.items.map(i=>i.ref.split('~')[0])).size} 个条目</small></div><div class="actions push">${paperPlan.button(b)}${btn('project-edit','pen','编辑项目')}${btn('project-ai','spark','给 AI 的材料')}${btn('project-share','link','分享')}${btn('project-export','download','导出')}</div>`;
 const list=groups.filter(g=>b.items.some(x=>x.group===g));
 if(!list.includes(projectFilter))projectFilter='';
 $('#context').innerHTML=`${b.desc?`<p data-native class="desc">${esc(b.desc).replaceAll('\n','<br>')}</p>`:''}<div class="actions boardBar">${btn('project-pick','plus','选取图表','gallery','primary')}${btn('project-pick','pen','选取写作素材','writing')}${btn('project-pick','book','选取论文','papers')}${btn('project-pick','save','从收藏选取','saved')}${list.length?`<select class="btn" id="purpose"><option value="">全部用途</option>${purposeOptions(list,projectFilter)}</select>`:''}</div>`;
 if($('#purpose'))$('#purpose').onchange=e=>{projectFilter=e.target.value;renderBoard()};
 const match=matcher(st.q);let html='';
 for(const g of list){
  if(projectFilter&&g!==projectFilter)continue;
  const items=b.items.filter(i=>i.group===g&&(!st.q||match(boardRefSearch(i))));
  if(!items.length)continue;
  html+=`<section><h3><span data-native>${esc(purposeLabel(g))}</span>　<small>${items.length} 项</small></h3><div class="grid boardGrid">`;
  for(const i of items){
   const pair=getPair(i.ref),exists=pair&&(!i.ref.includes('~')||pair.a);
   const idx=hits.length;if(exists)hits.push(pair);
   const p=pair?.p,a=pair?.a,label=boardRefLabel(i,p,a);
   html+=`<article class="boardCard" draggable="true" data-ref="${esc(i.ref)}">
    <div ${exists?'data-hit="'+idx+'" role="button" tabindex="0"':''}>
    ${a?`<div class="thumb"><img loading="lazy" src="${esc(a.f)}" alt="${esc(label)}"></div>`:''}
    <div class="copy"><small data-native>${esc(label)}</small><h3 data-native>${boardRefTitle(i,p)}</h3>
    ${p?.w?`<p data-native class="snippet">${BI?BC.writing(p.w,'templates',0):esc(p.w.templates[0])}</p>`:!a&&p?.i?`<p data-native class="snippet clamp">${BI?BC.paper(p,'i'):esc(p.i)}</p>`:''}
    ${exists?'':`<a href="${safe(i.url)}" target="_blank" rel="noreferrer" class="textlink">此版本未含该素材 · 打开原文 ↗</a>`}</div></div>
    <div class="boardBottom"><button class="memo" data-act="project-item" data-val="${esc(i.ref)}">${icon('pen')}<span data-native>${esc(i.memo||tr('记录借鉴点…')).replaceAll('\n','<br>')}</span></button><div class="actions">${ib('project-left','prev','向前移动',i.ref)}${ib('project-right','next','向后移动',i.ref)}${btn('project-item','','调整用途',i.ref)}${ib('project-remove','x','从项目移除',i.ref)}</div></div>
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
 sheet(b?'编辑项目':'新建论文项目',`<form id="boardForm"><label class="field">项目名称<input data-native required maxlength="90" id="pName" value="${esc(b?.name)}" placeholder="${esc(tr('如：多智能体协作与独立投票'))}"></label><label class="field">研究问题与计划<textarea data-native id="pDesc" maxlength="2400" rows="3" placeholder="${esc(tr('目标会议、研究假设、准备补充的证据…'))}">${esc(b?.desc)}</textarea></label><div class="pair"><button type="submit" class="btn primary">${b?'保存修改':ref?'创建并选择用途':'创建项目'}</button>${b?btn('project-delete','','删除项目',b.id,'danger'):''}</div></form>`);
 $('#pName').focus();
 $('#boardForm').onsubmit=e=>{
  e.preventDefault();const name=$('#pName').value.trim(),desc=$('#pDesc').value.trim();
  if(!name||boards.some(x=>x!==b&&x.name===name))return toast('请输入不同的项目名称');
  if(!b){b={id:uid(),items:[],plan:paperPlan.normalize($('#boardForm').initialPlan)};boards.unshift(b)}
  Object.assign(b,{name,desc});current=b.id;storeBoards();projectFilter='';
  if(ref)pickProject(ref);else{$('#sheet').close();section('projects')}
 }
}
function pickProject(ref){
 const pair=getPair(ref);if(!pair)return;
 const {p,a}=pair;if(!boards.length)return projectEditor(null,ref);
 sheet('加入论文项目',`<p data-native><b>${a?esc(boardRefLabel({ref},p,a))+' · ':''}${boardRefTitle({title:p.t},p)}</b></p><div class="pair"><label class="field grow">选择项目<select id="pPick">${boards.map(b=>`<option data-native value="${esc(b.id)}" ${b.id===current?'selected':''}>${esc(b.name)}${b.items.some(i=>i.ref===ref)?' · '+tr('已加入'):''}</option>`).join('')}</select></label>${btn('project-new','plus','新建',ref)}</div><div id="placement"></div>`);
 const refresh=()=>{
  const b=boards.find(b=>b.id===$('#pPick').value),i=b.items.find(i=>i.ref===ref);
  $('#placement').innerHTML=selGroup(i?.group||suggested(pair))+`<label class="field">我想借鉴什么<textarea data-native id="pMemo" maxlength="2400" rows="3" placeholder="${esc(tr('如：保留主表分组方式，补上等预算对照。'))}">${esc(i?.memo)}</textarea></label><div class="actions">${btn('project-commit','check',i?'保存修改':'加入项目',ref,'primary')}${btn('project-commit-open','folder','保存并打开项目',ref)}</div>`
 };$('#pPick').onchange=refresh;refresh()
}
function refreshProjectButtons(){
 $$('button[data-act="project-add"]').forEach(el=>{let pair=getPair(el.dataset.val);if(pair)el.outerHTML=projectButton(pair.p,pair.a,el.classList.contains('icon'))});
 if(st.tab==='projects')renderBoard();
 if($('#collecting'))$('#collecting').textContent=currentBoard()?.name||''
}
function projectText(b){
 const rows=[`# ${b.name}`,b.desc,'Vince Zhao · '+localPair('VZ 研造所','VZ Research Studio'),paperPlan.markdown(b)];
 const note=(zh,en,text)=>text&&('**'+localPair(zh,en)+'**\n\n'+text);
 for(const group of groups){
  const part=b.items.filter(i=>i.group===group);if(!part.length)continue;rows.push('## '+purposeLabel(group));
  for(const i of part){
   const {p,a}=getPair(i.ref)||{},w=p?.w;
   const title=BI&&w?BC.wtext(w,'title').replaceAll('\n',' · '):w?.title||i.title;
   rows.push('### '+title,boardRefLabel(i,p,a),i.url,note('借鉴点','Takeaway',i.memo));
   if(!p)continue;
   if(w){
    const templates=w.templates.map((t,j)=>BI?BC.wtext(w,'templates',j):t);
    rows.push(note('写作目标','Writing goal',BI?BC.wtext(w,'goal'):w.goal),
     note('段落顺序','Paragraph structure',BI?BC.wtext(w,'frame'):w.frame.join(' → ')),
     note('参考句式','Templates',templates.join('\n\n')),w.paper);
   }else{
    const text=key=>BI?BC.text(p,key):p[key];
    rows.push(note('论文思路','Paper idea',text('i')),p.d&&note('研究方向','Research direction',text('d')),
     note('对照建议','Suggested control',text('control')),note('原文题注','Original caption',a?.cap));
    const url=pageURL(p,a);if(url!==i.url)rows.push(url)
   }
  }
 }
 return rows.filter(Boolean).join('\n\n')
}
function restoreBoard(b){
 if(!['VZResearchProject/1','PaperAtlasProject/1'].includes(b?.format)||!b.name?.trim()||!Array.isArray(b.items)||b.items.length>5000)throw Error('invalid');
 const list=new Set();
 const items=b.items.map(i=>{
  if(typeof i.ref!=='string'||i.ref.length>500||list.has(i.ref)||!groups.includes(i.group))throw Error('invalid');
  list.add(i.ref);return {ref:i.ref,group:i.group,title:String(i.title).slice(0,1000),label:String(i.label).slice(0,150),url:safe(i.url)==='#'?'':i.url,memo:String(i.memo||'').slice(0,2400)}
 });
 return {name:b.name.trim().slice(0,90),desc:String(b.desc||'').slice(0,2400),id:uid(),items,plan:paperPlan.normalize(b.plan)}
}
function shareBoard(b,notes=true){
 return {format:'VZResearchProject/1',name:b.name,desc:notes?b.desc:'',plan:notes?paperPlan.normalize(b.plan):[],items:b.items.map(i=>({...i,memo:notes?i.memo:''}))}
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
 if(k==='project-plan'&&b)return paperPlan.open(b);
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
  if(k==='project-commit-open')section('projects');else if(ok){
   toast('已保存至');
   const saved=document.createElement('span');saved.dataset.native='';saved.textContent=' · '+dest.name;$('#toast').append(saved)
  }
  return
 }
 if(k==='project-item'&&i){
  sheet('编辑借鉴点',`<h3 data-native>${boardRefTitle(i,getPair(i.ref)?.p)}</h3>${selGroup(i.group)}<label class="field">我想借鉴什么<textarea data-native rows="5" id="pMemo" maxlength="2400">${esc(i.memo)}</textarea></label>${btn('project-save','check','保存',v,'primary')}`);return
 }
 if(k==='project-save'&&i){i.group=$('#pGroup').value;i.memo=$('#pMemo').value.trim();projectFilter='';storeBoards();$('#sheet').close();renderBoard();return}
 if(['project-left','project-right'].includes(k)&&i){
  const part=b.items.filter(x=>x.group===i.group),other=part[part.indexOf(i)+(k==='project-left'?-1:1)];
  if(!other)return toast('已到本组边界');
  const x=b.items.indexOf(i),y=b.items.indexOf(other);[b.items[x],b.items[y]]=[b.items[y],b.items[x]];storeBoards();renderBoard();return
 }
 if(k==='project-remove'||k==='project-delete'){
  sheet(k==='project-delete'?'删除整个项目':'移除参考素材',`<p data-native>${i?boardRefTitle(i,getPair(i.ref)?.p):esc(b.name)}</p><p>${k==='project-delete'?'将移除这个项目及其专属笔记，建议先导出 JSON 备份。':'仅从本项目移除，不影响收藏和其他项目。'}</p>${btn(k+'-yes','x','确认移除',v,'danger')} ${btn('closeSheet','','取消')}`);return
 }
 if(k==='project-remove-yes'||k==='project-delete-yes'){
  if(k==='project-delete-yes'){boards=boards.filter(x=>x.id!==v);current=boards[0]?.id||''}else b.items=b.items.filter(x=>x.ref!==v);
  storeBoards();$('#sheet').close();render();return
 }
 if(k==='project-export')sheet('导出项目',`<p><span data-native>${esc(b.name)}</span> · ${b.items.length} 条参考素材</p><div class="actions">${btn('project-json','download','项目 JSON','','primary')}${btn('project-md','download','写作清单 Markdown')}${btn('project-bib','download','引文 BibTeX')}${btn('project-print','image','打印图文清单')}</div><p><small>JSON 备份可在另一设备导入。导出文件包含项目备注，图片按出处引用。</small></p>`);
 if(k==='project-json')download('VZResearch-Project.json',JSON.stringify(shareBoard(b),null,2),'application/json');
 if(k==='project-md')download('VZResearch-Project.md',projectText(b));
 if(k==='project-print'){
  $('#sheet').close();st.q='';projectFilter='';renderBoard();
  const imgs=$$('.boardCard img');imgs.forEach(im=>im.loading='eager');
  Promise.allSettled(imgs.map(im=>im.decode())).then(()=>window.print());return
 }
 if(k==='project-bib'){
  const papers=[...new Set(b.items.map(i=>getPair(i.ref)?.p).filter(p=>p&&!p.w))];
  if(!papers.length)return toast('需要至少一条论文或图表');
  download('VZResearch-Project.bib',papers.map(citation).join('\n\n'),'text/plain')
 }
 if(k==='project-ai'){
  const items=b.items.filter(i=>(!projectFilter||i.group===projectFilter)&&getPair(i.ref));const pairs=items.map(i=>getPair(i.ref)).filter(Boolean);
  if(!pairs.length)return toast('请先向项目加入素材');
  ai(pairs);$('#project').value=[b.name,b.desc,paperPlan.markdown(b),...items.map((i,j)=>'['+(j+1)+'] '+purposeLabel(i.group)+' · '+i.memo)].filter(Boolean).join('\n');$('#prompt').value=aiText()
 }
 if(k==='project-share'){
  sheet('分享项目快照',`<p>将当前项目复制给另一位读者。对方可自行导入，后续编辑互不影响。链接包含项目名称、题录与用途，任何拿到链接的人都可以读取。</p><label><input id="includeNotes" type="checkbox"> 一并分享论文设计稿、研究计划和借鉴笔记</label><div class="actions" style="margin:16px 0">${btn('project-link','link',location.protocol==='file:'?'复制项目口令':'复制分享链接','','primary')}${btn('project-json','download','完整 JSON 备份')}</div><small>${location.protocol==='file:'?'离线版可通过「导入项目」粘贴口令。发布到 GitHub Pages 后可生成在线链接。':'接收方需能打开本网站。过长的项目建议用备份文件传递。'}</small>`)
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
 const title=localPair('3 个 AI 组队，能赢过 1 个 AI 答 3 次吗？','Can 3 AI agents beat 3 solo attempts?');
 const desc=localPair('比较独立投票、自我复查和同伴讨论。在相同的总 token 上限下，记录准确率、实际用量和延迟。这是一份待验证的研究设计。','Compare independent voting, private revision and peer feedback under the same token cap. Track accuracy, actual tokens and latency. A study proposal, with no assumed outcome.','\n\n');
 const hd='1d9003b6ce73d3b3',team='852a261bde6af5b5',belle='437c8719df774533';
 const refs=[
  [hd,0,'把“组队更强”拆成模型差异、通信机制与额外预算三个可能原因。','Separate model choice, communication and extra compute as possible explanations for a team advantage.'],
  [hd+'~figure1.webp',1,'从角色和连接方式的差异入手，提出“同模型时交换意见是否有帮助”。','Use the differences in roles and connections to ask whether feedback helps with a single base model.'],
  [belle+'~figure1.webp',9,'对照多跳问答的解题路径，把任务分解与同伴意见分开讨论。','Contrast multi-hop QA approaches. Distinguish task decomposition from peer feedback.'],
  [hd+'~figure2.webp',2,'借鉴流程图，画清三个初稿、可选通信、独立修订和多数票的顺序。','Show three drafts, optional communication, private revisions and majority voting in order.'],
  [hd+'~table1.webp',3,'参考主表分组，增加总 token 上限、实际读写用量、延迟与样本量。','Adapt the comparison groups. Add total token cap, actual input and output usage, latency and sample count.'],
  [hd+'~table2.webp',4,'增加各自复查一轮的对照，隔离单纯多想一次带来的收益。','Include independent revision to isolate gains from an extra pass.'],
  [hd+'~figure3.webp',5,'借鉴成本与性能散点图，在相近用量下比较策略，并报告不确定性。','Compare strategies at similar cost on a performance scatter plot and report uncertainty.'],
  [team+'~figure6.webp',13,'区分团队能力指标和单题正确率。说明错转对和对转错各发生多少次。','Separate team intelligence measures from item accuracy. Report corrections and newly introduced errors.'],
  ['w4',8,'把引言写成一个预算分配问题，让组队的额外开销成为动机。','Frame the introduction as a resource-allocation question.'],
  ['w15',11,'写清同模型、同题集、输入和输出都计费的预算协议与平票规则。','Specify the shared model, test set, input and output budget and tie-breaker.'],
  ['w31',13,'只描述实验支持的差异，不把成本相关性写成讨论的因果作用。','State only supported differences. Cost correlations alone cannot establish a causal effect of discussion.']
 ];


 const items=[];
 for(const [ref,slot,zh,en] of refs){
  const pair=getPair(ref);if(!pair||(ref.includes('~')&&!pair.a))continue;
  const {p,a}=pair;
  items.push({ref,group:groups[slot],title:p.t,url:p.u,label:p.v+' '+p.y+' · '+(a?shot(a)+' · p. '+a.p:p.w?.section||'论文'),memo:localPair(zh,en,'\n')})
 }
 if(!items.length)return toast(localPair('此版本缺少示例素材','Example references unavailable'));
 sharedBoard=restoreBoard({name:title,desc,plan:paperPlan.demo(),format:'VZResearchProject/1',items});
 const preview=items.map(i=>{
  const {p,a}=getPair(i.ref),label=boardRefLabel(i,p,a);
  return `<div>${a?`<img src="${esc(a.f)}" alt="${esc(label)}">`:icon(p.w?'pen':'book')}<div>
   <small>${esc(purposeLabel(i.group))} · ${esc(label)}</small><strong>${boardRefTitle(i,p)}</strong>
   <p>${esc(i.memo).replaceAll('\n','<br>')}</p></div></div>`
 }).join('');
 sheet('示例项目',`<h2 data-native>${esc(title)}</h2><p data-native>${esc(desc).replaceAll('\n\n','<br>')}</p>
  <div class="actions">${btn('project-accept','plus','用这个示例建项目','','primary')}<small>包含可编辑的六步论文设计稿。</small></div>
  <div class="sampleList" data-native>${preview}</div>`)
}

