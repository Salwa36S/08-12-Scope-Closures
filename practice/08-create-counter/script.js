// Task 8: createCounter (Medium)
// Write a function that returns an object with three functions.
//
// - createCounter(start) returns an object with increment(), decrement() and getValue().
// - The value is a variable inside createCounter, not a property of the object.
// - Create a counter that starts at 5, call increment() twice and decrement() once, then log getValue().
// - Create a second counter that starts at 0 and log its getValue().
//
// Expected result:
// 6
// 0

function createCounter(start) {
    let count = start;

    return {
        increment: () => count++,
        decrement: () => count--,
        getValue: () => count
    };
}

const counter1 = createCounter(5);

counter1.increment();
counter1.increment();
counter1.decrement();

console.log(counter1.getValue());

const counter2 = createCounter(0);

console.log(counter2.getValue());


// your code
