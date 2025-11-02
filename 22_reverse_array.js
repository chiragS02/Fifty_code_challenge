
const reverseArray = (arr) => {
    let res = [];

    for(var i= arr.length-1; i >=0; i--){
        res.push(arr[i]);
    }
    console.log(res);
    
}

reverseArray([1,2,3,4,5])