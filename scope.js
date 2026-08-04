function exampleFunction() {
    var localVariable = "I am local to exampleFunction";
    console.log(localVariable);
}
exampleFunction();
//console.log(localVariable); // This will cause an error because localVariable is not defined in this scope

function scopeofConst() {
    const localConst = "I am a constant local to scopeofConst";
    console.log(localConst);
}
//console.log(localConst); // This will cause an error because localConst is not defined in this scope
scopeofConst();

if (true) {
    var globalVar = "I am a global variable";
    const blockConst = "I am a constant local to this block";   
    console.log(globalVar);
    console.log(blockConst);
}   
console.log(globalVar); // This will work because globalVar is declared with var and is function-scoped
//console.log(blockConst); // This will cause an error because blockConst is not defined in this scope