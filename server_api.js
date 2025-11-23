const express = require('express');
const app = express();
const port = 3000;

app.use(express.json()); // Middleware to parse JSON request bodies

// Examplo de um recurso de usuário 'users'
let users = []; // Armazenamento de dados em memória para demonstração

// GET busca todos os usuários
app.get('/users', (req, res) => {
    res.json(users);
});

//GET busca um único usuário por ID
app.get('/users/:id', (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id));
    if (!user) return res.status(404).send('User not found.');
    res.json(user);
});

// POST (criar) um novo usuário
app.post('/users', (req, res) => {
    const newUser = { id: users.length + 1, name: req.body.name };
    users.push(newUser);
    res.status(201).json(newUser);
});

// PUT (alterar) um usuário existente
app.put('/users/:id', (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id));
    if (!user) return res.status(404).send('User not found.');
    user.name = req.body.name;
    res.json(user);
});

// DELETE apaga um usuário pelo ID
app.delete('/users/:id', (req, res) => {
    const index = users.findIndex(u => u.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).send('User not found.');
    const deletedUser = users.splice(index, 1);
    res.json(deletedUser);
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
