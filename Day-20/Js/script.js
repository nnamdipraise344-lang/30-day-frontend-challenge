
console.log("Hello, JavaScript!");

const myName = "Nnamdi Praise";
let age = 19;

const favoriteLanguage = "CSS";
let currentScore = 95;
const isStudent = true;

console.log(typeof myName);          
console.log(typeof age);              
console.log(typeof favoriteLanguage); 
console.log(typeof currentScore);     
console.log(typeof isStudent);       

const introMessage = `Hi, my name is ${"myName"} and I am ${age} years old.`;
console.log(introMessage);

const currentYear = 2026;
const birthYear = currentYear - age;
const nextYearAge = age + 1;
const doubleAge = age * 2;
const halfAge = age / 2;
const remainderExample = age % 3;

console.log(`Estimated birth year: ${birthYear}`);
console.log(`Age next year: ${nextYearAge}`);
console.log(`Double age: ${doubleAge}, Half age: ${halfAge}`);
console.log(`Remainder of ${age} / 3: ${remainderExample}`);