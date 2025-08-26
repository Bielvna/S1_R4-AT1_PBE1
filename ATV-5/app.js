const express = require('express');
const app = express();
const PORT = 8081;

app.get("/saudacao/:nome", (req, res) => {

    try {
        
        const {nome} = req.params; 
        const {horario} = req.query; 
    
        if (horario == undefined || horario == "" || isNaN(horario)) {
            return res.status(400).send(`Campos obrigatórios não preenchidos!`);
        }
    
       if (horario >= 6 && horario < 12) {
        res.send(`Bom dia ${nome}`);
       }

       if (horario >= 12 && horario < 18) {
        res.send(`Boa tarde ${nome}`);
       }

       if (horario >= 18 && horario < 23) {
        res.send(`Boa noite ${nome}`);
       }
    } catch (error) {
        
        console.error("Erro capturado", error);
        res.status(500).send("Erro interno no servidor!");
    }
    
});

app.listen(PORT, function mensagem() {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
});