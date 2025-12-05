// Loading Modules 
const express = require('express');
const { Student, validate } = require('../models/student')

// Calling application Instances
const router = express.Router();

// Creating HTTP Requests

// Getting the data
router.get('/', async (req, res) => {
    const stud = await Student.find().sort('name');
    res.send(stud);
});

router.get('/:id', async (req, res) => {
    const stud = await Student.findById(req.params.id);
    if(! stud) res.status(404).send("Student ID not found");
    res.send(stud);
})

//Posting the Data
router.post('/', async (req, res) => {
    const { error } = validate(req.body);

    if(error){
        res.status(400).send("Name or Course Info Required");
        return;
    }

    let stud = new Student({
        name: req.body.name,
        course: req.body.course
    })

    stud = await stud.save();
    res.send(stud);
});

//Updating the data
router.put('/:id', async (req, res) => {

    const { error } = validate(req.body);

    if(error){
        res.status(400).send(error.details[0].message);
        return;
    }

    const stud = await Student.findByIdAndUpdate(req.params.id, {
            name: req.body.name,
            course: req.body.course
        }, {new: true}
    );

    if(!stud){
        res.status(404).send('No such Student ID exists');
        return;
    }

    res.send(stud)
});

//Deleting the Data
router.delete('/:id', async (req, res) => {
    const stud = await Student.findByIdAndDelete(req.params.id);

    if(!stud){
        res.status(404).send("No such Student ID found");
        return;
    }

    res.send(stud);
})


// Exporting the Module
module.exports = router;
