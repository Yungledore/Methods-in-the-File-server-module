var fs = require('fs')
fs.writeFile('contentfile.txt', 'the content of this file has now been changed.', function (err){
    if (err) throw err;
    console.log('content has been changed')
})