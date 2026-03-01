var n = Number(prompt("Enter the no:"))
var r
var sum = 0
var c = n

while (n > 0) {
    r = n % 10
    sum = sum + r * r * r
    n = parseInt(n / 10)
}

if (sum == c) {
    document.writeln(`${c} is armstrong`)
}
else {
    document.writeln(`${c} is not armstrong`)

}