var n = Number(prompt("Enter the number"))
var sum = 0

for (var i = 1; i < n; i++) {
  if (n % i == 0) {
    sum = sum + i
  }
}
document.writeln(`${n} is perfect number`)
