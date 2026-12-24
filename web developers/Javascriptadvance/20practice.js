const fruits=["APPLE","BANANA","ORANGE"];
fruits.push("MANGO");
console.log("After adding:",fruits)

const removedfruit=fruits.pop();
console.log("Removed fruit:",removedfruit)

console.log("Is Banana available",fruits.includes("BANANA"));
console.log("FINAL LIST",fruits)