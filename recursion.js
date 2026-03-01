//            Recursion   :   when a function call itself.

//Example:
/*
var a=0   //0->1->2>3>4>5->6(a:global variable)

function fun(){

a++//  0->1->2->3->4->5(f)

console.log("in fun function")//print:0 1 2 3 4

if(a<5)
      fun()
console.log("back to fun function")//0 1 2 3 4
}
console.log("in  main global scope")
fun()
console.log("back to  main global scope")      */



function fun(a) {         //(a:local variable)

      a++//  0->1->2->3->4->5(f)

      console.log("in fun function")//print:0 1 2 3 4

      if (a < 5)
            fun(a)
      console.log("back to fun function")//0 1 2 3 4
}
console.log("in  main global scope")
fun(0)
console.log("back to  main global scope")


