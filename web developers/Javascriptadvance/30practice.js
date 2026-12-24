const cart=[{
    name:"Notebook",price:50,quantity:2,
    name:"Pen",price:10,quantity:5,
    name:"Bag",price:800,quantity:1
}];

function calculateItemTotal(item){
    return item.price*item.quantity;
}