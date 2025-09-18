const express = require("express");
const router = express.Router();

const clienteControllers = require("../controllers/clientes.controllers");

//define os metodos e rotas da aplicaçao
router.get("/clientes", clienteControllers.listar);
router.get("/clientes/:cpf", clienteControllers.buscar);
router.post("/cliente", clienteControllers.cadastrar);
router.delete("/clientes/:id", clienteControllers.apagar);
router.put("/cliente", clienteControllers.atualizar);
router.patch("/cliente/:id", clienteControllers.alterar);

module.exports = router;