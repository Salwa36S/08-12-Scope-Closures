// Task 9: makeAccount (Hard)
// Write a function that keeps the balance private.
//
// - makeAccount(balance) returns an object with deposit(amount), withdraw(amount) and getBalance().
// - withdraw returns false and changes nothing when the balance is too small. Otherwise it subtracts the amount and returns true.
// - Create an account with 100. Deposit 50, then log withdraw(200), getBalance(), withdraw(30) and getBalance().
//
// Expected result:
// false
// 150
// true
// 120

// your code

function makeAccount(balance) {
    return {
        deposit: (amount) => balance = balance + amount,

        withdraw: (amount) => {
            if (balance < amount) {
                return false;
            } else {
                balance = balance - amount;
                return true;
            }
        },

        getBalance: () => balance
    };
}

const balan = makeAccount(100);

balan.deposit(50);

console.log(balan.withdraw(200));
console.log(balan.getBalance());
console.log(balan.withdraw(30));
console.log(balan.getBalance());
