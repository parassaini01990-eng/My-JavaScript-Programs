var n = Number(prompt("enter the no:"))
var r
var sum = 0
var num = n
var c = num * num

while (c > 0) {

    r = c % 10
    sum = sum + r
    c = parseInt(c / 10)
}
if (sum === n) {
    document.writeln(`${n} is NEON number`)
}
else {
    document.writeln(`${n} is not NEON number`)

}