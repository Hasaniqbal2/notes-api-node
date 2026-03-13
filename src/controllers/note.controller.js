const Note = require('../models/note.model')

// POST /notes
async function createNote(req, res, next) {
    try {
        const { title, description } = req.body

        if (!title || !description) {
            return res.status(400).json({
                success: false,
                message: 'Title and description are required'
            })
        }

        const note = await Note.create({ title, description })

        res.status(201).json({
            success: true,
            message: 'Note created',
            note
        })
    } catch (err) {
        next(err)
    }
}

// GET /notes?page=1&limit=10
async function getAllNotes(req, res, next) {
    try {
        const page = parseInt(req.query.page) || 1
        const limit = parseInt(req.query.limit) || 10
        const skip = (page - 1) * limit

        const [notes, total] = await Promise.all([
            Note.find().skip(skip).limit(limit).sort({ createdAt: -1 }),
            Note.countDocuments()
        ])

        res.status(200).json({
            success: true,
            message: 'Notes fetched',
            total,
            page,
            pages: Math.ceil(total / limit),
            notes
        })
    } catch (err) {
        next(err)
    }
}

// PATCH /notes/:id
async function updateNote(req, res, next) {
    try {
        const { id } = req.params
        const { title, description } = req.body

        const note = await Note.findByIdAndUpdate(
            id,
            { title, description },
            { new: true, runValidators: true }   // new:true returns updated doc
        )

        if (!note) {
            return res.status(404).json({
                success: false,
                message: 'Note not found'
            })
        }

        res.status(200).json({
            success: true,
            message: 'Note updated',
            note
        })
    } catch (err) {
        next(err)
    }
}

// DELETE /notes/:id
async function deleteNote(req, res, next) {
    try {
        const { id } = req.params

        const note = await Note.findByIdAndDelete(id)

        if (!note) {
            return res.status(404).json({
                success: false,
                message: 'Note not found'
            })
        }

        res.status(200).json({
            success: true,
            message: 'Note deleted'
        })
    } catch (err) {
        next(err)
    }
}

module.exports = { createNote, getAllNotes, updateNote, deleteNote }