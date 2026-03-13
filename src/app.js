const express = require('express')
const noteModel = require('./models/note.model')
const errorHandler = require('./middleware/errorHandler')
const {
    createNote,
    getAllNotes,
    updateNote,
    deleteNote
} = require('./controllers/note.controller')

const app = express()
app.use(express.json())

// Routes defined directly on app
app.post('/notes', createNote)
app.get('/notes', getAllNotes)
app.patch('/notes/:id', updateNote)
app.delete('/notes/:id', deleteNote)

// 404 handler
app.use((req, res) => {
    res.status(404).json({ success: false, message: 'Route not found' })
})

// Error handler
app.use(errorHandler)

module.exports = app