const express = require("express");
const app = express();
const databaseConnect = require("./database");
const Book = require("./schema");

app.use(express.json());
databaseConnect();
//create a new book
app.post("/books", async (req, res) => {
    const book = await Book.create(req.body);
    res.json(book);
});
// get all books
app.get("/books", async (req, res) => {
    const books = await Book.find();
    res.json(books);
});

// get by id
app.get("/books/:id", async (req, res) => {
    const book = await Book.findById(req.params.id);
    res.json(book);
});
//get by title
app.get("/books/:title", async (req, res) => {
    const book = await Book.find({ title: req.params.title });
    res.json(book);
});

// delete by id
app.delete("/books/:id", async (req, res) => {
    await Book.findByIdAndDelete(req.params.id);
    res.json({ message: "Book deleted successfully" });
});


app.listen(5000, () => {
    console.log("Server is listening on port 5000");
}  )
