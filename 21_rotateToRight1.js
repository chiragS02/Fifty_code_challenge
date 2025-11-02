
const rotateRight = (arr) => {
    var last = arr.pop();
    arr.unshift(last);
    console.log(arr);
    
}

rotateRight([1,2,3,4])