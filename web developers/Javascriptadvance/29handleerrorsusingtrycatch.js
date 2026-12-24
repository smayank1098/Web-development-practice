try {
    const result = JSON.parse("{ invalid JSON }");
    console.log(result);
} catch (error) {
    console.log("An error occurred.");
    console.log("Error details:", error.message);
} finally {
    console.log("Program execution reached the end.");
}