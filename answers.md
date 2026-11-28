*****Essay Questions*****

1. What is the difference between forEach and for...of? When would you use each? 

`forEach` is a method we use to iterate through array elements and perform a specific action on each element. It's easy to use, but we can't stop the iteration using `break` or skip an element using `continue`.

`for...of`, on the other hand, is a loop we use to iterate through elements like arrays or strings. It gives us more control over the iteration because it allows us to use `break` and `continue`.

I use `forEach` when I want to perform the same operation on every element in the array, and I use `for...of` when I need more control over the loop, such as stopping or skipping certain elements.


2. What is hoisting and what is the Temporal Dead Zone (TDZ)? Explain with examples.

Hoisting is a JavaScript behavior that allows variable and function definitions to be set up at the beginning of the scope before the code is executed. This means you can use some functions or variables before writing their definitions.

Example:

hello();

function hello() {
console.log("Hello");

}

The code works because JavaScript treats the function definition as if it were at the beginning of the code.

The Temporal Dead Zone (TDZ), on the other hand, is the period from the beginning of the scope until the line where the variable is defined using `let` or `const`. During this period, the variable cannot be accessed until it is defined.

Example:

console.log(x);

let x = 10;

An error will occur because the variable `x` is inside the TDZ until it is defined on its own line.


3. What are the main differences between == and ===? 

A regular comparison is called a type comparison: it compares only values, and JavaScript may perform a data type conversion before the comparison.

An exact comparison is called an exact comparison: it compares both the value and the data type, and does not perform a type conversion.


4. Explain how try-catch works and why it is important in async operations.

We use try-catch in JavaScript to handle errors and prevent the program from crashing when an error occurs.

We place the code that might encounter an error inside the try block. If an error occurs, the code inside the catch block is executed to handle it.

Example:

try {
let result = x + 5;

console.log(result);

} catch (error) {
console.log("An error occurred");

}

Try-catch is important in asynchronous operations because some operations, such as requesting data from an API or reading a file, might fail. Therefore, it helps us detect and handle errors instead of crashing the application.


5. What’s the difference between type conversion and coercion? Provide examples of each.

Type conversion means manually changing the data type using functions built into JavaScript.

Example:

`let num = Number("10");
` console.log(num);`

Here, the text "10" is converted to a number using Number().

Type Coercion, on the other hand, occurs when JavaScript automatically converts the data type during a specific operation.

Example:

`let result = "5" + 2;

` console.log(result);`

Here, JavaScript converts the number 2 to text, so the result will be "52".

The main difference is that type conversion is performed manually by the programmer, while type coercion occurs automatically in JavaScript.


*****Bonus*****

1- Solve the problem Counter II on LeetCode

We need to create a function that returns an object containing three functions:

* `increment()` increments the counter by 1
* `decrement()` decrements the counter by 1
* `reset()` returns the counter to its original value

Solution:

```javascript
var createCounter = function(init) {
let count = init;

return {
increment: function() {
count++;
return count;

},

decrement: function() {
count--;
return count;

},

reset: function() {
count = init;

return count;

}

};

};

```

* I used the variable `count` to store the current counter value.

* I used **closure** because the internal functions can use and change the value of `count` even after the main function has finished executing.

* Every time we call `increment` or `decrement`, the counter's value changes, and `reset` returns it to its original `init` value.

Example:

```javascript
const counter = createCounter(5);

counter.increment(); // 6
counter.increment(); // 7
counter.decrement(); // 6
counter.reset(); // 5
```


