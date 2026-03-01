do{
var a=Number(prompt("Enter first no:"))
var b=Number(prompt("Enter second no:"))
var op=prompt("press + for Addition\npress - for Subtraction\npress * forMultiplication\npress / for Division\npress + for %Remender\npress ** for Power\nEnter your choice:")

    switch (op) {
    case"+" :
     alert(`${a}+${b}=${a+b}`)   
        break;

    case "-":
     alert(`${a}-${b}=${a-b}`)   
        break;

    case "*":
     alert(`${a}*${b}=${a*b}`)   
        break;

    case "/":
     alert(`${a}/${b}=${a/b}`)   
        break;

    case "%":
     alert(`${a}%${b}=${a%b}`)   
        break;

    case "**":
     alert(`${a}**${b}=${a**b}`)   
        break;

    default:
         alert(`Invalid choice`)
         break;
        }
        
    op=prompt("press n to Exit\npress any other key to continue:")}    
while(op!='n')

