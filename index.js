import {program} from 'commander'
import { encodetoMorse , decodeMorse} from './controller.js'

program
.name("Morse")
.description("A simple CLI tool to encode and decode Morse code")
.version("1.0.0")
.option('-e, --encode <text>', 'Encode text to Morse code')
.option('-d, --decode <morse>', 'Decode Morse code to text')
.parse();

const options = program.opts();

console.log("options are", options);

if(options.encode){  
    const morse = encodetoMorse(options.encode);
    console.log("Encoded Morse Code:", morse);    
}
else if(options.decode){
    const normalTxt = decodeMorse(options.decode);
    console.log("Decoded text is: ",normalTxt);    
}
else{
    console.log("Please provide either --encode or --decode option.");
}
