const assert=require('node:assert/strict');const {RULES,calc,status,addMonths}=require('../app/src/main/assets/rules.js');
assert.equal(calc(RULES[0],'2026-12-01T14:30').getTime(),new Date('2026-12-02T14:30').getTime());
assert.equal(addMonths(new Date(2024,1,29),12).getDate(),28);
assert.equal(addMonths(new Date(2026,0,31),1).getDate(),28);
assert.equal(calc(RULES.find(x=>x[0]==='s1'),'2026-12-01T10:00'),null);
assert.equal(status({due:'2026-12-01T00:00'},new Date('2026-12-02T00:00')),'late');
assert.equal(status({done:true}),'done');console.log('6 deadline checks passed');
