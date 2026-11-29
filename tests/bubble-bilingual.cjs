const assert=require('node:assert/strict'),fs=require('node:fs');
const s=fs.readFileSync(require('node:path').join(__dirname,'../index.js'),'utf8');
const a=s.indexOf('function bubbleBilingual('),b=s.indexOf('\nfunction ',a+10);
const f=new Function(s.slice(a,b)+';return bubbleBilingual')();
assert.deepEqual(f('나도 잘 지냈어♡（我也过得很好♡）'),{original:'나도 잘 지냈어♡',translation:'我也过得很好♡'});
assert.deepEqual(f('“어느 쪽?”（哪边？）他反问，“거?”（吗？）'),{original:'“어느 쪽?”他反问，“거?”',translation:'“哪边？”他反问，“吗？”'});
assert.equal(f('他笑了（很轻）。'),null);
assert.equal(f('他说了句 hello（你好）就走了。'),null);
console.log('Passed bubble bilingual whole-line and mixed narration');
