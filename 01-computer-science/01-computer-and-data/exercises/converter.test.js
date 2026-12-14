const test = require('node:test');
const assert = require('node:assert/strict');
const { convertBase } = require('./converter');

// 정상 변환과 경계값을 검증한다.
for (const [value, from, to, expected] of [['1010',2,10,'10'],['11111111',2,16,'FF'],['255',10,2,'11111111'],['FF',16,2,'11111111'],['1A3',16,10,'419'],['755',8,2,'111101101'],['0',10,16,'0'],['ff',16,10,'255']]) {
  test(`${value} (${from} → ${to})`, () => assert.equal(convertBase(value,from,to),expected));
}
// 허용되지 않는 자릿수 및 기수를 검증한다.
for (const [value, from, to] of [['102',2,10],['G1',16,10],['',10,2],['10',1,2],['-10',10,2],['3.14',10,2]]) {
  test(`invalid: ${value} / ${from}`, () => assert.throws(() => convertBase(value,from,to)));
}
