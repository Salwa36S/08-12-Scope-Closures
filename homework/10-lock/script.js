// Task 10: lock (Hard)
// Write a lock that closes after three wrong codes.
//
// - makeLock(code) returns a function tryCode(attempt).
// - tryCode returns "Open" for the right code and "Wrong" for a wrong code.
// - After three wrong codes it always returns "Locked", also for the right code.
// - Create a lock with "1234". Try "1111", "1234", "2222", "3333", "1234" and log every result.
//
// Expected result:
// Wrong
// Open
// Wrong
// Wrong
// Locked

// your code
function makeLock(code) {
  let wrongsco = 0;

  return function tryCode(attempt) {
    if (wrongsco >= 3) {
      return "Locked";
    }

    if (attempt === code) {
      return "Open";
    } else {
      wrongsco++;
      return "Wrong";
    }
  };
}

const lock = makeLock("1234");

console.log(lock("1111"));
console.log(lock("1234"));
console.log(lock("2222"));
console.log(lock("3333"));
console.log(lock("1234"));