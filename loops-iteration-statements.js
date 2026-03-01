/*for(var i=1;i<=10;i++){
    console.log(`hello world ${i}`)
}*/


/*
for(var i=10;i>=1;i--)   {
    console.log(`hello world ${i}`)
}*/

/*for(var i=10;i;i--){
    console.log(`hello world ${i}`)

}*/

/*
for(var i=10;1;i--){
    console.log(`hello world ${i}`)
}*/

/* WAP to print a multiplication table  */
/*
var n=Number(prompt("Enter the number"))

for(var i=1;i<=10;i++){
    document.writeln(`${n} * ${i} = ${n * i}<br> `)
}*/


/* WAP to calculate sum of number in a range */
/*
var start=Number(prompt("enter the Range\nstart from:"))
var end=Number(prompt("enter the Range\nend from:"))
var sum=0
for(var i=start;i<=end;i++){
    sum=sum + i
}
document.writeln(`sum of numbers from stsrt to end are:${sum}`)*/


/*WAP to print sum of even and odd numbers in specific range */
var start = Number(prompt("enter the range\n start from:"))
var end = Number(prompt("enter the range\n end from:"))
for (var i = start; i <= end; i++) {
    sum = 4 * i + 1
}
document.writeln(` sum of even and odd no's from start to end :${sum}`)