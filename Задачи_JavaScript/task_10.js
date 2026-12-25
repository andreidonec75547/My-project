//Дано число. Выведите в консоль сумму первой и последней цифры этого числа.

const number = 638;
const str = number.toString();
const num = str.split('');

for (let i = 0; i < num.length; i++) {
  if ((i = num.length)) {
    const n = i - 1;
    const sum = Number(num[0]) + Number(num[n]);
    console.log(sum);
  }
}
