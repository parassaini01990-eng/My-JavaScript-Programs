/*
    AAAAA
    BBBBB
    CCCCC
    DDDDD
    EEEEE

*/
/*
for(var i=1;i<=5;i++){
for(var j=1;j<=5;j++){
     process.stdout.write(`${String.fromCharCode(i+64)}`)
}
    console.log()}*/

/* 
ABCDE
ABCDE
ABCDE
ABCDE
ABCDE
 
*/

/* for(var i=1;i<=5;i++){
for(var j=1;j<=5;j++){
   process.stdout.write(`${String.fromCharCode(j+64)}`)
}
  console.log()}*/

/*
ABCDE
BCDEF
CDEFG
DEFGH
EFGHI
 
*/
for (var i = 1; i <= 5; i++) {
     for (var j = 1; j <= 5; j++) {
          process.stdout.write(`${String.fromCharCode(i + j - 1 + 64)}`)
     }
     console.log()
}