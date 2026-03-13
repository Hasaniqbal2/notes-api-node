const mongoose = require('mongoose')

const noteSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Title is required'],
        trim: true
    },
    description: {
        type: String,
        required: [true, 'Description is required'],
        trim: true
    }
}, { timestamps: true })   // adds createdAt and updatedAt automatically

const Note = mongoose.model('Note', noteSchema)

module.exports = Note