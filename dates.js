//  To set date and time

/* 1st style:  */

// new Date():  return current date and time
/*
var a=new Date()
console.log(a)
console.log(a.toString())//return day,dateand time(IST)
console.log(a.toDateString())//return day and date
console.log(a.toTimeString())//return time
console.log(a.toLocaleString())//return  short date and time
console.log(a.toLocaleDateString())//return short date
console.log(a.toLocaleTimeString())//return short time     */


/* 2nd style */

//  new Date(year,month,day,hour,minute,second,milisecond)
/*
console.log(new Date(2027,8,7,12,80,45,2000).toLocaleString())
console.log(new Date(2027,8,7,12,80,45).toLocaleString())
console.log(new Date(2027,8,7,12,80).toLocaleString())
console.log(new Date(2027,8,7,12).toLocaleString())
console.log(new Date(2027,8,7).toLocaleString())
console.log(new Date(2027,8).toLocaleString())
console.log(new Date(2027).toLocaleString()) // since 1 jan 1970  */


//3rd style: new Date(miliseconds)
console.log(new Date(3000000000).toLocaleString())

//4th style :new Date(Date String)
console.log(new Date("2027-9-12").toLocaleString())

//to get date and time
var a=new Date()
console.log(a.getFullYear())
console.log(a.getMonth())
console.log(a.getDay())//week day
console.log(a.getDate())
console.log(a.getHours())
console.log(a.getMinutes())
console.log(a.getSeconds())
console.log(a.getMilliseconds())
console.log(a.getTime())//miliseconds since 1 jan 1970
console.log(Date.now())//miliseconds since 1 jan 1970