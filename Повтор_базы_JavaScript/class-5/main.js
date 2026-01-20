var number = 15;
var isHasHouse = true;

if (number == 5 && isHasHouse == true) { // использование оператора и '&&'
    console.log("Ok");
}

else if(number < 10) {
    console.log("Ok!");
}

else if(number == 7 || isHasHouse) { // использование оператора или '||', 
                                     // проверяем на булевое значение true боле краткаая форма, 
                                     // для false более краткая форма !isHasHouse
    console.log("7!");
}

else if(number >= 15) {
    console.log(">= 15!");
}

else {
    console.log("Else!");
}


var stroka = "word";

switch(stroka) { // удобно использовать когда переменную нужно проверить на множество значений и это будет не награмождённо, 
                 // можно проверять только на опрееделённое значение
    case "4": 
        console.log("Переменная со значением 4");
        break;

    case "45": 
        console.log("Переменная со значением 45");
        break;
    
    case "word": 
        console.log("Переменная со значением 'word'");
        break;

    default: // как else если все преведушие проверки не выполнелись то выходит эта
        console.log("Default");
}
