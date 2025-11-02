
const uniqueElementsOfArr = (arr1, arr2) => {
    let res = [];

    for (var i of arr1){
        if (!arr2.includes(i)) {
            res.push(i);
        }
    }
    for (var i of arr2){
        if (!arr1.includes(i)) {
            res.push(i);
        }
    }
    console.log(res);
}

uniqueElementsOfArr([1,2,3,4],[3,4,5,6])