/*              
 Arrays:
->  collection of hetrogenious (different) items(js/php/phython)
->  arrange in contigious order
->  can contains duplicate items
->  mutable datatype :supports updation i.e. insertion, deletion etc

Note   :   array index always starts from zero.

Syntax:
var arrayobject=[item1,item2,item3,......,itemN]
                                                                        */

//1st type to create an array using array literal style
/*
var a=[10,20,30,40,50]

console.log(a[0])   
console.log(a[1])   
console.log(a[7])   
console.log(a[16])   
console.log(a[100])   
console.log(a)   */

//2nd type to create an array using empty array
/*
var a=[]
a[0]=10
a[1]=140
a[2]=190
a[10]=160
a[100]=610
a[107]=510
a[209]=60
a[467]=70
console.log(a)
console.log(a.length)   */

//3rd type  :  array constructor
/*
var a=Array()
a[0]=10
a[1]=20
a[10]=30
a[14]=40
a[16]=50
a[20]=60
a[30]=70
a[50]=80
a[100]=90
console.log(a)*/

//var a=Array(1,3,5,8,45,67,89 ,100,200)
//var a=Array(1,3)
/*var a=Array(10)
console.log(a)
console.log(a.length)*/


//Accessing array elements using for loop
/*
var a=[10,20,40,60,80]
for(var i=0;i<a.length;i++){
    console.log(a[i])
}                         */


// Accessing array elements using while loop
/*
var a=[10,20,40,60,80]
let i=0
while(i<a.length){
console.log(a[i])
i++
}*/


//Accessing array elements using do while loop
/*
var a=[10,20,40,60,80]
let i=0
do{
    console.log(a[i])
i++}
while(i<a.length)*/

//Accessing array elements using for in loop

/*
var a=[10,20,40,60,80]
for(let i in a){
    console.log(a[i])
}*/


//Accessing array elements using for of loop
/*
var a=[10,20,40,60,80]
for(let i of a){
    console.log(i)
}*/

//               methods    :    
// To convert an array into string

//toString : convert an array into string and use ,as separator
//join     : convert an array into string and can specify separator bydefault use , as separator

var a = [10, 20, 40, 60, 80]
console.log(a)
console.log(a.toString())
console.log(a.join())
console.log(a.join("|"))
console.log(a.join("&"))
console.log(a.join("^"))
console.log(a.join("*"))
console.log(a.join("#"))
console.log(a.join("@"))
console.log(a.join("-$$$-"))


