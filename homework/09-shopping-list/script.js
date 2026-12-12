// Task 9: shoppingList (Hard)
// Keep a list that only your functions can change.
//
// - makeList() returns an object with add(item), count() and getAll().
// - The array is a variable inside makeList.
// - getAll() returns a copy of the array. Use slice().
// - Add "Milk" and "Bread". Log count().
// - Take a copy with getAll(), push "Eggs" into the copy, then log count() again and log getAll().
//
// Expected result:
// 2
// 2
// ["Milk", "Bread"]

// your code
function makeList() {
  const items = [];
  return {
    add: function (item) {
      items.push(item);
    },

    count: function () {
      return items.length;
    },

    getAll: function () {
      return items.slice();
    }
  };
}

const shoppingList = makeList();

shoppingList.add("Milk");
shoppingList.add("Bread");

console.log(shoppingList.count());
const copy = shoppingList.getAll();
copy.push("Eggs");
console.log(shoppingList.count());
console.log(shoppingList.getAll());