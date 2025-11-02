
const isPrime = (n) => {
    if(n < 2) return false;
    if (n == 2) return true;

    var maxDiv = Math.sqrt(n);
    for (let i=3;i<=maxDiv; i++){
        if (n % i == 0) {
            return false;
        }
    }
    return true;
}

const res =isPrime(235334340);
console.log(res);
