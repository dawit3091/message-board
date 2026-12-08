const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.render('form', {
        title: 'Write a message',
        errors: [],
        values: { user: '', text: '' }
    });
});

module.exports = router;