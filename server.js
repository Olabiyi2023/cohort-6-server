// step 1: Import the express module
const express = require('express'); 

// step 2: Create an instance of express
const app = express();


// body parsing middleware to parse JSON request bodies
app.use(express.json());

const studentInfo = [
    { name: 'John', age: 25, grade: 'A' },
    { name: 'Jane', age: 22, grade: 'B' },
    { name: 'Doe', age: 24, grade: 'C' }    
];

app.get('/all-data', (req, res) => {
    res.json(studentInfo[0]);
});

// step 3: Define a route handler for GET requests to the root URL ('/')
app.get('/', (req, res) => {
    res.send('Hello, World! Welcome to Express.js');
});

app.get('/about', (req, res) => {
    res.send('This is the about page');
});
app.get('/contact', (req, res) => {
    res.send('This is the contact page');
});


// step 4: start listening on a port 3000
app.listen(3000, function() {
    console.log('Server is up and running');
});

