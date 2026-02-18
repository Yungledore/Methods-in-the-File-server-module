var fs = require('fs');

// delete the file mynewfile2.txt:
fs.unlink('newfile.txt', function (err){
    if (err) throw err;
    console.log('File Deleted!')
})