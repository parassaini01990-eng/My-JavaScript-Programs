/*     using switch    */
var month = Number(prompt("enter the month number:"))

switch (month) {
    case 1:
        document.writeln(`${1}<br>January: 31 days`)
        break;

    case 2:
        document.writeln(`${2}<br>February: 28 days`)
        break;

    case 3:
        document.writeln(`${3}<br>March: 31 days`)
        break;

    case 4:
        document.writeln(`${4}<br>April : 30 days`)
        break;

    case 5:
        document.writeln(`${5}<br>May: 31 days`)
        break;

    case 6:
        document.writeln(`${6}<br>June: 30 days`)
        break;

    case 7:
        document.writeln(`${7}<br>July: 31 days`)
        break;

    case 8:
        document.writeln(`${8}<br>August: 31 days`)
        break;

    case 9:
        document.writeln(`${9}<br>September: 30 days`)
        break;

    case 10:
        document.writeln(`${10}<br>October: 31 days`)
        break;

    case 11:
        document.writeln(`${11}<br>November: 30 days`)
        break;

    case 12:
        document.writeln(`${12}<br>December: 31 days`)
        break;

    default:
        document.writeln(`Invalid choice`)
        break;
}