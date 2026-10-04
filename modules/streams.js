const fs = require('fs');
const fs_p = require('fs/promises');
const path = require('path');

try {
	const srcPath = path.join(
		process.cwd(),
		'docs',
		'files',
		'largefile.txt'
	);

	let streams = fs.createReadStream(srcPath, {
		highWaterMark: 2 * 1024, // 2KB
		encoding: 'utf-8'
	});

	streams.on('data', (chunk) => {
		console.log('chunk', chunk)
	})
	streams.on('end', () => {
		console.log('No more data to process!!!')
	})
	streams.on('error', (err) => {
		console.log('error while streaming!!!', err)
	})

} catch (error) {
	console.log(error);
}