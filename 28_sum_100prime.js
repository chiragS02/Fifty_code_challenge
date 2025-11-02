
const sumOfPrime = (n) => {
    var foundPrimes = 0;
    var i = 2;
    var sum = 0;

    while (foundPrimes < n) {
        if (isPrime(i)) {
            foundPrimes++;
            sum += i;
        }
        i++;
    }
    console.log(sum);
    
    return sum;
}

function isPrime(n) {
    if (n < 2) return false;
    if (n == 2) return true;

    var maxDiv = Math.sqrt(n);
    for (let i=2; i<= maxDiv; i++){
        if (n % i === 0) {
            return false;
        }
    }
    return true;
}

sumOfPrime(3);