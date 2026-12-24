const subjects=["Maths","physics","Chemistry","Biology","English"];
const[firstSubject,secondSubject,...remainingSubjects]=subjects;

console.log("first:",firstSubject);
console.log("Second:",secondSubject);
console.log("remaining:",remainingSubjects)