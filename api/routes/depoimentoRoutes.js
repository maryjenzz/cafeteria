const express = require('express');
const router = express.Router();
const depoimentoController = require('../controllers/depoimentoController');

router.get('/', depoimentoController.getAll);
router.post('/', depoimentoController.create);
router.delete('/:id', depoimentoController.delete);

module.exports = router;