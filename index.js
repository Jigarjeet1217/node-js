const fs = require('fs/promises');
const path = require('path');
try {

	// cleanup docs dir
	async function cleanDirectories() {

		let files = await fs.readdir(path.join(process.cwd(), 'docs'), {
			withFileTypes: true
		});
		files = files.filter(v => v.isDirectory());


		// it will error out if dir is not empty
		for (let dir of files) {
			await fs.rmdir(path.join(
				dir.parentPath,
				dir.name
			), {
				recursive: true,
				force: true
			});
		}
	}

	// (async () => {
	// 	await cleanDirectories()
	// })()


	// loadmodules
	async function loadModules(scanPath = path.join(process.cwd(), 'modules')) {
		return await fs.readdir(scanPath, { withFileTypes: true })
	}


	let filesToLoad = ['directories.js'];
	(async () => {
		try {
			let modules = await loadModules();

			for (let mod of modules) {
				if (mod.isDirectory()) await loadModules(path.join(mod.parentPath, mod.name));
				if (mod.isFile()) require(path.join(
					mod.parentPath,
					mod.name
				))
			}
		} catch (err) {
			console.log('Error while scanning modules', err)
		}
	})()

} catch (error) {
	console.log('Error while loading modules', error)
}