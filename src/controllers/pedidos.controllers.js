const pedidos = require("../data/pedidos.data");

//define funçao utiliza na rota
//req -> request (requisiçao)
//res -> response (reposta)
const listar = (req, res) => {
    res.send(pedidos).end();
};

const buscar = (req, res) => {
    const matricula = req.params.matricula;

var user = "";

pedidos.forEach((reserva, index) => {
    if(reserva.matricula === matricula) {
        user = reserva;
    }
});

if(user === "") user = "nao encontrado";

    res.send(user).end();
};

const cadastrar = (req, res) => {
    const data = req.body;

    var pedidoExiste = false;

    pedidos.forEach((pedido) => {
        if(pedido.id === data.pedidoid) {
            pedidoExiste = true;
        }
    });

    if (pedidoExiste === false) {
        res.status(404).send("pedido nao cadastrado").end();
    }else{
pedidos.push(data);
    res.status(201).send("cadastrado com sucesso").end();
    }
    
    
};

const apagar = (req, res) => {
    const matricula = req.params.matricula;

    var indice = -1;

    pedidos.forEach((reserva, index) => {
        if(reserva.matricula === matricula) {
            indice = index;
        }
    });

    if(indice === -1) {
        res.status(404).end();
    }else {
        pedidos.splice(indice, 1);
        res.status(200).end();
    }
};

const atualizar = (req, res) => {
    const user = req.body;

    var encontrei = false;

    pedidos.forEach((reserva, index) => {
        if(reserva.matricula === user.matricula) {
            pedidos[index] = user;
            encontrei = true;
        }
    });

    if(encontrei == false) {
        res.status(404).end();
    }else {
        res.status(201).end();
    }
};

const alterar = (req, res) => {
    const matricula = req.params.matricula;
    const userUpdate  = req.body;

    var indice = -1;

    pedidos.forEach((reserva, index) => {
        if(reserva.matricula === matricula) {
            indice = index;
        }
    });

    if (indice === -1) {
        res.status(404).end();
    } else {
    Object.keys(userUpdate).forEach((chave) => {
        pedidos[indice][chave] = userUpdate[chave];
        });

        res.status(200).end();
    };
};

module.exports = {
    listar,
    buscar,
    cadastrar,
    apagar,
    atualizar,
    alterar
};
