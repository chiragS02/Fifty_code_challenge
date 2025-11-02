
const primeDistances = (n) => {
    let lastPrime = 2;
    let i = lastPrime +1;
    let foundPrimes = 1;

    while (foundPrimes < n) {
        if (isPrime(i)) {
            console.log(i-lastPrime," ",i,"-",lastPrime);
            foundPrimes++;
            lastPrime = i;
            
        }
        i++;
    }
}

function isPrime(n) {
    if(n < 2) return false;
    if(n === 2) return true;

    let maxDiv = Math.sqrt(n);
    for (let i=2; i<= maxDiv; i++){
        if (n%i === 0) {
            return false;
        }
    }
    return true;
}

primeDistances(4)