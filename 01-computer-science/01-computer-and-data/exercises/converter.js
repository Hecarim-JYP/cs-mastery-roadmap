// 직접 구현 과제: 2~16진법의 음이 아닌 정수 지원.
// parseInt(value, radix), toString(radix) 사용 금지.
const DIGITS = '0123456789ABCDEF';

function toDecimal(value, base) {
  // TODO: 기수 및 자릿수 검증, 누적 곱셈과 덧셈, 정밀도 검증.
  throw new Error('Not implemented');
}

function fromDecimal(value, base) {
  // TODO: 0 처리, 반복 나눗셈, 나머지 역순 배열.
  throw new Error('Not implemented');
}

function convertBase(value, fromBase, toBase) {
  // 변환 책임을 두 함수로 분리한다.
  return fromDecimal(toDecimal(value, fromBase), toBase);
}
module.exports = { toDecimal, fromDecimal, convertBase };
