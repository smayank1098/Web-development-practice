const password = "JavaScript123";

const hasMinimumLength = password.length >= 8;
const hasNumber = /\d/.test(password);

if (hasMinimumLength && hasNumber) {
    console.log("Password meets the basic requirements.");
} else {
    console.log("Password does not meet the requirements.");
}