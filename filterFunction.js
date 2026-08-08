//Higher order array methods: map() filter() reduce()
//here only filter() is explained
//used for array to save time and make code more readable
//it will filter the items based on the condition provided
let arr = [1, 2, 3, 4, 5];
let evenArr = arr.filter(num => num % 2 === 0);
console.log(evenArr); // [2, 4]

//In automtion framework we use it to get user credentials from the array of objects
let users = [
    { name: "John", email: "john@example.com", password: "password1" },
    { name: "Jane", email: "jane@example.com", password: "password2" },
    { name: "Bob", email: "bob@example.com", password: "password3" }
];

let johnUser = users.filter(user => user.name === "John");
console.log(johnUser); // [{ name: "John", email: "john@example.com", password: "password1" }]

//Automation framework we use to run onlt failed test cases,
//we can filter the failed test cases from the array of test cases
let testCases = [
    { name: "Test Case 1", status: "passed" },
    { name: "Test Case 2", status: "failed" },
    { name: "Test Case 3", status: "failed" },
    { name: "Test Case 4", status: "passed" }
];

let failedTestCases = testCases.filter(testCase => testCase.status === "failed");
console.log(failedTestCases); 
// [{ name: "Test Case 2", status: "failed" }, { name: "Test Case 3", status: "failed" }]


//point to note: filter() will return an array of items that match the condition, 
// if no item matches it will return an empty array.

//Another use case in automation framework is to filter the test cases based on the test type, for example, smoke, regression, etc. 
//suppose I want to run only smoke test cases, I can filter the test cases based on the test type and run only those test cases.    
 let testCasesWithType = [
    { name: "Test Case 1", type: "smoke" },
    { name: "Test Case 2", type: "regression" },
    { name: "Test Case 3", type: "smoke" },
    { name: "Test Case 4", type: "regression" }
];

let smokeTestCases = testCasesWithType.filter(testCase => testCase.type === "smoke");
console.log(smokeTestCases); 
// [{ name: "Test Case 1", type: "smoke" }, { name: "Test Case 3", type: "smoke" }] 