//Даны два слова. Проверьте, что первые буквы этих слов совпадают.

const con = 'world';
const can = 'wolf';

const leet = con.split('');
const laat = can.split('');

if (leet[0] == laat[0]) {
  console.log('Первые буквы слов ' + con + ' и ' + can + ' совподают');
} else {
  console.log('Первые буквы слов ' + con + ' и ' + can + ' не совподают');
}
