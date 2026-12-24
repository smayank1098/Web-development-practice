const fruits = ["Apple", "Banana", "Mango"];

fruits.push("Orange");
console.log("After adding:", fruits);

const removedFruit = fruits.pop();
console.log("Removed fruit:", removedFruit);

console.log("Is Banana available?", fruits.includes("Banana"));
console.log("Final list:", fruits);