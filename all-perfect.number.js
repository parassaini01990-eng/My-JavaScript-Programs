for (let n = 1; n <= 10000; n++) {
    var sum = 0
    for (let i = 1; i <= n / 2; i++) {
        if (n % i === 0) {
            sum = sum + i
        }

    }
    if (sum === n) {
        console.log(`${n}`)
    }
}