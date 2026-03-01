/*    using if-else if-ladder  */
/*var a=Number(prompt("enter the value of a"))
var b=Number(prompt("enter the value of b"))
var operator=prompt("Enter the operator")

if(operator=="+"){ 
document.writeln(`sum=${a}+${b}=${a+b}`)
}
    else if(operator=="-"){
            document.writeln(`sub=${a}-${b}=${a-b}`)}

    else if(operator=="*"){
            document.writeln(`mul=${a}*${b}=${a*b}`)}

                  else if(operator=="/"){
                        if(b!=0){
               document.writeln(`div=${a}/${b}=${a/b}`)
            }}
            else if(operator=="%"){
                docucment.writeln (`rem=${a}%${b}=${a%b}`)}

                else{
                    document.writeln(`invalid choice`)
                }*/


/*     using switch       */
var a=Number(prompt("enter the value of a"))
var b=Number(prompt("enter the value of b"))
var operator=prompt("Enter the operator")

switch (operator) {
case '+':
        document.writeln(`sum=${a}+${b}=${a+b}`)
        break;

case '-':
    document.writeln(`sub=${a}-${b}=${a-b}`)
    break;

case '*':
     document.writeln(`mul=${a}*${b}=${a*b}`)
     break;

case '/':
      if (b!=0)
         document.writeln(`div=${a}/${b}=${a/b}`)
        else
            document.writeln(`can't divide by zero`)
         break;

case '%':
      document.writeln(`rem=${a}%${b}=${a%b}`)
      break;

default:
document.writeln (`Invalid operator`)
        break;
    }
