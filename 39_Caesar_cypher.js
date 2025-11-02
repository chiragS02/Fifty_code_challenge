function mod(n, p){
    return ((n%p)+p)%p;
}

const encrypt = (msg, key) => {
    let encMsg = "";

    for(let i=0; i< msg.length; i++){
        let code = msg.charCodeAt(i);
        if (code >= 65 && code <= 65+26-1) {
            code -=65;
            code = mod(code+key, 26);
            code += 65;
        }
        encMsg += String.fromCharCode(code);
    }
    console.log(encMsg);
    return encMsg;
}

const decrypt = (msg, key) => {
    console.log(encrypt(msg, key* -1));
}


const textEnc = encrypt("ABCD", 13);
const textDecrypt = decrypt(textEnc, 13);