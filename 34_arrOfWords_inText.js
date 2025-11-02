
const getWords = (str) => {
    let startWord = -1;
    let res = [];

    for(let i=0; i<= str.length; i++){
        let c = i < str.length ? str[i]:" ";

        if (!isSeperator(c) && startWord < 0) {
            startWord = i;
        }
        if (isSeperator(c) && startWord >= 0) {
            let word = str.substring(startWord,i);
            res.push(word);
            startWord = -1;
        }
    }
    console.log(res);
    
}

function isSeperator(c) {
    const seperators = [" ","\t","\r",",",";",".","!","?"];
    return seperators.includes(c);
}

getWords("abc , aa ccc bbgddm, ffr")