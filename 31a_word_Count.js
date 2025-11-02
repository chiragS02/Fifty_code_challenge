
const countWords = (str) => {
    var wasSeperator = true;
    var words = 0;

    for(var c of str){
        if (isSeperator(c)) {
            wasSeperator =true;
            continue;
        }
        if (wasSeperator) {
            words++;
            wasSeperator=false;
        }
    }
    console.log(words);
}

function isSeperator(c) {
    const seperators = [" ","\t","\r",",",";",".","!","?"];
    return seperators.includes(c);
}

countWords("abc   cddd,wwee,asd  ll?")