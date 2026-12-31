const assert=require('node:assert/strict');global.window={};require('./scenarios.js');const E=require('./engine.js');const cases=window.LIZARD_SCENARIOS;
const rank=(s)=>E.evaluate(s.split(' ')).key;
assert.deepEqual(rank('Th 7h 6c 9h 8h'),[4,10]);
assert.equal(rank('Th 7h 6c Js 8s')[0],0);
assert.deepEqual(rank('9s 8d 7c 6s 5s'),[4,9]);
assert.deepEqual(rank('9s 8s 6d Ts 7c'),[4,10]);
assert.deepEqual(rank('9s 8s 6d 7s 5c'),[4,9]);
assert.deepEqual(rank('9s 8s 6d 2h Ad As Ks'),[1,14,13,9,8]);
assert.deepEqual(rank('9s 8s 6d 2h Ad 8c 8d'),[3,8,14,9]);
assert.deepEqual(rank('As 2c 3d 4h 5s'),[4,5]);
assert.deepEqual(rank('As Ks Qs Js Ts'),[8,14]);
assert.deepEqual(rank('As Ah Ad Ac 3d 2d 4d'),[7,14,4]);
assert.deepEqual(rank('As Ah Ad Kc Kd 2d 4d'),[6,14,13]);
assert.deepEqual(rank('As 9s 7s 4s 2s Kd Qh'),[5,14,9,7,4,2]);
const grid=E.comboGrid(['As','Kd','9s','8d','7c']);assert.equal(Object.values(grid).reduce((a,b)=>a+b,0),1081);assert.equal(grid.AA,3);assert.equal(grid.AKs,2);assert.equal(grid.AKo,7);
let tested=0,showdowns=0,allins=0;
function random(seed){seed=(seed*1664525+1013904223)>>>0;return seed}
function run(s,n,blinds,seed,mode){let h=E.start(s,n,blinds);for(let i=0;i<30&&!h.done;i++){let opts=E.options(h);assert(opts.length);let o;if(mode==='best'){o=opts.find(o=>E.coach(h,o).grade===3)||opts.find(o=>o.kind==='call'||o.kind==='check')||opts[0]}else if(mode==='allin')o=opts.at(-1);else {seed=random(seed);o=opts[seed%opts.length]}let pre=h.pot;E.coach(h,o);h.act(h.hero,o.kind,o.to);assert(h.pot>=pre);if(o.label.startsWith('All-in'))allins++;E.drive(h);h.assertState()}assert(h.done,'hand did not end '+s.id);assert.equal(h.players.reduce((a,p)=>a+p.stack,0),h.initialTotal);if(h.showdown)showdowns++;tested++}
for(let s of cases){E.validate(s);for(let b of [[1,2],[1,3],[2,5],[5,10]]){for(let mode of ['best','allin'])run(s,9,b,1,mode);for(let i=1;i<=100;i++)run(s,9,b,i,'random')}if(s.short)for(let n=2;n<=8;n++)for(let i=1;i<30;i++)run(s,n,[1,2],i,'random')}
let h=E.start(cases.find(s=>s.id==='SET-MW'),9,[1,2]);assert.equal(h.pot,89);h.act(h.hero,'raise',125);assert.equal(h.pot,214);E.drive(h);assert.equal(h.street,2);assert.equal(h.pot,314);h.act(h.hero,'bet',163);E.drive(h);assert.equal(h.showdown,true);assert.equal(h.ranks.BTN.name,'Three of a kind');assert.equal(h.ranks.UTG.name,'One pair');assert(h.awards.BTN>0);
console.log('PASS:',tested,'simulated paths;',showdowns,'showdowns;',allins,'Hero all-ins; evaluator and combo regression tests passed.');
