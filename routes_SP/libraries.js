const express = require('express');
const { Library, validate } = require('../models/library');
const { Student } = require('../models/student');
const { Book } = require('../models/book');
const router = express.Router();

router.post('/', async (req, res) => {
    const { error } = validate(req.body);
    if(error) return res.status(400).send(error.details[0].message);

    const student = await Student.findById(req.body.studentId);
    if(!student) return res.status(400).send("No such student found");

    const book = await Book.findById(req.body.bookId);
    if(!book) return res.status(400).send("No such Book found");

    let library = new Library({
        student: {
            _id: student._id,
            name: student.name,
            course: student.course
        },

        book: {
            _id: book._id,
            name: book.name
        }
    })

    library = await library.save();
    res.send(library);
})

module.exports = router;