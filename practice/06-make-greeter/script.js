// Task 6: makeGreeter (Medium)
// Write a function that creates greeting functions.
//
// - makeGreeter(greeting) returns a function that takes a name and returns "greeting, name!".
// - Create sayHello with "Hello" and sayHi with "Hi".
// - Log sayHello("Aisha") and sayHi("Omar").
//
// Expected result:
// Hello, Aisha!
// Hi, Omar!

// your code
function makeGreeter(greeting) {
    return (name) =>{
        return `${greeting}, ${name}!`
    }
}

const sayHello = makeGreeter('Hello')
const sayHi =  makeGreeter('Hi')
console.log(sayHello("Aisha"))
console.log(sayHi("Omar"))