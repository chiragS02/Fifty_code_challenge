
const distinctNums = (arr) => {
    let res = [];

    for(let el of arr){
        if (! res.includes(el)) {
            res.push(el);
        }
    }
    console.log(res);
}

distinctNums([1,1,2,2,3,3])