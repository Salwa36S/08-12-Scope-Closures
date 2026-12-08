// Task 4: twoCounters (Medium)
// Show that every counter has its own number.
//
// - Create two counters a and b with makeCounter().
// - Call them in this order and log every result with its name: a, a, b, a.
//
// Expected result:
// A: 1
// A: 2
// B: 1
// A: 3

function makeCounter() {
  let count = 0;

  return () => {
    count++;
    return count;
  };
}
const a = makeCounter()
const b = makeCounter()
console.log(a())
console.log(a())
console.log(b())
console.log(a())
// your code
