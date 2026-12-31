// Exhaustive 5-card frequency regression, plus 7-card cases in test-engine.js.
const E=require('./engine.js'),assert=require('node:assert/strict');
const d=E.DECK,counts=Array(9).fill(0);
for(let a=0;a<48;a++)for(let b=a+1;b<49;b++)for(let c=b+1;c<50;c++)for(let f=c+1;f<51;f++)for(let g=f+1;g<52;g++)counts[E.evaluate([d[a],d[b],d[c],d[f],d[g]]).key[0]]++;
assert.deepEqual(counts,[1302540,1098240,123552,54912,10200,5108,3744,624,40]);
console.log('PASS: all 2,598,960 five-card hands match canonical category frequencies.',counts);
