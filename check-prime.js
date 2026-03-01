var n = Number(prompt("Enter the number"))
var flag = false
for (var i = 2; i <= n ** 0.5; i++) {
    if (n % i == 0) {
        flag = true
        break
    }
}
if (flag === false && n >= 2) {
    document.writeln(`${n} is prime`)
} else {
    document.writeln(`${n} is  not prime`)

}