const mongoose = require('mongoose');
const Joi = require('joi')

const Book = mongoose.model('Book', new mongoose.Schema({
    name:{
        type: String,
        require: true
    }
}));

function validateBook(book){
    const schema = {
        name: Joi.string().required()
    }

    return Joi.validate(book, schema);
}

exports.Book = Book;
exports.validate = validateBook;
