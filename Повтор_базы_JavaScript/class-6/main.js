var arr = [5, true, "stroka", 5.7, 0, -100];
arr[3] = "word";
console.log(arr.length); // длину масива выводит

var matrix = [
    [4, 5, 8], ["stroka", 5.7], [0, -100]
];

matrix[1][0] = 90; // замена элемента
console.log(matrix);
