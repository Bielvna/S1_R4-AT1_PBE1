const express = require('express');
const app = express();
const PORT = 8081;

app.get("/imc", (req, res) => {

    try {
        
        const {peso} = req.query;
        const {altura} = req.query;
    
        if (peso == undefined || peso == "" || isNaN(peso)) {
            return res.status(400).send(`Campos obrigatórios não preenchidos!`);
        }

        if (altura == undefined || altura == "" || isNaN(altura)) {
            return res.status(400).send(`Campos obrigatórios não preenchidos!`);
        }

        const p = parseFloat(peso);
        const h = parseFloat(altura);

        const imc = p/ (h*h);
    
       if (imc <= 18.5) {
        res.send(`Baixo peso`);
       }

       if (imc > 18.5 && imc <= 25) {
        res.send(`Peso normal`);
       }

       if (imc > 25 && imc <= 30) {
        res.send(`Sobrepeso`);
       }

       if (imc > 30) {
        res.send(`Obesidade`);
       }
    } catch (error) {
        
        console.error("Erro capturado", error);
        res.status(500).send("Erro interno no servidor!");
    }
    
});

app.listen(PORT, function mensagem() {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
});