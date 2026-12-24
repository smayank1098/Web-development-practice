const personaldetails={
    name:"ANU",
    age:20
};

const professionaldetails={
    role:"Researcher",
    institute:"MIT"
};

const profile={
    ...personaldetails,
    ...professionaldetails,country:"India"
};
console.log(profile)