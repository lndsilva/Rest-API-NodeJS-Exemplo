const express = require('express');
const router = express.Router();
const UserController = require('../controllers/user.controller');

// Rotas REST
router.get('/', UserController.listUsers);     // GET - listar
router.get('/:id', UserController.getUser);    // GET - buscar por ID
router.post('/', UserController.createUser);   // POST - criar
router.put('/:id', UserController.updateUser); // PUT - atualizar
router.delete('/:id', UserController.deleteUser); // DELETE - remover

module.exports = router;

