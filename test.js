// // This is a test JavaScript file for basic function demonstrations.

// // Function to greet all students (prints a greeting message to the console)
// function sayHelloStudents() {
//     console.log("Hello students");
// }
// sayHelloStudents();

// // Function to greet a specific person by name (takes a name as an argument and prints a greeting message to the console)
// function sayHello(name) {
//     console.log('Hello ' + name )
// }
// sayHello("George");
// sayHello("Maria");

// // Function to calculate the sum of two numbers (takes two numbers as arguments and returns their sum)
// function calculateSum(a, b) {
//     return a + b;
// }
// const result = calculateSum(120, 2850);
// console.log(result)

// // Function to calculate the score based on matches and moves (takes the number of matches and moves as arguments and returns the calculated score)
// function calculateScore(matches, moves) {
//     return matches * 10 - moves;
// }

// const score = calculateScore(5, 12);
// console.log(score);

// // Function to check if the game is complete (takes the number of matches and moves as arguments and returns true if the game is complete, false otherwise)
// function isGameComplete(matches, moves) {
//     return matches === moves;
// }

// console.log(isGameComplete(6, 6));
// console.log(isGameComplete(5, 6));

// function calculateAverage(a, b, c) {
//     return (a + b + c) / 3;
// }

// console.log(calculateAverage(10, 20, 30))


// const students = ["John", "Maria", "George", "Anna"];
// console.log(students[3]);
// console.log(students.length);

// students.push("Peter");
// console.log(students);
// students.pop();
// console.log(students);

// students.includes("Panos");
// console.log(students.includes("Panos"));

// const students = ["John", "Maria", "George"];
// for (let i = 0; i < students.length; i++) {
//     console.log(students[i]);
// }
// students.forEach(student => {
//     console.log(student);
// });

// const student = {
//     name: "John",
//     age: 20,
//     grade: "A",
//     active: true,
//     courses: ["Math", "Science"]
// }
// console.log(student.name);
// console.log(student.age);

// student.grade = "B";
// console.log("Student Grade: " + student.grade);

// student.age = 21;
// console.log("Student Age: " + student.age);

// const students = [
//     {
//         name: "John",
//         age: 15,
//         grade: "B"
//     },
//     {
//         name: "Maria",
//         age: 16,
//         grade: "A"
//     },
//     {
//         name: "George",
//         age: 15,
//         grade: "C"
//     }
// ];

// const student = students[2].age;
// console.log(student)

// const numbers = [1, 2, 3, 4, 5];

// const doubled = numbers.map(number => number * 2);
// console.log(doubled);

// const numbers = [1, 2, 3, 4, 5, 6];

// const evenNumbers = numbers.filter(number => number % 2 === 0);
// console.log(evenNumbers);

// const students = ["John", "Maria", "George"];

// const student = students.find(name => name === "Maria");
// console.log(student);

// const numbers = [10, 20, 30];

// numbers.forEach(number => {
//     console.log(number);
// });

// const cards = [
//     {
//         id: 1,
//         icon: "🐶",
//         matched: false,
//         flipped: false
//     },
//     {
//         id: 2,
//         icon: "🐱",
//         matched: false,
//         flipped: false
//     },
//     {
//         id: 3,
//         icon: "🐶",
//         matched: false,
//         flipped: false
//     },
//     {
//         id: 4,
//         icon: "🐱",
//         matched: false,
//         flipped: false
//     }
// ];

// const unmatchedCards = cards.filter(card => !card.matched);
// console.log(unmatchedCards);


const products = [
    { name: "Laptop", price: 900 },
    { name: "Mouse", price: 20 },
    { name: "Keyboard", price: 50 },
    { name: "Monitor", price: 300 }
];

// 1.	Find the product that costs 50.
// 2. Find the product that costs 900.
// 3.	Display all product names.
// 4.	Create a new array containing products costing more than 100.
// 5.	Create a new array containing only product names.

// 1. Find the product that costs 50.
// const product50 = products.find(product => product.price === 50);
// console.log(`${product50.name}: ${product50.price}`);

// 2. Find the product that costs 900.
// const product900 = products.find(product => product.price === 900);
// console.log(`${product900.name}: ${product900.price}`);

// 3. Display all product names.
// products.forEach(product => {
//     console.log(product.name);
// });

// 4. Create a new array containing products costing more than 100.
const expensiveProducts = products.filter(product => product.price > 100);
console.log(expensiveProducts);

// 5. Create a new array containing only product names.
// const productNames = products.map(product => product.name);
// console.log(productNames);
