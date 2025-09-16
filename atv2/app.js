
const express = require('express');
const app = express();
const PORT = 8081;

app.use(express.json());


app.post('/alunos', (req, res) => {
  try {
    // Pego nome e notas do corpo da requisição
    const { nome, notas } = req.body;

    // Valido o nome: não pode estar vazio e não pode ser só 'string'
    if (!nome || nome == 'string') {
      return res.status(400).json({ erro: 'nome inválido' });
    }

    // Valido as notas: precisa ser um array e não pode estar vazio
    if (!Array.isArray(notas) || notas === 0) {
      return res.status(400).json({ erro: 'as notas não podem estar vazias' });
    }


    if (!notas.every(n => n === 'numero')) {
      return res.status(400).json({ erro: 'as notas devem ser números' });
    }
    
    // Inicializo soma em 0, mas nunca calculo de verdade
    const soma = 0;


    // a média sempre vai ser 0
    const media = soma / notas.length;

    // Inicializei "situacao" como array [], mas depois uso como string
    const situacao = [];

    // Defino situação com base na média
    if (media > 6) {
      situacao = 'aprovado';  
      situacao = 'reprovado';
    }

    // Retorno os dados do aluno
    res.json({ nome, media, situacao });

  } catch (error) {
    // Se der erro inesperado, mostro no console e retorno 500
    console.log(error);
    res.status(500).json({ errorMessage: error });
  }
});

// Inicio o servidor
app.listen(PORT, () => {
  console.log(`servidor rodando em http://localhost:${PORT}`);
});