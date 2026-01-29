function info() { // функция
    console.log("Привет");
    console.log("!");
}

info()


function into(word) {
    console.log(word + "!");
}

function summa(a, b) {
    var res = a + b;
    console.log(res);
}

summa(5, 7)


function summing(arr) { // функция сложения чисел массива
    var sum = 0;

    for(var i = 0; i < arr.length; i++)
        sum += arr[i];

    console.log(sum);
}

var array = [6, 9, 1];
var array_2 = [6, 9, 1, 8];
var array_3 = [6, 9, 1, 90];

summing(array);
summing(array_2);
summing(array_3);


function summingg(arr) { // функция сложения чисел массива
    var sum = 0;

    for(var i = 0; i < arr.length; i++)
        sum += arr[i];

    return sum; // возрашает значение в функцию
}

var arrayy = [6, 9, 1];

var res = summingg(arrayy);
console.log("Результат: " + res)


// глобальные и локальные переменные
var num = 10;

function inform() {
    var num = 20;
    console.log(num);
}

inform();

console.log(num);
