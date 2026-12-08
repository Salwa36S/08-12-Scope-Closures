// Task 10: once (Hard)
// Write a function that lets another function run only one time.
//
// - once(callback) returns a new function.
// - The first call runs callback. Every next call does nothing.
// - Call the new function three times. "Hi!" must be logged only once.
//
// Expected result:
// Hi!


const sayHi = () => console.log("Hi!");

function once(callback) {
    let flag = true;

    return function() {
        if (flag) {
            flag = false;
            callback();
        }
    };
}

const sayHiOnce = once(sayHi);

sayHiOnce();
sayHiOnce();
sayHiOnce();

// your code
