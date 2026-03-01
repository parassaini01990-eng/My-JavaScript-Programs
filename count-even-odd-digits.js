var n = parseInt(prompt("enter any no:"))
var r
var counteven = 0
var countodd = 0

while (n > 0) {
    r = n % 10

    if (r % 2 == 0)
        counteven++
    else
        countodd++

    n = parseInt(n / 10)

}
document.writeln(`   even digits are : ${counteven}`)
document.writeln(`<br>odd digits are : ${countodd}`)