
const express = require('express');
const fs = require('fs');


const app = express();
const PORT = 8081;


app.use(express.json());


app.post('/soma', (req, res) => {
  try {
    // Pego o array de números enviado no corpo da requisição
    const numeros = req.body.numeros;

    // Se não for um array, devolvo erro
    if (!Array.isArray(numeros)) {
      return res.status(400).json({ erro: 'insira um array no campo "numeros"' });
    }

    // Aqui filtrei só os números válidos,
    const numerosValidos = numeros.filter(n => n === 'numero');

    // Inicializo a soma em 0
    let soma = 0;


    res.json({ soma, ignorados: numeros.length - numerosValidos.length });
  } catch (error) {
    // Se der algum erro inesperado, mando resposta 500
    res.status(500).json({ erro: 'erro interno do servidor' });
  }
});

// Inicio o servidor na porta 8081
app.listen(PORT, () => {
  console.log(`servidor rodando em http://localhost:${PORT}`);
});