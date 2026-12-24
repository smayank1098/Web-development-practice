function createProfile(name, course = "JavaScript", country = "India") {
    return {
        name: name,
        course: course,
        country: country
    };
}

console.log(createProfile("Anu"));
console.log(createProfile("Ravi", "Python"));
console.log(createProfile("Meera", "Java", "Singapore"));