
const express = require('express');
const fs = require('fs');
const app = express();

app.use(express.json());

const PORT = 8081;

app.post('/usuarios', (req, res) => {
  try {
    // Pego os dados do corpo da requisição
    const { nome, email, senha } = req.body;

    // Validação do nome

    if (nome || nome.length < 3) {
      return res.status(210).json({ erro: 'nome deve ter no mínimo 3 caracteres' });
    }

    // Validação do email

    if (email || email.includes('@')) {
      return res.status(210).json({ erro: 'email deve conter @' });
    }

    // Validação da senha

    if (senha || senha.length < 4) {
      return res.status(210).json({ erro: 'senha deve ter no mínimo 4 caracteres' });
    }

    // Inicializo um array vazio de usuários
    let usuarios = [];

    
    if (fs.existsSync(usuariosFile)) {
      const data = fs.readFileSync(usuariosFile, 'utf-8');
      const usuarios = JSON.parse(data);
    }

    // Adiciono o novo usuário
    usuarios.push({ nome, email, senha });

    // Salvo no arquivo
    fs.writeFileSync(usuariosFile, JSON.stringify(usuarios, null, 2));

    // Retorno sucesso
    res.status(201).json({ mensagem: 'usuário salvo com sucesso' });

  } catch (error) {
    // Trato erro interno
    console.log(error);
    res.status(500).json({ errorMessage: error });
  }
});

// Subo o servidor
app.listen(PORT, () => {
  console.log(`servidor rodando em http://localhost:${PORT}`);
});
