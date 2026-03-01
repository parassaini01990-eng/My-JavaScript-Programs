/*
keyword             type                life              scope

var           function level      till function           within function
let           block level         till block              within block 
const         block level         till block              within block
no keyword    global              all over program        all over program
                                                               */
/*
function test(){
    if(true){
        a=10//global variable
    var b=20//function level 
    let c=30//block level
  const d=40//block level
    console.log(`in if block a=${a} b=${b} c=${c} d=${d}`)
}
    console.log(` outside if block a=${a} b=${b}`)
}
   // console.log(`a=${a}`)    :    a is not defined
test()
    console.log(` in main global scope a=${a}`)

function sample(){
    console.log(` in sample function a=${a}`)

}sample()*/

//Redeclaration:
/*
var a=10                       //declare
console.log(`a=${a}`)
var a=20                      //redeclare(possible) bcoz of hoisting
console.log(`a=${a}`)
*/

/*
let a=10                       //declare
console.log(`a=${a}`)
let a=20                      //redeclare( not possible) bcoz of hoisting
console.log(`a=${a}`)
 */

/*
const a=10                       //declare
console.log(`a=${a}`)
const a=20                      //redeclare( not possible) bcoz of hoisting
console.log(`a=${a}`)    */

//updation   :  var , let , const

/*
var a=10
a++//10
console.log(a)//11 (update)                  */

/*
let a=10
a++//10
console.log(a)//11 (update)                  */  

/*
const a=10
a++//not update
console.log(a)   // only print       */