'use strict';
const E=window.LizardEngine,$=id=>document.getElementById(id);
const ICON={'Hero':'🦎','Maniac':'🌪️','Loose-passive':'🐟','Calling station':'🐠','Tight regular':'🧱','TAG regular':'🎯','Unknown':'👤'};
const SUIT={s:'♠',h:'♥',d:'♦',c:'♣'};
let pool=[...window.LIZARD_SCENARIOS],h=null,current=null,feedback=null,picked=null,stats={played:0,graded:0,points:0,mistakes:0},used=new Set();
try{let saved=JSON.parse(localStorage.getItem('lizard-v3-stats')||'null');if(saved&&Number.isInteger(saved.played)&&Number.isInteger(saved.graded))stats=saved}catch{}
const make=(tag,cls,text)=>{let e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e};
function card(c,cls=''){let el=make('span','card '+cls);if(c){el.append(make('span','rank',c[0]),make('span','suit '+c[1],SUIT[c[1]]));el.setAttribute('aria-label',c[0]+' of '+({s:'spades',h:'hearts',d:'diamonds',c:'clubs'}[c[1]]))}else el.setAttribute('aria-label',cls==='back'?'Hidden card':'Undealt card');return el}
function inlineCard(c){let el=make('span','inline-card');el.append(document.createTextNode(c[0]),make('span','suit '+c[1],SUIT[c[1]]));return el}
function persist(){try{localStorage.setItem('lizard-v3-stats',JSON.stringify(stats))}catch{}$('played').textContent=stats.played;$('score').textContent=stats.graded?Math.round(stats.points/(3*stats.graded)*100)+'%':'—';$('leaks').textContent=stats.mistakes;$('ungraded').textContent=(stats.played-stats.graded)+' ungraded alternate-branch decision(s).'}
function eligible(){const n=+$('size').value,f=$('filter').value,d=$('depth').value,st=$('start').value;return pool.filter(s=>(f==='all'||s.category===f)&&(d==='all'||s.depth===+d)&&(st==='all'||s.start===st)&&[s.hero,...Object.keys(s.villains),...s.prefix.map(x=>x[1]).filter(x=>!s.prefix.some(t=>t[1]===x&&t[2]==='fold')||Object.keys(s.villains).includes(x)||x===s.hero)].every(p=>E.POS[n].includes(p))&&(n!==2||s.short===true))}
function availability(){let arr=eligible();$('availability').textContent=arr.length+' matching scenario'+(arr.length===1?'':'s')+' · '+pool.length+' in library';return arr}
function newHand(first=false){let list=availability();if(!list.length){$('importstatus').textContent='No matching hands. Widen your filters or change table size.';return}let unseen=list.filter(s=>!used.has(s.id));if(!unseen.length){used.clear();unseen=list}let next=first?list.find(s=>s.id==='AK-VALUE')||list[0]:unseen[Math.floor(Math.random()*unseen.length)];current=next;used.add(next.id);try{h=E.start(next,+$('size').value,$('stakes').value.split(',').map(Number));feedback=null;picked=null;$('importstatus').textContent='';render()}catch(err){$('importstatus').textContent='Unable to deal: '+err.message}}
function replay(){if(!h)return;try{h=E.start(current,h.n,h.blinds);feedback=null;picked=null;render()}catch(err){$('importstatus').textContent=err.message}}
function render(){if(!h)return;let hero=h.p(h.hero),money=x=>h.money(x),n=h.n;
 $('game').textContent=money(h.blinds[0])+'/'+money(h.blinds[1])+' NLHE · '+n+'-handed · '+h.s.depth+' BB';
 $('title').textContent=h.s.title;$('pot').replaceChildren(make('span','',h.done?'FINAL POT':'TOTAL POT'),document.createTextNode(money(h.done?h.finalPot:h.pot)));
 $('street').textContent=h.done?(h.showdown?'Showdown':'Hand complete'):E.STREETS[h.street];
 $('board').replaceChildren(...Array.from({length:5},(_,i)=>h.board[i]?card(h.board[i]):card(null,'empty')));
 const seats=$('seats'),chips=$('chips');seats.replaceChildren();chips.replaceChildren();let hi=h.players.findIndex(p=>p.pos===h.hero);
 h.players.forEach((p,i)=>{let angle=Math.PI/2+(i-hi)*Math.PI*2/n;let x=50+40*Math.cos(angle),y=53+37*Math.sin(angle);
  const a=make('div','seat-anchor '+(p.folded?'folded':''));a.style.left=x+'%';a.style.top=y+'%';const b=make('button','seat'+(p.pos===h.hero?' hero':'')+(!h.done&&h.actor===p.pos?' active':''));
  b.type='button';b.setAttribute('aria-label',E.label(p.pos,n)+', '+money(p.stack)+(p.folded?', folded':'')+', '+p.type+' profile');b.onclick=()=>showProfile(p.pos);
  b.append(make('span','pos',E.label(p.pos,n)),make('span','stack',money(p.stack)),make('span','type',ICON[p.type]||'👤'));if(p.pos==='BTN')b.append(make('span','dealer','D'));
  if(p.pos===h.hero||!p.folded){let hole=make('div','hole');if(p.pos===h.hero||(h.showdown&&!p.folded))hole.append(...p.cards.map(c=>card(c)));else if(!h.done)hole.append(card(null,'back'),card(null,'back'));a.append(hole)}
  a.append(b);seats.append(a);
  if(p.bet>0&&!h.done){let cm=make('div','chip-mark');cm.style.left=(50+(x-50)*.66)+'%';cm.style.top=(53+(y-53)*.64)+'%';cm.append(make('span','chip'),make('b','',money(p.bet)));chips.append(cm)}
 });
 $('status').textContent=h.done?(h.showdown?'Showdown':'Hand complete'):feedback?'Action recorded':E.label(h.actor||h.hero,n)+' to act';
 $('details').textContent='Hero '+money(hero.stack)+' · '+h.live.length+' in hand';
 const history=$('history');history.replaceChildren();h.history.forEach(st=>{let p=make('p');p.append(make('span','street-name',st.street.toUpperCase()+': '));st.board.forEach((c,j)=>{if(j)p.append(' ');p.append(inlineCard(c))});if(st.board.length)p.append(' — ');p.append(st.actions.length?st.actions.join('. ')+'.':'No action yet.');history.append(p)});
 $('question').textContent=h.done?'Hand complete':feedback?'Coach feedback':'Your decision';
 $('price').textContent=h.done?'':(!feedback&&h.actor===h.hero&&h.toCall(h.hero)>0?money(Math.min(hero.stack,h.toCall(h.hero)))+' to call':'');
 $('choices').replaceChildren();
 if(!h.done&&!feedback)E.options(h).forEach(o=>{let b=make('button','',o.label);b.onclick=()=>answer(o);$('choices').append(b)});
 if(feedback&&!h.done&&picked){let b=make('button','selected',picked.label);b.disabled=true;$('choices').append(b)}
 const fb=$('feedback');fb.replaceChildren();fb.className='feedback hidden';
 if(feedback){fb.className='feedback '+(feedback.grade===0?'bad':feedback.grade==null?'neutral':'');fb.append(make('h4','',feedback.grade==null?'Alternate branch · not graded':['Mistake','Inferior','Good / acceptable','Best decision'][feedback.grade]),make('p','',feedback.why));if(feedback.note&&feedback.note!==feedback.why)fb.append(make('p','',feedback.note));fb.append(make('p','muted',feedback.math))}
 if(h.done){fb.className='feedback';fb.append(make('h4','result-line',h.result));if(h.showdown)for(let p of h.live){let rank=h.ranks[p.pos],line=make('p');line.append(document.createTextNode(E.label(p.pos,n)+': '+rank.name+' · '));rank.cards.forEach((c,i)=>{if(i)line.append(' ');line.append(inlineCard(c))});fb.append(line)}}
 $('continue').classList.toggle('hidden',!feedback&&!h.done);$('continue').textContent=h.done?'Deal next hand':'Continue hand';
}
function answer(o){if(feedback||h.done||h.actor!==h.hero)return;try{feedback=E.coach(h,o);picked=o;h.act(h.hero,o.kind,o.to);stats.played++;if(feedback.grade!==null){stats.graded++;stats.points+=feedback.grade;if(feedback.grade===0)stats.mistakes++}persist();render()}catch(err){feedback=null;picked=null;$('importstatus').textContent='Action error: '+err.message}}
function nextAction(){if(h.done){newHand();return}if(!feedback)return;try{feedback=null;picked=null;E.drive(h);render()}catch(err){$('importstatus').textContent='Hand stopped: '+err.message}}
function showProfile(pos){let p=h.p(pos),v=p.profile; $('profileTitle').textContent=E.label(pos,h.n)+' · '+p.type;$('profileType').textContent=(ICON[p.type]||'👤')+' '+h.money(p.stack)+' remaining'+(p.folded?' · Folded':'');$('profileRead').textContent=pos===h.hero?'Your seat. Hero cards are displayed above your stack.':v?.read||'No specific read assigned to this player.';
 let rc=$('rangeContent');rc.replaceChildren();let actions=h.history.flatMap(st=>st.actions.filter(t=>t.startsWith(E.label(pos,h.n)+' ')).map(t=>st.street+': '+t));if(actions.length)rc.append(make('h3','','Actions this hand'),make('p','',actions.join('. ')+'.'));
 if(v?.range){let included=E.expand(v.range),blocked=[...h.p(h.hero).cards,...h.board],counts=E.comboGrid(blocked),total=[...included].reduce((a,k)=>a+(counts[k]||0),0);let pre=h.history[0].actions.filter(t=>t.startsWith(E.label(pos,h.n)+' ')&&!t.includes('posts'));rc.append(make('h3','','Typical preflop range'),make('p','muted',pre.length?'Preflop line: '+pre.join('. ')+'.':'This seat has not taken a voluntary preflop action yet.'),make('div','range-text',v.range),make('p','muted',total+' available range combos after Hero + visible board removal. Each cell shows its available combos; highlighted cells belong to the assumed range. This is not a street-filtered posterior.'));
 let grid=make('div','range-grid');for(let k of E.matrix()){let cell=make('div','range-cell'+(included.has(k)?' hit':''));cell.append(make('span','',k),make('small','',String(counts[k]||0)));grid.append(cell)}rc.append(grid)}
 $('profile').showModal();
}
$('closeProfile').onclick=()=>$('profile').close();$('profile').addEventListener('click',e=>{if(e.target===$('profile'))$('profile').close()});
$('newTop').onclick=()=>newHand();$('next').onclick=()=>newHand();$('continue').onclick=nextAction;$('replay').onclick=replay;$('reset').onclick=()=>{stats={played:0,graded:0,points:0,mistakes:0};persist()};
for(let key of ['filter','size','stakes','depth','start'])$(key).onchange=()=>{availability();$('importstatus').textContent='Press Deal hand to apply the selected controls.'};
$('pack').onchange=async e=>{try{let file=e.target.files[0];if(!file)return;if(file.size>5000000)throw Error('Maximum pack size: 5 MB');let data=JSON.parse(await file.text());if(data.version!==3||!Array.isArray(data.scenarios))throw Error('V3 packs required. See scenario-pack-example.json.');let ids=new Set(pool.map(s=>s.id)),accepted=[],errors=[];for(let s of data.scenarios){try{E.validate(s);if(ids.has(s.id))throw Error('duplicate ID');ids.add(s.id);accepted.push(s)}catch(err){errors.push((s.id||'Unnamed')+': '+err.message)}}pool.push(...accepted);availability();$('importstatus').textContent='Imported '+accepted.length+' hand(s). '+(errors.length?'Rejected '+errors.length+': '+errors.slice(0,3).join('; '):'')}catch(err){$('importstatus').textContent='Import error: '+err.message}finally{e.target.value=''}};
persist();newHand(true);
