const { Book, validate } = require('../models/book');
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');

router.get('/', async(req, res) => {
    const book = await Book.find().sort('name');
    res.send(book);
})

router.post('/', [auth, admin], async (req, res) => {

    const{ error } = validate(req.body);
    if(error) return res.status(400).send("Name not valid or not Entered");

    let book = new Book({
        name: req.body.name
    })

    book = await book.save()
    res.send(book);
});

router.put('/:id', async (req, res) =>{

    const{ error } = validate(req.body);
    if(error) return res.status(400).send("Name not valid or not Entered");

    const book = await Book.findByIdAndUpdate(req.params.id, {
        name: req.body.name
    }, { new: true });

    if(!book) return res.status(400).send('Book not found');

    res.send(book);
});

router.delete("/:id", [auth, admin], async (req, res) => {

    const book = await Book.findByIdAndDelete(req.params.id);

    if(!book) return res.status(400).send('Book not found');

    res.send(`Book deleted: ${book}`);
})

module.exports = router;

