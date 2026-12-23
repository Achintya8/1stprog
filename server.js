const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

let books = [
  { id: 1, title: 'The Lord of the Rings', author: 'J.R.R. Tolkien', price: 25.00, quantity: 10 },
  { id: 2, title: 'Pride and Prejudice', author: 'Jane Austen', price: 15.50, quantity: 5 },
  { id: 3, title: 'To Kill a Mockingbird', author: 'Harper Lee', price: 10.00, quantity: 7 }
];

let nextId = 4;

app.get('/books', (req, res) => {
  res.status(200).json(books);
});


app.get('/books/:id', (req, res) => {

  const book = books.find(b => b.id === parseInt(req.params.id));

  if (!book) {
    return res.status(404).send("Book not found");
  }

  res.status(200).json(book);
});


app.post('/books', (req, res) => {

  const newBook = {
    id: nextId++,
    title: req.body.title,
    author: req.body.author,
    price: req.body.price,
    quantity: req.body.quantity
  };

  books.push(newBook);

  res.status(201).json(newBook);
});


app.put('/books/:id', (req, res) => {

  const book = books.find(b => b.id === parseInt(req.params.id));

  if (!book) {
    return res.status(404).send("Book not found");
  }

  book.title = req.body.title;
  book.author = req.body.author;
  book.price = req.body.price;
  book.quantity = req.body.quantity;

  res.status(200).json(book);
});


app.patch('/books/:id', (req, res) => {

  const book = books.find(b => b.id === parseInt(req.params.id));

  if (!book) {
    return res.status(404).send("Book not found");
  }

  Object.assign(book, req.body);

  res.status(200).json(book);
});


app.delete('/books/:id', (req, res) => {

  const book = books.find(b => b.id === parseInt(req.params.id));

  if (!book) {
    return res.status(404).send("Book not found");
  }

  books.splice(books.indexOf(book), 1);

  res.status(200).json({ message: "Book deleted successfully" });
});


app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
