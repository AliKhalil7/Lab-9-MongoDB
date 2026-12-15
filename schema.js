
const mongoose = require('mongoose');
const booksSchema = new mongoose.Schema({
    id: Number,
    title: String,
    author: String
});
module.exports = mongoose.model('Book', booksSchema);