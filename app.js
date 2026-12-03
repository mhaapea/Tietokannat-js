var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
const booksRouter = require('./routes/bookRouter');

var app = express();

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/api', booksRouter);


app.get('/example', 
    function(request, response) {
        response.send('I am an example');
        console.log('I am an example');
    }
)

app.get('/example/:name',
    function(request, response) {
        response.send('Hello ' + request.params.name);
    }
)

app.use(
    function(request, response, next) {
        console.log('The common middleware is called');
        next();
    }
)

app.use('/example',
    function(request, response, next) {
        console.log('The example middleware is called');
        next();
    }
)

module.exports = app;
