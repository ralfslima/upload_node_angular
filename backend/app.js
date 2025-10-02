// Importações
const express = require('express');
const fileUpload = require('express-fileupload');
const path = require('path');
const app = express();
const cors = require('cors');

// Habilita CORS para todas as origens
app.use(cors());

// Liberar a função para upload de arquivos
app.use(fileUpload());

// Rota de upload
app.post('/upload', (req, res) => {
  // Verifica se há arquivo
  if (!req.files || !req.files.arquivo) {
    return res.status(400).json({mensagem:'Falha ao obter o arquivo!'});
  }

  // Extrai o arquivo
  const arquivo = req.files.arquivo;

  // Constantene contendo o local onde será armazenado o arquivo e o nome
  const uploadPath = path.join(__dirname, 'uploads', arquivo.name);

  // Move o arquivo para a pasta "uploads"
  arquivo.mv(uploadPath, (err) => {
    // Em caso de falha
    if (err) return res.status(500).json({mensagem:'Falha ao realizar o upload!'});

    // Caso o upload seja realizado
    res.status(200).json({mensagem:'Upload realizado com sucesso!'});
  });
});

// Servidor
app.listen(3000);