const express = require('express');

const app = express();

app.use(express.json());
app.use(express.static('public'));

let todos = [];

app.get('/', (req, res) => {
    res.send('Todo DevOps API Running 🚀');
});

app.get('/todos', (req, res) => {
    res.json(todos);
});

app.post('/todos', (req, res) => {
    const todo = req.body;

    todos.push(todo);

    res.json({
        message: "Todo added successfully",
        todo
    });
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});