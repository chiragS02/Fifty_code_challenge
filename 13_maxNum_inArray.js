
const maxNum = (arr) => {
    let max = arr[0];
    for (let i=0; i<arr.length; i++){
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    console.log("Max number is ",max);
    
}

maxNum([1,-3,4,6,7,9]);