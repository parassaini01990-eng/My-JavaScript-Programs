/*     if -else-if-ladder    */

var ch = prompt("enter a single character")

if (ch.length !== 1) {
    document.writeln(`Invalid character`)
}

else {

    if (ch >= "a" && ch <= "z") {

        if (ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u') {
            document.writeln(`${ch}  is lower case vowel`)
        }
        else {
            document.writeln(`${ch}  is lower case consonant`)

        }
    }

    else if (ch >= 'A' && ch <= 'Z') {

        if (ch == 'A' || ch == 'E' || ch == 'I' || ch == 'O' || ch == 'U') {
            document.writeln(`${ch}  is upper case vowel`)
        }
        else {
            document.writeln(`${ch}  is upper case consonant`)
        }
    }

    else if (ch >= '0' && ch <= '9') {
        document.writeln(`${ch} is a digit`)
    }

    else if (ch == '_') {
        document.writeln(`${ch} is a space`)
    }
    else {
        document.writeln(`${ch}  is special character`)
    }
}

