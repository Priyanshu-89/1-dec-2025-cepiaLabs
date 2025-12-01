// 1. ================= Number — Questions ============================

// Create a variable price of type number and assign any value.

let price:number=250
console.log(price)

//  Write TypeScript code to calculate the sum of two numbers.

let a:number=10
let b:number=20
let sum:number=a+b
console.log("Sum =", sum)

//  Create a number variable and check whether it is even or odd.

let num:number=15

if(num%2===0){
    console.log("Even")
}else{
    console.log("Odd")
}

// 2. ==================== String — Questions ==========================

//  Create a string variable username and print it in the console.


let username:string="Priyanshu"
console.log(username)

// Convert a string to uppercase ("hello" → "HELLO").

let word:string='hello'
console.log(word.toUpperCase())

// Using template literals, print a message:
// "Hello, my name is ___ and I am ___ years old."

let name1:string="Priyanshu"
let age1:number=22

console.log(`Hello, My name is ${name1} and I am ${age1} year old.`)

// ======================== 3. Boolean — Questions ===========================

// Create a boolean variable isLoggedIn, toggle its value, and print both values.

let isLoggedIn:boolean=true
console.log("Before Toggle:", isLoggedIn)

isLoggedIn=!isLoggedIn
console.log("After Toggle:", isLoggedIn)

// Given an age variable, check if the user is an adult (age >= 18).


let age:number=20

if(age>=18){
    console.log("Adult")
}else{
    console.log("Not Adult")
}

// Given a password string, check if it is strong (length > 8).

let password:string="123456#@qW"

if(password.length>8){
    console.log("Strong Password")
}else{
    console.log("Weak Password")
}

// ======================== 4. Object — Questions ==========================

// Create a user object with fields: name, age, isActive.

let user={
    name:"Priyanshu",
    age:22,
    isActive:true
}

console.log(user)

// Create a product object and print the product’s price.

let product={
    title:"Mobile",
    price:12000
}
console.log("Product Price: ", product.price)

// Add a new field (e.g., email) to an existing object.

let student:{name:string; age:number; email?:string}={
    name:"Maria",
    age:21
};
student.email="maria@gmail.com"
console.log(student)

// ============================= 5. Function — Questions =============================

// Create a function that takes two numbers and returns their sum.


function addNumbers(x:number, y:number):number{
    return x+y
}

console.log(addNumbers(5,10))

// Create a function that returns a person’s full name.

function getFullName(first:string, last:string):string{
    return first + " " +last;
}

console.log(getFullName("Priyanshu", "Kumari"))

// Create a function that finds the largest number in an array.


function getLargest(arr:number[]):number{
    return Math.max(...arr)
}
console.log(getLargest([10, 50, 20, 80, 40]))

// ===================== 6. Array — Questions ===========================

// Create an array of strings: ["Apple", "Banana", "Mango"] and print each item.

let fruits:string[]=["Apple", "Banana", "Mango"]

fruits.forEach(fruit =>console.log(fruit))

// Add a new fruit to the array and print the updated array.

fruits.push("Orange")
console.log(fruits)

// Create an array of numbers and find the maximum number.

let numbers:number[]=[10, 45, 67,22,89]

let maxNum=Math.max(...numbers)
console.log("Max= ", maxNum)