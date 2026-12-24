const cart = [
    { name: "Notebook", price: 50, quantity: 2 },
    { name: "Pen", price: 10, quantity: 5 },
    { name: "Bag", price: 800, quantity: 1 }
];

let total = 0;

for (const item of cart) {
    let itemTotal = item.price * item.quantity;

    console.log(item.name + ": ₹" + itemTotal);

    total += itemTotal;
}

console.log("Final cart total: ₹" + total);