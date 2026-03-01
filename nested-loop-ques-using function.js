//1.    WAP to print all perfect numbers (6,28,496,8128)
//using function with no return value and no parameter
/*
var s = Number(prompt("Enter range starts from: "))
var e = Number(prompt("Enter range end to: "))
function perfectNumber() {
    var count = 0
    for (var n = s; n <= e; n++) {
        var sum = 0
        for (var i = 1; i <= n / 2; i++) {
            if (n % i === 0) {
                sum = sum + i
            }
        }
        if (sum === n) {
            count++
            document.writeln(`count${count} : ${n} is perfect<br>`)
        }
    }
    document.writeln(`Total perfect numbers=${count}`)
}
perfectNumber()*/




//2. WAP to print and count all palindrome numbers in a range.
//using function with no return value and no parameter
/*
var s = Number(prompt("Enter range starts from: "))
var e = Number(prompt("Enter range end to: "))

function palindromeNumber() {
    var count = 0
    var n
    for (n = s; n <= e; n++) {
        var rev = 0
        var num = n
        while (num > 0) {
            var r = num % 10
            rev = rev * 10 + r
            num = parseInt(num / 10)
        }
        if (rev === n) {
            count++
            document.writeln(`Count${count} : ${n} is palindrome  <br>`)
        }
    }
    document.writeln(`Total palindrome numbers=${count}`)
}
palindromeNumber() */


//3. WAP to print and count all prime numbers in a range.
//using function with no return value and no parameter
/*
var s = Number(prompt("Enter range starts from: "))
var e = Number(prompt("Enter range end to: "))

function primeNumber() {
    var count = 0
    for (var n = s; n <= e; n++) {
        var flag = false
        for (var i = 2; i <= n ** 0.5; i++) {
            if(n%i===0){
            flag = true
            break}
        }
        if (flag === false && n >= 2) {
            count++
            document.writeln(`Count${count} :${n} is prime<br>`)
        }
    }
        document.writeln(` Total prime numbers=${count}`)
}
primeNumber()   */  


//4. WAP to print and count all Armstrong numbers in a range.
//using function with parameter but no return value
/*
function armstrongNumber(s, e) {
    var count = 0
    for (var n = s; n <= e; n++) {
        var r
        var num = n
        var sum = 0
        while (num > 0) {
            r = num % 10
            sum = sum + r * r * r
            num = parseInt(num / 10)
        }
        if (sum === n) {
            count++
            console.log(`Count ${count} : ${n} is armstrong`)
        }

    }
    console.log(`Total armstrong numbers =${count}`)

}
armstrongNumber(1, 1000)           */



//5. WAP to print and count all magical numbers(81,1458,1729)
//using function with parameter and return value
/*
function magicalNumber(s, e) {
    var count = 0
    for (var n = s; n <= e; n++) {
        var num = n
        var r
        var sum = 0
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
        if (rev * sum === n) {
            count++
            console.log(`${n} is magical`)
        }
    }
    return count
}
console.log(`Total magical numbers: ${ magicalNumber(1, 10000)}`)*/




//6. WAP to print tables in a specific range.
//using function with return value and parameter

/*
function Table(s, e) {

    for (let n = s; n <= e; n++) {

        console.log(`Table of ${n} is:`)

        for (let i = 1; i <= 10; i++) {

            console.log(`${n}*${i}=${n * i}`)

        }
        console.log()
    }
}
Table(1, 20)*/















