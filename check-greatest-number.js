/*      Find Largest of Five Numbers        */

/* using if-else-if ladder */

var a = Number(prompt("Enter first number"))
var b = Number(prompt("Enter second number"))
var c = Number(prompt("Enter third number"))
var d = Number(prompt("Enter fourth number"))
var e = Number(prompt("Enter fifth number"))

if (a > b && a > c && a > d && a > e) {
    document.writeln(`${a} is greatest`)
}

else if (b > c && b > d && b > e) {
    document.writeln(`${b} is greatest`)
}

else if (c > d && c > e) {
    document.writeln(`${c} is greatest`)
}

else if (d > e) {
    document.writeln(`${d} is greatest`)
}

else {
    document.writeln(`${e} is greatest`)
}
