
const sumOfDigits = (n) => {
    const s = n.toString();
    let sum =0;

    for (let num of s){
        const digit = parseInt(num);
        sum += digit;
    }
    console.log("Sum of digits is ",sum);
}

sumOfDigits(1011);