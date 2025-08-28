const express = require("express");
const app = express();
const port = 3000;

// Middleware para interpretar JSON no corpo da requisição
app.use(express.json());

// Array para armazenar os centros de apoio
let centros = [
  {
    nome: "Casa da Mulher Brasileira",
    cidade: "Campo Grande",
    telefone: "(67) 3314-4000",
    horario: "08h às 18h"
  }
];

// Rota GET - listar todos os centros de apoio
app.get("/centros", (req, res) => {
  res.json(centros);
});

// Rota POST - cadastrar novo centro de apoio
app.post("/centros", (req, res) => {
  const { nome, cidade, telefone, horario } = req.body;

  if (!nome || !cidade || !telefone || !horario) {
    return res.status(400).json({ erro: "Preencha todos os campos!" });
  }

  const novoCentro = { nome, cidade, telefone, horario };
  centros.push(novoCentro);

  res.status(201).json({ mensagem: "Centro cadastrado com sucesso!", centro: novoCentro });
});

// Inicializar servidor
app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});
