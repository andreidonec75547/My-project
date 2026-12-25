//Дана строка. Если в этой строке более одного символа, выведите в консоль предпоследний символ этой строки.

const str = 'Привет';
const lon = str.split('');

for (let i = 0; i < lon.length; i++) {
  if ((i = lon.length)) {
    const n = i - 1;
    console.log(lon[n]);
  }
}
