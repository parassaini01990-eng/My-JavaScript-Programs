/*Number+Number=Number
boolean+boolean=Number
boolean+Number=Number
one String +(Number,String,boolean)=String    */


/*  '+' operator */

console.log(13+2)//15
console.log(13+"2")//132
console.log("13"+2)//132
console.log("13"+"2")//132
console.log("13"+true)//13true
console.log(true+false)//1
console.log(true+0)//1
console.log("13"+"true")//13true
console.log("true"+2)//true2
console.log("true"+true)//truetrue
console.log("1"+false)//1false
console.log("13"+"false")//13false
console.log("false"+"false")//false
console.log("true"+"false")//truefalse
console.log("13"+true)//13true
console.log(true+false)//1
console.log(true+0)//1
console.log("13"+"true")//13true
console.log("true"+2)//true2
console.log("true"+true)//truetrue
console.log("1"+false)//1false
console.log("13"+"false")//13false
console.log("false"+"false")//false
console.log("true"+"false")// truefalse            */

/*   '-' operator   */

console.log(13-2)//11
console.log(13-"2")//11
console.log("13"-2)//11
console.log("13"-"2")//11
console.log("13"-true)//12
console.log(true-false)//1
console.log(true-0)//1
console.log("13"-"true")//NaN
console.log("true"-2)//NaN
console.log("true"-true)//NaN
console.log("1"-false)//1
console.log("13"-"false")//NaN
console.log("false"-"false")//NaN
console.log("true"-"false")//NaN
console.log("13"-"true")//NaN
console.log("true"-2)//NaN
console.log("true"-true)//NaN
console.log("1"-false)//1
console.log("13"-"false")//NaN
console.log("false"-"false")//NaN
console.log("true"-"false")// NaN  


/*  '*' operator  */

console.log(13*2)//26
console.log(13*"2")//26
console.log("13"*2)//26
console.log("13"*"2")//26
console.log("13"*true)//13
console.log(true*false)//0
console.log(true*0)//0
console.log("13"*"true")//NaN
console.log("true"*2)//NaN
console.log("true"*true)//NaN
console.log("1"*false)//0
console.log("13"*"false")//NaN
console.log("false"*"false")//NaN
console.log("true"*"false")//NaN     

/*  '/' operator   */  


console.log(13/2)//6.5
console.log(13/"2")//6.5
console.log("13"/2)//6.5
console.log("13"/"2")//6.5
console.log("13"/true)//13
console.log(true/false)//Infinity
console.log(true/0)//Infinity
console.log("13"/"true")//NaN(Not any Number)
console.log("true"/2)//NaN
console.log("true"/true)//NaN
console.log("1"/false)//Infinity
console.log("13"/"false")//NaN
console.log("false"/"false")//NaN
console.log("true"/"false")//NaN 
console.log(true/true) // 1                   


/*  '%' operator    */


console.log(13%2)//1
console.log(13%"2")//1
console.log("13"%2)//1
console.log("13"%"2")//1
console.log("13"%true)/0
console.log(true%false)//NaN
console.log(true%0)//NaN
console.log("13"%"true")//NaN(Not any Number)
console.log("true"%2)//NaN
console.log("true"%true)//NaN
console.log("1"%false)//NaN
console.log("13"%"false")//NaN
console.log("false"%"false")//NaN
console.log("true"%"false")//NaN 
console.log(true%true) // 0        


/*     '**'  operator            */
console.log(13**6)
console.log(13**"6")
console.log("13"**"6")


20 * 5 % 200 * 5 % 450 + 45 / 20 * 4 * 9 % 70 - 3 * (10 * 5 % 40 * 2 ** 5 % 20)
20 * 5 % 200 * 5 % 450 + 45 / 20 * 4 * 9 % 70 - 3 * (10 * 5 % 40 * 32 % 20)
20 * 5 % 200 * 5 % 450 + 45 / 20 * 4 * 9 % 70 - 3 * (50 % 40 * 32 % 20)
20 * 5 % 200 * 5 % 450 + 45 / 20 * 4 * 9 % 70 - 3 * (10 * 32 % 20)
20 * 5 % 200 * 5 % 450 + 45 / 20 * 4 * 9 % 70 - 3 * (320 % 20)
20 * 5 % 200 * 5 % 450 + 45 / 20 * 4 * 9 % 70 - 3 * 0
100 % 200 * 5 % 450 + 45 / 20 * 4 * 9 % 70 - 0
100 * 5 % 450 + 45 / 20 * 4 * 9 % 70 - 0
500 % 450 + 45 / 20 * 4 * 9 % 70 - 0
50 + 45 / 20 * 4 * 9 % 70 - 0
50 + 2.25 * 4 * 9 % 70 - 0
50 + 9 * 9 % 70 - 0
50 + 81 % 70 - 0
50 + 11 - 0
61 - 0
61
