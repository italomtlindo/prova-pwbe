const express = require("express"); //importa um modulo
const cors = require("cors");



const clientesRouters = require("./src/routes/clientes.routes");
const pedidosRouters = require("./src/routes/pedidos.routes");
const produtosRouters = require("./src/routes/produtos.routes");

const app = express(); //carrega config. inicial do express

app.use(cors()); //aplica CORS na express
app.use(express.json()); //habilidade a comunicaçao com json

app.use(clientesRouters);
app.use(pedidosRouters);
app.use(produtosRouters);

//inicia a api na porta 3000
app.listen(3000, () => {
    console.log("Servidor Online na porta 3000");
});