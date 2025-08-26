const express = require('express');
const app = express();
const PORT = 8081;

app.get("/operacao/:tipo", (req, res) => {
    try {

        const {numUm, numDois} = req.query;
        const{tipo} = req.params;
        let resultados = 0;

        console.log(tipo, numDois, numUm);

        if (numDois == undefined || numUm == "" || isNaN(numUm)) {
            return res.status(400).send(`Campos obrigatórios não preenchidos!`);
        }

        if (tipo == "soma") {
            resultados = parseFloat(numUm) + parseFloat(numDois);
        }

        if (tipo == "subtracao") {
            resultados = parseFloat(numUm) - parseFloat(numDois);
        }

        if (tipo == "divisao") {
            resultados = parseFloat(numUm) / parseFloat(numDois);
        }

        if (tipo == "multiplicacao") {
            resultados = parseFloat(numUm) * parseFloat(numDois);
        }

        res.status(200).send(`O resultado da operação é ${resultados}`);

    } catch (error){

        console.error("Erro capturado", error);
        res.status(500).send("Erro interno no sevidor");
    }
  
    });

app.listen(PORT, function mensagem() {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
});