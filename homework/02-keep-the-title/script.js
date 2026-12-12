// Task 2: keepTheTitle (Easy)
// The function changes the outer title by mistake. Fix it.
//
// - getSaleTitle() must still return "Sale".
// - The outer variable title must stay "Shop". Give the function its own variable.
//
// Expected result:
// Sale
// Shop

let title = "Shop";

function getSaleTitle() {
 let title = "Sale";
  return title;
}

console.log(getSaleTitle());
console.log(title);
