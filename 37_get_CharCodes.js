
const getCharCodes = (s) => {
    let res = [];

    for(let i=0; i< s.length; i++){
        let code = s.charCodeAt(i);
        res.push(code);
    }
    console.log(res);
}

getCharCodes("a b c");