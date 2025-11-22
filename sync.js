const {readFileSync} = require('fs');

console.log('Start');

const data = readFileSync('bigfile.txt','utf8');

console.log('Finish');