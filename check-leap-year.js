/*    WAP to Check Leap Year        */

/*  using if-else ladder   */

var year = parseInt(prompt("enter the number"))

if (year % 400 == 0) {

    document.writeln(`${year} is leap year`)
}

else if (year % 4 == 0 && year % 100 != 0) {
    document.writeln(`${year} is leap year`)
}

else {
    document.writeln(`${year} is not leap year`)

}





/*      WAP to Check Leap Year        */


/*          using if-else */

var year = parseInt(prompt("Enter any year"))

if (year % 400 == 0 || year % 4 == 0 && year % 100 != 0) {
    document.writeln(`${year} is leap year`)
}

else {
    document.writeln(`${year} is not leap year`)

}
