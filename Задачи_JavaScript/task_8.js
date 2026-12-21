//Дано число. Выведите в консоль первую цифру этого числа.

const number = 638;
const str = number.toString();
const num = str.split('');

console.log(num[0]);
