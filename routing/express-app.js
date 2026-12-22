// lets create standard routing in nodejs that handles multiple standalone applications
const cwd = process.cwd();

const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();

// import routes
const userRouter = require('./routers/user.router')
const productRouter = require('./routers/product.router');



// parse incoming object as json
app.use(express.json())

// mount routes
app.use('/users', userRouter)
app.use('/products', productRouter)

app.listen('3000', () => {
	console.log(`Server listening on port 3000`);
})	