
const bubbleSort = (arr) => {
    
    for (let i=0;i< arr.length-1; i++){
        for (let j=0; j< arr.length - i;j++){
            if (arr[j] > arr[j+1]) {
                [arr[j], arr[j+1]] = [arr[j+1],arr[j]];
            }
        }
    }
    console.log(arr);
}

bubbleSort([2,1,4,77,66,33,5])