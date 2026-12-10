/* Задача 1
    Написать функцию, которая принимает параметр с строкой и
преобразовывает эту строку в следующий вид, пример:
"Привет мир" => "прИвЕт мИр" */

function info(world) {
  const lest = world.split('');
  for (let i = 0; i < lest.length; i++) {
    if (lest[i] == 'а') {
      lest[i] = 'А';
    } else if (lest[i] == 'е') {
      lest[i] = 'Е';
    } else if (lest[i] == 'ё') {
      lest[i] = 'Ё';
    } else if (lest[i] == 'и') {
      lest[i] = 'И';
    } else if (lest[i] == 'о') {
      lest[i] = 'О';
    } else if (lest[i] == 'у') {
      lest[i] = 'У';
    } else if (lest[i] == 'ы') {
      lest[i] = 'Ы';
    } else if (lest[i] == 'э') {
      lest[i] = 'Э';
    } else if (lest[i] == 'ю') {
      lest[i] = 'Ю';
    } else if (lest[i] == 'я') {
      lest[i] = 'Я';
    }
  }
  console.log(lest.join(''));
}

info('Привет мир!');
