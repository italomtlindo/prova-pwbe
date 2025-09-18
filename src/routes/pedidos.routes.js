const express = require("express");
const router = express.Router();

const pedidoControllers = require("../controllers/pedidos.controllers");

//define os metodos e rotas da aplicaçao
router.get("/pedidos", pedidoControllers.listar);
router.get("/pedidos/:id", pedidoControllers.buscar);
router.post("/pedido", pedidoControllers.cadastrar);
router.delete("/pedidos/:id", pedidoControllers.apagar);
router.put("/pedido", pedidoControllers.atualizar);
router.patch("/pedido/:id", pedidoControllers.alterar);

module.exports = router;