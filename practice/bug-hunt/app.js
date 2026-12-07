const express = require("express");
const app = express();

const books = [
    { id: 1, title: "Eloquent JavaScript" },
    { id: 2, title: "You Don't Know JS" }
];

let nextId = 3;

const logger = (req, res, next) => {
    console.log(req.method, req.url);
    next();
};

app.use(logger);
app.use(express.json());

app.get("/books", (req, res) => {
    res.json(books);
});

app.get("/books/:id", (req, res) => {
    const id = Number(req.params.id);
    const book = books.find((b) => b.id === id);

    if (!book) {
        return res.status(404).json({ message: "Book not found" });
    }

    res.json(book);
});

app.post("/books", (req, res) => {
    const { title } = req.body;

    if (!title) {
        return res.status(400).json({ message: "Title is required" });
    }

    const book = { id: nextId++, title };
    books.push(book);
    res.status(201).json(book);
});

app.use((req, res) => {
    res.status(404).json({ message: "Route not found" });
});

app.listen(3000, () => {
    console.log("Bug hunt server on port 3000");
});