
const sumOfNumsFromString = (str) => {
    var arr = str.split(",");
    var sum =0;

    for (let n of arr){
        sum += parseFloat(n);
    }
    console.log(sum);
    
}

sumOfNumsFromString("1.5,2.5,2.5,1.5")