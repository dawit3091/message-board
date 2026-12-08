const express = require('express');
const router = express.Router();

const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date()
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date()
  }
]



router.get('/', (req, res) => {
    res.render('index', {
        title: 'The Message Board',
        messages,
        posted: req.query.posted === '1'
    });
});

router.post('/new', (req, res) => {
    const user = typeof req.body.user === 'string' ? req.body.user.trim() : '';
    const text = typeof req.body.text === 'string' ? req.body.text.trim() : '';
    const errors = [];

    if (!user || user.length > 32) {
        errors.push('Your name must be between 1 and 32 characters.');
    }
    if (!text || text.length > 280) {
        errors.push('Your message must be between 1 and 280 characters.');
    }

    if (errors.length > 0) {
        return res.status(400).render('form', {
            title: 'Write a message',
            errors,
            values: { user, text }
        });
    }

    messages.push({ text, user, added: new Date() });
    res.redirect('/?posted=1');
});

module.exports = router;