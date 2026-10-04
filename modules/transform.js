const fs = require('fs');
const fs_p = require('fs/promises');
const path = require('path');
const { Transform, pipeline } = require('stream');
const { createGzip } = require('zlib');

try {
	const srcPath = path.join(
		process.cwd(),
		'docs',
		'random.txt'
	);
	const targetPath = path.join(
		process.cwd(),
		'docs',
		'files',
		'transformed.gz'
	);

	let readStream = fs.createReadStream(srcPath, {
		highWaterMark: 2 * 1024, // 2KB
		encoding: 'utf-8'
	});

	let exists = fs.existsSync(targetPath);
	if (!exists) fs.writeFile(targetPath, "", { flag: 'a' }, (err) => {
		console.log(err);
	})

	let writeStream = fs.createWriteStream(targetPath);

	// upper
	const uppercase = new Transform({
		transform(chunk, encoding, callback) {
			try {
				callback(null, chunk.toString().toUpperCase())
			} catch (error) {
				callback(error)
			}
		}
	})


	// using single transform
	// pipeline(
	// 	readStream,
	// 	uppercase,
	// 	writeStream,
	// 	(err) => {
	// 		if (err) {
	// 			console.error('Pipeline failed:', err);
	// 			return;
	// 		}
	// 		console.log('Pipeline completed successfully');
	// 	}
	// )

	// multiple transforms on same

	pipeline(
		readStream,
		uppercase,
		createGzip(),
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