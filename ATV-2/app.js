const express = require('express');
const app = express();
const PORT = 8081;

app.get("/calculadora", (req, res) => {
    try {

        const { operacao, numUm, numDois } = req.query
        let resultados = 0;

        console.log(operacao, numDois, numUm)

        if (numDois == undefined || numUm == "" || isNaN(numUm)) {
            return res.status(400).send(`Campos obrigatórios não preenchidos!`);
        }

        if (operacao == "soma") {
            resultados = parseFloat(numUm) + parseFloat(numDois)
        }

        if (operacao == "subtracao") {
            resultados = parseFloat(numUm) - parseFloat(numDois)
        }

        if (operacao == "divisao") {
            resultados = parseFloat(numUm) / parseFloat(numDois)
        }

        if (operacao == "multiplicacao") {
            resultados = parseFloat(numUm) * parseFloat(numDois)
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