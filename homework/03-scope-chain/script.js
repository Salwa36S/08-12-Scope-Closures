// Task 3: scopeChain (Easy)
// Use variables from three different scopes in one message.
//
// - Write a function makeCityMessage(city). Inside it, write a function greet(name).
// - greet returns "name from city, welcome to shop!". shop is the variable outside.
// - makeCityMessage returns greet.
// - Create fromMuscat with "Muscat" and log fromMuscat("Aisha").
//
// Expected result:
// Aisha from Muscat, welcome to Book Store!

const shop = "Book Store";

// your code
function makeCityMessage(city) {
  function greet(name) {
    return `${name} from ${city}, welcome to ${shop}!`;
  }

  return greet;
}

const fromMuscat = makeCityMessage("Muscat");
console.log(fromMuscat("Aisha"));