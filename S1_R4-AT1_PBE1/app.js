const express = require('express');
const app = express();
const PORT = 8081;

app.get("/soma/:numUm/:numDois", (req, res) => {

    try {

        const { numUm } = req.params;
        const { numDois } = req.params;

        if (isNaN(numUm) || isNaN(numDois)) {
            return res.status(400).send(`Campos obrigatórios não preenchidos!`);
        }

        res.status(200).send(`<h1>Sua soma resultou em ${parseFloat(numUm) + parseFloat(numDois)}!</h1>`);

    } catch (error) {

        console.error("Erro capturado", error);
        res.status(500).send("Erro interno no servidor!");
    }

});

app.get("/subtracao/:numUm/:numDois", (req, res) => {

    try {

        const {numUm} = req.params;
        const {numDois} = req.params;

        if (isNaN(numUm) || isNaN(numDois)) {
            return res.status(400).send(`Campos obrigatórios não preenchidos!`);
        }

        res.status(200).send(`<h1>Sua subtração resultou em ${parseFloat(numUm) - parseFloat(numDois)}!</h1>`);

    } catch (error) {

        console.error("Erro capturado", error);
        res.status(500).send("Erro interno no servidor!");
    }

});

app.get("/divisao/:numUm/:numDois", (req, res) => {

    try {

        const {numUm} = req.params;
        const {numDois} = req.params;

        if (isNaN(numUm) || isNaN(numDois)) {
            return res.status(400).send(`Campos obrigatórios não preenchidos!`);
        }

        res.status(200).send(`<h1>Sua divisão resultou em ${parseFloat(numUm) / parseFloat(numDois)}!</h1>`);

    } catch (error) {

        console.error("Erro capturado", error);
        res.status(500).send("Erro interno no servidor!");
    }

});

app.get("/multiplicacao/:numUm/:numDois", (req, res) => {

    try {

        const {numUm} = req.params;
        const {numDois} = req.params;

        if (numUm == undefined || numUm == "" || isNaN(numUm)) {
            return res.status(400).send(`Campos obrigatórios não preenchidos!`);
        }

        res.status(200).send(`<h1>Sua multiplicação resultou em ${parseFloat(numUm) * parseFloat(numDois)}!</h1>`);

    } catch (error) {

        console.error("Erro capturado", error);
        res.status(500).send("Erro interno no servidor!");
    }

});


// Inicializa o servidor e deve ser a última linha!!!
app.listen(PORT, function mensagem() {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
});