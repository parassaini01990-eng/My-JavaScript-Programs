
/*      WAP to reverse a Number      */


var n = Number(prompt("enter the no:"))
document.writeln(` Before Reverse: ${n}<br>`)

var r
var rev = 0

while (n > 0) {

    r = n % 10

    var rev = rev * 10 + r
    n = parseInt(n / 10)
}
document.writeln(` After Reverse: ${rev}`)


