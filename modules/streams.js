const fs = require('fs');
const fs_p = require('fs/promises');
const path = require('path');
const Stream = require('stream');

try {
	const srcPath = path.join(
		process.cwd(),
		'docs',
		'files',
		'largefile.txt'
	);
	const targetPath = path.join(
		process.cwd(),
		'docs',
		'files',
		'writeHugeText.txt'
	);


	let stream = fs.createReadStream(srcPath, {
		highWaterMark: 2 * 1024, // 2KB
		encoding: 'utf-8'
	});

	let exists = fs.existsSync(targetPath);
	if (!exists) fs.writeFile(targetPath, "", { flag: 'a' }, (err) => {
		console.log(err);
	})

	let writeStream = fs.createWriteStream(targetPath);

	// stream.on('data', (chunk) => {
	// 	// console.log('chunk', chunk)
	// 	let canProcess = writeStream.write(chunk);
	// 	console.log(canProcess);

	// 	if (!canProcess) {
	// 		stream.pause();
	// 	}

	// })
	// stream.on('end', () => {
	// 	console.log('No more data to process!!!')
	// })
	// stream.on('error', (err) => {
	// 	console.log('error while streaming!!!', err)
	// })

	// writeStream.on('drain', (data) => {
	// 	console.log('processed whole data', data);
	// 	stream.resume()
	// })

	// streaming using pipe
	// stream.pipe(writeStream);

	// streaming using pipeline
	Stream.pipeline(
		stream,
		writeStream,
		(err) => {
			if (err) {
				console.error('Pipeline failed:', err);
				return;
			}
			console.log('Pipeline completed successfully');
		}
	)
} catch (error) {
	console.log(error);
}