// Loading modules
const mongoose = require('mongoose');
const Joi = require('joi');

// Creating Schema for Database
const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        minLength: 2,
        maxLength: 50
    },

    course: {
        type: String,
        required: true
    },
    isAdmin: {
        type: Boolean,
        default: false
    }
});

//Creating the DB Model
const Student = mongoose.model('Student', studentSchema);

//Validating fields with Joi
function validateStudent(student){
    const schema = {
        name: Joi.string().min(2).max(50).required(),
        course: Joi.string().min(2).max(50).required()
    }

    return Joi.validate(student, schema);
}

// Exporting the functions and Models
exports.Student = Student;
exports.validate = validateStudent;