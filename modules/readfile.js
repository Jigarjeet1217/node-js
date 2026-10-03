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
		let data = await fs_p.readFile(filename, 'utf-8');
		console.log(data);

	})()




} catch (error) {
	console.log('error', error.message)
}