const express = require('express')
const router =express.Router()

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



router.get('/', (req,res)=>{
    res.render('index', {title: 'mini messageboard', messages: messages });
})
router.post('/new', (req, res) => {
    const { user, text } = req.body;
    if (user && text) {
        messages.push({
            text: text,
            user: user,
            added: new Date()
        });
    }
    res.redirect('/');
});
module.exports = router;