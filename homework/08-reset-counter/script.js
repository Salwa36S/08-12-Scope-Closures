// Task 8: resetCounter (Medium)
// Write a counter object that can start again.
//
// - createCounter(start) returns an object with increment(), reset() and getValue().
// - reset() sets the value back to start.
// - Create a counter with 10. Call increment() twice and log getValue().
// - Call reset() and log getValue() again.
//
// Expected result:
// 12
// 10

// your code
function createCounter(start) {
  let count = start;
  return {
    increment: function () {
      count++;
    },

    reset: function () {
      count = start;
    },

    getValue: function () {
      return count;
    }
  };
}

const counter = createCounter(10);
counter.increment();
counter.increment();
console.log(counter.getValue());

counter.reset();

console.log(counter.getValue());