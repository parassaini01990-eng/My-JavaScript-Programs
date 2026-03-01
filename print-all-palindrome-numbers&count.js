var s = Number(prompt("Enter range strats from:"))
var e = Number(prompt("Enter range end to:"))
var count = 0

for (n = s; n <= e; n++) {
    var num = n
    var rev = 0
    var r
    while (num > 0) {
        r = num % 10
        rev = rev * 10 + r
        num = parseInt(num / 10)
    }

    if (rev === n && n > 0) {
        count++
        document.writeln(`count${count}   :  ${n}<br>`)

    }
}