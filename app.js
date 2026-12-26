const $=s=>document.querySelector(s)
const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const paths={
terminal:'M5 6l6 6-6 6M13 18h6',
book:'M12 6C9 4 6 4 2 5v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1v14',
edit:'M13 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 4l4 4M10 10l8-8 4 4-8 8-5 1z',
file:'M8 4H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-3 M8 2h8v4H8zM8 11h8M8 16h5',
error:'M5 19V5a2 2 0 0 1 2-2h13v14H7a2 2 0 0 0 0 4h13v-4M10 8l4 4M14 8l-4 4',
star:'M12 2l3.08 6.3 6.92 1-5 4.88L18.2 21 12 17.78 5.8 21 7 14.18 2 9.3l6.92-1z',
keyboard:'M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2 M6 9h.1M10 9h.1M14 9h.1M18 9h.1M6 12h.1M10 12h.1M14 12h.1M18 12h.1M9 15.5h6',
moon:'M20.8 14A9 9 0 1 1 10 3.2 8 8 0 0 0 20.8 14Z',
sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1 1M18 18l1 1M5 19l1-1M18 6l1-1',
stack:'M12 3l10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5',
check:'M21 12a9 9 0 1 1-9-9 9 9 0 0 1 9 9M8 12l3 3 5-6',
grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
tune:'M3 6h4M11 6h10M3 12h11M18 12h3M3 18h4M11 18h10M11 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0M18 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0M11 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0',
list:'M8 5h13M8 12h13M8 19h13M3 5h.2M3 12h.2M3 19h.2',
down:'M6 9l6 6 6-6',copy:'M9 9h12v12H9zM15 6V3H3v12h3',
bulb:'M9 18v-2C9 13 5 13 5 9a7 7 0 0 1 14 0c0 4-4 4-4 7v2zM10 21h4',
swap:'M3 10a9 9 0 0 1 15-5l2 2M20 3v4h-4M21 14a9 9 0 0 1-15 5l-2-2M4 21v-4h4',
tick:'M5 12l4 4L19 6', info:'M12 8h.01M12 11v5M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0',
close:'M6 6l12 12M18 6 6 18',clock:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 7v5l3 2'
}
const ic=(n,s=19)=>'<svg aria-hidden="true" width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(n==='terminal'?2.8:1.8)+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[n]+'"/></svg>'
const btn=(a,t,c='',v='',label='',attrs='')=>'<button type="button" data-go="'+a+'" data-val="'+v+'" class="'+c+'" '+(label?'title="'+esc(label)+'" aria-label="'+esc(label)+'" ':'')+attrs+'>'+t+'</button>'
const names=['刷题练习','模拟测验','错题本','收藏夹'],kinds=['单选题','写输出','填空题','改错题','编程题']
const sources=['笔记题库',...publishedPapers.map(paper=>paper.name+' 改编'),'原创加练']
const fixedPapers=publishedPapers.map((paper,index)=>{
  const ids=paper.questions.map(question=>bank.push({...question,source:index+1})-1)
  return {name:paper.name,focus:paper.focus,ids}
})
bank.push(...originalQuestions.map(question=>({...question,source:sources.length-1})))
const all=bank.map((_,i)=>i), shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[j],a[i]]=[a[i],a[j]]}return a}
const session=(ids,mode='普通练习')=>({ids,mode,i:0,draft:{},done:{},hints:{}})
const storage='pypractice-final-01'
let st={tab:0,round:session(all.slice(0,10)),topic:-1,kind:-1,source:-1,paper:-1,minutes:60,examScores:{},stars:[],history:{},exam:null,review:null,dark:false}
try{Object.assign(st,JSON.parse(localStorage.getItem(storage)||'{}'))}catch{}
let toastTimer,callback,previousView,previousSession,headerKey
const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)')
function toast(message){
  const status=$('#toast')
  status.innerHTML=ic('info',18)+'<span>'+esc(message)+'</span>'
  status.classList.add('visible')
  clearTimeout(toastTimer)
  toastTimer=setTimeout(()=>status.classList.remove('visible'),2600)
}
function save(){try{localStorage.setItem(storage,JSON.stringify(st))}catch{toast('浏览器未允许保存，本次进度仅在当前页面有效')}}
const mistakes=()=>all.filter(i=>st.history[i]?.wrong)
const current=()=>st.tab===0?st.round:st.tab===1?st.exam:st.review
const count=s=>Object.keys(s.done).length
const questionSource=q=>q.p?'笔记第 '+q.p+' 页':sources[q.source]
const examPoints=[10,10,10,10,10,10,10,10,20]
const totalPoints=s=>s.points.reduce((sum,points)=>sum+points,0)
const earnedPoints=s=>Number(s.ids.reduce((sum,id,i)=>sum+s.done[id]*s.points[i],0).toFixed(1))
const examName=s=>s.paper>=0?fixedPapers[s.paper].name:'随机组卷'
const live=s=>s&&s.mode==='模拟测验'&&!s.ended
const sel=(id,title,opts,idx,ico)=>'<div class="select">'+ic(ico,17)+'<select aria-label="'+title+'" id="'+id+'">'+[title,...opts].map((v,i)=>'<option value="'+(i-1)+'" '+(i-1===idx?'selected':'')+'>'+v+'</option>').join('')+'</select>'+ic('down',16)+'</div>'
function dialog(title,content,ok,fn){
  const panel=$('dialog')
  callback=fn
  panel.innerHTML='<div class="dialog-head"><h2 id="dialog-title">'+title+'</h2>'+btn('close',ic('close'),'icon-button','','关闭')+'</div>'
    +content+(ok?'<div class="actions">'+btn('close','取消','outline')+btn('confirm',ok,'primary')+'</div>':'')
  if(panel.open)panel.querySelector('.dialog-head button').focus()
  else panel.showModal()
}

function highlight(line){
return line.split(/(#[^\n]*|'[^']*'|"[^"]*"|【\d+】|____|\b(?:for|in|return|import|from|if|else|as|not|and|or|try|finally|except|True|False|break|continue|None|while|def|global|nonlocal|lambda|print|int|range|str|len|list|sum|zip|float|set|sorted|input|enumerate|max|min|abs|\d+(?:\.\d+)?)\b)/g).map((v,i)=>{
if(!(i%2))return esc(v)
let c=v[0]==='#'?'com':/^['"]/.test(v)?'str':/^\d/.test(v)?'num':/^(【|____)/.test(v)?'blank':/^(for|in|return|import|from|if|else|as|not|and|or|try|finally|except|True|False|break|continue|None|while|def|global|nonlocal|lambda)$/.test(v)?'kw':'fun'
return '<span class="'+c+'">'+esc(v)+'</span>'}).join('')
}
const pyIcon='<svg width="16" height="16" viewBox="0 0 20 20" aria-hidden="true"><path fill="#65b2ec" d="M5 6V3Q5 1 10 1T15 3V8Q15 10 13 10H7Q4 10 4 14H3Q1 14 1 10T3 6H10V5H5Z"/><circle cx="8" cy="3" r="1" fill="#1e2338"/><g transform="rotate(180 10 10)"><path fill="#ffda70" d="M5 6V3Q5 1 10 1T15 3V8Q15 10 13 10H7Q4 10 4 14H3Q1 14 1 10T3 6H10V5H5Z"/><circle cx="8" cy="3" r="1" fill="#1e2338"/></g></svg>'
function codeblock(code,key='q'){
  if(!code)return ''
  const lines=code.split('\n').map((line,i)=>'<span class="code-line"><span class="ln" aria-hidden="true">'+(i+1)+'</span>'+highlight(line)+'</span>').join('\n')
  return '<div class="code"><div class="lang"><span>'+pyIcon+'Python</span>'+btn('copy',ic('copy',16)+'复制','copy',key,'复制代码')+'</div><pre tabindex="0" aria-label="Python 代码"><code>'+lines+'</code></pre></div>'
}

function solved(q){return Array.isArray(q.a)?q.code.replace(/【(\d+)】/g,(_,i)=>q.a[i-1]):q.kind==='填空题'?q.code.replace('____',q.a.split('；')[0]):q.code}
function answer(q,d,done){
if(Array.isArray(q.a))return q.opts.map((o,i)=>'<div class="answers"><label for="a'+i+'">第 '+(i+1)+' 空</label><div class="select"><select id="a'+i+'" class="answer field '+(done?d?.[i]===q.a[i]?'right':'wrong':'')+'" data-part="'+i+'" '+(done?'disabled':'')+'><option value="">选择代码</option>'+o.map(v=>'<option '+(d?.[i]===v?'selected':'')+' value="'+esc(v)+'">'+esc(v)+'</option>').join('')+'</select>'+ic('down',16)+'</div></div>').join('')
if(q.opts)return '<div class="options '+(q.opts.some(o=>o.length>20||o.includes('\n'))?'long':'')+'">'+q.opts.map((o,i)=>'<button type="button" data-go="opt" data-val="'+i+'" aria-pressed="'+(d===o)+'" class="opt '+(d===o?'sel ':'')+(done?(q.a===o?'right':d===o?'wrong':''):'')+'" '+(done?'disabled':'')+'><span class="key">'+'ABCD'[i]+'</span><span class="opt-text">'+esc(o)+'</span><span class="option-mark">'+ic('tick',16)+'</span></button>').join('')+'</div>'
return q.kind==='写输出'?'<textarea aria-label="填写输出" class="field" rows="'+Math.min(6,Math.max(3,q.a.split('\n').length+1))+'" id="entry" spellcheck="false" placeholder="按实际输出填写，多行请按回车换行" '+(done?'readonly':'')+'>'+esc(d)+'</textarea>':'<input class="field" autocomplete="off" spellcheck="false" aria-label="填写答案" id="entry" placeholder="在这里填入答案" value="'+esc(d)+'" '+(done?'readonly':'')+'>'
}
function norm(v){return (v||'').replace(/[“”‘’"]/g,"'").trim().replace(/\r/g,'').replace(/[ \t]+$/gm,'').replace(/ *([,:]) */g,'$1').replace(/([\[({]) +/g,'$1').replace(/ +([\])}])/g,'$1')}
function evaluateQ(q,d){
if(Array.isArray(q.a))return q.a.filter((a,i)=>a===d?.[i]).length/q.a.length
if(q.opts)return +(q.a===d)
return +q.a.split('；').some(a=>norm(a)===norm(d))
}
function ready(q,d){return Array.isArray(q.a)?q.a.every((_,i)=>d?.[i]):!!d?.trim()}
function responseReady(s,id){
  return pythonMode(s,id)?pythonTested(s,id):ready(bank[id],s.draft[id])
}

function grade(s,id){
let fraction=pythonMode(s,id)?pythonFraction(s,id):evaluateQ(bank[id],s.draft[id])
s.done[id]=fraction
let old=st.history[id]||{tries:0,errors:0}
st.history[id]={tries:old.tries+1,errors:old.errors+(fraction<1?1:0),wrong:fraction<1}
}
function report(q,f,attempted){
  const correct=f===1
  const feedback=correct?'回答正确':f>0?'部分正确':attempted?'回答错误':'未完成作答'
  const tone=correct?'right':f>0?'partial':'wrong'
  const answerText=Array.isArray(q.a)?q.a.map((value,i)=>'【'+(i+1)+'】'+esc(value)).join('\n'):esc(q.a.split('；').join(' 或 '))
  return '<section class="report '+tone+'" role="status" tabindex="-1"><div class="resulthead"><b>'+ic(correct?'check':'info',20)+feedback+'</b></div>'
    +(!correct||!q.opts?'<div class="labels">参考答案</div><pre>'+answerText+'</pre>':'')
    +'<p>'+esc(q.why)+'</p>'+(q.kind==='填空题'||Array.isArray(q.a)?'<details><summary>查看完整代码</summary>'+codeblock(solved(q),'solved')+'</details>':'')+'</section>'
}

function starButton(star){
  return btn('star',ic('star',18)+'<span>'+(star?'已收藏':'收藏')+'</span>','star '+(star?'saved':''),'',star?'取消收藏':'收藏题目','aria-pressed="'+star+'"')
}

function hintContent(q,visible){
  return '<div id="question-hint" class="hint" '+(visible?'':'hidden')+'>'+ic('bulb',18)+'<p>'+esc(q.hint)+'</p></div>'
}

function question(s){
  const id=s.ids[s.i],q=bank[id],d=s.draft[id]
  const done=id in s.done,isExam=live(s),star=st.stars.includes(id),showHint=!!s.hints[id]
  const previous=btn('prev','上一题','outline','','',s.i?'':'disabled')
  let actions
  if(isExam||s.ended){
    actions=previous+(s.i<s.ids.length-1?btn('next','下一题','primary'):isExam?btn('finish','交卷','primary'):btn('summary','返回成绩','primary'))
  }else if(done){
    actions=previous+btn('next',count(s)===s.ids.length?'查看结果':'下一题','primary')
  }else{
    actions=btn('hint',ic('bulb',18)+'<span>'+(showHint?'收起提示':'查看提示')+'</span>','hintbtn','','','aria-expanded="'+showHint+'" aria-controls="question-hint"')
      +btn('submit','提交答案','primary')
  }
  const programmable=q.kind==='编程题'&&Boolean(pythonExercises[q.tag])
  const online=programmable&&pythonMode(s,id)
  const work=online?pythonWorkspace(s,id,q,done):codeblock(q.code)+answer(q,d,done)
  const position='第 '+(s.i+1)+' / '+s.ids.length+' 题'
  const meta='<span>'+position+'</span>'+(isExam||s.ended?'<span>'+s.points[s.i]+' 分</span>':'<span>'+esc(topics[q.t])+'</span>')
    +(isExam&&s.end?'<span class="timer mobile-timer">'+clock()+'</span>':'')
  return '<article class="card question question-card"><div class="heading"><div class="labels"><span class="chip">'+q.kind+'</span><span class="position">'+meta+'</span></div><div class="question-tools">'
    +btn('map',ic('grid',18),'mobile-map icon-button','','打开答题卡','aria-haspopup="dialog"')+starButton(star)+'</div></div>'
    +'<div class="question-source">'+esc(questionSource(q))+' <span aria-hidden="true">/</span> '+esc(q.tag)+'</div>'
    +'<h2 tabindex="-1">'+esc(q.ask)+'</h2>'+(programmable?pythonModePicker(s,id,done):'')+work
    +(!done&&!isExam&&!s.ended?hintContent(q,showHint):'')+(done?report(q,s.done[id],responseReady(s,id)):'')
    +'<div class="actions">'+actions+'</div></article>'
}

function settings(){
  return '<section class="card side settings"><div class="cardtitle"><h3>'+ic('tune',19)+'练习设置</h3>'+btn('shuffle',ic('swap',16)+'换一组','link')+'</div>'
    +'<div class="filters">'+sel('topic','全部专题',topics,st.topic,'stack')+sel('kind','全部题型',kinds,st.kind,'list')+sel('source','全部来源',sources,st.source,'file')+'</div>'
    +btn('test',ic('book',17)+'笔记自测 · 12 题','wide quick')+'</section>'
}

function answerProgress(s){
  const total=s.ids.length
  const correct=Object.values(s.done).filter(score=>score===1).length
  const answered=live(s)?s.ids.filter(id=>responseReady(s,id)).length:count(s)
  return {total,correct,answered}
}

function tileState(s,id){
  if(id in s.done)return s.done[id]===1?'right':'wrong'
  return live(s)&&responseReady(s,id)?'chosen':''
}

function tileLabel(index,state){
  const labels={right:'答对',wrong:'待复习',chosen:'已填'}
  return '第 '+(index+1)+' 题，'+(labels[state]||'未完成')
}

function answerTiles(s){
  return s.ids.map((id,i)=>{
    const state=tileState(s,id)
    const active=s.i===i&&!s.summary
    return btn('jump',i+1,'tile '+state+(active?' current':''),i,tileLabel(i,state),active?'aria-current="step"':'')
  }).join('')
}

function progressMarkup(s){
  const {total,answered,correct}=answerProgress(s)
  const label=live(s)?'已作答':'已批改'
  return '<div class="progress-label"><span>'+label+'</span><span class="stat"><b>'+answered+'</b> / '+total+'</span></div>'
    +'<div class="meter" role="progressbar" aria-label="'+label+'" aria-valuemin="0" aria-valuemax="'+total+'" aria-valuenow="'+answered+'"><div style="width:'+100*answered/total+'%"></div></div>'
    +'<div class="tiles">'+answerTiles(s)+'</div>'
    +'<div class="legend">'+(live(s)?'<span><i class="dot blue"></i>已答 <b data-answered>'+answered+'</b></span>':'<span><i class="dot green"></i>答对 <b>'+correct+'</b></span><span><i class="dot red"></i>待复习 <b>'+(answered-correct)+'</b></span>')
    +'<span><i class="dot"></i>未答 <b data-unanswered>'+(total-answered)+'</b></span></div>'
}

function examTimer(){
  return '<div class="timer-row"><span>'+ic('clock',17)+'<b class="timer">'+clock()+'</b></span>'+btn('finish','交卷','outline')+'</div>'
}

function sidebar(s){
  const exam=live(s)
  const title=exam||s.ended?examName(s):s.mode==='普通练习'?'答题卡':s.mode
  const footer=exam?examTimer()
    :!s.summary&&(s.ended||count(s)===s.ids.length)?btn('summary',s.ended?'返回成绩':'查看结果','quick wide'):''
  return '<section class="card side answer-card"><div class="cardtitle"><h3>'+ic('grid',19)+title+'</h3></div>'+progressMarkup(s)+footer+'</section>'
}

function updateExamProgress(s,index){
  const side=$('#side')
  if(!side)return
  const {total,answered}=answerProgress(s)
  const meter=side.querySelector('.meter')
  meter.setAttribute('aria-valuenow',answered)
  meter.firstElementChild.style.width=100*answered/total+'%'
  side.querySelector('.stat b').textContent=answered
  side.querySelector('[data-answered]').textContent=answered
  side.querySelector('[data-unanswered]').textContent=total-answered
  const tile=side.querySelector('.tile[data-val="'+index+'"]')
  const state=tileState(s,s.ids[index])
  const label=tileLabel(index,state)
  tile.classList.toggle('chosen',state==='chosen')
  tile.setAttribute('aria-label',label)
  tile.title=label
}

function layout(s){
  if(!s.ids.length)return empty('当前组合暂无题目','调整练习设置，或者选回全部题目。','reset','练习全部题目',false)+'<aside>'+settings()+'</aside>'
  const extra=st.tab===0?settings():st.tab===1?(s.ended?'':'<section class="card side exam-note"><h3>'+ic('info',19)+'测验说明</h3><p class="note">答案会自动保存。编辑器作答按提交时该代码的用例通过比例计分。</p></section>'):btn('back','返回'+names[st.tab],'outline')
  return (s.summary?results(s):question(s))+'<aside id="side" aria-label="答题与练习设置">'+sidebar(s)+extra+'</aside>'
}

function empty(title,description,action,label,full=true){
  const icon=st.tab===3?'star':st.tab===2?'error':'book'
  return '<section class="card empty '+(full?'full':'')+'"><span class="empty-icon">'+ic(icon,30)+'</span><h2 tabindex="-1">'+title+'</h2><p>'+description+'</p>'+btn(action,label,'primary')+'</section>'
}

function results(s){
  const wrong=s.ids.filter(id=>s.done[id]<1)
  const total=s.ended?totalPoints(s):s.ids.length
  const score=s.ended?earnedPoints(s):total-wrong.length
  const title=s.ended?examName(s)+'成绩':'本轮结果'
  const label=s.ended?'得分':'答对题数'
  return '<section class="card question results"><div class="score-panel"><div class="score-copy"><h2 tabindex="-1">'+title+'</h2><p class="note">'
    +(wrong.length?'有 '+wrong.length+' 题待复习，已收进错题本。':'本轮全部答对。')+'</p><div class="flex">'
    +(wrong.length?btn('retry','重练错题','primary'):'')+btn('again',s.ended?'返回选卷':st.tab===0?'继续练习':'返回列表','outline')
    +'</div></div><div class="score-ring" style="--score-goal:'+100*score/total+'%"><div><span>'+label+'</span><strong>'+score+'</strong><small>/ '+total+'</small></div></div></div>'
    +'<h3 class="review-title">逐题解析</h3>'+s.ids.map((id,i)=>{
      const correct=s.done[id]===1
      const scoreLabel=s.ended?Number((s.points[i]*s.done[id]).toFixed(1))+' / '+s.points[i]+' 分':correct?'正确':'待复习'
      return '<div class="listitem">'+btn('jump','<span class="review-index">'+(i+1)+'</span>'+esc(bank[id].tag),'grow',i)+'<span class="result-score '+(correct?'good':'review')+'">'+scoreLabel+'</span></div>'
    }).join('')+'</section>'
}

function shelf(){
let err=st.tab===2,ids=err?mistakes():st.stars
if(!ids.length)return empty(err?'目前没有待复习的错题':'还没有收藏题目',err?'答错的题目会自动收进这里，重新答对后移出。':'点击题目右上角的星标，把想再看的题目放在这里。','practice','去练习')
return '<section class="card full shelf"><div class="row"><h2 tabindex="-1">'+names[st.tab]+' · '+ids.length+' 题</h2>'+btn('train','全部练习','primary',0)+'</div><p class="note">'+(err?'重新答对后自动移出错题本。':'选择题目开始练习，点击星标取消收藏。')+'</p>'+ids.map((id,i)=>'<div class="listitem"><span class="chip">'+bank[id].kind+'</span>'+btn('train',bank[id].tag+' · '+topics[bank[id].t],'grow',i)+'<span class="secondary">'+esc(questionSource(bank[id]))+'</span>'+(err?'<span class="secondary">答错 '+st.history[id].errors+' 次</span>':btn('unstar',ic('star'),'saved',id,'取消收藏'))+'</div>').join('')+'</section>'
}
function examHome(){
  const options=[{name:'随机组卷',focus:'每次从题库重新抽取 9 题'},...fixedPapers]
  const choices=options.map((paper,index)=>{
    const id=index-1
    const score=st.examScores[id]
    return '<label class="paper-choice '+(id===-1?'random-paper':'')+'"><input type="radio" name="paper" value="'+id+'" '+(st.paper===id?'checked':'')+'>'
      +'<span class="paper-icon">'+ic(id===-1?'swap':'file',20)+'</span><span class="paper-text"><b>'+paper.name+'</b><small>'+paper.focus+'</small></span>'
      +(score===undefined?'':'<span class="paper-score">上次 '+score+' 分</span>')+'<span class="paper-check">'+ic('tick',15)+'</span></label>'
  }).join('')
  const minutes=[[30,'30 分钟'],[60,'60 分钟'],[90,'90 分钟'],[0,'不限时']].map(([value,label])=>
    '<label class="duration"><input type="radio" name="minutes" value="'+value+'" '+(value===st.minutes?'checked':'')+'><span>'+label+'</span></label>'
  ).join('')
  const sections=[['读程序写输出','3 题 × 10 分'],['程序填空','2 题 × 10 分'],['程序改错','1 题 × 10 分'],['小型编程','2 题 × 10 分'],['综合编程','1 题 × 20 分']]
  return '<section class="card question exam-picker"><h2 tabindex="-1">Python 期末模拟卷</h2><p class="note">每卷 9 题，满分 100 分。交卷后查看分数和解析。</p>'
    +'<fieldset class="paper-picker"><legend>选择试卷</legend>'+choices+'</fieldset></section>'
    +'<aside class="exam-settings"><section class="card side"><h3>'+ic('clock',19)+'测验设置</h3><fieldset class="duration-picker"><legend>测验时长</legend>'+minutes+'</fieldset>'+btn('begin','开始测验','primary wide')+'</section>'
    +'<section class="card side"><h3>'+ic('list',19)+'题型与分值</h3>'+sections.map(([title,points])=>'<div class="examrow"><b>'+title+'</b><span class="muted">'+points+'</span></div>').join('')
    +'<p class="note">改错按空的正确率计分。编程可用代码补全，也可在编辑器中运行测试。</p></section></aside>'
}

function clock(){
let e=st.exam
if(!e?.end)return '不限时'
let t=Math.max(0,Math.ceil((e.end-Date.now())/1000))
return [Math.floor(t/60),t%60].map(v=>String(v).padStart(2,'0')).join(':')
}
function renderHeader(){
  const key=st.tab+'-'+st.dark
  if(headerKey===key)return
  headerKey=key
  document.documentElement.classList.toggle('dark',st.dark)
  $('meta[name="theme-color"]').content=st.dark?'#131224':'#f6f5fc'
  const nav=names.map((name,i)=>{
    const selected=i===st.tab
    return btn('tab',ic(['edit','file','error','star'][i],18)+'<span>'+name+'</span>',selected?'active':'',i,'',selected?'aria-current="page"':'')
  }).join('')
  $('#header').innerHTML='<div class="brand"><span class="logo">'+ic('terminal',23)+'</span>PyPractice</div><nav aria-label="练习室导航">'+nav+'</nav><div class="tools">'
    +btn('keys',ic('keyboard',21),'icon-button','','键盘快捷键')
    +btn('dark',ic(st.dark?'sun':'moon',21),'icon-button','',st.dark?'浅色模式':'深色模式')+'</div>'
}

function render(scroll=false){
  save()
  renderHeader()
  $('#facts').innerHTML='<span>'+ic('stack',17)+topics.length+' 个专题</span><span>'+ic('book',17)+bank.length+' 道题目</span><span>'+ic('check',17)+'已练 '+Object.keys(st.history).length+' 题</span>'
  const s=current()
  stopPythonAway(s)
  const screen=$('#screen')
  const view=[st.tab,s?.summary?'summary':s?.ids[s.i]??'list'].join('/')
  const moved=view!==previousView||s!==previousSession
  screen.innerHTML=s?layout(s):st.tab===1?examHome():shelf()
  if(moved&&screen.firstElementChild)screen.firstElementChild.classList.add('enter')
  previousView=view
  previousSession=s
  if(scroll){
    const heading=screen.querySelector('h2')
    heading?.focus({preventScroll:true})
    screen.scrollIntoView({block:'start',behavior:reducedMotion.matches?'instant':'smooth'})
  }
}

function matchingQuestions(top,type,source){
  return all.filter(id=>{
    const q=bank[id]
    return (top===-1||q.t===top)&&(type===-1||q.kind===kinds[type])&&(source===-1||(q.source??0)===source)
  })
}
function make(top=-1,type=-1,source=-1){
let pool=matchingQuestions(top,type,source)
let priority=i=>(st.round.ids.includes(i)?5:0)+(st.history[i]?(st.history[i].wrong?1:2):0)
return session(shuffle(pool).sort((a,b)=>priority(a)-priority(b)).slice(0,10))
}
function replaceRound(next,top=-1,type=-1,source=-1){
const go=()=>{st.round=next;st.topic=top;st.kind=type;st.source=source;st.tab=0;render(true)}
if(count(st.round)<st.round.ids.length&&(count(st.round)||Object.keys(st.round.draft).length)){
render()
dialog('开始新一轮练习？','<p>当前答题卡会被替换。已经提交的练习记录、错题和收藏会保留。</p>','开始新一轮',go)
}else go()
}
function begin(){
const pick=(k,n,fn=()=>true)=>shuffle(all.filter(i=>bank[i].kind===k&&fn(bank[i]))).slice(0,n)
const mins=st.minutes
const randomIds=()=>[...pick('写输出',3),...pick('填空题',2,q=>Array.isArray(q.a)),...pick('改错题',1),...pick('编程题',2,q=>q.a.length===3),...pick('编程题',1,q=>q.a.length===5)]
const ids=fixedPapers[st.paper]?.ids??randomIds()
st.exam={...session(ids,'模拟测验'),paper:st.paper,end:mins?Date.now()+mins*60000:0,points:[...examPoints]}
render(true)
}
function finish(){
if(!live(st.exam))return
st.exam.ids.forEach(i=>grade(st.exam,i))
st.exam.ended=st.exam.summary=true
st.examScores[st.exam.paper??-1]=earnedPoints(st.exam)
render(st.tab===1)
}
function checkTime(){
  if(!live(st.exam)||!st.exam.end)return
  const remaining=st.exam.end-Date.now()
  if(remaining<=0){
    $('dialog').close()
    finish()
    toast('测验时间到，已自动交卷')
    return
  }
  const time=clock()
  document.querySelectorAll('.timer').forEach(timer=>{
    timer.textContent=time
    timer.classList.toggle('urgent',remaining<=60000)
  })
}
function changeStar(id){let i=st.stars.indexOf(id);if(i<0)st.stars.push(id);else st.stars.splice(i,1);save()}
function act(a,v){
const s=current(),id=s?.ids[s.i],q=bank[id]
switch(a){
case 'keys':dialog('键盘快捷键',[['选择选项','A–D 或 1–4'],['提交或继续','Enter'],['多行输出提交','⌘ / Ctrl + Enter'],['查看提示','H'],['收藏题目','S'],['关闭弹窗','Esc']].map(([n,k])=>'<div class="row">'+n+'<kbd>'+k+'</kbd></div>').join(''));return
case 'dark':st.dark=!st.dark;save();renderHeader();$('[data-go="dark"]').focus();return
case 'close':$('dialog').close();return
case 'confirm':$('dialog').close();callback?.();return
case 'practice':v=0
case 'tab':
if(st.tab===v&&v!==2&&v!==3)return
st.tab=v;st.review=null;render()
$('nav [aria-current="page"]').focus({preventScroll:true})
window.scrollTo({top:0,behavior:reducedMotion.matches?'instant':'smooth'})
return
case 'shuffle':replaceRound(make(st.topic,st.kind,st.source),st.topic,st.kind,st.source);return
case 'test':replaceRound(session(all.filter(i=>bank[i].test),'笔记自测'));return
case 'reset':replaceRound(make());return
case 'begin':begin();return
case 'map':
dialog('答题卡',progressMarkup(s)+(live(s)?examTimer():''))
$('dialog .tile.current')?.focus({preventScroll:true})
return
case 'finish':{
let n=s.ids.filter(i=>!responseReady(s,i)).length
dialog('确认交卷？','<p>'+(n?'还有 '+n+' 题未完成。编辑器作答需要运行测试，才能获得用例分数。':'本卷已全部作答。')+'交卷后可以查看分数和逐题解析，无法再修改答案。</p>','确认交卷',finish);return}
case 'summary':s.summary=true;break
case 'retry':{
let ids=s.ids.filter(i=>s.done[i]<1)
if(st.tab===0){st.round=session(ids,'错题重练');st.topic=st.kind=st.source=-1}
else {st.tab=2;st.review=session(ids,'错题重练')}
break}
case 'again':if(st.tab===1)st.exam=null;else if(st.tab===0){if(s.mode==='笔记自测')st.round=session(s.ids,s.mode);else st.round=make(st.topic,st.kind,st.source)}else st.review=null;break
case 'unstar':changeStar(v);render();return
case 'train':st.review=session(st.tab===2?mistakes():[...st.stars],st.tab===2?'错题重练':'收藏练习');st.review.i=v;break
case 'back':st.review=null;break
case 'jump':
if($('dialog').open)$('dialog').close()
s.i=v;s.summary=false;break
case 'star':{
changeStar(id)
const star=st.stars.includes(id),button=$('[data-go="star"]')
const label=star?'取消收藏':'收藏题目'
button.classList.toggle('saved',star)
button.setAttribute('aria-pressed',star)
button.setAttribute('aria-label',label)
button.title=label
button.querySelector('span').textContent=star?'已收藏':'收藏'
return}
case 'hint':{
const shown=s.hints[id]=!s.hints[id]
const button=$('[data-go="hint"]'),panel=$('#question-hint')
button.setAttribute('aria-expanded',shown)
button.querySelector('span').textContent=shown?'收起提示':'查看提示'
panel.hidden=!shown
if(shown)panel.scrollIntoView({block:'nearest',behavior:reducedMotion.matches?'instant':'smooth'})
save()
return}
case 'copy':navigator.clipboard.writeText(v==='solved'?solved(q):q.code).then(()=>toast('代码已复制')).catch(()=>toast('请选中代码手动复制'));return
case 'opt':if(id in s.done||!q.opts||Array.isArray(q.a))return;s.draft[id]=q.opts[v];save()
document.querySelectorAll('.opt').forEach((el,i)=>{el.classList.toggle('sel',i===v);el.setAttribute('aria-pressed',String(i===v))});if(live(s))updateExamProgress(s,s.i);return
case 'python-mode':
if(id in s.done||pythonMode(s,id)===(v==='python'))return
getPythonDraft(s,id).mode=v
render()
if(v==='python')$('#python-code').focus({preventScroll:true})
else $('[data-go="python-mode"][aria-pressed="true"]').focus({preventScroll:true})
return
case 'python-run':runPythonEditor(s,id,'run');return
case 'python-test':runPythonEditor(s,id,'test');return
case 'python-stop':pythonEngine.stop();return
case 'submit':
if(live(s)||id in s.done)return
if(!responseReady(s,id)){
toast(pythonMode(s,id)?'请先运行当前代码的测试':q.opts&&!Array.isArray(q.a)?'请先选择一个答案':'请先填写完整答案')
return}
grade(s,id);render()
$('.report').focus({preventScroll:true})
$('.report').scrollIntoView({block:'nearest',behavior:reducedMotion.matches?'instant':'smooth'})
return
case 'prev':
if(!s.i){toast('已经是第一题');return}s.i--;break
case 'next':
if(!live(s)&&!s.ended&&count(s)===s.ids.length){s.summary=true;break}
if(live(s)||s.ended){if(s.i<s.ids.length-1)s.i++;else if(s.ended)s.summary=true;else act('finish');}
else{let i=s.i;do{i=(i+1)%s.ids.length}while(s.ids[i] in s.done);s.i=i}
break
default:return
}
render(true)
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(!b)return
const v=b.dataset.val;act(b.dataset.go,/^\d+$/.test(v)?Number(v):v)})
document.addEventListener('input',e=>{
let el=e.target
if(updatePythonDraft(el))return
if(el.id!=='entry'&&el.dataset.part===undefined)return
const s=current(),id=s.ids[s.i]
if(id in s.done)return
if(el.id==='entry')s.draft[id]=el.value
else{if(!s.draft[id])s.draft[id]=[];s.draft[id][Number(el.dataset.part)]=el.value}
save()
if(live(s))updateExamProgress(s,s.i)
})
document.addEventListener('change',e=>{
  const field=e.target
  if(field.name==='paper'){
    st.paper=Number(field.value)
    save()
    return
  }
  if(field.name==='minutes'){
    st.minutes=Number(field.value)
    save()
    return
  }
  if(['topic','kind','source'].includes(field.id)){
    const top=Number($('#topic').value)
    const type=Number($('#kind').value)
    const source=Number($('#source').value)
    const ids=matchingQuestions(top,type,source)
    if(!ids.length){
      toast('该组合暂无题目，请调整筛选')
      render()
      return
    }
    replaceRound(make(top,type,source),top,type,source)
  }
})
document.addEventListener('scroll',e=>{
  if(e.target.id==='python-code')syncPythonLines(e.target)
},true)
document.addEventListener('keydown',e=>{
if(handlePythonKeys(e))return
if($('dialog').open||e.repeat||e.isComposing||e.altKey||!$('.question .heading'))return
if(e.target.matches('select,summary')||(e.target.matches('button:not(.opt)')&&e.key==='Enter'))return
const s=current(),id=s.ids[s.i],k=e.key.toLowerCase()
if(e.target.matches('textarea,input')&&(k!=='enter'||(e.target.matches('textarea')&&!e.metaKey&&!e.ctrlKey)))return
if((e.ctrlKey||e.metaKey)&&k!=='enter')return
if(k==='enter'){e.preventDefault();act(live(s)||id in s.done?'next':'submit')}
else if(k==='h'&&!live(s)&&!(id in s.done))act('hint')
else if(k==='s')act('star')
else if(/^[1-4a-d]$/.test(k))act('opt',isNaN(k)?'abcd'.indexOf(k):Number(k)-1)
})
render();checkTime();setInterval(checkTime,1000)
