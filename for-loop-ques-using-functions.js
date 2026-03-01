// 1. WAP to print sum of Even and Odd Numbers in specific range.
//using  function with no return value and no parameters
/*
var s = Number(prompt("Enter range starts from:"))
var e = Number(prompt("Enter range end to:"))

function sum() {
    var evensum = 0
    var oddsum = 0
    for (var n = s; n <= e; n++) {
        if (n % 2=== 0) {
            evensum = evensum + n
        }
        else {
            oddsum = oddsum + n
        }
    }
    document.writeln(`Sum of Even Numbers = ${evensum} <br>
                      Sum of Odd Numbers = ${oddsum}`)
}
sum()*/


//2.WAP to print Factorial of any specific number.
//using function with return value but no parameters
/*
var n = parseInt(prompt("Enter number"))
function factorial() {

    var fact = 1
    for (var i = 1; i <= n; i++) {
        fact = fact * i
    }
    return fact
}
document.writeln(`factorial of ${n} =${factorial()}`)
*/



//3.WAP to check whether a number is perfect number.
//using function with parameters and no return value
/*
function checkPerfectNumber(n) {
    var sum = 0
    for (var i = 1; i < n; i++) {
        if (n % i == 0) {
            sum = sum + i
        }
    }
    if (sum === n) {
        console.log(`${n} is perfect number`)
    }
    else {
        console.log(`${n} is not a perfect number`)
    }
}
checkPerfectNumber(6)
checkPerfectNumber(28)
checkPerfectNumber(145)*/


//4.WAP to check whether a number is prime or not.
//using function with parameter and return value
/*
function checkPrime(n) {
    let flag = false
    for (var i = 2; i <= n ** 0.5; i++) {
        if (n % i === 0)
            flag = true
        break
    }
    if (flag === false && n >= 2) 
        return `${n} is prime`
    
    else 
        return `${n} is Not a prime`
    
}
console.log(`${checkPrime(7)}`)
console.log(`${checkPrime(100)}`)*/






