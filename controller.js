import { morseCode } from './morse-codes.js'

function encodetoMorse(txt){
    console.log(typeof txt);    
    const text = txt.toUpperCase() ;
    let morse = '';
    for(let char of text){
        if(morseCode[char]){
            char = morseCode[char] + ' ';
            morse += char;
        }
    }
    return morse;
}

function decodeMorse(txt){
    const morseArr = txt.trim().split('/')
    let decodedtext = '';
    morseArr.forEach(code => {
        const EachCode = code.trim().split(" ")
        EachCode.forEach(char => {
            const key = Object.keys(morseCode).find(key => morseCode[key] === char)
            if(key){
                decodedtext += key
            }
        })
        decodedtext += " "
    });   
    return decodedtext.trim();
}

export { encodetoMorse , decodeMorse }