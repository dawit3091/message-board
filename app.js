const express = require('express');
const app = express();
const path = require('path');

app.use(express.urlencoded({ extended: true }));

const indexRouter = require('./routes/index');
const newRouter = require('./routes/new');

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use('/', indexRouter);
app.use('/new', newRouter);

app.listen(3000, (err) => {
    if (err) {
        console.error('Error starting the server:', err);
    } else {
        console.log('Server is running on http://localhost:3000');
    }
});