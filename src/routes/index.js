const express = require('express');
const router = express.Router();
const usersController = require('../controllers/users.controller');

router.get('/:id', usersController.findOne);
router.get('/', usersController.findAll);
router.post('/', usersController.createUser);
router.put('/', usersController.updateUser);
router.delete('/', usersController.removeUser);

module.exports = router;