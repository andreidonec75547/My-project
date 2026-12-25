//Дано число. Выведите количество цифр в этом числе.

const number = 638;
const str = number.toString();
const num = str.split('');

console.log(num.length);
