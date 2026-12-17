const order=[2,24,7,19,15,36,46,11,16,51,40,54,62,55,32,34,8,3,29,60,39,63,48,5,45,17,47,58,31,49,28,43,23,27,4,41,52,22,18,26,35,21,64,38,56,30,50,14,20,42,59,61,53,37,57,9,12,25,6,10,33,13,44,1]
const names='乾为天 坤为地 水雷屯 山水蒙 水天需 天水讼 地水师 水地比 风天小畜 天泽履 地天泰 天地否 天火同人 火天大有 地山谦 雷地豫 泽雷随 山风蛊 地泽临 风地观 火雷噬嗑 山火贲 山地剥 地雷复 天雷无妄 山天大畜 山雷颐 泽风大过 坎为水 离为火 泽山咸 雷风恒 天山遁 雷天大壮 火地晋 地火明夷 风火家人 火泽睽 水山蹇 雷水解 山泽损 风雷益 泽天夬 天风姤 泽地萃 地风升 泽水困 水风井 泽火革 火风鼎 震为雷 艮为山 风山渐 雷泽归妹 雷火丰 火山旅 巽为风 兑为泽 风水涣 水泽节 风泽中孚 雷山小过 水火既济 火水未济'.split(' ')
const meaning='天行不息，主动开局也要留出休整的余地 大地承载万物，先听清需求再配合 萌芽破土，开头的阻力需要耐心和帮手 山下出泉，带着具体疑问向有经验的人请教 云聚未雨，等待条件成熟时可先备好所需 彼此立场相左，先核实争议的事实 众人同行，需要明确的目标和分工 水依大地，选择能彼此信赖的伙伴 风聚云气，先积累小成果 脚下有险，先看清规则再迈步 上下相通，适合把彼此的资源连接起来 沟通受阻，先找出信息断在哪里 志同者同行，把共同目标说清楚 手中资源充足，想想怎样分配更长久 山藏地中，给不同意见留些空间 气氛高涨，趁热情还在做好准备 顺势而行，也要分清自己愿意追随什么 积弊待清，找到反复出错的源头 走近现场，亲自听听当事人的看法 登高远望，退一步看清全局 咬开阻隔，优先处理最关键的障碍 文饰增色，先确认内容经得起推敲 根基松动，先保护仍然可靠的部分 一阳初生，从曾经奏效的小事重新开始 保持本心，别让偶然的消息打乱判断 山蓄天力，先磨练本领再承担重任 留心滋养自己的东西，也留心出口的话 栋梁受压，及时卸下额外负担 水险相叠，把困难分段逐一处理 光明有所依附，先找到可靠的依据 两心相感，观察彼此是否都有回应 长久靠稳定的节奏，选择能坚持的做法 适时退让，为自己保留选择 力量充足时尤其要克制，勿强求 日出地上，让已有进展被看见 光藏地下，环境不利时保存实力 家中有序，从日常分工和承诺做起 观点相背，先找一处能合作的地方 前路难行，绕路或求助都值得考虑 绳结渐松，趁机解开积压的误会 做些减法，把精力还给重要的事 彼此增益，让帮助落到具体需要上 该决断时，把理由和界限说清楚 不期而遇，先了解来意再许诺 众人汇聚，需要一个共同的中心 地中生木，每次向上走一小步 泽中少水，先顾及有限的精力 井水长养，维护好能长久依靠的资源 旧法待改，先弄清改变的时机 鼎中烹煮，把已有条件重新组合 雷声骤起，先稳住心神再回应 两山相重，知道何时停下来 树木依山而长，按次序推进 关系中的位置有差异，先确认彼此期待 日中光盛，趁条件齐备时做好后续安排 身在异地，先熟悉环境再作长远打算 风入细处，用温和而持续的方式沟通 两泽相连，坦诚交流能让双方受益 风吹水散，重新聚拢分散的注意力 水有边界，给时间和投入设一个限度 内外相应，让行动兑现说过的话 小事可为，先把眼前细节做好 渡水已成，仍需检查收尾的疏漏 尚未渡完，最后一步也要确认条件'.split(' ')
function hex(a){return order[a.reduce((s,x,i)=>s+((x%2)<<i),0)]-1}


const $=s=>document.querySelector(s),main=$('main'),pos='初二三四五上',moving=x=>x===6||x===9,bar=x=>'<i class="line '+(x%2?'':'yin')+'"></i>'
const cats=['事业前程','财运求财','感情姻缘','学业考试','人际往来','出行迁移','合作共事','综合决策'],sub=['求职 · 升迁 · 转行','收入 · 储蓄 · 回款','相识 · 相处 · 复合','备考 · 进修 · 面试','亲友 · 同事 · 贵人','旅行 · 搬家 · 远行','团队 · 合伙 · 签约','取舍 · 时机 · 方向'],examples=['换到新岗位前，我该考虑什么？','如何安排这段时间的收支？','我们之间的误会该如何化解？','这次备考该把精力放在哪里？','怎样与这位朋友恢复联系？','这次搬家需要提前准备什么？','这项合作该如何开始？','面对两种选择，我该看重什么？']
let kind=-1,q='',rows=[],pending=null,on=false,ctx,busy=false
$('#help').onclick=()=>$('dialog').showModal()
function sound(){ $('#sound').innerHTML='<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 9H7L12 4V20L7 15H3Z'+(on?'M16 8Q20 12 16 16M19 5Q26 12 19 19':'M16 10L21 15M21 10L16 15')+'"/></svg>' }
sound();$('#sound').onclick=()=>{on=!on;sound()}
function coin(chars){return '<div class="money"><i></i>'+[...chars].map((c,i)=>'<u style="--x:'+([0,112,0,-112][i])+'%;--y:'+([-112,0,112,0][i])+'%">'+c+'</u>').join('')+'</div>'}
function home(){
kind=-1;q='';rows=[];pending=null;main.className=''
main.innerHTML='<article class="intro"><aside>周易 · 六爻起卦</aside><h1>心有所问<b>六掷成卦</b></h1><p>静心想一件事。三枚铜钱，六次落定，循爻观变。</p><div class="dial">'+[...'☰☱☲☳☴☵☶☷'].map((v,i)=>'<span style="--a:'+45*i+'deg">'+v+'</span>').join('')+'<label>字 · 阴</label>'+coin('元亨利贞')+'<label>背 · 阳</label></div><div class="steps">'+['择事','掷钱','观象'].map((s,i)=>'<div><b>'+'一二三'[i]+'</b>'+s+'<small>'+['静心想一件事','六次掷钱成卦','读卦辞与动爻'][i]+'</small></div>').join('')+'</div></article><section><aside>第一步 · 择事</aside><h2>所问何事？</h2><small>选择占问类别，再默念心中的问题。</small><div class="grid">'+cats.map((c,i)=>'<button><b>'+'业财缘学人行合断'[i]+'</b><div>'+c+'<small>'+sub[i]+'</small></div></button>').join('')+'</div><label>写下你的问题　<small>选填</small><textarea maxlength="80" placeholder="写下此刻最想问的一件事…"></textarea></label><div class="row"><small>一事一占，尽量具体</small><small id="count">0 / 80</small></div><button class="go" disabled>静心起卦　◇</button><small class="center">问题仅在本页使用，不会上传</small></section>'
let buttons=[...document.querySelectorAll('.grid button')]
buttons.forEach((el,i)=>el.onclick=()=>{kind=i;buttons.forEach((x,j)=>{x.className=i===j?'active':'';x.setAttribute('aria-pressed',i===j)});$('textarea').placeholder='例如，'+examples[i];$('.go').disabled=false})
$('textarea').oninput=e=>$('#count').textContent=e.target.value.length+' / 80'
$('.go').onclick=()=>{if(kind<0)return;q=$('textarea').value.trim();cast();scrollTo(0,0)}
scrollTo(0,0)
}
function records(){return Array.from({length:6},(_,i)=>{
let r=rows[i];return '<div class="row record '+(r&&moving(r.v)?'red':'')+'">'+pos[i]+'爻'+(r?'<span>'+r.c.map(x=>x===2?'字':'背').join(' · ')+'</span>'+bar(r.v)+['老阴','少阳','少阴','老阳'][r.v-6]+(moving(r.v)?' 动':'　'):'<small>待掷</small>')+'</div>'
}).reverse().join('')}
function cast(){
let n=rows.length,r=pending||rows.at(-1)
main.innerHTML='<article class="stage center"><aside>第二步 · 掷钱　'+pos[n]+'爻</aside><h2>三钱落定，一爻初成</h2><img src="shell.png" alt="龟甲"><div class="pair">'+(r?r.c:[0,0,0]).map(v=>'<div>'+coin(v===3?'✧　✧　':'乾宝隆通')+'<small>'+(v===3?'反面 · 背':v?'正面 · 字':'待掷')+'</small></div>').join('')+'</div><div id="note" aria-live="polite">'+(pending?['老阴 · 动','少阳 · 静','少阴 · 静','老阳 · 动'][r.v-6]:n?'已记入'+pos[n-1]+'爻，请继续掷钱':'默念心中所问，摇动龟甲。')+'</div><button class="go">'+(pending?n===5?'记入上爻，查看卦解':'记入'+pos[n]+'爻':'掷下三枚铜钱')+'</button><small>字为阴，背为阳　·　三字老阴，三背老阳</small></article><section><aside>卦象渐成</aside><div class="row"><h2>自下而上</h2><b>'+n+' / 6</b></div>'+records()+'<p id="ask"></p><button id="reset">重新起卦</button></section>'
$('#ask').textContent=cats[kind]+'　'+q
$('#reset').onclick=()=>{if(!busy&&confirm('清空当前摇卦记录，重新择事？'))home()}
$('.go').onclick=()=>{if(busy)return;if(pending){rows.push(pending);pending=null;if(rows.length===6)result();else cast();return}
busy=true;$('.go').disabled=true;$('.go').textContent='摇钱中…';$('img').className='shake';$('.pair').className='pair spin';$('#note').textContent='铜钱未定…'
try{ if(on&&window.AudioContext){ctx??=new AudioContext();ctx.resume();for(let j=0;j<8;j++){let a=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+j*.1;a.frequency.value=980+j%3*442;g.gain.setValueAtTime(.045,t);g.gain.exponentialRampToValueAtTime(.0001,t+.18);a.connect(g).connect(ctx.destination);a.start(t);a.stop(t+.2)}} }catch{}
setTimeout(()=>{let c=Array.from(crypto.getRandomValues(new Uint8Array(3)),x=>2+x%2);pending={c,v:c.reduce((a,b)=>a+b)};busy=false;cast()},950)}
}
const advice=['把目标岗位的要求与自己的经历逐项对照，选一处差距做一次尝试。','分别列出已到账和预计到账的款项，看看时间差会影响哪些安排。','先区分对方亲口说过的话和自己的推测，再选一个具体感受与对方交流。','用一套限时练习找出最常丢分的环节，下一轮只检验这一项。','回想上一次互动，想想双方各自在意什么，再决定怎样开口。','核对行程、住处与时间余量，为最容易变化的一环留个备选。','在投入更多之前，把分工、交付标准和退出条件写下来逐一确认。','给每个选择列出收益、代价与可逆性，先验证最不确定的一点。']
function result(){
let a=rows.map(r=>r.v),b=a.map(x=>moving(x)?15-x:x),i=hex(a),j=hex(b),A=data[i],B=data[j],indices=[0,1,2,3,4,5],m=indices.filter(k=>a[k]!=b[k]),n=m.length,s=indices.filter(k=>!m.includes(k))
let rule=['六爻皆静，读本卦卦辞','一爻动，读本卦动爻','两爻动，以上方动爻为主','三爻动，主看本卦，兼看变卦','四爻动，取变卦两静爻，以下方为主','五爻动，取变卦唯一静爻',i<2?'六爻皆动，取'+(i?'用六':'用九'):'六爻皆动，读变卦卦辞'][n]
let refs=n===0?[A.judgement]:n===3?[A.judgement,B.judgement]:n===6?[i<2?A.yong:B.judgement]:(n<3?m.slice().reverse():s).map(k=>(n<3?A:B).lines[k])
let diagram=(v,k,label)=>'<div><small>'+label+' · 第'+(k+1)+'卦</small><h3>'+names[k]+'</h3>'+v.map((x,l)=>'<div class="'+(m.includes(l)?'red':'')+'">'+bar(x)+'</div>').reverse().join('')+'</div>'
main.className='reading'
main.innerHTML='<article><aside>第三步 · 观象　第'+(i+1)+'卦</aside><h1>'+names[i]+'</h1><p id="ask"></p><div class="pair">'+diagram(a,i,'本卦')+(n?'◇'+diagram(b,j,'变卦'):'')+'</div><div class="paper"><small>卦辞 · 原文</small><h3>'+A.judgement+'</h3><p>象曰　'+A.image+'</p><b>卦意</b>　'+meaning[i]+'。</div><details><summary>回看六掷记录</summary>'+records()+'</details></article><section><aside>应你所问 · '+cats[kind]+'</aside><h2>'+meaning[i].split('，')[0]+'</h2><p>'+meaning[i]+'。'+advice[kind]+'</p><h3>动爻取断</h3><b>'+rule+'</b><p>'+refs.map((r,l)=>(l?'参读':'主读')+'　'+r).join('<br>')+'</p>'+(n?'<h3>变卦 · '+names[j]+'</h3><p>'+B.judgement+'</p><p>'+meaning[j]+'。</p>':'<p>本次没有动爻，卦象保持不变。</p>')+'<details><summary>本卦六爻原文</summary>'+A.lines.map((v,k)=>'<p class="'+(m.includes(k)?'red':'')+'">'+v+'</p>').join('')+'</details><button class="go" id="copy">复制卦解</button><button id="again" style="margin:auto">再起一卦</button></section>'
$('#ask').textContent=cats[kind]+'　'+q
$('#again').onclick=home
$('#copy').onclick=async()=>{let text=[cats[kind],q,names[i],A.judgement,A.image,meaning[i],advice[kind],rule,...refs,n?'变卦 '+names[j]+' '+B.judgement+' '+meaning[j]:'静卦',...rows.map((r,k)=>pos[k]+'爻 '+r.c.map(x=>x===2?'字':'背').join('')+' '+r.v)].join('\n');try{await navigator.clipboard.writeText(text);$('#copy').textContent='卦解已复制'}catch{prompt('请复制以下卦解',text)}}
scrollTo(0,0)
}
home()
