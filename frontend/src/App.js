import { useEffect, useState } from "react";
import "./App.css";

function App() {

  const [livros, setLivros] = useState([]);
  const [titulo, setTitulo] = useState("");
  const [autor, setAutor] = useState("");
  const [editandoId, setEditandoId] = useState(null);

  useEffect(() => {
    carregarLivros();
  }, []);

  function carregarLivros() {
    fetch("http://localhost:3001/livros")
      .then((res) => res.json())
      .then((data) => setLivros(data))
      .catch((err) => console.error(err));
  }

  function salvarLivro(e) {
    e.preventDefault();

    if (editandoId) {
      fetch(`http://localhost:3001/livros/${editandoId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ titulo, autor }),
      }).then(() => {
        setEditandoId(null);
        setTitulo("");
        setAutor("");
        carregarLivros();
      });
    } else {
      fetch("http://localhost:3001/livros", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ titulo, autor }),
      }).then(() => {
        setTitulo("");
        setAutor("");
        carregarLivros();
      });
    }
  }

  function excluirLivro(id) {
    fetch(`http://localhost:3001/livros/${id}`, {
      method: "DELETE",
    }).then(() => carregarLivros());
  }

  return (
    <div className="container">

      <h1>Lista de Livros</h1>

      <form onSubmit={salvarLivro}>
        <input
          placeholder="Título"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
        />
        <input
          placeholder="Autor"
          value={autor}
          onChange={(e) => setAutor(e.target.value)}
        />
        <button type="submit">
          {editandoId ? "Atualizar" : "Adicionar"}
        </button>
      </form>

      <ul>

  {livros.map((livro) => (
    <li key={livro.id} className="lista-item">
      <span>
        <strong>{livro.titulo}</strong> - {livro.autor}
      </span>

      <div className="botoes">
        <button
          className="editar"
          onClick={() => {
            setEditandoId(livro.id);
            setTitulo(livro.titulo);
            setAutor(livro.autor);
          }}
        >
          Editar
        </button>

        <button
          className="excluir"
          onClick={() => excluirLivro(livro.id)}
        >
          Excluir
        </button>
      </div>
    </li>
  ))}
</ul>
    </div>
  );
}

export default App;





