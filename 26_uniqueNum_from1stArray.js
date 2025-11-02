
const unqEleFrom1stArr = (arr1, arr2) => {
    var res = [];

    for(let el of arr1){
        if (!arr2.includes(el)) {
            res.push(el);
        }
    }
    console.log(res);
}

unqEleFrom1stArr([1,2,3,4,5,6],[-1,2,-2,4,-5,6])