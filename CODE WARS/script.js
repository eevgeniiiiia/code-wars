//Добавить свойство к каждому объекту в массиве
/*const questions = [{
    question: "What's the currency of the USA?",
    choices: ["US dollar", "Ruble", "Horses", "Gold"],
    corAnswer: 0
}, {
    question: "Where was the American Declaration of Independence signed?",
    choices: ["Philadelphia", "At the bottom", "Frankie's Pub", "China"],
    corAnswer: 0
}];

for(let i = 0; i < questions.length; i++){
    questions[i].usersAnswer= null;
}
console.log(questions);*/

//Добавить свойство к объекту
/*Напишите функцию, которая добавляет имя в объект.
Должна быть возможность установить свойство на новое значение.
Если свойство уже существует на объекте, и должна быть выброшена ошибка.
function addProperty(obj, prop, value) {
    if(obj[prop] !== undefined) {
        throw new Error(`Свойство "${prop}" уже существует.`);
    } else {
        obj[prop] = value;
    }
}

const myObj = {name: "Sasha"};
addProperty(myObj, "color", "white");
console.log(myObj);*/

//Инвертировать значения
/*
function invert(array) {
    const result = [];
    for(let i = 0; i < array.length; i++) {
       result.push(-array[i]);
    } return result;
}
*/

//You only need one - Beginner
/*Вам будет дан массив a и значение x. Все, что вам нужно сделать, это проверить, содержит ли предоставленный массив значение.
 a может содержать числа или строки. x может быть любым из них.
 Возвращает true, если массив содержит значение, false, если нет.

function check(a, x) {
    for(let i = 0; i < a.length; i++) {
        if (a[i] === x) {
            return true;
        }
    }
        return false;
}*/

//Sentence Smash
/*Напишите функцию, которая принимает массив слов, разбивает их в предложение и возвращает это предложение.
 Вы можете игнорировать необходимость дезинфекции слов или добавления знаков препинания, но вы должны добавить пробелы между каждым словом. Будьте внимательны, не должно быть пробела в начале или конце предложения!

function smash (words) {
    let result = "";
   for(let i = 0; i < words.length; i++) {
       if(i < words.length-1) {
           result += words[i] + " ";
       } else {
           result += words[i];
       }
   }
   return result;
} */

//fakeBin
/*function fakeBin(x){
    let result = "";
    for(let i = 0; i < x.length; i++){
        const number = parseInt(x[i])
        if(number < 5){
            result += '0'
        } else {
            result += '1'
        }
    }
    return result
}

const inputString = "45385593107843568";
const outputString = fakeBin(inputString);
console.log(outputString);*/

//Считать по X
/*
function countBy(x, n) {
    let array = [];
    for (let i = 1; i <= n; i++) {
        array.push(x*i);
    }
    return array;
}

console.log(countBy(5,6));
console.log(countBy(1,10));*/

//points - games
/*function points(games) {
    let result = 0;

    for(let i = 0; i < games.length; i++){
        const matches = games[i].split(":")

        const x = parseInt(matches[0]);
        const y = parseInt(matches[1]);

        if(x > y) {
            result = result + 3
        } else if(x==y){
            result = result + 1;
        } else {

        }
    }

    return result
}*/

//monkeyCount
/*function monkeyCount(n) {
    let array = [];
    for(let i = 1; i <= n; i++) {
        array.push(i)
    }
 return array;
}

console.log(monkeyCount(5));*/

//Удаление Элементов
/*
function removeEveryOther(arr){
    let newArr = [];

    for(let i = 0; i < arr.length; i++){
        if(i % 2 === 0) {
            newArr.push(arr[i]);
        }
    }
    return newArr;
}

console.log(removeEveryOther(["A", "B", "C", "D"]));*/

//Filter out the geese
/*
function gooseFilter (birds) {
    let geese = ["African", "Roman Tufted", "Toulouse", "Pilgrim", "Steinbacher"];
    let newBirds = [];

    for(let i = 0; i < birds.length; i++) {
        const bird = birds[i];
        let isBird = false;

        for(let j = 0; j < geese.length; j++) {
            if(bird === geese[j]) {
                isBird = true;
                break;
            }
        }
        if(!isBird) {
            newBirds.push(bird)
        }
    }
    return newBirds;
}

const input = ["Mallard", "Hook Bill", "African", "Crested", "Pilgrim", "Toulouse", "Blue Swedish"];
const output = gooseFilter(input);
console.log(output); // ["Mallard", "Hook Bill", "Crested", "Blue Swedish"]*/

//Волк в овечьей шкуре
/*function warnTheSheep(queue) {
    const  wolfIndex = queue.indexOf('wolf');

    if(wolfIndex === queue.length - 1) {
        return "Pls go away and stop eating my sheep";
    } else {
        const numberSheepsBeforeWolf = queue.length - wolfIndex - 1;
        return `Oi! Sheep number ${numberSheepsBeforeWolf}! You are about to be eaten by a wolf!`
    }
}
console.log(warnTheSheep(['sheep', 'sheep', 'sheep', 'wolf', 'sheep']));*/

//Добавить длину
/*
function addLength(str) {
    let newStr = str.split(' ');
    let result = [];

    for(let i = 0; i < newStr.length; i++){
        const word = newStr[i];
        const lengthWord = word.length;
        result.push(`${word} ${lengthWord}`);
    }
    return result;
}
console.log(addLength("apple ban")); // ["apple 5", "ban 3"]*/

//Найдите разницу в возрасте между самыми старыми и самыми младшими членами семьи
/*
function differenceInAges(ages){

    let minAges = Math.min(...ages);
    let maxAges = Math.max(...ages);
    let agesBetween = maxAges - minAges;

    return [minAges, maxAges, agesBetween];

}

console.log(differenceInAges([1,2,3,4,5]));*/

//Колодец идей - Простая версия
/*
function well(x){
    let numberGood = 0;

    for(let i = 0; i < x.length; i++){
        if(x[i] === 'good') {
            numberGood+=1;
        }
    }
    if(numberGood > 0 && numberGood <= 2){
        return 'Publish!';
    } else if(numberGood >= 3){
        return 'I smell a series!';
    } else {
        return 'Fail!';
    }

}
console.log(well(['bad', 'bad', 'bad']));*/

//Remove duplicates from list
/*function distinct(a) {
    let newA = [];
    for(let i = 0; i < a.length; i++){
        if(!newA.includes(a[i])){
            newA.push(a[i]);
        }
    }
    return newA;
}
console.log(distinct([1,1])); //1
console.log(distinct([1,1,2]));//1,2*/

//Удалить первый и последний символ, часть вторая
/*
function array(string) {
    if(string.length <= 2){
        return null;
    } else {
        return string.slice(1,-1)
    }
}
console.log(array("1,2,3,4,5"));*/

//Фильтрация Списка
/*
function filter_list (l){
    return l.filter(element => typeof element === 'number');
}*/

/*Descending Order
Ваша задача состоит в том, чтобы сделать функцию, которая может принимать любое неотрициательные целочисленные числа в качестве аргумента и возвращать его с цифрами в порядке убывания. По сути, переставьте цифры, чтобы создать максимально возможное число.*/
/*
function descendingOrder(n){
    //преобразуем число в строку с помощью toString(), затем разбиваем строку на символы(как бы массив) split('')
    const result = n.toString().split('');
    //с помощью метода sort сортируем массив от большего к меньшему : Метод sort() сортирует элементы массива на месте (то есть изменяет исходный массив). По умолчанию он сортирует элементы как строки в лексикографическом порядке. Чтобы сортировать числа по убыванию, нужно передать функцию сравнения. Если b - a > 0 (то есть b > a) — возвращается положительное число, значит b должен идти раньше a.
    result.sort((a,b) => b-a);
    //создаем новую переменную для хранения отсортирванного иассива и соединяем обратно в строку
    const sortN = result.join('');
    //преобразуем строку назад в число parseInt
    //используется parseInt с вторым аргументом 10. Это означает, что число будет парситься как десятичное (обычное десятичное число).
    return parseInt(sortN,10);
}

console.log(descendingOrder(675));
console.log(descendingOrder(277946144942402678));

//function descendingOrder(n){
//   return parseInt(String(n).split('').sort().reverse().join(''))
// }*/

//Друг или враг?
/*
//Сделайте программу, которая фильтрует список строк и возвращает список только с именем вашего друга.
// Если имя имеет ровно 4 буквы, вы можете быть уверены, что оно должно быть вашим другом! В противном случае, вы можете быть уверены, что он не...
function friend(friends){
    let result = [];
    for(let i = 0; i < friends.length; i++){
        let newFriends = friends[i].split('')
        if(newFriends.length === 4){
            result.push(newFriends.join(''));
        }
    }
return result;
}
console.log(friend(["Peter", "Stephen", "Joe"]));

function friend(friends){
  return friends.filter(n => n.length === 4)
}*/

//Сортировка массива по длине строки
/*Напишите функцию, которая принимает массив строк в качестве аргумента и возвращает отсортированный массив, содержащий одинаковые строки, упорядоченный от самого короткого к самому длинному.

function sortByLength (array) {
   return array.sort((a,b) => a.length-b.length);
}
console.log(sortByLength(["Telescopes", "Glasses", "Eyes", "Monocles"]));
//let sortByLength = arr => arr.sort((a,b) => a.length - b.length);*/

//Количество гласных
/*function getCount(str) {
    let sum = 0;
    let splitStr = str.split('')
    for(let i = 0; i < splitStr.length; i++){
        if(splitStr[i] === 'a' || splitStr[i] === 'e' || splitStr[i] === 'i' || splitStr[i] === 'o' || splitStr[i] === 'u' ) {
            sum = sum + 1 ;
        }
    }
    return sum;
}
console.log(getCount('abbashyeu'));*/

//Получить среднего персонажа
/*
function getMiddle(s) {
    const mid = Math.floor(s.length / 2);

    for(let i = 0; i < s.length; i++ ){
        if(s.length % 2 === 0) {
            return s.substring(mid - 1, mid + 1);
        } else {
            return s.charAt(mid);
        }
    }

}*/

//Мугорка
//accum("abcd") -> "A-Bb-Ccc-Dddd"
/* 1
function accum(s) {
    let result = [];

    for(let i = 0; i < s.length; i++){
        const newS = s[i].toUpperCase() + s[i].toLowerCase().repeat(i);
        result.push(newS);
    }
    return result.join('-');

}
console.log(accum('abcd'));*/
/* 2
function accum(s) {
    const resultArray = [];

    for (let i = 0; i < s.length; i++) {
        // Создаем строку из заглавной буквы
        let part = s[i].toUpperCase();

        // Добавляем строчные буквы, повторяющиеся i раз
        for (let j = 0; j < i; j++) {
            part += s[i].toLowerCase();
        }

        resultArray.push(part);
    }

    return resultArray.join('-');
}*/

//Бывшие и Ох
/*
function XO(str) {
    const newStr = str.toLowerCase();
    let sumX = 0;
    let sumO = 0;

    for(let i = 0; i < newStr.length; i++){
        if(newStr[i] === 'o'){
            sumO++;
        } else if (newStr[i] === 'x'){
            sumX++;
        }
    }
    if(sumO === sumX) {
        return true;
    } else {
        return false;
    }
}
console.log(XO('xxxooss')); //false
console.log(XO('xoo')); //false
console.log(XO('xxoo'))//true*

//Самое Короткое Слово
/*
function findShort(s){
    let newS = s.split(' ');
    let minLength = newS[0].length;

    for(let i = 0; i < newS.length; i++){
        if(newS[i].length < minLength){
            minLength = newS[i].length;
        }

    }
return minLength;
}
console.log(findShort("hello my dear friend"));//2
console.log(findShort("i love you so much"));//1
*/

//Тролли с диской дойкой
/*
function disemvowel(str) {

    const letter = 'aeuoiAEUOI'
    let result = "";

    for(let i = 0; i < str.length; i++){
        if(!letter.includes(str[i]) ){
            result += str[i];
        }
    }
    return result;
}
console.log(disemvowel("Hello my friend"));*/

//Квадрат Каждой Цифры
//Добро пожаловать. В этой ката вас просят уровнить каждую цифру числа и соединить их. Например, если мы запустим 9119 через функцию, выйдет 811181, потому что 92 - это 81, а 12 - это 1. (81-1-1-81)
/*function squareDigits(num){
    let newNumString = '';
    const stringNum = String(num);
    for(let i = 0; i < stringNum.length; i++) {
        const digit = Number(stringNum[i]);
        newNumString += digit**2;
    }
    return Number(newNumString);
}
console.log(squareDigits(567));
console.log(squareDigits(9119));
console.log(squareDigits(10017));*/

//Маска Кредитной Карты
/*Обычно, когда вы что-то покупаете, вас спрашивают, правильный ли номер вашей кредитной карты, номер телефона или ответ на ваш самый секретный вопрос. Однако, поскольку кто-то может заглянуть через ваше плечо, вы не хотите, чтобы это отображалося на вашем экране. Вместо этого мы маскируем это.
    Ваша задача состоит в том, чтобы написать функцию maskify, которая меняет все, кроме последних четырех символов, на '#'.

function maskify(cc) {
    let result = '';
    let lengthCc = cc.length;
    for(let i = 0; i < lengthCc; i++){
        if(i < lengthCc - 4){
            result += '#';
        } else {
            result += cc[i];
        }
    }
    return result;
}
console.log(maskify('12347256')); */

//Jaden Casing Strings
/*
function jaden(str) {
    let newStr = str.split(' ');

    for(let i = 0; i < newStr.length; i++){
        if(newStr[i].length > 0){
            newStr[i] = newStr[i][0].toUpperCase() + newStr[i].slice(1);
        }
    }
    return newStr.join(' ')
}
console.log(jaden("jaden hello My FRiend"));*/

//Кто В Сети?
/*
let friends =[{
    username: 'David',
    status: 'online',
    lastActivity: 10
}, {
    username: 'Lucy',
    status: 'offline',
    lastActivity: 22
}, {
    username: 'Bob',
    status: 'online',
    lastActivity: 104
}]

const whosOnline = (friends) => {
    const friend = friends[i];

    for(let i = 0; i < friends.length; i++){
        if(friend.status === 'online' && friend.lastActivity <= 10){
            console.log(`online : ["${friend.username}"]`)
        } else if(friend.status === 'offline' && friend.lastActivity > 10) {
            console.log(`away : ["${friend.username}"]`)
        } else if(friend.status === 'away') {
            console.log(`offline : ["${friend.username}"]`)
        }
    }
}

console.log(friends)

*/

//Изограммы
/*function isIsogram(str){

    const lowerStr = str.toLowerCase();

    for(let i = 0; i < lowerStr.length; i++){

        const number = lowerStr[i];

        if(number >= 'a' && number <= 'z'){
            for(let j = 0; j < i; j++){
                if(lowerStr[j] === number){
                    return false
                }
            }
        }

    }
    return true
}*/
/*
console.log(isIsogram("Isogram")); // true
console.log(isIsogram("Isogramm")); //false*/

//Дополнительная ДНК
/*
function dnaStrand(dna){
   let result = '';
   for(let i = 0; i < dna.length; i++){
       if(dna[i] === 'A'){
           result = result + 'T';
       } else if(dna[i] === 'T'){
           result = result + 'A';
       } else if(dna[i] === 'C'){
           result = result + 'G';
       } else {
           result = result + 'C';
       }
   }
   return result;
}
console.log(dnaStrand('TTACA'));*/

//Сумма двух наименьших положительных целых чисел
/*
function sumTwoSmallestNumbers(numbers) {
   let min1 = Infinity;
   let min2 = Infinity;

   for(let i = 0; i < numbers.length; i++) {
       if(numbers[i] < min1){
           min2 = min1;
           min1 = numbers[i];
       } else if (numbers[i] < min2){
           min2 = numbers[i];
       }
   }
   return min1 + min2;
}
console.log(sumTwoSmallestNumbers([1,2,3,4,5]));*/


//Серия для начинающих #3 Сумма чисел
/*function getSum(a, b) {
   let minN = Math.min(a, b);
   let maxN = Math.max(a, b);
//суммы арифметической прогрессии:
       return ((maxN - minN + 1) * (maxN + minN))/2;
}
console.log(getSum(2, 2));
console.log(getSum(-1, 2));
console.log(getSum(1, 10));*/

//Строка заканчивается?
/*function solution(str, ending){
    if(ending === ''){return true}
    //Метод .slice(-ending.length) берёт последние len символов строки.
    const endStr = str.slice(-ending.length);
    return endStr === ending;
}
console.log(solution('abc', 'bc'))*/
/*
function solution(str, ending){
    return str.endsWith(ending);
}*/


//Сумма без наибольшего и наименьшего  ??
/*
function sumArray(array) {
    let minN = Math.min(...array)
    let maxN = Math.max(...array)

    let sum = 0;

    for(let i = 0; i < array.length; i++) {
        sum += array[i];
    }
    return sum - minN - maxN;
}
console.log(sumArray([1,1,2,3,4,5,10]));*/

//Grasshopper - Персонализированное сообщение
/*function greet (name, owner) {
    if(name === owner){
        return 'Hello boss'
    } else {
        return 'Hello guest'
    }
}
    //return name === owner ? 'Hello boss' : 'Hello guest';*/

//Удалить !
/*
function removeExclamationMarks(s) {
    // return s.split('!').join('');
    let result = ''
    for(let i = 0; i < s.length; i++) {
        if(s[i] !== '!') {
            result += s[i];
        }
    }
    return result;
}
console.log(removeExclamationMarks('Hello!World!'))*/


//Праздник многих зверей
/*
function feast(beast, dish) {
    if(beast[0] === dish[0] && beast[beast.length-1] === dish[dish.length-1]) {
        return true;
    } else {
        return false
    }
}
console.log(feast("great blue heron", "garlic naa")); //true*/

//Двойной Символ
/*function doubleChar(str) {
    let result = ''
    for(let i = 0; i < str.length; i++){
        result = result + str[i] + str[i];
    }
    return result;
}
console.log(doubleChar('Hello'))*/


//Полушу ли я бонус?
/*function bonusTime(salary, bonus) {
    if( bonus === true) {
        return `£${salary*10}`
    } else {
        return `£${salary}`
    }
}
console.log(bonusTime(10000, true))*/

//All Star Code Challenge #18
/*
function strCount(str, letter){
    let count = 0;
    for(let i = 0;i < str.length; i++){
        if(str[i] === letter){
            count++;
        }
    }
    return count;
}
console.log(strCount('Hello','l' ))*/

/*function getAge(inputString){
    let years = Math.floor(Math.random(1,9))
    return `${years} years old`
}
console.log(getAge())*/

//Remove the minimum
/*
function removeSmallest(numbers) {
    if (numbers.length === 0) return [];

    let minN = Math.min(...numbers)
    let result = []
    let removed = false;

    for(let i = 0; i < numbers.length; i++){
        if(numbers[i] === minN && !removed) {
            removed = true;
        } else {
            result.push(numbers[i]);
        }
    }
    return result;
}
console.log(removeSmallest([1, 2, 3, 1, 5])) // 2,3,1,5*/

//Find the divisors!
/*
function divisors(integer) {
   let isPrime = true;
   let result = [];

   for (let i = 2; i <= Math.sqrt(integer); i++) {
       if(integer % i === 0) {
           isPrime = false;
           result.push(i);
           const partner = integer / i;
           if (partner !== i && partner !== integer) {
               result.push(partner);
           }
       }
   }
   if(isPrime) {
       return `${integer} is prime`;
   } else {
       //сортируем делители по возрастанию
       return result.sort((a, b) => a - b);
   }
}*/

//Преобразовать массив строк в массив чисел
/*
function toNumberArray(stringarray){
    //function toNumberArray(stringarray){
    //return stringarray.map(Number);}
    let result = []
    for(let i =0; i < stringarray.length; i++ ){
        result.push(Number(stringarray[i]));
    }
    return result;
}
console.log(toNumberArray(["1","2","3"]));*/

//Separate basic types
/*
function separateTypes(input) {
    const result = {}

   let numbers = [];
   let strings= [];
   let booleans = [];
  /!*  const object = {
        number: [],
        string: [],
        boolean: [] }*!/

    for(let i = 0; i < input.length; i++){
        if(typeof input[i] === 'number'){
            numbers.push(input[i]);
        } else if(typeof input[i] === 'string'){
            strings.push(input[i]);
        } else if(typeof input[i] === 'boolean'){
            booleans.push(input[i]);
        }
    }

    if(numbers.length > 0){
        result.number = numbers;
    }
    if(strings.length > 0){
        result.string = strings;
    }
    if(booleans.length > 0){
        result.boolean = booleans;
    }

    return result;

}
console.log(separateTypes(['a', 1, 2, false, 'b']));*/


//Сортировать номера SORTING
//solution([1, 2, 10, 50, 5]); // should return [1,2,5,10,50]
/*
// solution(null); // should return []
function solution(nums){
    if(nums === null || nums === undefined){
        return [];
    }

    return nums.sort((a, b) => a - b);
}
console.log(solution(null));
console.log(solution([1,3,4,2,8,1]));
*/

/*
var capitals = function (word) {
    let result = []
    for(let i =0; i < word.length; i++){
        if(word[i] === word[i].toUpperCase()){
            result.push(i)
        }
    }
    return result
};

console.log(capitals('capitalS')); //7*/

/*
function smallEnough(a, limit){
    for(let i = 0; i < a.length; i++){
        if(a[i] > limit){
            return false;
        }
    }
    return true
}
console.log(smallEnough([66, 101],100)); //false*/


//                                               19.06
//Row Weights
/*
function rowWeights(array){
    let sum1 = 0;
    let sum2 = 0;

    for(let i = 0; i < array.length; i++){
        if(i % 2 === 0){
            sum1 += array[i];
        } else {
            sum2 += array[i];
        }
    }
    return [sum1,sum2];

}
console.log(rowWeights([1, 2, 3, 4, 5]));*/

//Form The Minimum
/*function minValue(values){

    let sortValues = values.sort((a, b) => a - b);

    let result = '';
    for(let i = 0; i < sortValues.length; i++){
        if(!result.includes(sortValues[i])){
            result += sortValues[i]
        }
    }
return Number(result);

}
console.log(minValue([1,2,3,1,5,2]));*/

//Flatten and sort an array
/*
"use strict";
//const flattenAndSort = (array) => array.flat().sort((a, b) => a-b);
function flattenAndSort(array) {
    // Разворачиваем двумерный массив в один
    const flattened = array.flat();
    return flattened.sort((a, b) => a - b);
}
console.log(flattenAndSort([[1,2,5,8], [2,8,3,1]]));*/

//Alternate capitalization
// For example, capitalize("abcdef") = ['AbCdEf', 'aBcDeF'].
/*
function capitalize(s){
    let string1 = '';
    let string2 = '';

    for(let i = 0; i < s.length; i++){
        if(i % 2 === 0){
            string1 += s[i].toUpperCase();
        } else {
            string1 += s[i].toLowerCase()
        }

        if(i % 2 === 0){
            string2 += s[i].toLowerCase();
        } else {
            string2 += s[i].toUpperCase()
        }

    }

    return [string1, string2];

};
console.log(capitalize("abcdef"))*/

//Love vs friendship
/*
function wordsToMarks(string){
    let sum = 0;

    for(let i = 0; i < string.length; i++){
    const lowerString = string.toLowerCase()
        let charString = lowerString.charCodeAt(i);
        const position = charString - 'a'.charCodeAt(0) + 1
        sum += position;
    }
    return sum;

}

// Примеры использования:
console.log(wordsToMarks("abc")); // 6
console.log(wordsToMarks("hello")); // 52

console.log(wordsToMarks('Love'));*/

//Coding Meetup #1 - Higher-Order Functions Series - Count the number of JavaScript developers coming from Europe
/*
function countDevelopers(list) {
    let sum = 0;
    for(let i =0; i < list.length; i++){
        if(list[i].continent === 'Europe' && list[i].language === 'JavaScript'){
            sum = sum + 1
        }
    }
    return sum
}
var list1 = [
    { firstName: 'Noah', lastName: 'M.', country: 'Switzerland', continent: 'Europe', age: 19, language: 'JavaScript' },
    { firstName: 'Maia', lastName: 'S.', country: 'Tahiti', continent: 'Oceania', age: 28, language: 'JavaScript' },
    { firstName: 'Shufen', lastName: 'L.', country: 'Taiwan', continent: 'Asia', age: 35, language: 'HTML' },
    { firstName: 'Sumayah', lastName: 'M.', country: 'Tajikistan', continent: 'Asia', age: 30, language: 'CSS' }
];
console.log(countDevelopers(list1)); // 1*/

//Coding Meetup #2 - Higher-Order Functions Series - Greet developers
/*
var list1 = [
    { firstName: 'Sofia', lastName: 'I.', country: 'Argentina', continent: 'Americas', age: 35, language: 'Java' },
    { firstName: 'Lukas', lastName: 'X.', country: 'Croatia', continent: 'Europe', age: 35, language: 'Python' },
    { firstName: 'Madison', lastName: 'U.', country: 'United States', continent: 'Americas', age: 32, language: 'Ruby' }
];
function greetDevelopers(list) {
    for(let i = 0 ; i < list.length; i++){
        list[i].greeting = `Hi ${list[i].firstName}, what do you like the most about ${list[i].language}?`;
    }
    return list;
}
console.log(greetDevelopers(list1))
*/

//Coding Meetup #3 - Higher-Order Functions Series - Is Ruby coming?
/*
var list1 = [
    { firstName: 'Emma', lastName: 'Z.', country: 'Netherlands', continent: 'Europe', age: 29, language: 'JS' },
    { firstName: 'Piotr', lastName: 'B.', country: 'Poland', continent: 'Europe', age: 128, language: 'Javascript' },
    { firstName: 'Jayden', lastName: 'P.', country: 'Jamaica', continent: 'Americas', age: 42, language: 'JavaScript' }
];
function isRubyComing(list) {
   for(let i = 0; i < list.length; i++){
       if(list[i].language === 'Ruby'){
           return true;
       }
   }
    return false;
}
console.log(isRubyComing(list1));*/

//Coding Meetup #4 - Higher-Order Functions Series - Find the first Python developer
/*var list1 = [
    { firstName: 'Mark', lastName: 'G.', country: 'Scotland', continent: 'Europe', age: 22, language: 'JavaScript' },
    { firstName: 'Victoria', lastName: 'T.', country: 'Puerto Rico', continent: 'Americas', age: 30, language: 'Python' },
    { firstName: 'Emma', lastName: 'B.', country: 'Norway', continent: 'Europe', age: 19, language: 'Clojure' }
];
function getFirstPython(list) {

    for(let i = 0; i < list.length; i++){

        if(list[i].language === 'Python'){
            return `${list[i].firstName}, ${list[i].country}`;
        }

    }
    return 'There will be no Python developers'

}
console.log(getFirstPython(list1));*/

//Coding Meetup #5 - Higher-Order Functions Series - Prepare the count of languages
/*
var list1 = [
    { firstName: 'Noah', lastName: 'M.', country: 'Switzerland', continent: 'Europe', age: 19, language: 'C' },
    { firstName: 'Anna', lastName: 'R.', country: 'Liechtenstein', continent: 'Europe', age: 52, language: 'JavaScript' },
    { firstName: 'Ramon', lastName: 'R.', country: 'Paraguay', continent: 'Americas', age: 29, language: 'Ruby' },
    { firstName: 'George', lastName: 'B.', country: 'England', continent: 'Europe', age: 81, language: 'C' },
];

function countLanguages(list) {
    const languageCount = {}; // Инициализируем пустой объект для хранения счетчиков

    for (let i = 0; i < list.length; i++) {
        const language = list[i].language; // Получаем язык текущего разработчика

        // Если язык уже есть в объекте, увеличиваем его счетчик
        if (languageCount[language]) {
            languageCount[language]++;
        } else {
            // Иначе инициализируем его значением 1
            languageCount[language] = 1;
        }
    }
    return languageCount; // Возвращаем объект с подсчетом языков
}
console.log(countLanguages(list1));*/

//Coding Meetup #6 - Higher-Order Functions Series - Can they code in the same language?
/*var list1 = [
    { firstName: 'Daniel', lastName: 'J.', country: 'Aruba', continent: 'Americas', age: 42, language: 'JavaScript' },
    { firstName: 'Kseniya', lastName: 'T.', country: 'Belarus', continent: 'Europe', age: 22, language: 'JavaScript' },
    { firstName: 'Hanna', lastName: 'L.', country: 'Hungary', continent: 'Europe', age: 65, language: 'Ja' },
];
function isSameLanguage(list) {
    const lang = list[0].language;

    for (let i = 0; i < list.length; i++) {
        if (list[i].language !== lang) {
            return false;
        }
    }
    return true;
}
console.log(isSameLanguage(list1)); //false*/

//Coding Meetup #7 - Higher-Order Functions Series - Find the most senior developer
/*var list1 = [
  { firstName: 'Gabriel', lastName: 'X.', country: 'Monaco', continent: 'Europe', age: 49, language: 'PHP' },
   { firstName: 'Odval', lastName: 'F.', country: 'Mongolia', continent: 'Asia', age: 38, language: 'Python' },
   { firstName: 'Emilija', lastName: 'S.', country: 'Lithuania', continent: 'Europe', age: 19, language: 'Python' },
   { firstName: 'Sou', lastName: 'B.', country: 'Japan', continent: 'Asia', age: 49, language: 'PHP' },
];
function findSenior(list) {
   let maxAge = -Infinity;

   // Первый проход: найти максимальный возраст
   for (let i = 0; i < list.length; i++) {
       if (list[i].age > maxAge) {
           maxAge = list[i].age;
       }
   }

   // Второй проход: выбрать всех с этим возрастом
   const result = [];
   for (let i = 0; i < list.length; i++) {
       if (list[i].age === maxAge) {
           result.push(list[i]);
       }
   }

   return result;
}
console.log(findSenior(list1));*/

//Find the vowels
/*
function vowelIndices(word){
    let result = [];
    const letters = ['a', 'e', 'i', 'o', 'u', 'y'];
    let newWord = word.toLowerCase();

    for(let i = 0; i < newWord.length; i++){
        if(letters.includes(newWord[i]) ){
            result.push(i + 1)
        }
    }
    return result;
}
console.log(vowelIndices("Lalal"))*/

//Leap Years
/*
function isLeapYear(year) {
    if(year % 4 === 0 && year % 100 !== 0 || year % 400 === 0 ){
        return true;
    } else {
        return false;
    }
}*/


//                                               20.06
//Simple Fun #176: Reverse Letter
/*
function reverseLetter(str) {
    let result = '';
    let letter = 'qwertyuiopasdfghjklzxcvbnmQWERTYUIOPASDFGHJKLZXCVBNM'

    for(let i = str.length - 1; i >= 0; i--) {
        if(letter.includes(str[i])) {
            result += str[i];
        }
    }
return result;
}
console.log(reverseLetter('457hel'));

//function reverseLetter(str) {
//     let reversedString = "";
//     for (let i = str.length - 1; i >= 0; i--) {
//         if (str[i].toLowerCase() === str[i].toUpperCase()) {
//             continue;
//         }
//         reversedString += str[i];
//     }
//     return reversedString;
// }*/

//Summing a number's digits
/*
function sumDigits(number) {
    //Берем абсолютное значение числа, чтобы игнорировать знак минус -  делает число положительным.
    const numberString = Math.abs(number).toString();
    let sum = 0;
    for(let i = 0; i < numberString.length; i++){
        sum += Number(numberString[i]);
    }
    return sum;
}
console.log(sumDigits(-120));*/

//Check the exam
/*
function checkExam(array1, array2) {
    let result = 0;

    for(let i = 0; i < array1.length; i++){
        if(array2[i] === ''){
            continue;
        } else if(array1[i] === array2[i]){
            result += 4;
        } else if(array1[i] !== array2[i]){
            result -= 1;
        }
    }
    return result < 0 ? 0 : result;
}
console.log(checkExam(["b", "c", "b", "a"], ["b",  "a", "a", "c"]));*/

//Remove duplicate words
/*
function removeDuplicateWords (s) {
    const splitS = s.split(' ')
    let result = [];

    for(let i = 0; i < splitS.length; i++){
        let isDuplicate = false;
        for (let j = 0; j < result.length; j++){
            if(splitS[i] === result[j]){
                isDuplicate = true;
                break;
            }
        }
        if(!isDuplicate){
            result.push(splitS[i]);
        }
    }
    return result.join(' ');
}
console.log(removeDuplicateWords('alpha beta beta gamma gamma gamma delta'))*/


//                                               21.06
//Greet Me
/*
var greet = function(name) {
    let result = ''

    for(let i = 0;i < name.length;i++){
        if(i === 0){
            result += name[i].toUpperCase()
        } else {
            result += name[i].toLowerCase()
        }
    }
 return `Hello ${result}!`
};
console.log(greet('JESS'));*/

//greetings with First Name AND Last Name
/*class Person{
    constructor(firstName, lastName){
        this.firstName = firstName;
        this.lastName = lastName;
    }
    greet(){
        return `Hello ${this.firstName} ${this.lastName}`;
    }
}
const person = new Person("Боб", "Смит");
console.log(person.greet()); // Выведет: Привет, Боб Смит!*/

//Reverse a Number
/*
function reverseNumber(n) {
    const sign = n < 0 ? -1 : 1; //сохраняем знак числа
    let stringN = String(Math.abs((n))); //берем абсолютное значение и превращаем в строку
    let result = '';

    for(let i = stringN.length - 1; i >= 0; i--) {
            result += stringN[i];
    }
    return Number(result) * sign;
}
console.log(reverseNumber(-123)); //-321*/

//Student's Final Grade
/*
function finalGrade (exam, projects) {
   if(exam > 90 || projects > 10) {
       return 100;
   } else if(exam > 75 && projects >= 5){
       return 90;
   } else if(exam > 50 && projects >= 2){
       return 75;
   } else {
       return 0
   }
}
console.log(finalGrade(55, 0));*/

//Grasshopper - Debug sayHello
/*function sayHello(name) {
    return `Hello, ${name}`
}*/

//Two to One
/*function longest(s1, s2) {
    let newString = s1 + s2;
    let result = []

    for(let i = 0; i < newString.length;i++){
        if(!result.includes(newString[i])){
            result.push(newString[i]);
        }
    }
    return result.sort().join('');
}
console.log(longest("afhjdk", 'gfhdsl'));*/

//Find the next perfect square!
/*
function findNextSquare(sq) {
    const root = Math.sqrt(sq); //вычисляем квадратный корень числа

    if(!Number.isInteger(root)) { //проверяем, является ли оно целым, если нет, то возвращаем -1
        return -1;
    }

    const nextRoot = root + 1; // увеличиваем корень на 1
    const nextSquare = nextRoot * nextRoot; // возводим его в квадрат, получая следующий совершенный квадрат.
    return nextSquare;
}
console.log(findNextSquare(81));*/

//Printer Errors
/*
function printerError(s) {
    let errorCount = 0;

    for(let i = 0; i < s.length; i++){
        if (!(s[i] >= 'a' && s[i] <= 'm')) {
            errorCount++;
        }
    }
    let slength = s.length;

    return `${errorCount}/${slength}`;
}
console.log(printerError("aaaaaaaaaaaaaaaabbbbbbbbbbbbbbbbbbmmmmmmmmmmmmmmmmmmmxyz"))*/


//                                               23.06
//Ones and Zeros
/*const binaryArrayToNumber = arr => {
    //Объединить все элементы массива в строку — например, с помощью метода join('')
    //Преобразовать строку из двоичного числа в десятичное — с помощью функции parseInt() с основанием 2.
    return parseInt(arr.join(''), 2);
};
console.log(binaryArrayToNumber([0,1,0,0]));*/

//Reverse words
/*function reverseWords(str) {
    // Разделяем строку на слова
    const words = str.split(' ');
    //создаем массив для хранения перевернутых слов
    const reversedWords = [];

    for (let i = 0; i < words.length; i++) {
        const word = words[i];
        let reversedWord = '';

        // Переворачиваем слово
        for (let j = word.length - 1; j >= 0; j--) {
            reversedWord += word[j];
        }
        // Добавляем перевернутое слово в массив
        reversedWords.push(reversedWord);
    }
    // Объединяем все слова обратно в строку
    return reversedWords.join(' ');
}

console.log(reverseWords('Hello my world')); // "olleH ym dlrow"*/

//What is between?
/*
function between(a, b) {
    let result = [];
    for(let i = a; i <= b; i++) {
        result.push(i)
    }
    return result;
}
console.log(between(1,6));*/

//Sum of positive
/*function positiveSum(arr) {
    let result = 0;

    for(let i = 0; i < arr.length; i++){
        if(arr[i] > 0){
            result += arr[i];
        }
    }
return result;
}
console.log(positiveSum([1,2,-5]));*/

//Reversed Strings
/*
function solution(str){
    let result = '';
    for(let i = str.length - 1; i >= 0; i--) {
        result += str[i];
    }
    return result;
}*/

//Square(n) Sum
/*
function squareSum(numbers){
    let sum = 0;
    for(let i = 0; i < numbers.length; i++){
        sum += numbers[i]*numbers[i];
    }
    return sum;
}
console.log(squareSum([1,2,3]));*/

//Abbreviate a Two Word Name
/*
function abbrevName(name){
    let splitStr = name.split(' ');
    let result = '';
    for(let i = 0; i < splitStr.length; i++){
        result += splitStr[i][0].toUpperCase(); // Можно сделать заглавными
        if (i < splitStr.length - 1) {
            result += '.'; // добавляем точку между инициалами
        }
    }
return result;
}
console.log(abbrevName("Sasha Stanovoy"))//S S*/

//Convert number to reversed array of digits
/*
function digitize(n) {
    let str = String(n);
    let result = [];
    for(let i = str.length - 1; i >= 0; i--){
        result.push(Number(str[i]));
    }
    return result;
}
console.log(digitize(4562));*/

//How good are you really?
/*function betterThanAverage(classPoints, yourPoints) {
    let number = 0;
    for(let i = 0; i < classPoints.length; i++) {
        number += classPoints[i];
    }
    let average = number / classPoints.length;
    return yourPoints > average;
}
console.log(betterThanAverage([2, 3], 1));*/


//                                               30.06
//Categorize New Member
/*
function openOrSenior(data){
    let result = [];

    for(let i = 0; i < data.length; i++){
        //Деструктуризация данных
        const [age, handicap] = data[i]; //возраст и рейтинг
            if(age >= 55 && handicap > 7){
                result.push('Senior')
            } else {
                result.push('Open')
            }
    }
 return result;
}
console.log(openOrSenior([[2,5], [56, 8]]));*/

//Count of positives / sum of negatives
/*
function countPositivesSumNegatives(input) {
    if (!input || input.length === 0) {
        return [];
    }

    let countPositiveNumber = 0;
    let sumNegativeNumber = 0;

    for(let i = 0; i < input.length; i++){
        if(input[i] > 0){
            countPositiveNumber++;
        } else if(input[i] < 0) {
            sumNegativeNumber += input[i]
        }
    }

    if(countPositiveNumber === 0 && sumNegativeNumber === 0){
        return [];
    }

    return [countPositiveNumber, sumNegativeNumber];

}
console.log(countPositivesSumNegatives([2, 4, 5,6 ,-10,-11,-1]))
console.log(countPositivesSumNegatives([]))*/

//Odd or Even?
/*
function oddOrEven(array) {
    if(array.length === 0){
        return 'even'
    }

    let sum = 0;
    for(let i = 0; i < array.length; i++){
        sum += array[i];
    }

    if(sum % 2 === 0){
        return 'even'
    } else {
        return 'odd'
    }
}
console.log(oddOrEven([3, 3]));*/

//Reversed sequence
/*const reverseSeq = n => {
    let result = []
    for(let i = n; i >= 1; i--) {
        result.push(i)
    }
    return result;
};*/

// Is he gonna survive?
/*
function hero(bullets, dragons){
    return bullets >= dragons * 2;
}
*/

//Convert a string to an array
/*
function stringToArray(string){
    let newString = string.split(' ')
    let result = []
    for(let i = 0; i < newString.length; i++){
        result.push(newString[i])
    }

    return result
    // return string.split(' ');
}*/

//Sum without highest and lowest number ???????????????????????????
/*
function sumArray(array) {
    if (!Array.isArray(array) || array.length <= 2) {
        return 0;
    }

    // Создаем копию массива для изменения
    const arr = [...array];

    // Находим минимальный и максимальный элементы
    const min = Math.min(...arr);
    const max = Math.max(...arr);

    // Удаляем по одному минимальному и максимальному элементу
    const minIndex = arr.indexOf(min);
    arr.splice(minIndex, 1);

    const maxIndex = arr.indexOf(max);
    arr.splice(maxIndex, 1);

    // Суммируем оставшиеся элементы
    return arr.reduce((sum, num) => sum + num, 0);
}*/

//Will there be enough space?
/*function enough(cap, on, wait) {
    const avalableSpace = cap - on;

    return wait <= avalableSpace ? 0 : wait -  avalableSpace;
}*/

//Is the string uppercase?
/*
String.prototype.isUpperCase = function() {
    //this — это текущая строка.
    //this.toString() — чтобы убедиться, что мы работаем со строкой (хотя в данном случае this уже строка).
    return this.toString() === this.toUpperCase();
}*/

//Cat years, Dog years
/*
var humanYearsCatYearsDogYears = function(humanYears) {
    let catYears = 0;
    let dogYears = 0;

    if(humanYears === 1) {
        catYears = 15;
        dogYears = 15;
    } else if(humanYears === 2) {
        catYears = 15 + 9;
        dogYears = 15 + 9;
    } else {
        // первый и второй год
        catYears = 15 + 9;
        dogYears = 15 + 9;
        // дополнительные годы после второго
        catYears += (humanYears - 2) * 4;
        dogYears += (humanYears - 2) * 5;
    }

    return [humanYears,catYears,dogYears];
}
console.log(humanYearsCatYearsDogYears(3))*/

//altERnaTIng cAsE <=> ALTerNAtiNG CaSe
/*
String.prototype.toAlternatingCase = function () {
    let result = '';
    for (let i = 0; i < this.length; i++) {
        const char = this[i];
        if (char >= 'a' && char <= 'z') {
            result += char.toUpperCase();
        } else if (char >= 'A' && char <= 'Z') {
            result += char.toLowerCase();
        } else {
            result += char; // остальные символы без изменений
        }
    }
    return result;
};
*/

//Sort and Star
/*
function twoSort(s) {
    s.sort(); //сортируем строку по алфавиту
    const firstLetter = s[0]; //берем 1 элемент после сортировки
    return firstLetter.split('').join('***')
}
console.log(twoSort(["itcoin", "btake", "aover", "the", "world", "maybe", "who", "knows", "perhaps"]));
*/

//Stringy Strings
/*
    function stringy(size) {
        let result = ''
        for(let i = 0; i < size; i++){
            result += (i % 2 === 0) ? '1' : '0';
        }
        return result
}
console.log(stringy(12))*/

//Sum a list but ignore any duplicates ????????????????????????????????????????????
/*function sumNoDuplicates(arr) {
    // Шаг 1: посчитаем сколько раз каждое число встречается
    let counts = {}; // создаем пустой объект

    for (let i = 0; i < arr.length; i++) {
        let num = arr[i];
        if (counts[num] === undefined) {
            counts[num] = 1; // если еще не было, ставим 1
        } else {
            counts[num] += 1; // если было, увеличиваем счетчик
        }
    }

    // Шаг 2: выберем только те числа, которые встречаются один раз
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        let num = arr[i];
        if (counts[num] === 1) {
            sum += num; // добавляем к сумме
        }
    }

    // Возвращаем сумму
    return sum;
}

// Проверка:
console.log(sumNoDuplicates([1,2,3,4,5])); // должно вывести 15
console.log(sumNoDuplicates([1,2,2,3,4,4])); // должно вывести 4 (только число 1 и число 3)
console.log(sumNoDuplicates([10,20,20,30,40])); // должно вывести 80 (10+30+40)*/

//Reversing Words in a String
/*
function reverse(string){
    let newString = string.split(' ')
    let result = []
    for(let i = newString.length - 1; i >= 0; i--){
        result.push(newString[i])
    }
    return result.join(' ')
}
console.log(reverse('I am an expert at this'))*/


//                                               01.07
//Don't give me five!
/*
function dontGiveMeFive(start, end) {
    let count = 0;
    for(let i = start; i <= end; i++) {
        if(!i.toString().includes('5')) {
          count++;
        }
    }
    return count;
}
console.log(dontGiveMeFive(1,9))*/

//                                               02.07
//Count Odd Numbers below n
/*
function oddCount(n){
    return Math.floor(n/2)
}*/


//                                               19.07
//Find the stray number
/*
function stray(numbers) {
  /!*  let result;
    for(let i = 0; i < numbers.length; i++){
        let count = 0;

        for(let j = 0; j < numbers.length; j++){
            if(numbers[j] === numbers[i]){
                count++;
            }
        }
        if(count === 1){
            result = numbers[i];
            break;
        }
    }
    return result;*!/

    for(let i = 0; i < numbers.length; i++){
        //предполагаем, что число уникально
        let isUnique = true;

        //проверяем текущее число с остальными
        for(let j = 0; j < numbers.length; j++){
            if(i !== j && numbers[i] === numbers[j]){
                isUnique = false;
                break;
            }
        }
        //если число уникально, то возвразаем его
        if(isUnique){
            return numbers[i];
        }
    }
}

console.log(stray([1,3,3,3]));
console.log(stray([3,3,1,3]));
console.log(stray([3,3,3,3,2]));*/

//Make a function that does arithmetic!
/*1 function arithmetic(a, b, operator){
    if(operator === 'add'){
        return a + b;
    } else if(operator === 'subtract'){
        return a - b;
    } else if(operator === 'multiply'){
        return a * b;
    } else if(operator === 'divide'){
        return a / b;
    }
}
console.log(arithmetic(2, 5, 'add'));*/
/*
2 const arithmetic = (a, b, operator) => ({
    'add' : a + b ,
    'subtract' : a - b ,
    'multiply' : a * b ,
    'divide' : a / b ,
}[operator]);*/
/* 3 function arithmetic(a, b, operator){
    switch(operator) {
        case 'add':
            return a + b;
        case 'subtract':
            return a - b;
        case 'multiply':
            return a * b;
        case 'divide':
            return a / b;
    }
}*/

//                                               30.07
//Sum a list but ignore any duplicates
/*
function sumNoDuplicates(numList) {
    const counts = {}; // объект для подсчета количества каждого элемента

    // Подсчет количества каждого элемента с помощью цикла for
    for (let i = 0; i < numList.length; i++) {
        const num = numList[i];
        if (counts[num] === undefined) {
            counts[num] = 1;
        } else {
            counts[num]++; //если число уже есть увеличиваеи его счетчик на 1
        }
    }
    //Для списка [3, 4, 3, 6] после этого шага:
    // counts = {'3': 2, '4': 1, '6': 1}

    // Суммируем только те элементы, которые встречаются один раз
    let result = 0;

    for (let i = 0; i < numList.length; i++) {
        const num = numList[i];
        if (counts[num] === 1) {
            result += num;
        }
    }
    return result;
}*/



