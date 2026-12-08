// Task 2: outerVariable (Easy)
// Write a function that uses a variable from outside.
//
// - Write a function priceWithDiscount(price) that returns the price minus the discount. Use the variable discount from outside, do not pass it as a parameter.
// - Log priceWithDiscount(100).
// - Change discount to 0.2 and log priceWithDiscount(100) again.
//
// Expected result:
// 90
// 80


let discount = 0.1;

function priceWithDiscount(price) {
    return price - (discount * price);
}

console.log(priceWithDiscount(100));

discount = 0.2;

console.log(priceWithDiscount(100));


// your code
