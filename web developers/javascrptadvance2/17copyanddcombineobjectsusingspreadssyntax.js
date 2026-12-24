const personalDetails = {
    name: "Anu",
    age: 29
};

const professionalDetails = {
    role: "Researcher",
    institute: "MIT"
};

const profile = {
    ...personalDetails,
    ...professionalDetails,
    country: "India"
};

console.log(profile);