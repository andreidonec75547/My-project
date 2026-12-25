//Даны два числа. Проверьте, что первые цифры этих чисел совпадают.

const number_1 = 610;
const number_2 = 638;

const str_1 = number_1.toString();
const num_1 = str_1.split('');
const str_2 = number_2.toString();
const num_2 = str_2.split('');

if (num_1[0] == num_2[0]) {
  console.log('Первые цифры ' + number_1 + ' и ' + number_2 + ' совпадают');
} else {
  console.log('Первые цифры ' + number_1 + ' и ' + number_2 + ' не совпадают');
}
