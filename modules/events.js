// import event source
let EventEmitter = require('events');

let event = new EventEmitter();


// 1. Basics of working with events
// const saveUser = () => {
// 	console.log('1. User saved into system');
// };

// const createPermissions = () => {
// 	console.log('2. Permissions creations started');
// }

// // register an event
// event.on('userRegistered', saveUser)
// event.on('userRegistered', createPermissions)

// event.on('error', err => {
// 	console.log('From error event', err)
// })


// // activate or emit an event
// event.emit('userRegistered');
// event.emit('userRegistered');
// event.emit('userRegistered');
// event.emit('userRegistered');

// event.emit('error')

// // terminating the events
// // event.off('userRegistered', saveUser)
// event.emit('userRegistered');

// //
// // event.off('userRegistered', createPermissions)
// event.emit('userRegistered');


// // 2. Registering event for 1 time use

// const updateUser = () => {
// 	console.log('User got updated');

// }
// event.once('updateUser', updateUser)

// event.emit('updateUser')
// event.emit('updateUser')
// event.emit('updateUser')

// count of invoked event

// console.log(event.listenerCount('userRegistered'))


// 3. Pass data to events
// const signOut = (name = null, id = null, role = 'user') => {
// 	console.log(`User details : {Name: ${name}, Id: ${id}, Role = ${role}} logged out!!!`);

// }

// event.on('signOut', signOut);

// event.emit('signOut', 'Jigar', 100, 'Admin')