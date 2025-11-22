console.log("Hello, World!");
// window.alert("Welcome to JavaScript!");
document.getElementById("myh1").textContent = "JavaScript is awesome!";
document.getElementById("myp").textContent = `JavaScript is a versatile programming language used for web development,
 server-side applications, mobile apps, and more. It enables interactive web pages and is an essential part of web technologies alongside HTML and CSS.`;



// //  variable

// // Number

// let age = 23;
// // flot 

// let price = 23.4;
// // string

// let name = "John Doe";
// // boolean                  
// let isStudent = true;
// // undefined
// let address;
// // null
// let phoneNumber = null;
// // object
// let person = {
//     name: "pias",
//     age: age,
//     isStudent: isStudent,
//     id: 100
// }
// console.log(typeof age);

/* 👉 JavaScript automatically converts person (which is an object) into a string.
But objects don’t have a natural text form — so JavaScript uses its default conversion rule:

object → "[object Object]"


That’s why you see:

information about a person [object Object]

🧠 Why does this happen?

Because the template literal (the backtick `...`) tries to concatenate strings.
When it sees an object, it calls:

person.toString()



And every plain object’s toString() returns "[object Object]".

*/
// const personInfo = Object.entries(person)
//     .map(([key, value]) => `${key} :${value}`)
//     .join('<br>');


// console.log(`information about a person ${JSON.stringify(person)}`);
// document.getElementById("studentInformation").innerHTML =
//     `Information about a person:<br>${personInfo}`;


// User input 
let username, age;

document.getElementById("submit").onclick = function () {
    username = document.getElementById("myname").value;
    console.log("Username:", username);
    document.getElementById("welcome").textContent = `welcomre, ${username}!`;
    age = Number(document.getElementById("myage").value);
    console.log("Age:", Number(age) + 1);
    console.log(typeof age);


}
