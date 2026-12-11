/* Задача 2
    Написать функцию, которая принемает параметр с строкой и удаляет все
повторяющиеся слова подряд, пример:
"Привет мир мир мир Привет Привет мир мир" => "Привет мир Привет мир"*/

function string(str) {
  const world = str.split(' ');

  let h = 0;

  while (h < world.length - 2) {
    for (let i = 0; i < world.length; i++) {
      if (world[i] == world[i++]) {
        world.splice(i++, 1);
      }
    }

    h++;
  }

  console.log(world.join(' '));
}

string('Привет мир мир мир Привет Привет мир мир');
