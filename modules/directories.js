const fs = require('fs')
const fs_p = require('fs/promises')
const path = require('path')

// directories to create
let cwd = process.cwd();

let dirs = [
	path.join(cwd, 'docs', 'logs/apps'),
	path.join(cwd, 'docs', 'files'),
	path.join(cwd, 'docs', 'uploads/docs/images'),
	path.join(cwd, 'docs', 'uploads/docs/pdfs'),
	path.join(cwd, 'docs', 'exports'),
];

function getRandomDir() {
	return Math.floor(Math.random() * dirs.length);
}

async function readDir(dir) {
	return await fs_p.readdir(dir, {
		withFileTypes: true,
		// recursive: true // use recursive true to recursvely scan dira
	});
}

async function createDirectories() {
	for (let dir of dirs) {
		let created = await fs_p.mkdir(dir, {
			recursive: true
		})
		// console.log('dir', dir);
	}
}

async function sleep(ms) {
	return new Promise(resolve => setTimeout(resolve, ms))
}

(async () => {
	try {
		await createDirectories();
		await sleep(2)

		// copy documents from root level docs into respective docs folder
		let files = await readDir(path.join(cwd, 'docs'));
		files = files.filter(v => v.isFile());
		for (let file of files) {
			let targetPath = path.join(
				dirs[getRandomDir()],
				file.name
			);
			let srcPath = path.join(
				file.parentPath,
				file.name
			);

			// console.log('Copying:');
			// console.log('  From:', srcPath);
			// console.log('  To:', targetPath);

			let targetExists = await fs.existsSync(targetPath);
			if (targetExists) {
				// remove target files first
				await fs_p.unlink(targetPath)
			}
			await fs_p.copyFile(srcPath, targetPath)
		}
	} catch (error) {
		console.log('Error while creating directories', error.code, error.message);
	}
})()