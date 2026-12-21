//Дано число. Выведите в консоль последнюю цифру этого числа.

const number = 638;
const str = number.toString();
const num = str.split('');

for (let i = 0; i < num.length; i++) {
  if ((i = num.length)) {
    const n = i - 1;
    console.log(num[n]);
  }
}
