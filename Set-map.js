/*  Set():
->  Set contains unique elements
->  remove duplicate elements
->  doesn't support indexing
 */

//How to make a Set using  new Set():
/*
var a=[10,20,20,20,20,20,20,30,30,30,30,40,40,40,40,40]//array
var b= new Set(a)//duplicate elements remove while making Set of array
var c=Array.from(b)//now convert Set into array again
console.log(a)//prints actual array
console.log(b)//return Set
console.log(c)//return Array after removing duplicate elements         */


//add item to Set :  add element to Set(one by one)
/*
var a=[10,20,20,20,20,20,20,30,30,30,30,40,40,40,40,40]//array
var b= new Set(a)//duplicate elements remove while making Set of array
console.log(b)//return Set
b.add(50)//set b + 50
b.add()//set b+undefined
b.add()//undefined already add in set b that's why not added again
b.add()//undefined already add in set b that's why not added again
b.add()//undefined already add in set b that's why not added again
b.add()//undefined already add in set b that's why not added again
b.add(10)//already add in set b that's why not added again
b.add(20)//already add in set b that's why not added again
b.add(30)//already add in set b that's why not added again
b.add(40)//already add in set b that's why not added again
console.log(b)//return Set b + 50 + undefined    */



//  Delete item to Set: delete element from Set one by one 
/*
b.delete (50)        //delete 50  remains:(Set b + undefined)
b.delete ()         //delete undefined :remain(Set b)
b.delete ()        // undefined  already deleted 
b.delete ()        // undefined already deleted 
b.delete(60)      //not exist in Set b that's why not deleted
console.log(b)*/

//  Note: the element  will be added if it doesn't contain  already in Set
//if  add(blank): undefined add in Set.
//  Note: the element  will be deleted if it contains in Set


//  clear(): remove all items from Set
/*
b.clear()//remove all items
console.log(b)//empty Set
                               */


// (property)-> size: return size of Set
//console.log(b.size)


//  has(): return true if it exist in Set else false
/*
console.log(b.has(50))  //exist:true
console.log(b.has(600))//doesn't exist:false
console.log(b.has())  //exist:true           */


/*  values  :  return containing all values
    keys    :  return containing  all keys
  entries   :  return containing pair of keys and values
    
    Note:   keys = values
    */

    /*
console.log(b.keys())
console.log(b.values())
console.log(b.entries())*/


/* Map :   collection of items but in pair of keys and values
           keys must be unique but values may be duplicate
           if we use duplicate key in a map then updated key will be used

           keys=>values

*/
//how to make a map

var emp=new Map([
    [`id`,1001],
    [`name`,"paras"],
    [`dsg`,"developer"],
    [`salary`,5000000],
    [`city`,"Modinagar"],
    [`state`,"UP"]
])
console.log(emp)
emp.set(`id`,10002)//key is duplicate so updated key  will be used
emp.set(`email`,`paras@gmail.com`)//add in map
console.log(emp)

//delete 
/*emp.delete(`name`)//exist:delete
emp.delete(`state`)//exist:delete
emp.delete(`pincode`)//doesn't exist: not delete
console.log(emp)*/


//clear():
//emp.clear()//remove all items
//console.log(emp)

//size: return size of map
console.log(emp.size)


//has():
console.log(emp.has(`pincode`))//doesn't exist :false
console.log(emp.has(``))//doesn't exist :false
console.log(emp.has(`email`))// exist :true


//get():    return value of particular key if it exist else return undefined
console.log(emp.get(`id`))//exist:  return value of id
console.log(emp.get(`name`))//exist:  return value of name
console.log(emp.get())//doesn't exist:  return undefined


/*  values:
    keys:
    entries
 */

    console.log(emp.keys())//return containing all keys in map
    console.log(emp.values())//return containing all values in map
    console.log(emp.entries())//return containing pair of keys and values in map