const fs = require('fs')
const path = require('path')

try {
	let filename = path.join(process.cwd(), 'docs', 'random.txt');

	fs.watch(filename, (event, filename) => {
		console.log('Event', event)
		console.log('filename', filename)
	})

	fs.watch(filename, (curr, prev) => {
		console.log('curr', curr)
		console.log('prev', prev)
	})
} catch (error) {
	console.log('error', error.message)
}