// Loading all the modules
const config = require('config');
const mongoose = require('mongoose');
const express = require('express');
const student = require('./routes_SP/st_data'); 
const books = require('./routes_SP/books');
const library = require('./routes_SP/libraries');
const users = require('./routes_SP/users');
const auth = require('./routes_SP/auth');


// Calling application Instances
const app = express();

// Mounting user routes
app.use(express.json());
app.use('/api/students', student);
app.use('/api/books', books);
app.use('/api/library', library)
app.use('/api/users', users);
app.use('/api/auth', auth);

if(!config.get('jwtPrivateKey')){
    console.error('FATAL ERROR: jwtPrivateKey is not defined.');
    process.exit(1); 
}

//Connecting the Database
mongoose.connect('mongodb+srv://pranav:pranav@sp1.whpu26t.mongodb.net/?appName=SP1')
    .then(() => console.log("Connected to Database..."))
    .catch(err => console.error("Could not connect to Database..."))

// Parsing incoming JSON requests

// Setting up Port and Listening
const port = 2000;
app.listen(port, () => {
    console.log(`Listening to port ${port}...`);
})