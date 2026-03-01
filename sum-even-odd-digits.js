var n = Number(prompt("enter the no:"))
var r
var evenDigSum = 0
var oddDigSum = 0

while (n > 0) {
    r = n % 10
    if (r % 2 == 0) {
        document.writeln(`${r} is even digit<br>`)
        evenDigSum = evenDigSum + r
    }

    else {
        document.writeln(`${r} is odd digit<br>`)
        oddDigSum = oddDigSum + r
    }

    n = parseInt(n / 10)
    document.writeln(`sum of even digits are: ${evenDigSum}<br>`)
    document.writeln(`sum of odd digits are: ${oddDigSum}`)
}