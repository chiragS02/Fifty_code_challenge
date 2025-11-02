
const mergeArray = (arr1,arr2) => {
    let res = [];
    for(var i of arr1){
        res.push(i);
    }
    for(var i of arr2){
        res.push(i);
    }
    console.log(res);
}

mergeArray([1,2,3],[4,5,6])