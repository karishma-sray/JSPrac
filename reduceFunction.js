//Highorder function are such function which takes function as arguments or
//return function as return value.
//reduce() -> takes all items in the array and combine them into a single value 
//based on the logic provided
let arr = [1, 2, 3, 4, 5];
let sum = arr.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
console.log(sum); // 15    

//explanation of line 6: accumulator is sum where you store sum value
//currentValue is the current item in the array, 
//0 is the initial value of accumulator or sum


//In automtion framework we use it to count the number of test cases that passed 
// and failed from the array of test cases

let testCases = [
    { name: "Test Case 1", status: "passed" },
    { name: "Test Case 2", status: "failed" },
    { name: "Test Case 3", status: "failed" },
    { name: "Test Case 4", status: "passed" }
];  
let testCaseCount = testCases.reduce((accumulator, currentValue) => {
    if (currentValue.status === "passed") {
        accumulator.passed++;   
    } else {
        accumulator.failed++;
    }
    return accumulator;
}, { passed: 0, failed: 0 });

console.log(testCaseCount); // { passed: 2, failed: 2 }