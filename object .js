/*  Objects   :   store information in pair of keys and values.

//syntax:   var obj = {key1 : value1, key2 : value2,....}
   key -> store values
object -> store key and values

->   keys must be unique: ex-student id
->   values may be duplicate:ex-student mobile no,student whatsapp no
->   mutable data type (changable)
 */

//  There are three ways to store information in object:

//1.  Object Literal:
/*
var emp = {
    id      : 1001,          // key: id  , value: 1001
    Name    : "Paras",
    Mobile  : 8791671027,   //  key1 : value(same)
    Whatsapp: 8791671027,  //   key2 : value(same)
    Dsg     : "Developer",
    Salary  : 1000000,
    City    : "Modinagar",
    State   : "UP"
}
console.log(emp)   
*/

//  2.Empty Object Literal(constant):
/*
    var emp   = {}
emp.id        = 1001
emp.name      = "Neelam"
emp["salary"] = 100000
emp['city']   = "Modinagar"
emp[`state`]  = "UP"
console.log(emp)         */


// 3. new Object()
/*
        var emp =new Object()
emp.id          = 1001
emp.name        = "Neelam"
emp["salary"]  = 100000
emp['city']    = "Modinagar"
emp[`state`]   = "UP"
console.log(emp)         */

//Accessing Object values with the help of keys.
/*
var emp = {}
emp.id = 1001
emp.name = "Neelam"
emp["salary"] = 100000
emp['city'] = "Modinagar"
emp[`state`] = "UP"
console.log(emp)
//console.log(emp.id)
//console.log(emp.state)
*/

//Accessing Object Values Through Loop
/*
for (let key in emp) {
    console.log(`${key}=${emp[key]}`)
}
    */


//existing object:
/*
var emp = {}
emp.id = 1001
emp.name = "Neelam"
emp["salary"] = 100000
emp['city'] = "Modinagar"
emp[`state`] = "UP"
console.log(emp)   */
/*
//Adding an item to existing Object:
emp.gmail="parassaini0190@gmail.com"
emp["WhatsApp"]="8791671027"
emp[`phone`]="8791671027"
emp['subject']="Java Fullstack"
console.log(emp)

*/

//  deleting object item
/*
delete emp["salary"]
delete emp['city']
delete emp[`state`]
console.log(emp)   */

//  Nesting of Objects   :    object inside object
/*
var emp = {
    id      : 1001,          // key: id  , value: 1001
    Name    : "Paras",
    Mobile  : 8791671027,   //  key1 : value(same)
    Whatsapp: 8791671027,  //   key2 : value(same)
    Dsg     : "Java Developer",

    Address: {
        AddressLine1: {
            Location: "Gate No2 Home no 421",
            Nearby  :"Ram Temple"
        },

        AddressLine2: {
            Locality: "Harmukhpuri" ,
            City:"Modinagar"
        },
        AddressLine3: {
            Pincode: "201204",
            State: "UP"
        },
    },
}
console.log(emp)
console.log(emp.Address.AddressLine1)
console.log(emp.Address.AddressLine3.Pincode)
console.log(emp.Address.AddressLine3.State)
console.log(emp.Address.AddressLine2.City)              */

//Function/Methods in Objects   :  when we use function inside object is called method.
/*
var obj = {
    a: 10,
    b: 20,
    display1() {
        console.log(`In display1 a=${obj.a} and b=${obj.b}`)
    },
    display2(){
        console.log(`In display2 a=${this.a} and b=${this.b}`)
    },
    display3:function() {//key:value
        console.log(`In display3 a=${obj.a} and b=${obj.b}`)
    },
    display4:function() {//key:value
        console.log(`In display4 a=${this.a} and b=${this.b}`)
    },
    display5:()=> {//key:value
        console.log(`In display5 a=${obj.a} and b=${obj.b}`)
    },
    display6:()=> {//key:value
        console.log(`In display6 a=${this.a} and b=${this.b}`)//never use this in fat arrow  function
    },
}
obj.display1()
obj.display2()
obj.display3()
obj.display4()
obj.display5()
obj.display6()*/

/*  In object, we can use either object name or  this keyword to access or define object property. */

/*Note:
In fat arrow method,never use this keyword to represents current object because this keyword represents global object.
*/


/*
var emp = {
    id: 10001,          // key: id  , value: 1001
    name: "Paras",
    mobile: "8791671027",   //  key1 : value(same)
    whatsapp: "8791671027",  //   key2 : value(same)
    dsg: "Java Developer",
    basicSalary: 1500000,
    // ta:emp.basicSalary*5/100        //emp is not a complete object so
    complete() {

        this.ta = this.basicSalary * 5 / 100
        this.da = this.basicSalary * 8 / 100
        this.Hra = this.basicSalary * 12 / 100
        this.ma = this.basicSalary * 15 / 100
        this.gross = this.basicSalary + this.ta + this.da + this.Hra + this.ma
        this.itax = this.basicSalary * 15 / 100
        this.net = this.gross - this.itax
    },
    display() {

        console.log(`     
                   Id       :   ${this.id}
                 Name       :   ${this.name}
               Mobile       :   ${this.mobile}
             Whatsapp       :   ${this.whatsapp}
                  Dsg       :   ${this.dsg}
         Basic Salary       :   ${this.basicSalary}
                  DA        :   ${this.da}
                 HRA        :   ${this.Hra}
                  MA        :   ${this.ma}
                Gross       :   ${this.gross}
             IncomeTax      :   ${this.itax}
            Net Salary      :   ${this.net}       
                                           `)

    },
}
emp.complete()
emp.display()                          */


//getter/setter







//Object Destructuring:
/*
var emp = {
   id: 10001,              // key: id  , value: 1001
   name: "Paras",
   mobile: "8791671027",   // key1 : value(same)
   whatsapp: "8791671027", // key2 : value(same)
   dsg: "Java Developer",
   basicSalary: 1500000
}
var {id,name,mobile,whatsapp,dsg,basicSalary}=emp

console.log(`
   Employee Id     :    ${id} 
   Name            :    ${name}
   Mobile          :    ${mobile}
   Whatsapp        :    ${whatsapp}
   Dsg             :    ${dsg}
   Basic Salary    :    ${basicSalary}
                                                    `)   */


//Object Constructor:
/*
var Employee=function(id ,name,dsg,salary,city,state){
    this.id=id
    this.name=name
    this.dsg=dsg
    this.salary=salary
    this.city
    this.state=state

}
var emp1=new Employee(1001 ,"paras", "developer",4000000,"Modinagar","UP")
var emp2=new Employee(1002 ,"prerna", "developer",3000000,"Meerut","UP")
var emp3=new Employee(1003 ,"neelam", "developer",5000000,"Noida","UP")
console.log(emp1)
console.log(emp2)
console.log(emp3)
*/

/*
var Employee=function(id ,name,dsg,salary,city,state){
    this.id=id
    this.name=name
    this.dsg=dsg
    this.salary=salary
    this.city
    this.state=state
    this.cmp="Ducat"

}
var emp1=new Employee(1001 ,"paras", "developer",4000000,"Modinagar","UP")
var emp2=new Employee(1002 ,"prerna", "developer",3000000,"Meerut","UP")
var emp3=new Employee(1003 ,"neelam", "developer",5000000,"Noida","UP")
console.log(emp1)
console.log(emp2)
console.log(emp3)*/

//Object prototype:
/*
var Employee = function (id, name, dsg, salary, city, state) {
    this.id = id
    this.name = name
    this.dsg = dsg
    this.salary = salary
    this.city
    this.state = state

}
Employee.prototype.cmp = "Ducat"
Employee.prototype.display = function () {
    console.log(`Employee Id:${this.id}
    Name  :     ${this.name}
    Dsg   :     ${this.dsg}
    Salary:     ${this.salary}
    City  :     ${this.city}
   State  :     ${this.state}
  Company :     ${this.cmp}  `)
}
var emp1 = new Employee(1001, "paras", "developer", 4000000, "Modinagar", "UP")
var emp2 = new Employee(1002, "prerna", "developer", 3000000, "Meerut", "UP")
var emp3 = new Employee(1003, "neelam", "developer", 5000000, "Noida", "UP")
emp1.display()
emp2.display()
emp3.display()     */


//Object Methods:
//  Object.keys():return array of keys
// Object.values() :return array of values
// Object.entries() :return array pair of keys and values 
 /* 
var emp={
    id   :  1001,
    name :  "paras",
    dsg  :  "developer",
    city :  "Modinagar",
    state:  "UP"
}
console.log(Object.keys(emp))
console.log(Object.values(emp))
console.log(Object.entries(emp))*/


//Object.assign():
/*
var obj1={
    a:10,
    b:20
}
var obj2={}

//obj2=obj1//shallow copy:reference of one object share to other object

Object.assign(obj2,obj1)//Deep copy

console.log(obj1,obj2)
obj2.a=100
obj2.b=200
console.log(obj1,obj2)*/

//Object.create():make one object prototype to other
/*
var obj1={a:10,
          b:20
}
var obj2=Object.create(obj1)
console.log(obj2)
console.log(obj2.a,obj2.b)*/


//  Object.frozen():
//Object.freeze():

var emp={
    id   :  1001,
    name :  "paras",
    dsg  :  "developer",
    city :  "Modinagar",
    state:  "UP"
}
//console.log(Object.isFrozen(emp))
/*
Object.freeze(emp)//nothing done
emp.email="paras@gmail.com"//insert
delete emp.state//delete
emp.city="Noida"//update
console.log(emp)          */


//console.log(Object.isSealed(emp))
/*
Object.seal(emp)//only update
emp.email="paras@gmail.com"//insert
delete emp.state//delete
emp.city="Noida"//update
console.log(emp)          */


  //Object.getOwnPropertyDescriptor(Object,property):
  /*
console.log(Object.getOwnPropertyDescriptor(emp,"id"))
console.log(Object.getOwnPropertyDescriptor(emp,"name"))*/


//Object.setPrototypeOf(Object,prototype):
/*Object.setPrototypeOf(emp,{
    cmp:"Ducat"
})

//Object.getPrototype(object):

Object.getPrototypeOf(object)
console.log(Object.getPrototypeOf(emp)) */


//Object.is():compare objects elements
/*
console.log(Object.is(emp.id,1001))//true
console.log(Object.is(emp.id,1001))//true  */

//Object.defineProperty(Object,StylePropertyMap,description):
/*
Object.defineProperty(emp,"email",{
value:"parassaini@gmail.com",
writable:true,          //email   :   insert
enumerable:true,   //value(gmail)  :   visible    
configurable:true// (email)       :    delete
})
emp.email="neelam@gmail.com"
delete emp.email
console.log(emp)   */


//Object.defineProperties(Object,{property:description1,property2:description2})
Object.defineProperties(emp,
    {
    email:{
         value:"paras@gmail.com",
         Writable:false,
         configurable:false,
         enumerable:true
        },
phone:{
  value:"8791671027",
         Writable:false,
         configurable:false,
         enumerable:true  
}
    })
    console.log(emp)