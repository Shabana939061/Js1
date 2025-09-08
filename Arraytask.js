//1. Sum of Two Numbers

const sum = (a, b) => a + b;
console.log(sum(5, 3)); 

//2. Greeting Message

const greet = name => `Hello, ${name}!`;
console.log(greet("John")); 

//3. Check if a Number is Even

const isEven = num => num % 2 === 0;
console.log(isEven(10));
console.log(isEven(11)); 


//4. Check if a Number is Greater than 10

const isGreaterThan10 = num => num > 10;
console.log(isGreaterThan10(15)); 
console.log(isGreaterThan10(5)); 


//5. Compare String Lengths

const compareStringLengths = (str1, str2) => {
    if (str1.length > str2.length) return str1;
    else if (str1.length < str2.length) return str2;
    else return "Equal length";
};
console.log(compareStringLengths("hello", "world")); 
console.log(compareStringLengths("hello", "javascript")); 
console.log(compareStringLengths("javascript", "hello")); 

