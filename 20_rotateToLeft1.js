
const leftRotate = (arr) => {
    var first = arr.shift();
    arr.push(first);
    console.log(arr);
}

leftRotate([1,2,3,4])