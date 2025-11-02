
const sumOfArray = (arr) => {
    var result = 0;
    for (var i=0; i< arr.length; i++){
        result += arr[i];
    }
    console.log("Sum of array "+result);
    
}

sumOfArray([1,2,3,4])