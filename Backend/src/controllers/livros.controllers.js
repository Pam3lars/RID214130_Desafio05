let livros = [];
let idAtual = 1;

// LISTAR LIVROS
exports.listarLivros = (req, res) => {
  res.json(livros);
};

// ADICIONAR LIVRO
exports.adicionarLivro = (req, res) => {
  const { titulo, autor } = req.body;

  const novoLivro = {
    id: idAtual++,
    titulo,
    autor,
  };

  livros.push(novoLivro);

  res.status(201).json(novoLivro);
};
