const express = require('express')
const fs_p = require('fs/promises');
const path = require('path');
const app = express();




app.get('/app', async (req, res, next) => {

	let fileData = await fs_p.readFile(path.join(
		process.cwd(), 'docs', 'random.txt'
	), 'utf-8');
	// let fileData = await fs_p.readFile(path.join(
	// 	process.cwd(), 'docs', 'random.png'
	// ));
	// res.setHeader('Content-type', 'image/png')
	// res.end(fileData)
	res.send(fileData)
	next()

})

app.listen(3000, () => {
	console.log('Server running on port 3000');
});