/*  OOPS:
->stands for Object Oriented Programming System
->designed by Bjarne Stroustroup(C++ founder)
->it is a programming concept which help us to 
achieve following approaches from the programming.

Approaches:

1.  Abstraction  :  data hiding(js doesn't support it)

2.  Encapsulation:  bind data & function in a single unit

3.  Polymorphism :  one object many form
a.  MethodOverloading:  js doesn't support it

b.  constructors and destructors:   we can use userdefined constructor 
in js but we can't use user defined destructor

c.  MethodOverriding: if both parents and child class 
    having same named method then child class override parent's member
    
d. Operator Overloding: js doesn't support it 

4.  Inheritance  :  code reusability

class is required to implement oops.


class :
->  blueprint of objects
->  collection of properties and behaviour
->  collection of data member(variables) and member function(method)
->  template ,doesn't take space in memory
->  logical Entity 


object :
->  instance of class that executes the class 
->  object is created by new keyword
->  when object is created, it takes space in memory like other variable 
->  we can make n objects of a class ,each object has 
    same properties and behaviour but values may be different


Syntax:
class className{
    constructor(){
      // ------ 
    }
    
    methodName1() {
     //------  
    }
    methodName2(){
        //-----
    }
    
} */
//  example:    class without constructor
/*
class Test{
       
        show(){
            console.log("In show of Test class")

        }
        display(){
            console.log("In display of Test class")

        }

    }
    var obj=new Test()
    obj.show()
    obj.display()*/


//Example 2:
/*
class Add {
    setData(a, b) {
        this.a = a
        this.b = b
        this.sum = a+b
    }
    display() {

        console.log(`${this.a}+${this.b}=${this.sum}`)
    }
}
var obj1=new Add()
obj1.setData(10,20)
obj1.display()

var obj2=new Add()
obj2.setData(102,209)
obj2.display()


var obj3=new Add()
obj3.display()*/

//example:class with constructor
/*
class Test{
    constructor(){
        console.log("In constructor of class")
    }
    show(){
        console.log("In show of Test class")

    }
    display(){
        console.log("In display of Test class")

    }

}
var obj1=new Test()
obj1.show()
obj1.display()

var obj2=new Test()
obj2.show()
obj2.display()

var obj3=new Test()
obj3.show()
obj3.display()*/




//Example 2:
/*
class Add {
constructor(a=0,b=0) {
        this.a = a
        this.b = b
        this.sum = a+b
    }
    display() {

        console.log(`${this.a}+${this.b}=${this.sum}`)
    }
}
var obj1=new Add(10,20)
obj1.display()

var obj2=new Add(100,300)
obj2.display()


var obj3=new Add()
obj3.display()*/


/*Types of Inheritance:
1.Single Inheritance
2.Multilevel Inheritance
3.Hierarchical Inheritance
*/

//Syntax:
/*
class Parent{
   //-----
   //----- 
}
class Child{
//---
//----

Note:   child class can access only those Number of member
        of parent class which child doesn't have.
}*/
//  example:
/*
class Parent{

    show1(){
console.log("In show1() of parent class")
    }
    display(){
console.log("In display() of parent class")//overriden method

    }
}
class Child extends Parent{
 
    show2(){
console.log("In show2() of child class")

    }
    display(){
console.log("In display() of child class")

    }
}   
var obj=new Child()
obj.show1()
obj.show2()
obj.display()*/

// How to access Overriden Method of Parent class in child class
/*
class Parent{

    show1(){
console.log("In show1() of parent class")
    }
    display(){
console.log("In display() of parent class")//overriden method

    }
}
class Child extends Parent{
 
    show2(){
        super.display()       //accessing overridden method
console.log("In show2() of child class")

    }
    display(){
console.log("In display() of child class")

    }
}   
var obj=new Child()
obj.show1()
obj.show2()
obj.display()       */



//  constructor in parent class
/*
class Parent{
    constructor(){
        console.log("constructing class parent")
    }
    show(){
        console.log(" In show() of parent class ")

    }
}
class Child extends Parent{
    display(){
        console.log("In display() of child class")
    }
}
var obj=new Child()
obj.show()
obj.display()
*/


//   constructor in child class
/*
class Parent{
    constructor(){
        console.log("constructing class parent")
    }
    show(){
        console.log(" In show() of parent class ")

    }
}
class Child extends Parent{

    constructor(){
        //super()
        console.log("constructing class child")
    }
    display(){
        console.log("In display() of child class")
    }
}
var obj=new Child()
obj.show()
obj.display()
                */


//  Single Inheritance:single child class inherit a single parent class
/*
class Parent {
    constructor(a, b) {
        this.a = a
        this.b = b
    }
}
class Child extends Parent {
    display() {
        console.log(`"Display of child class a=${this.a} and b= ${this.b}`)
    }
}
var obj = new Child(100, 200)
obj.display()*/


//  Multilevel Inheritance :  when a child class inherit another child class
/*
class Parent {
    constructor() {
        this.a = [10,20,30,40,50,60,70,80,90,100]
    }
}
class Child1 extends Parent {
    display() {
        console.log(`${this.a}`)
    }
}
class Child2 extends Child1 {
    reverse() {
        this.a.reverse()
    }
}
var obj = new Child2()
console.log("Orignal Array:")
obj.display()

obj.reverse()
console.log("Reversed Array:")
obj.display()*/


//  Hierarchical Inheritance: when a single parent class inherit by more than one child class
class Parent{
    constructor(a,b){
        this.a=a
        this.b=b
    }
}
class Add extends Parent{
    display(){
        console.log(`${this.a}+${this.b}=${this.a+this.b}`)
    }
}
class Sub extends Parent{
    display(){
        console.log(`${this.a}-${this.b}=${this.a-this.b}`)
    }
}
class Mul extends Parent{
    display(){
        console.log(`${this.a}*${this.b}=${this.a*this.b}`)
    }
}
class Div extends Parent{
    display(){
        console.log(`${this.a}/${this.b}=${this.a/this.b}`)
    }}

class Mod extends Parent{

    display(){
        console.log(`${this.a}%${this.b}=${this.a%this.b}`)
    }
}
class Pow extends Parent{
    display(){
        console.log(`${this.a}**${this.b}=${this.a**this.b}`)
    }
}
var obj=new Add(10,20)
var obj2=new Sub(20,10)
var obj3=new Mul(10,20)
var obj4=new Div(20,10)
var obj5=new Mod(10,20)
var obj6=new Pow(10,2)

obj.display()
obj2.display()
obj3.display()
obj4.display()
obj5.display()
obj6.display()











