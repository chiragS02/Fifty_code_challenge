
const positiveNums = (arr) => {
    var res = [];
    // for (let i=0; i<arr.length; i++){
    //     if (arr[i] >= 0) {
    //         res.push(arr[i]);
    //     }
    // }
    // 
    console.log(arr.filter(a => a>=0));
    
    console.log("Positives of array -",res);
}

positiveNums([-1,1,-2,2,-3,3]);