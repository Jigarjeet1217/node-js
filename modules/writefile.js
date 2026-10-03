const fs = require('fs')
const fs_p = require('fs/promises')
const path = require('path')

try {
	let filename = path.join(process.cwd(), 'docs', 'new.txt');
	let file2 = path.join(process.cwd(), 'docs', 'new2.txt');
	let writeOptions = {
		encoding: 'utf-8',
		mode: 0o666,
		flag: 'wx'
	}

	// check if file already exists change mode to append
	let exists = fs.existsSync(filename)
	if (exists) writeOptions.flag = 'a'

	let textToWrite = 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem. Nulla consequat massa quis enim. Donec pede justo, fringilla vel, aliquet nec, vulputate eget, arcu. In enim justo, rhoncus ut, imperdiet a, venenatis vitae, justo. Nullam dictum felis eu pede mollis pretium. Integer tincidunt. Cras dapibus. Vivamus elementum semper nisi. Aenean vulputate eleifend tellus. Aenean leo ligula, porttitor eu, consequat vitae, eleifend ac, enim. Aliquam lorem ante, dapibus in, viverra quis, feugiat a, tellus. Phasellus viverra nulla ut metus varius laoreet. Quisque rutrum. Aenean imperdiet. Etiam ultricies nisi vel augue. Curabitur ullamcorper ultricies nisi. Nam eget dui. Etiam rhoncus. Maecenas tempus, tellus eget condimentum rhoncus, sem quam semper libero, sit amet adipiscing sem neque sed ipsum. Nam quam nunc, blandit vel, luctus pulvinar, hendrerit id, lorem. Maecenas nec odio et ante tincidunt tempus. Donec vitae sapien ut libero venenatis faucibus. Nullam quis ante. Etiam sit amet orci eget eros faucibus tincidunt. Duis leo. Sed fringilla mauris sit amet nibh. Donec sodales sagittis magna. Sed consequat, leo eget bibendum sodales, augue velit cursus nunc,'

	// async variant
	fs.writeFile(filename, textToWrite, writeOptions, (err) => {
		if (err) {
			return (err.code + err.message);
		}
	})

	// sync variant
	let fd = fs.writeFileSync(filename, textToWrite, writeOptions);
	// console.log(fd);

	// promises version
	(async () => {
		try {
			let data = await fs_p.writeFile(filename, textToWrite, writeOptions);
			// console.log(data);

		} catch (e) {
			console.log(e);
		}
	})()


	// append to file
	fs.appendFileSync(file2, textToWrite);


} catch (error) {
	console.log('error', error.message)
}