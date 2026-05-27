const express = require("express");
const router = express.Router();
const contatoController = require("../controllers/contatoController");

router.get("/", contatoController.getAll);
router.post("/", contatoController.create);
router.delete("/:id", contatoController.delete);

module.exports = router;
