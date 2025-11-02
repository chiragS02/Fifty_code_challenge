
const avgArr = (arr) => {
    let avg =0;
    for(let i=0; i< arr.length; i++){
        avg += arr[i];
    }
    console.log("Average of array -",avg/arr.length);
}

avgArr([1,2,3,4,5]);