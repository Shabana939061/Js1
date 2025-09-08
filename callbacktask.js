//1. Basic Callback Execution

function processNumber(num, callback) {
    let doubledNum = num * 2;
    callback(doubledNum);
}

processNumber(5, (result) => {
    console.log(result); 
});


//2. Callback with Array Iteration

function forEachElement(arr, callback) {
    arr.forEach((element) => {
        callback(element);
    });
}

forEachElement([1, 2, 3, 4, 5], (element) => {
    console.log(element); 
});
//3. Simple Delayed Callback

function sayHello(name, callback) {
    setTimeout(() => {
        callback(`Hello, ${name}!`);
    }, 1000);
}

sayHello("John", (message) => {
    console.log(message); 
});


//4. Callback on Condition

function checkEven(num, evenCallback, oddCallback) {
    if (num % 2 === 0) {
        evenCallback(num);
    } else {
        oddCallback(num);
    }
}

checkEven(10, (num) => {
    console.log(num+" is even");
}, (num) => {
    console.log(num+" is odd");
});
checkEven(11, (num) => {
        console.log(num+" is even");

}, (num) => {
        console.log(num+" is odd");

});

//5. Sequential Callbacks

function performTasks(num, addCallback, multiplyCallback) {
    addCallback(num, (result) => {
        multiplyCallback(result, (finalResult) => {
            console.log(finalResult);
        });
    });
}

function add(num, callback) {
    callback(num + 5);
}

function multiply(num, callback) {
    callback(num * 2);
}

performTasks(5, add, multiply);


