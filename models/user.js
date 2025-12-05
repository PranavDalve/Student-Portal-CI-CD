const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const _ = require('lodash');
const Joi = require('joi');
const jwt = require('jsonwebtoken')
const config = require('config');


const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        minLength: 5,
        maxLength: 50
    },

    email: {
        type: String,
        required: true,
        minLength: 5,
        maxLength: 225,
        unique: true
    },

    password:{
        type: String,
        required: true,
        minLength: 5,
        maxLength: 1024
    },

    isAdmin: Boolean
})

userSchema.methods.generateAuthToken = function(){
    const token = jwt.sign({ _id: this._id, isAdmin: this.isAdmin}, config.get('jwtPrivateKey'))
    return token;
}

const User = new mongoose.model('User', userSchema)

function validateUsers(user){
    const schema = {
        name: Joi.string().min(5).max(50).required(),
        email: Joi.string().min(5).max(225).required().email(),
        password: Joi.string().min(5).max(1024).required()
    }

    return Joi.validate(user, schema);
}

exports.validate = validateUsers;
exports.User = User;