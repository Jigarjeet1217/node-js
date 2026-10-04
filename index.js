const fs = require('fs/promises');
const path = require('path');
try {

	// cleanup docs dir
	async function cleanDirectories() {

		let files = await fs.readdir(path.join(process.cwd(), 'docs', 'files'), {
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

	async function getDirectoryStats(dir) {

		let scannedDirectory = await fs.readdir(dir, {
			withFileTypes: true, recursive: true
		})

		for (let file of scannedDirectory) {
			let stats =
				await fs.stat(path.join(
					file.parentPath,
					file.name
				));

			// permissions 
			let mode = stats.mode.toString(8);
			// returns something like 100644, 100666
			// 

			if (file.isFile()) {
				console.log('FILE', file.name, stats)

			}
			if (file.isDirectory()) {
				console.log('DIR', file.name, stats)
			}

			console.log('PERMISSIONS', mode);
		}
	}


	(async () => {
		try {
			// await cleanDirectories()

			// get stats of particular directory
			let dirToScan = [
				path.join(process.cwd(), 'docs')
			]

			// for (let dir of dirToScan) {
			// await getDirectoryStats(dir);
			// }
		} catch (error) {
			console.log(error);
		}
	})()


	// loadmodules
	async function loadModules(scanPath = path.join(process.cwd(), 'modules')) {
		return await fs.readdir(scanPath, { withFileTypes: true })
	}


	let filesToLoad = ['server.js', 'tempdir.js'];
	(async () => {
		try {
			let modules = await loadModules();

			for (let mod of modules) {
				if (mod.isDirectory()) await loadModules(path.join(mod.parentPath, mod.name));
				if (mod.isFile() && filesToLoad.includes(mod.name)) require(path.join(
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