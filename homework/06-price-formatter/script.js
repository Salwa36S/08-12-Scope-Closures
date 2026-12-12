// Task 6: priceFormatter (Medium)
// Write a function that creates price formatters.
//
// - makeFormatter(currency) returns a function that takes a number and returns "number currency".
// - Create inOmr with "OMR" and inUsd with "USD".
// - Log inOmr(12) and inUsd(30).
//
// Expected result:
// 12 OMR
// 30 USD

// your code
function makeFormatter(currency) {
  return function (num) {
    return `${num} ${currency}`;
  };
}

const inOmr = makeFormatter("OMR");
const inUsd = makeFormatter("USD");
console.log(inOmr(12));
console.log(inUsd(30));