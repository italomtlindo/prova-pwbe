const clientes = require("../data/clientes.data");

//define funçao utiliza na rota
//req -> request (requisiçao)
//res -> response (reposta)
const listar = (req, res) => {
    res.send(cliente).end();
};

const buscar = (req, res) => {
    const matricula = req.params.cpf;

var user = "";

clientes.forEach((cliente, index) => {
    if(cliente.cpf === matricula) {
        user = cliente;
    }
});

if(user === "") user = "nao encontrado";

    res.send(user).end();
};

const cadastrar = (req, res) => {
    const data = req.body;
    clientes.push(data);
    res.status(201).send("cadastrado com sucesso").end();

};

const apagar = (req, res) => {
    const matricula = req.params.matricula;

    var indice = -1;

    cliente.forEach((cliente, index) => {
        if(cliente.matricula === matricula) {
            indice = index;
        }
    });

    if(indice === -1) {
        res.status(404).end();
    }else {
        cliente.splice(indice, 1);
        res.status(200).end();
    }
};

const atualizar = (req, res) => {
    const user = req.body;

    var encontrei = false;

    cliente.forEach((cliente, index) => {
        if(cliente.matricula === user.matricula) {
            cliente[index] = user;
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

    cliente.forEach((cliente, index) => {
        if(cliente.matricula === matricula) {
            indice = index;
        }
    });

    if (indice === -1) {
        res.status(404).end();
    } else {
    Object.keys(userUpdate).forEach((chave) => {
        cliente[indice][chave] = userUpdate[chave];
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
