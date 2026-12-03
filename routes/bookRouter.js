const express = require('express');
const router = express.Router();

router.get('/books', 
    function(req, res) {
        res.send("List of books");
    }
)

router.post('/books', 
    function(req, res) {
        res.send("Add a new book");
    }
)

module.exports = router;