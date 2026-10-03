const fs = require('fs/promises');
const path = require('path');
try {
	// loadmodules

	async function loadModules(scanPath = path.join(process.cwd(), 'modules')) {
		return await fs.readdir(scanPath, { withFileTypes: true })
	}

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