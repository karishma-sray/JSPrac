let person = {
    firstName : "John",
    lastName  : "Doe",
    age        : 28,
};

console.log(person.firstName); // Output: John - most preferrable way to access object properties   
console.log(person["lastName"]); // Output: Doe
console.log(typeof person); // Output: object


//Nested Object
let employee = {
    firstName: 'Alice',
    lastName: 'Smith',
    position: "Developer",
    details: {
        age: 30,
        department: "IT"
    }
};
console.log(employee.details.age); // Output: 30 - accessing nested object property

// Object with methods
let calculator = {
    add: function(a, b) {
        return a + b;
    }
};
console.log('Calculator result: ' , calculator.add(5, 3)); // Output: 8


const user = {
    name: "Jane",
    price: 2556,
};
function displayUserInfo(anyObject) {
    console.log(`Name: ${anyObject.name}, Price: ${anyObject.price}`);
}
displayUserInfo(user); // Output: Name: Jane, Price: 2556