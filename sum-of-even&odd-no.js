//var start =parseInt(prompt("enter the Range start from:"))
//var end   =parseInt(prompt("enter the Range end from:"))
var even = 0
var odd = 0
//for(var i=start;i<=end;i++){
for (var i = 1; i <= 10; i++) {
    if (i % 2 == 0) {
        even = even + i
    }
    else {
        odd = odd + i
    }
}
//document.writeln(`sum of even numbers are:${even}`)
//document.writeln(`<br>sum of odd numbers are:${odd}`)

console.log(`sum of even numbers are:${even}`)
console.log(`sum of odd numbers are:${odd}`)