const fs = require('fs')
const fs_p = require('fs/promises')
const path = require('path')

try {
	let filename = path.join(process.cwd(), 'docs', 'random.txt');

	// async variant

	// with utf-8 encoding, node handles the non-ascii characters too
	fs.readFile(filename, 'utf-8', (err, data) => {
		if (err) {
			return (err.code + err.message);
		}
		// way 1 use buffer.toString()
		// console.log(data.toString())

		// way 2 pass encoding
		console.log(data)
	})

	// sync variant
	let fd = fs.readFileSync(filename, 'utf-8');
	// console.log(fd);

	// promises version
	(async () => {
		try {
			let data = await fs_p.readFile(filename, 'utf-8');
			// console.log(data);

			// reading binary files
			let binaryFile = await fs_p.readFile(
				path.join(
					process.cwd(),
					'docs',
					'one.pdf'
				)
			)
			console.log(binaryFile)


			// playing with buffer type
			let textString = 'Hello, I am Jigar';
			let buffer = Buffer.from(textString);
			console.log(buffer);
			console.log(buffer.toString('ascii'));
			console.log(buffer.subarray(0, 5).toString())
			console.log(Buffer.byteLength('😂', 'utf-8'))

			// allocate the buffer memory
			let size100 = Buffer.alloc(100);
			console.log(size100);

			let s100 = Buffer.allocUnsafe(100);
			console.log(s100);

		} catch (e) {
			console.log(e);
		}
	})()


} catch (error) {
	console.log('error', error.message)
}