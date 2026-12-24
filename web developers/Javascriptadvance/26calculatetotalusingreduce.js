const prices = [100, 250, 150, 300];

const total = prices.reduce((sum, price) => {
    return sum + price;
}, 0);

console.log("Total price:", total);