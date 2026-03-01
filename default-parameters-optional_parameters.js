// default parameters or optional parameters
/*
function test(a=0,b=0,c=0){
console.log(`a=${a} b=${b} c=${c}`)
}
test(10,20,30)
test(10,20)
test(10)

*/


// function returning an array
/*
function test(){
//return 10,20,50//return last value(1)
return [10, 20, 30 ,40, 50]//for return all values use array
}
console.log(test())
*/


//type 1:
//regular function or normal function

/*
function add(){
    var a=10
    var b=20
    console.log(`sum = ${a+b}`)
}
add()    */


//Anonymous functions
/*
var add=function (){    //no function name
    var a=10
    var b=20
    console.log(`sum = ${a+b}`)
}
add() */


//Arrow function or fat arrow function

var add = () => {
    var a = 10
    var b = 20
    console.log(`sum = ${a + b}`)
}
add()    
