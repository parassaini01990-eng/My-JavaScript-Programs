/*    WAP to count and print Prime Numbers in given range    */

var s = Number(prompt("enter the range starts from:"))
var e = Number(prompt("enter the range end to:"))
var count = 0

for (let n = s; n <= e; n++) {
    var flag = false

    for (let i = 2; i <= n ** 0.5; i++) {
        if (n % i === 0) {
            flag = true           //Not a prime number
            break
        }
    }
    if (flag === false && n >= 2) {
        count++
        document.writeln(`count: ${count}     Prime Number is: ${n}<br>`)
    }
}