//Higher order array methods: map() filter() reduce()
//here only map() is explained
//used for array to save time and make code more readable
//change each items
//logic will be applicable to each item in the array
let arr = [1, 2, 3, 4, 5];

let doubleArr = arr.map(num => num*2);
console.log(doubleArr); // [2, 4, 6, 8, 10]

//In automtion framework we use it to get user credentials from the array of objects
    let users = [
        { name: "John", email: "john@example.com", password: "password1" },
        { name: "Jane", email: "jane@example.com", password: "password2" },
        { name: "Bob", email: "bob@example.com", password: "password3" }
    ];

    let user_emails = users.map(user => user.email);
    let user_names = users.map(user => user.name);
    let user_passwords = users.map(user => user.password);
    console.log(user_emails); // ["john@example.com", "jane@example.com", "bob@example.com"]
    console.log(user_names); // ["John", "Jane", "Bob"]
    console.log(user_passwords); // ["password1", "password2", "password3"]


    //In automtion framework we use it to have same password for different testusers
    let testUsers = ["user1", "user2", "user3", "user4"];
    let testUsercreds = testUsers.map(user => ({ name: user, testPassword: "testPassword123" }));
    console.log(testUsercreds);