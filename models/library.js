const mongoose = require('mongoose');
const Joi = require('joi');
Joi.objectId = require('joi-objectid')(Joi);


const Library = mongoose.model('Library', new mongoose.Schema({
    student: {
        type: new mongoose.Schema({
            name: {
                type: String,
                required: true,
                minLength: 2,
                maxLength: 50
            },
        
            course: {
                type: String,
                required: true
            } 
        })
    },

    book: {
        type: new mongoose.Schema({
            name:{
                type: String,
                require: true
            }
        })
    },

    isLended: {
        type: Boolean,
        required: true,
        default: false
    } 
}));

function validateLibrary(lib) {
    const schema = {
      studentId: Joi.objectId().required(),
      bookId: Joi.objectId().required(),
      isLended: Joi.boolean().required()
    };
  
    return Joi.validate(lib, schema);
}
  
exports.Library = Library; 
exports.validate = validateLibrary;