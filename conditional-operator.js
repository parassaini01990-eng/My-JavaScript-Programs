/*       conditional operator or ternary operator : 
        used to execute a statement out of 2 a/c condition

         syntax:  condition?statement 1:statement 2

         example: var a=4
                  var b=7
         (a>b) ?true:false
         false
          
          */

/*    WAP to check number is odd/even   */

/* var a=Number(prompt("enter value of a"))
 a%2==0?document.writeln(`${a} is even`):document.writeln(`${a} is odd`)
                                     */

/*   WAP to check whether two numbers are equal or not   */

var a = Number(prompt("enter value of a"))
var b = Number(prompt("enter value of b"))
a === b ? document.writeln(`${a} and ${b} both are equal`) : document.writeln(`${a} and ${b} both are not equal`)



