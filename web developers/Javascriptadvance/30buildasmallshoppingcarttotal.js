const cart = [
    { name: "Notebook", price: 50, quantity: 2 },
    { name: "Pen", price: 10, quantity: 5 },
    { name: "Bag", price: 800, quantity: 1 }
];

function calculateItemTotal(item) {
    return item.price * item.quantity;
}

function calculateCartTotal(items) {
    let total = 0;

    for (const item of items) {
        total = total + calculateItemTotal(item);
    }

    return total;
}

for (const item of cart) {
    const itemTotal = calculateItemTotal(item);
    console.log(`${item.name}: ₹${itemTotal}`);
}

const finalTotal = calculateCartTotal(cart);

console.log("Final cart total: ₹" + finalTotal);