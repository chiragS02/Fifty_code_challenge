
const capitalizeWords = (str) => {
    var res ="";

    for (let i=0; i< str.length ; i++){
        var currChr = str[i];
        var prevChr = i > 0 ? str[i-1]:" ";

        if (!isSeperator(currChr) && isSeperator(prevChr)) {
            currChr = currChr.toUpperCase();
        }
        res += currChr;
    }
    console.log(res);
}

function isSeperator(c) {
    const seperators = [" ","\t","\r",",",";",".","!","?"];
    return seperators.includes(c);
}

capitalizeWords("a b c d,asd")