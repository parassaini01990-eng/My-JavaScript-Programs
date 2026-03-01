/*   using ternary operator     */

var num = Number(prompt("enter the number"))//1
var n = parseInt(num ** 0.5)//2

//num==n*n?document.writeln(`${num} is a perfect square`):document.writeln(`${num} is  not a perfect square`)
Number.isInteger(num ** 0.5) ? document.writeln(`${num} is a perfect square`) : document.writeln(`${num} is  not a perfect square`)




/*    using if-else      */
/*
var num=Number(prompt("enter the number"))//1
var n=parseInt(num**0.5)                  //2
//var n=parseInt(Math.sqrt(num))
//if(num==n*n){

 if(Number.isInteger(num**0.5)){               //3
document.writeln(`${num} is a perfect square number`)//4 
}
else{
document.writeln(`${num} is not a perfect square number`) 
}
*/
