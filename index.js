// 1. Convert the string "123" to a number and add 7. (0.5 Grade)
//• Output Example: 130

let X ="123";
let Y = Number(X);
let result = Y + 7;
console.log(result);

//2. Check if the given variable is falsy and return "Invalid" if it is. (0.5 Grade)
//• Input Example: 0
//• Output Example: "Invalid"

let H = 0;
if (H === 0){
    console.log("Invalid");
}
else{
    console.log("valid");
}


//3. Use for loop to print all numbers between 1 and 10, skipping even numbers using continue (0.5 Grade)
//• Output Example:1, 3, 5, 7, 9

for (let i=1 ; i<=10;i++){
    if(i % 2 == 0){
        continue;
    }
    console.log(i);
}


//4. Create an array of numbers and return only the even numbers using filter method. (0.5 Grade)
//• Input Example: [1, 2, 3, 4, 5]
//• Output Example: [2,4]
let arr =[1,2,3,4,5];
let even =arr.filter(function(num){
    return num % 2 == 0;
}
);
console.log(even);


//5. Use the spread operator to merge two arrays, then return the merged array. (0.5 Grade)
//• Input Example: [1, 2, 3], [4, 5, 6]
//• Output Example: [1, 2, 3, 4, 5, 6]

let arr1 = [1,2,3];
let arr2 = [4,5,6];
let result1 = [...arr1,...arr2];
console.log(result1);


//6. Use a switch statement to return the day of the week given a number (1 = Sunday ...., 7 = Saturday). (0.5 Grade)
//• Input Example: 2
//• Output Example: “Monday”

let day = 2;
switch (day) {
    case 1:
        console.log("sunday");
        break;

    case 2:
        console.log("monday");
        break;

    case 3:
        console.log("tuesday");
        break;

    case 4:
        console.log("wednesday");
        break;

    case 5:
        console.log("thursday");
        break;

    case 6:
        console.log("friday");
        break;

    case 7:
        console.log("saturday");
        break;

    default:
        console.log("Invalid Day");
        break;
}


//7. Create an array of strings and return their lengths using map method (0.5 Grade)
//• Input: ["a", "ab", "abc"]
//• Output Example: [1, 2, 3]

let words = ["a","ab","abc"];
let lengths = words.map(function(word){
    return word.length;
})
console.log(lengths);


//8. Write a function that checks if a number is divisible by 3 and 5. (0.5 Grade)
//• Input Example: 15
//• Output Example: “Divisible by both”

function CheckNumber(num){
    if(num % 3 == 0 && num % 5 == 0){
        console.log('Divisible by both');
    }
}
CheckNumber(15);


//9. Write a function using arrow syntax to return the square of a number (0.5 Grade)
//• Input Example: 5
//• Output Example: 25

let square = (num) =>{
    return num * num ;
};
console.log(square(5));


//10.Write a function that destructures an object to extract values and returns a formatted string. (0.5 Grade)
//• Input Example: const person = {name: 'John', age: 25}
//• Output Example: 'John is 25 years old'

const person={
    name:"John",
    age:25,
};
function getPerson({name,age}){
    return name + "is" + age + "years old";
}
console.log(getPerson(person));


//11.Write a function that accepts multiple parameters (two or more) and returns their sum. (0.5 Grade)
//• Input Example: 1, 2, 3, 4, 5
//• Output Example: 15

function sum(a,b,c,d,e){
    return a + b + c + d + e ; 
}
console.log(sum(1,2,3,4,5));


//12. Write a function that returns a promise which resolves after 3 seconds with a 'Success' message. (0.5 Grade)
//• Output Example: “Success”

function mypromise(){
    return new Promise(function(resolve){
        setTimeout(function(){
            resolve("Success");
        },
        3000);
    });
}
mypromise().then(function(result){
    console.log(result);
})


//13. Write a function to find the largest number in an array. (0.5 Grade)
//• Input Example: [1, 3, 7, 2, 4]
//• Output Example: 7

function largestNumber(arr){
    return Math.max (...arr);
}
console.log(largestNumber([1,2,,7,2,4]));


//14. Write a function that takes an object and returns an array containing only its keys. (0.5 Grade)
//• Input Example: name: "John", age: 30}
//• Output Example: ["name", "age"]

let person1={
    name:"John",
    age:30,
};
function getKeys(object){
    return Object.keys(object);
}
console.log(getKeys(person1));


//15. Write a function that splits a string into an array of words based on spaces. (0.5 Grade)
//• Input: "The quick brown fox"
//• Output: ["The", "quick", "brown", "fox"]

function splitWords(text){
    return text.split("");
}
console.log(splitWords("The quick brown fox"));



