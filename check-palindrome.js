var n = Number(prompt("enter number"))
var r
var rev = 0
var num = n

while (num > 0) {
    r = num % 10
    rev = rev * 10 + r
    num = parseInt(num / 10)
}

if (rev === n) {
    document.writeln(`${n} is palindrome`)
}
else {
    document.writeln(`${n} is not palindrome`)

}