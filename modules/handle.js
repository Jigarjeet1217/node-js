
(async () => {
	const fs = require('fs/promises')
	const path = require('path')
	try {
		let filename = path.join(process.cwd(), 'docs', 'random.txt');

		let handle = await fs.open(filename, 'r');
		let data = await handle.readFile('utf-8');
		console.log(data);
		handle.close()

	} catch (error) {
		console.log('error', error.message)
	}
}
)()