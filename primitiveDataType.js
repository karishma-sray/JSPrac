//int, boolean, string, null, undefined, symbol, bigint
let num = 5; // number
let isTrue = true; // boolean
let str = "Hello"; // string
let nothing = null; // null
console.log(nothing);// null- variable assigned with null value
let notDefined; // undefined- variable declared but not assigned with any value 
console.log(notDefined); // undefined
let sym1 = Symbol("id"); // symbol
console.log(sym1); // Symbol(id)
let sym2 = Symbol("id"); // symbol
console.log(sym2); // Symbol(id) - unique symbol    
console.log(sym1 === sym2); // false - unique symbol
let bigIntNum = 1234567890123456789012345678901234567890n; // bigint
console.log(bigIntNum); // 1234567890123456789012345678901234567890n