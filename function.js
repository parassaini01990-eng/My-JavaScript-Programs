/*syntax:

function functionName(parameters){
------------------------
------------------------
no.of statements

return value
}
functionName(arguments)
}*/


//example:
/*
function test(){
console.log("in test function")
}
console.log("in main global scope")
test()
console.log("back to main global scope")*/

//function call within function
/*function fun1(){
    console.log("in fun1 function")
    fun2()
    console.log("back to fun1 function")
}

function fun2(){
    console.log("in fun2 function")
    fun3()
    console.log("back to fun2 function")
}

function fun3(){
    console.log("in fun3 function")
}
    console.log("in main global scope")
    fun1()
    console.log("back to  main global scope")        */


//  type1  :  function without return value without parameter

/*function add(){
    var a=10
    var b=20
    var sum=a+b
    console.log(`Sum=${sum}`)
}

function test(){
    add()
}
test()      */

//type 2  :   function with return value without parameter
/*
function add(){
    var a=10
    var b=20
    var sum=a+b
return sum
}
function test(){
    var s=add()
    console.log(`Sum=${s}`)
}
test()*/


//type 3:  function without return value with parameter

/*
function add(x,y){
    var sum=x+y
    console.log(`Sum=${sum}`)
}

function test(){
    var a=10
    var b=20
    add(a,b)
}
test()         */

//type 4  :  function with return value with parameter

function add(x, y) {
    var sum = x + y
    return sum
}

function test() {
    var a = 10
    var b = 20
    var s = add(a, b)
    console.log(`Sum=${s}`)
}
test()
