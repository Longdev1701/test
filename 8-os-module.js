// CommonJS, every file is module (by default)
// Modules - Encapsulation Code (only share minimum)

const names = require('./4-name');
const sayHi = require('./5-utils');
const data = require('./6-alternative-flavor')
require('./7-mind-grenade')

sayHi(names.long)
sayHi(names.marry)
sayHi(names.nhi)

const { log } = require('console')
const os = require('os')

// info about current user
const user = os.userInfo()



// method returns the system uptime in seconds

console.log(`The System Uptime is ${os.uptime()} seconds `);


const currentOS = {
    name: os.type(),
    release: os.release(),
    totalMem: os.totalmem(),
    freeMem: os.freemem(),
}

console.log(currentOS);



