const marks=[80, 75, 90, 85, 70];
let total=0;
for(const mark of marks){
    total=total+mark;
}
const average=total/marks.length

console.log("Total marks",total)
console.log("Average marks",average)