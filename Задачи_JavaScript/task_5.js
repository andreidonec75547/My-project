//Дана строка. Выведите в консоль последний символ строки.

const con = 'world';

for (let i = 0; i <= con.length; i++) {
  const leet = con.split('');
  if (i == leet.length) {
    const n = i - 1;
    console.log(leet[n]);
  }
}
