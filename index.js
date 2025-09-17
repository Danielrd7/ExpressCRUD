const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

app.get('/hello/get', (req, res) => {
  res.send('Hello, World!');
});

app.post('/hello', (req, res) => {
  res.send('Created item');
});

app.put('/hello/:id', (req, res) => {
  res.send(`Updated item with id: ${req.params.id}`);
});

app.delete('/hello/:id', (req, res) => {
  res.send(`Deleted item with id: ${req.params.id}`);
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
