const text = "JavaScript";
let reversed = "";

for (let i = text.length - 1; i >= 0; i--) {
    reversed = reversed + text[i];
}

console.log("Original:", text);
console.log("Reversed:", reversed);