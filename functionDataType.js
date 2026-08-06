function calculateCartPrice(num1){
    return num1;
}

console.log(calculateCartPrice(100));

//Rest operator
function calculateCartPrice(...number) {
    return number;
}
console.log(calculateCartPrice(100, 200, 300)); // Output: [100, 200, 300]

//VVIMP Interview Question: Function as an object
function calculateCartPrice(num1, num2, ...num3) {
    return num3;
}
console.log(calculateCartPrice(100, 200, 300, 400, 500)); // Output: [300, 400, 500]
//here num1 = 100, num2 = 200, num3 = [300, 400, 500] - rest operator collects the remaining arguments into an array