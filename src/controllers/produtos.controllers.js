const produtos = require("../data/produtos.data");

//define funçao utiliza na rota
//req -> request (requisiçao)
//res -> response (reposta)
const listar = (req, res) => {
    res.send(produtos).end();
};

const buscar = (req, res) => {
    const matricula = req.params.matricula;

var user = "";

produtos.forEach((reserva, index) => {
    if(reserva.matricula === matricula) {
        user = reserva;
    }
});

if(user === "") user = "nao encontrado";

    res.send(user).end();
};

const cadastrar = (req, res) => {
    const data = req.body;

    var produtoExiste = false;

    produtos.forEach((produto) => {
        if(produto.id === data.produtoid) {
            produtoExiste = true;
        }
    });

    if (produtoExiste === false) {
        res.status(404).send("produto nao cadastrado").end();
    }else{
produtos.push(data);
    res.status(201).send("cadastrado com sucesso").end();
    }
    
    
};

const apagar = (req, res) => {
    const matricula = req.params.matricula;

    var indice = -1;

    produtos.forEach((reserva, index) => {
        if(reserva.matricula === matricula) {
            indice = index;
        }
    });

    if(indice === -1) {
        res.status(404).end();
    }else {
        produtos.splice(indice, 1);
        res.status(200).end();
    }
};

const atualizar = (req, res) => {
    const user = req.body;

    var encontrei = false;

    produtos.forEach((reserva, index) => {
        if(reserva.matricula === user.matricula) {
            produtos[index] = user;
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

    produtos.forEach((reserva, index) => {
        if(reserva.matricula === matricula) {
            indice = index;
        }
    });

    if (indice === -1) {
        res.status(404).end();
    } else {
    Object.keys(userUpdate).forEach((chave) => {
        produtos[indice][chave] = userUpdate[chave];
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
