/*for(let n=1;n<=20;n++){
    console.log(`Table of ${n} is:`)
    for(let i=1;i<=10;i++){
        console.log(`${n}*${i}=${n*i}`)
    }
}*/

for (let n = 1; n <= 20; n++) {
    document.writeln(`Table of ${n} is:<br>`)
    for (let i = 1; i <= 10; i++) {
        document.writeln(`${n}*${i}=${n * i}<br>`)
    }
}