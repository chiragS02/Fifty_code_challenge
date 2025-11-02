
const getPrimes = (nPrimes, startAt) => {
    var ar = [];

    var i = startAt;

    while (ar.length < nPrimes) {
        if ((isPrime(i))) {
            ar.push(i);
        }
        i++;
    }
    console.log(ar);
    return ar;
}

const isPrime = (n) => {
    if(n < 2) return false;
    if(n == 2) return true;

    var maxDiv = Math.sqrt(n);

    for(var i= 2; i<=maxDiv ; i++){
        if (n%i ==0) {
            return false;
        }
    }
    return true;
}

getPrimes(10,20);