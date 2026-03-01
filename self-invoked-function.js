/*             Self Invoked functions
                        or
      Immediate Invoked  functions Expression(IIFE):

a function calls itself while it is creating but it can be used at once.*/


//type 1:
//normal function:
//Example:
/*
(function add(){
    var a=10
    var b=20
    console.log(`sum=${a+b}`)
})()                                    */


//anonymous function:(means no function name)
/*
(function (){
    var a=10
    var b=20
    console.log(`sum=${a+b}`)
})()                                   */


//arrow function or fat arrow function:
/*
    (()=>{
    var a=10
    var b=20
    console.log(`sum=${a+b}`)
})()                             */



//type 2:
//normal function:
//Example:
/*
var sum=(function add(){
    var a=10
    var b=20
    return a+b
})()
console.log(`sum=${sum}`)
*/

//Anonymous function:
/*
var sum=(function (){
    var a=10
    var b=20
    return a+b
})()
console.log(`sum=${sum}`)*/

//arrow function or fat arrow function
/*
var sum=(()=>{
    var a=10
    var b=20
    return a+b
})()
console.log(`sum=${sum}`)*/



//type 3:
//regular function:
/*
(function add(a,b){
    console.log(`sum=${a+b}`)
})(10,20)*/


//Anonymous function:
/*
(function (a,b){
    console.log(`sum=${a+b}`)
})(10,20)                      */

//Arrow function or fat arrow function:
/*
((a,b)=>
    console.log(`sum=${a+b}`)
)(10,20) */


//type 4:
//regular function:
/*
var sum=(function add(a,b){
return a+b
})(10,20)
console.log(`sum=${sum}`)              */

//Anonymous function:
/*
var sum=(function (a,b){
return a+b
})(10,20)
console.log(`sum=${sum}`)  */

//arrow function or fat arrow function:

var sum = ((a, b) => a + b
)(10, 20)
console.log(`sum=${sum}`)  