const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let livros = [];
let idAtual = 1;

// GET - listar todos
app.get("/livros", (req, res) => {
  res.json(livros);
});

// GET por id
app.get("/livros/:id", (req, res) => {
  const livro = livros.find(l => l.id === parseInt(req.params.id));

  if (!livro) {
    return res.status(404).json({ message: "Livro não encontrado" });
  }

  res.json(livro);
});

// POST - criar
app.post("/livros", (req, res) => {
  const { titulo, autor } = req.body;

  if (!titulo || !autor) {
    return res.status(400).json({ message: "Dados inválidos" });
  }

  const novoLivro = {
    id: idAtual++,
    titulo,
    autor
  };

  livros.push(novoLivro);
  res.status(201).json(novoLivro);
});

// PUT - atualizar
app.put("/livros/:id", (req, res) => {
  const livro = livros.find(l => l.id === parseInt(req.params.id));

  if (!livro) {
    return res.status(404).json({ message: "Livro não encontrado" });
  }

  livro.titulo = req.body.titulo;
  livro.autor = req.body.autor;

  res.json(livro);
});

// DELETE - corrigido
app.delete("/livros/:id", (req, res) => {
  const index = livros.findIndex(l => l.id === parseInt(req.params.id));

  if (index === -1) {
    return res.status(404).json({ message: "Livro não encontrado" });
  }

  livros.splice(index, 1);
  res.status(204).send();
});

app.listen(3001, () => {
  console.log("Servidor rodando em http://localhost:3001");
});

