const {readFile} = require('fs');

const data = readFile('bigfile.txt','utf8',(err,data) => {
    console.log('Finish read file');
});

console.log('Continue doing other stuff');