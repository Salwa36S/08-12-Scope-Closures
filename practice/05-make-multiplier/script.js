// Task 5: makeMultiplier (Medium)
// Write a function that creates multiplier functions.
//
// - makeMultiplier(factor) returns a function that takes a number and returns number * factor.
// - Create double and triple.
// - Log double(5) and triple(5).
//
// Expected result:
// 10
// 15

// your code
function makeMultiplier(factor) {
    return (num) =>{
     return num *factor
    }
}

const double = makeMultiplier(2)
const triple = makeMultiplier(3)
console.log(double(5))
console.log(triple(5))
