//1.WAP to calculate sum of even and odd digits of a specific number.
//using function with parameter and no return value 
/*
function sumDigit(n) {
    var evenDigSum = 0
    var oddDigSum = 0
    while (n > 0) {
        var r = n % 10
        if (r % 2 == 0) {
            evenDigSum = evenDigSum + r
        }
        else {
            oddDigSum = oddDigSum + r
        }
        n = parseInt(n / 10)
    }
    console.log(`Sum of even digits:${evenDigSum}`)
    console.log(`Sum of odd digits:${oddDigSum}`)
}
sumDigit(1234)*/

//2.WAP to count even and odd digits in a number
//using function with parameter and no return value
/*
function countDigit(n) {
    var countEven = 0
    var countOdd = 0
    while (n > 0) {
        var r = n % 10
        if (r % 2 == 0) {
            countEven++
        }
        else {
            countOdd++
        }
        n = parseInt(n / 10)
    }
    console.log(`No.of Even digits:${countEven}`)
    console.log(`No.of Odd digits:${countOdd}`)
}
countDigit(1234)
                          */


//3.WAP to reverse a number.
//using function with return value but no parameter
/*
var num = parseInt(prompt("Enter number"))//1234
document.writeln(`Before Reverse:${num}<br>`)

function reverseNumber() {
    var rev = 0
    while (num > 0) {
        var r = num % 10
        rev = rev * 10 + r
        num = parseInt(num / 10)
    }
    return rev
}
document.writeln(`After Reverse : ${reverseNumber()}`)         */


//4.WAP to check whether a number is NEON number or not (1,9).
//using function with return value but no parameter
/*
var n = parseInt(prompt("Enter number"))
function isNEON() {
    var num = n
    var sum = 0
    var c = num * num
    while (c > 0) {
        var r = c % 10
        sum = sum + r
        c = parseInt(c / 10)
    }
    if (sum === n && n > 0) {
        return `${n} is NEON`
    }
    else {
        return `${n} is Not a NEON`
    }
}
document.writeln(`${isNEON()}`)*/






//5.WAP to check whether a number is Armstrong number or not (1,153,370,371,407)
//using function with return value but no parameter
/*
var n = parseInt(prompt("Enter number"))

function isArmstrong() {
    var num = n
    var sum = 0
    while (num > 0) {
        var r = num % 10
        sum = sum + r * r * r
        num = parseInt(num / 10)
    }
    if (sum === n) {
        return `${n} is armstrong`
    }
    else {
        return `${n} is Not a armstrong`

    }
}
document.writeln(`${isArmstrong()}`)*/


//6.WAP to check a number is palindrome number or not (121,1234321).
//using function with parameter and return value
/*
function isPalindrome(n) {
    var n
    var num = n
    var rev = 0
    while (num > 0) {
        var r = num % 10
        rev = rev * 10 + r
        num = parseInt(num / 10)
    }
    if (rev === n) {
        return `${n} is palindrome`
    }
    else {
        return `${n} is Not a palindrome`
    }
}
console.log(`${isPalindrome(121)}`)
console.log(`${isPalindrome(1234321)}`)*/

//7.WAP to check whether a number is Magical number or not (81,1458,1729).
//using function with parameter and return value
/*
function isMagical(n) {
    var num = n
    var sum = 0
    var r
    while (num > 0) {
        r = num % 10
        sum = sum + r
        num = parseInt(num / 10)
    }
    num = sum
    var rev = 0
    while (num > 0) {
        r = num % 10
        rev = rev * 10 + r
        num = parseInt(num / 10)
    }
    if (sum * rev === n) {
        return `${n} is Magical number`
    } else {
        return `${n} is Not a Magical Number`
    }
}console.log(`${isMagical(81)}`)
console.log(`${isMagical(1458)}`)
console.log(`${isMagical(1729)}`)*/














