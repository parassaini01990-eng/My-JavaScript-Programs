/*        using if-else if-ladder       */

/*var day=parseInt(prompt("enter day number"))

if(day==1){
document.writeln(`${1} Monday`)}

else if(day==2){
document.writeln(`${2} Tuesday`)}

else if(day==3){
document.writeln(`${3} Wednesday`)}

else if(day==4){
document.writeln(`${4} Thursday`)}

else if(day==5){
document.writeln(`${5} Friday`)}

else if(day==6){
document.writeln(`${6} Saturday`)}

else if(day==7){
document.writeln(`${7} Sunday`)}

else{
document.writeln(`Invalid Input! please enter valid input`)}*/


/*       using switch      */

var dayNumber = parseInt(prompt("enter day number"))

switch (dayNumber) {
    case 1:
        document.writeln(`${1} Monday`)
        break;

    case 2:
        document.writeln(`${2} Tuesday`)
        break;

    case 3:
        document.writeln(`${3} Wednesday`)
        break;

    case 4:
        document.writeln(`${4} Thursday`)
        break;

    case 5:
        document.writeln(`${5} Friday`)
        break;

    case 6:
        document.writeln(`${6} Saturday`)
        break;

    case 7:
        document.writeln(`${7} Sunday`)
        break;

    default:
        document.writeln(`Invalid Input! please enter valid input`)
        break;
}