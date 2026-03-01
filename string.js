/*              String:
        Collection of character : "paras"  :'p','a','r','a','s'
        Array of character or
        Sequence of character
        ->immutable data type
        ->index always starts from zero
        
*/
//String constant
/*
var a="Ducat Education Noida"
var b=`Ducat Education Noida`//or
var c='Ducat Education Noida'//or 
console.a      */

//String using loops:
//var a = "Ducat Education Noida"

//String using for loop:

/*for (let i = 0; i < a.length; i++) {
    console.log(a[i])
} */

//String using while loop:

/*var i = 0
while (i < a.length) {
    console.log(a[i])
    i++
} */

//String using do while loop:
/*
var i = 0
do {
    console.log(a[i])
    i++
}
while (i < a.length)    

*/
//String using for in loop:
/*
for(let i in a){
    console.log(a[i])
}
*/

//String using for of loop:
/*
for(let i of a){
    console.log(i)
}*/

//String methods:
//var a = "Ducat Education Noida"

//CharAt():  return character at specific index

//console.log(a[0])//or
//console.log(a.charAt(0))

//console.log(a[1])//or
//console.log(a.charAt(1))


/* charCodeAt()   :

return unicode of first character of string if no index is provided
return unicode of particular indexed value of string if index is provided
  */
/*
var a = "Ducat Education Noida"
console.log(a.charCodeAt())//return unicode of first character
for (let i in a) {
   console.log(`${a[i]}=${a.charCodeAt(i)}`)//return unicode of particular indexed value(0)
}    */


//  fromCharCode() : convert unicode into character
/*var a = "Ducat Education Noida"

for(let i=0;i<10000;i++){
    document.writeln(`${a[i]}=${String.fromCharCode(i)}|`)
    }
    */

/*
var a = "JavaScript is Scripting Language"
console.log(a.indexOf("Script"))//return first index of substring in string
console.log(a.search("Script"))//return first index of substring in string
console.log(a.lastIndexOf("Script"))//return last index of substring in string
console.log(a.includes("Script"))//return first index of substring in string

console.log(a.indexOf("php"))//return first index of substring in string
console.log(a.search("php"))//return first index of substring in string
console.log(a.lastIndexOf("php"))//return last index of substring in string
console.log(a.includes("php"))//return first index of substring in string
*/

//Copy a String into another:

/*
var a = "Ducat Education Noida"
var b=a
console.log(`orignal String:${a}`)
console.log(`copy string:${b}`)

*/


//concat():
/*
var a= "Ducat"
var b= "Education"
var c= "Noida"
var d=a+b+c
var e=a.concat(b,c)
console.log(d)
console.log(e)        */

//startsWith():return true/false
//endsWith():return true/false
/*
var a = "JavaScript is Scripting Language"

console.log(a.startsWith("Script"))
console.log(a.startsWith("Java"))*/
/*
var b=prompt("enter the string")
if(b.startsWith("www.")){
document.writeln(`${b} is a Domain name`)
}
else if(b.endsWith("@gmail.com")){
document.writeln(`${b} is a Gmail id`)
}
else{
document.writeln(`${b} is a Normal message`)
}*/

/*
var a = "JavaScript is Scripting Language"
console.log(a.toLocaleLowerCase())// convert all in small lettters
console.log(a.toLocaleLowerCase())//convert all in small lettters

console.log(a.toUpperCase())//convert all in capital letters
console.log(a.toLocaleUpperCase())//convert all in capital letters
 */

/*
var a = "JavaScript is Scripting Language"
console.log(a)
console.log(a.substr(5,10))//return 10 characters from 5th index
console.log(a.substring(5,10))//return character from 5th index to 9th index
console.log(a.slice(5,10))//return character from 5th index to 9th index
console.log(a.slice(10))//return all character from 10th index
console.log(a.slice(-10))//return  character from last 9th index*/

//var a = "JavaScript  is  Scripting  Language"
/*console.log(a.repeat(10))//to make copy of string
console.log(a.replace(" ","|"))//only one time use
console.log(a.replaceAll(" ","|"))//use all time
console.log(a)*/

//split():split a string and return an array of that splitted substring

//var a = "JavaScript  is  Scripting  Language"
/*console.log(a)
console.log(a.split())//split and return array of string
console.log(a.split(""))//split and return array all characters
console.log(a.split(" "))//split into substring and return array
console.log(a.split("a"))//split at place of a and return array of substring
*/


//Reverse a string
/*var a = "JavaScript  is  Scripting  Language"
console.log(a.split("").reverse().join())//character reverse from last
console.log(a.split(" ").reverse().join())//substring reverse from last
for(let item of a.split(" ")){
    console.log(item)
}*/


//trim():
/*
var a = "       JavaScript  is  Scripting  Language        "
console.log(a.length)
console.log(a.trim())

console.log(a.trim().length)

console.log(a.trimStart().length)
console.log(a.trimStart())


console.log(a.trimEnd().length)
console.log(a.trimEnd())*/

//localeCompare():

var a = "paras"
var b = "neelam"
console.log(a.localeCompare(b))
console.log(b.localeCompare(a))
console.log(a.localeCompare(a))
console.log(b.localeCompare(b))







