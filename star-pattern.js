/*  *
    **
    ***
    ****
    *****
    */

/*
    for(var i=1;i<=5;i++){
        for(var j=1;j<=i;j++){
process.stdout.write(`*`)
 }
 console.log()
}*/

/*
1
12
123
1234
12345

 */

/*
    for(var i=1;i<=5;i++){
        for(var j=1;j<=i;j++){
process.stdout.write(`${j}`)
 }
 console.log()
}*/

/*

1
22
333
4444
55555   */


/*
for(var i=1;i<=5;i++){
    for(var j=1;j<=i;j++){
        process.stdout.write(`${i}`)
    }
    console.log()
}*/


/*
1
23
345
4567
56789
*/
/*
for(var i=1;i<=5;i++){
    for(var j=1;j<=i;j++){
        process.stdout.write(`${i+j-1}`)
    }
    console.log()
}*/

/*
1
00
111
0000
11111  */
/*
for(var i=1;i<=5;i++){
    for(var j=1;j<=i;j++){
        process.stdout.write(`${i%2}`)
    }
    console.log()
}*/


/*
1
10
101
1010
10101
*/

/*
for(var i=1;i<=5;i++){
    for(var j=1;j<=i;j++){
        process.stdout.write(`${j%2}`)
    }
    console.log()
}*/


/*
1
01
101
0101
10101
*/

/*
for(var i=1;i<=5;i++){
    for(var j=1;j<=i;j++){
        process.stdout.write(`${(i+j-1)%2}`)
    }
    console.log()
}*/

/*
1
01
010
1010
10101
*/

for(var i=1;i<=5;i++){
    for(var j=1;j<=i;j++){
        if((i+j)%2==0)
        process.stdout.write(`1`)////prooooooo
    else
        process.stdout.write(`0`)

    }
    console.log()
}

/*  
A
AB
ABC
ABCD
ABCDE
*/

/*
for(var i=1;i<=5;i++){
    for(var j=1;j<=i;j++){
        process.stdout.write(`${String.fromCharCode(j+64)}`)
    }
    console.log()
}*/

/*
A
BB
CCC
DDDD
EEEEE

*/
/*
for(var i=1;i<=5;i++){
    for(var j=1;j<=i;j++){
        process.stdout.write(`${String.fromCharCode(i+64)}`)
    }
    console.log()
}
   
/*
A
BC
CDE
DEFG
EFGHI
*/


/*
for(var i=1;i<=5;i++){
    for(var j=1;j<=i;j++){
        process.stdout.write(`${String.fromCharCode(i+j-1+64)}`)
    }
    console.log()
}
*/

/*
*****
****
***
**
*

*/

/*
for(var i=1;i<=5;i++){
    for(var j=5;j>=i;j--){
        process.stdout.write(`*`)
    }
    console.log()
}*/

/*        *
         **
        ***
       ****
      *****

*/
/*for(var i=1;i<=5;i++){
    for(var j=4;j>=i;j--){
        process.stdout.write(` `)}
    for(var j=1;j<=i;j++){
        process.stdout.write(`*`)

    }
    console.log()}*/

    /*

              *
            *   *
          *   *   *
        *   *   *   * 
      *   *   *   *   *
    
    */
 /*  
for(var i=1;i<=5;i++){
    for(var j=4;j>=i;j--){
        process.stdout.write(`  `)

    }
    for(var j=1;j<=i;j++){
        process.stdout.write(`  * `)
    }
    console.log()
}
*/
/*
              *
             * *
            *   *
           *     *
          * * * * *
*/

/*
for(var i=1;i<=5;i++){
    for(var j=4;j>=i;j--){
        process.stdout.write(` `)

    }
    for(var j=1;j<=i;j++){
        if(i==1||i==5||j==1||j==i)
        process.stdout.write(`* `)
    else
        process.stdout.write(`  `)

    }
    console.log()
}*/