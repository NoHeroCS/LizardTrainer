/* DOM contract smoke test (not a browser screenshot test). */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
class El{
 constructor(tag='div'){this.tagName=tag;this.className='';this.children=[];this._text='';this.style={};this.value='';this.attrs={};this.classList={toggle:(name,force)=>{let a=new Set(this.className.split(/\s+/).filter(Boolean)),on=force??!a.has(name);on?a.add(name):a.delete(name);this.className=[...a].join(' ')}}}
 set textContent(v){this._text=String(v);this.children=[]}
 get textContent(){return this._text+this.children.map(x=>typeof x==='string'?x:x.textContent).join('')}
 append(...nodes){this.children.push(...nodes)}
 replaceChildren(...nodes){this._text='';this.children=nodes}
 setAttribute(k,v){this.attrs[k]=v}
 addEventListener(){}
 showModal(){this.open=true}close(){this.open=false}
}
let ids={};for(let m of fs.readFileSync(__dirname+'/index.html','utf8').matchAll(/id="([^"]+)"/g))ids[m[1]]=new El();
Object.assign(ids.size,{value:'9'});ids.stakes.value='1,2';ids.filter.value=ids.depth.value=ids.start.value='all';
let context={console,document:{getElementById:k=>ids[k],createElement:t=>new El(t),createTextNode:t=>String(t)},localStorage:{getItem:()=>null,setItem:()=>{}},window:{}};vm.createContext(context);
for(let f of ['engine.js','scenarios.js','app.js'])vm.runInContext(fs.readFileSync(__dirname+'/'+f,'utf8'),context,{filename:f});
const choose=t=>{let button=ids.choices.children.find(x=>x.textContent===t);assert(button,'Missing '+t+'; got '+ids.choices.textContent);button.onclick()};
assert.equal(ids.seats.children.length,9);assert.equal(ids.board.children.filter(c=>!c.className.includes('empty')).length,3);
choose('Bet $10 (40%)');assert(ids.feedback.textContent.includes('Best decision'));assert.equal(ids.board.children.filter(c=>!c.className.includes('empty')).length,3);
ids.continue.onclick();assert.equal(ids.board.children.filter(c=>!c.className.includes('empty')).length,4);assert(ids.history.textContent.includes('BB calls $10'));
choose('Bet $30 (67%)');ids.continue.onclick();assert.equal(ids.board.children.filter(c=>!c.className.includes('empty')).length,5);
choose('Bet $65 (62%)');ids.continue.onclick();assert(ids.feedback.textContent.includes('BTN wins'));assert(ids.feedback.textContent.includes('One pair'));
let bb=ids.seats.children.find(a=>a.children.at(-1).attrs['aria-label'].startsWith('BB,'));bb.children.at(-1).onclick();assert(ids.profile.open);assert.equal(ids.rangeContent.children.at(-1).children.length,169);
ids.closeProfile.onclick();ids.size.value='2';ids.next.onclick();assert.equal(ids.seats.children.length,2);
assert.equal(ids.played.textContent,'3');assert.equal(ids.score.textContent,'100%');
console.log('PASS: app DOM wiring (deal, choices, feedback, flop/turn/river, showdown, cumulative recap, seat range, heads-up filter, stats).');
