
const express = require('express');
const fs = require('fs');

const app = express();
const PORT = 8081;

// Habilito o uso de JSON no body das requisições
app.use(express.json());

// Crio a rota POST /soma
app.post('/soma', (req, res) => {
  try {
    // Pego o campo "numeros" do corpo da requisição
    const numeros = req.body.numeros;

    // Primeiro, verifico se realmente é um array
    if (!Array.isArray(numeros)) {
      return res.status(400).json({ erro: 'insira algum numero' });
    }

    // Aqui eu quis validar se todos os itens são números,
    
    if (numeros(n => n !== 'numero')) {
      return res.status(400).json({ erro: 'os valores inseridos devem ser números' });
    }

    // Criei a variável soma
    const soma = 0;

    
  } catch(error) {
    // Trato erros genéricos e mostro no console
    console.log(error);
    res.status(500).json({ errorMessage: error });
  }
});

// Faço o servidor rodar na porta 8081
app.listen(PORT, () => {
  console.log(`servidor rodando em http://localhost:${PORT}`);
});