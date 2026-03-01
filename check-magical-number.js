var n = Number(prompt("Enter the no:"))
var r
var sum = 0
var num = n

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
    document.writeln(`${n} is a magical number`)
}
else {
    document.writeln(`${n} is not a magical number`)

}