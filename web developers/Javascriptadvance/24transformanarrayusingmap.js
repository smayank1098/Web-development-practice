const numbers = [1, 2, 3, 4, 5];

const squares = numbers.map((number) => {
    return number * number;
});

console.log("Original:", numbers);
console.log("Squares:", squares);