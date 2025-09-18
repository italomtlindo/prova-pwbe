const express = require("express");
const router = express.Router();

const produtoControllers = require("../controllers/produtos.controllers");

//define os metodos e rotas da aplicaçao
router.get("/produtos", produtoControllers.listar);
router.get("/produtos/:id", produtoControllers.buscar);
router.post("/produto", produtoControllers.cadastrar);
router.delete("/produtos/:id", produtoControllers.apagar);
router.put("/produto", produtoControllers.atualizar);
router.patch("/produto/:id", produtoControllers.alterar);

module.exports = router;