//Higher order function: a function accepts another function.
//Callback function:a function passes into another function.


//Example 1:
/*
function hello(){
    console.log("Hello")
}
function test(a){
a()
}
test(hello)    //higher order function : test
               //   call back function : hello
 */


//Example 2:
/*
function test(fun){
    console.log("In test function")
    fun()
    fun()
    fun()
    fun()
    fun()
    console.log("back to test function")
}

function sample(){
console.log("In sample function")
}
test(sample)     //higher order function : test
                // callback function     : sample     */

//Example 3:


function sumDigit(num1, num2, num3, sum) {

    console.log(`sum of ${num1}=${sum(num1)}`)
    console.log(`sum of ${num2}=${sum(num2)}`)
    console.log(`sum of ${num3}=${sum(num3)}`)
}
function getSum(num) {
    let sum = 0
    while (num != 0) {
        let r = num % 10
        sum = sum + r
        num = parseInt(num / 10)
    }
    return sum
}
sumDigit(123, 234, 455, getSum)