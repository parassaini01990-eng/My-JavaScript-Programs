/*      * * * * *
         *     *
          *   *
           * *
            * 
            
*/
for (var i = 1; i <= 5; i++) {
    for (var j = 1; j <= i; j++) {
        process.stdout.write(` `)
    }
    for (var j = 5; j >= i; j--) {
        if (i == 1 || i == 5 || j == 5 || j == i)
            process.stdout.write(`*` + ` `)
        else
            process.stdout.write(`  `)

    }
    console.log()
}