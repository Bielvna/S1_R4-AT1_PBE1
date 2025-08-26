const express = require('express');
const app = express();
const PORT = 8081;

app.get("/ano/:ano", (req, res) => {

const {ano} = req.params;
const num = parseInt(ano);

if (isNaN(num)) {
    return res.send("Sua informação não é valida");
}

const bissexto = (num % 4 == 0 && num % 100 !== 0) || (num % 400 == 0);

if(bissexto) {
    res.send(`${num} é um ano bissexto!`);
} else {
    res.send(`${num} não é um ano bissexto!`)
}

});

app.listen(PORT, function mensagem() {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
});