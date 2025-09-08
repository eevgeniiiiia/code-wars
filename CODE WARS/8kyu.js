//22.08.2025

//Quarter of the year
/*
const quarterOf = (month) => {
    if(month <= 3 && month > 0){
        return 1;
    } else if(month >= 4 && month <= 6) {
        return 2;
    } else if(month >= 7 && month <= 9) {
        return 3;
    } else {
        return 4;
    }
}
console.log(quarterOf(4));*/

//Grasshopper - Check for factor
/*
function checkForFactor (base, factor) {
    if(base % factor === 0) {
        return true;
    } else {
        return false;
    }
}
console.log(checkForFactor(9,2)); //false*/

//Twice as old
/*
function twiceAsOld(dadYearsOld, sonYearsOld) {
    if(sonYearsOld*2 > dadYearsOld) {
        return (dadYearsOld - (sonYearsOld * 2))*(-1)
    }
    return dadYearsOld - (sonYearsOld * 2);
}
//return Math.abs(dadYearsOld - 2 * sonYearsOld);
console.log(twiceAsOld(55,30)); //5*/

//Find the first non-consecutive number
/*
function firstNonConsecutive (arr) {
    for(let i = 1; i < arr.length; i++){
        if(arr[i] !== arr[i-1]+1){
           return arr[i]
        }
    }
    return null;
}
console.log(firstNonConsecutive([1,2,3,4,6,7]))*/

//Powers of 2
/*
function powersOfTwo(n){
    const result = [];
    for(let i = 0; i <= n; i++ ){
        result.push(2**i)
    }
    return result
}
// result.push(Math.pow(2, i)); //в степени
console.log(powersOfTwo(2))
*/

//Welcome!
/*
function greet(language) {
    const welcome = {
        "english": "Welcome",
        "czech": "Vitejte",
        "danish": "Velkomst",
        "dutch": "Welkom",
        "estonian": "Tere tulemast",
        "finnish": "Tervetuloa",
        "flemish": "Welgekomen",
        "french": "Bienvenue",
        "german": "Willkommen",
        "irish": "Failte",
        "italian": "Benvenuto",
        "latvian": "Gaidits",
        "lithuanian": "Laukiamas",
        "polish": "Witamy",
        "spanish": "Bienvenido",
        "swedish": "Valkommen",
        "welsh": "Croeso"
    };
    return welcome[language.toLowerCase()] || welcome["english"]; //Оператор || позволяет удобно задать значение по умолчанию
}
console.log(greet('english'))*/

//Difference of Volumes of Cuboids
/*
function findDifference(a, b) {
    let resultA = a[0] * a[1] * a[2]
    let resultB = b[0] * b[1] * b[2]

    //return Math.abs(resultA - resultB)
    //return Math.abs(a[0]*a[1]*a[2]-b[0]*b[1]*b[2]);
    if(resultA > resultB) {
        return resultA - resultB;
    } else {
       return resultB - resultA;
    }
}
console.log(findDifference([1,3,4], [1,1,1]))*/

//Grasshopper - Terminal game move function
/*
function move (position, roll) {
    return position + roll*2
}
console.log(move(3,6))*/

//Training JS #7: if..else and ternary operator
/*
function saleHotdogs(n){
    if(n < 5) {
        return n*100;
    } else if(n >= 5 && n <10) {
        return n*95
    } else if(n>= 10){
        return n*90
    }
}
console.log(saleHotdogs(9));*/

//To square(root) or not to square(root)
/*
function squareOrSquareRoot(array) {
    let result = [];
    for(let i = 0; i < array.length; i++){
        const sqrt = Math.sqrt(array[i]);
        if (Number.isInteger(sqrt)) { //Number.isInteger(sqrt) - проверить, является ли квадратный корень целым числом.
            result.push(sqrt);
        } else {
            result.push(array[i] * array[i]);
        }
    }
    return result;
}*/

//Find Multiples of a Number
/*
function findMultiples(integer, limit) {
   let result = [];
   for(let i = integer; i <= limit; i+= integer) {
       result.push(i);
   }
   return result;
}
console.log(findMultiples(3,50));*/

//Expressions Matter
/*function expressionMatter(a, b, c) {
    let firstCombination = a*(b+c);
    let secondCombination = a*b*c;
    let thirdCombination = a+b*c;
    let fourthCombination = (a+b)*c;
    let fivethCombination = a+b+c;

    return Math.max(
        firstCombination,
        secondCombination,
        thirdCombination,
        fourthCombination,
        fivethCombination);
}*/

//My head is at the wrong end!
/*
function fixTheMeerkat(arr) {
   let result = [];
   for(let i = arr.length - 1; i >= 0; i--) {
       result.push(arr[i]);
   }
   return result;
}
console.log(fixTheMeerkat(["tail", "body", "head"]))*/

//Short Long Short
/*
function solution(a, b){
    if(a.length > b.length){
        return b+a+b;
    } else {
        return a+b+a;
    }
}
console.log(solution('3', '5'));*/

//Lario and Muigi Pipe Problem          15
/*
function pipeFix(numbers){
    const maxNumber = Math.max(...numbers)
    const minNumber = Math.min(...numbers)
    const result = [];

    for(let i = minNumber; i <= maxNumber; i++){
        result.push(i)
    }
return result
}
console.log(pipeFix([1,3,5,6,22]))*/



//23.08.2025

//What's the real floor?
/*function getRealFloor(n) {
    if(n === 1 || n === 0){
        return 0;
    } else if(n > 1 && n <= 13){
        return n-1;
    } else if(n > 13) {
        return n-2;
    } else {
        return n;
    }

}
// return n > 13 ? n - 2 : n > 0 ? n - 1 : n;
console.log(getRealFloor(-2));*/

//Drink about
/*
function peopleWithAgeDrink(old) {
    if(old < 14){
        return "drink toddy"
    } else if (old >= 14 && old < 18) {
        return  "drink coke"
    } else if(old >= 18 && old < 21){
        return "drink beer";
    } else {
        return "drink whisky";
    }
}*/

//Get Nth Even Number
/*
function nthEven(n){
    return (n-1)*2;

}*/

//Exclusive "or" (xor) Logical Operator
/*
function xor(a, b) {
    if(a === true && b === false || a === false && b === true){
        return true;
    } else {
        return false;
    }
    //return a != b;
}*/

//Find the position!
/*
function position(letter){
    if(letter.length === 1 && letter >= 'a' && letter <= 'z'){
        const position = letter.charCodeAt(0) - 'a'.charCodeAt(0) + 1; //Используем метод charCodeAt(0) для получения ASCII-кода буквы.
        return `Position of alphabet: ${position}`;
    }
}
*/

//No zeros for heroes
/*
function noBoringZeros(n) {
    if(n === 0){
        return 0;
    }
    while(n % 10 === 0) { //убрать 0 в конце числа --- можно округлить до 10 ! Логично !
        n = Math.floor(n / 10);
    }
    return n;
}*/

//The Wide-Mouthed frog!
/*
function mouthSize(animal) {
    let lower = animal.toLowerCase();
    if(lower === 'alligator'){
        return 'small';
    } else {
        return 'wide';
    }
}*/

//get character from ASCII Value
/*function getChar(c){
    return String.fromCharCode(c);
}*/

//Exclamation marks series #1: Remove an exclamation mark from the end of string
/*
function remove (string) {
   if(string.endsWith('!')){
       return string.slice(0,-1)
   }
   return string
}
console.log(remove('!Hi')) //Hi!*/

//Exclamation marks series #11: Replace all vowel to exclamation mark in the sentence
/*
function replace(s) {
    let letters = "aeiouAEIOU"
    let mewString = s.split('')
    let result = [];
   for(let i = 0; i < mewString.length; i++) {
       if(letters.includes(mewString[i])){
           result.push("!")
       } else {
           result.push(mewString[i]);
       }
   }
    return result.join('');
}
console.log(replace('Hell'))*/

//Capitalization and Mutability
/*function capitalizeWord(word) {
    let str = word.split('')
    let result = []
    for(let i = 0; i < str.length; i++){
        if(i === 0){
            result.push(str[0].toUpperCase())
        } else {
            result.push(str[i])
        }
    }

    return result.join('');
}
//return word[0].toUpperCase() + word.slice(1);*/



//24.08.2025

//Plural
/*
function plural(n) {
    return n!== 1;
}
console.log(plural(1));*/

//Bin to Decimal
/*function binToDec(bin) {
    return parseInt(bin, 2)
}*/

//Triple Trouble
/*function tripleTrouble(one, two, three){
    let result = ''
    let max = Math.max(one.length ,two.length, three.length)

    for(let i = 0; i <= max; i++){
        if(i < one.length) result += one[i]
        if( i < two.length) result += two[i]
        if(i < three.length) result += three[i]
    }
    return result
}
console.log(tripleTrouble('hello', 'world', 'friend'))*/

//Hello, Name or World!
/*
function hello(name) {
    if (!name || name.trim() === '') {
        return "Hello, World!";
    }

    let newName = name.split('')
    let result = []
    for(let i = 0; i < newName.length; i++){
        if(i === 0){
            result.push(newName[i].toUpperCase())
        } else {
            result.push(newName[i].toLowerCase())
        }
    }
    return `Hello, ${result.join('')}!`;
}
console.log(hello('MARK'));*/



//25.08.2025

//Multiplication table for number
/*
function multiTable(number) {
    let result = '';
    for(let i = 1; i <= 10; i++){
        result += `${i} * ${number}  = ${i * number}`;
        if(i < 10){
            result += '\n'
        }
    }
    return result;
}
console.log(multiTable(7));*/

//Welcome to the City
/*
function sayHello( name, city, state ) {
    const fullName = name.join(' ')
    return `Hello, ${fullName}! Welcome to ${city}, ${state}!`
}*/

//Determine offspring sex based on genes XX and XY chromosomes
/*
function chromosomeCheck(sperm) {
    if(sperm.includes('XX')){
        return  "Congratulations! You're going to have a daughter."
    } else {
        return  "Congratulations! You're going to have a son."
    }
}
console.log(chromosomeCheck("XY"));*/

//Enumerable Magic #25 - Take the First N Elements
/*function take(arr, n) {
    let result  = []
    for(let i = 0; i <= n && i < arr.length; i++){
        if(i < n)
        result.push(arr[i])
    }
    return result
}
console.log(take([1,4,5,6,7,8,8,9], 4))
// return arr.slice(0, n);*/

//Gravity Flip
/*
const flip = (d, a) => {
    let result = [];

    if (d === 'L') {
        // Сортировка по убыванию
        result = a.sort((a, b) => b - a);
    } else if (d === 'R') {
        // Сортировка по возрастанию
        result = a.sort((a, b) => a - b);
    }

    return result;
};*/



//26.08.2025

//String cleaning
/*function stringClean(s){
    if(s === '! !'){
        return ''
    } else if(s === ' '){

    }


    let newS = s.split('')
    let result = []
   for(let i = 0; i < newS.length; i++){
       if(newS[i] !== "1" && newS[i] !== "2"
           && newS[i] !== "3" && newS[i] !== "4"
           && newS[i] !== "5" && newS[i] !== "6"
           && newS[i] !== "7" && newS[i] !== "8"
           && newS[i] !== "9" && newS[i] !== "0"){
           result.push(newS[i])
       }
   }
   return result.join('')
}
console.log(stringClean('Hello2 my dier34')) //Hello my dier*/
/*

function stringClean(s) {
    if (s === '! !') {
        return '! !';
    }
    if (s.trim() === '') {
        return '';
    }
    let result = [];
    for (let i = 0; i < s.length; i++) {
        if (s[i] < '0' || s[i] > '9') {
            result.push(s[i]);
        }
    }
    return result.join('');
}
console.log(stringClean('Ryu427 fgh78'));*/

//Multiple of index ?????????????????????????????????????????????????????????????
/*
function multipleOfIndex(array) {
    let result = []
    for(let i = 0; i < array.length; i++){
        if (array[i] % i === 0 && i!== 0){
            result.push(array[i])
        }
    }
    return result
}
console.log(multipleOfIndex([22, -6, 32, 82, 9, 25]))//[-6, 32, 25]*/

//