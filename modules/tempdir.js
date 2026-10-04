const os = require('os');
const fs = require('fs');
const path = require('path');

let tempDir = os.tmpdir();
let dirName = 'test-';

let tempDirPath = path.join(tempDir, dirName);

fs.mkdtemp(tempDirPath, {
	recursive: true
}, (err) => {
	console.log(err)
})