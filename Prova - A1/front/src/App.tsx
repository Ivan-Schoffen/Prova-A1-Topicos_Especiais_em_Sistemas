import React from 'react';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import ListarLivros from './Livro/ListarLivros';
import Cadastrarlivros from './Livro/CadastrarLivro';
import LivrosDisponiveis from './Livro/LivrosDisponiveis';
import LivrosEmprestados from './Livro/LivrosEmprestados';
import Emprestimo from './Livro/Emprestimo';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <nav>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/pages/livro/listar">Listar livros</Link>
            </li>
            <li>
              <Link to="pages/livro/cadastrar">Cadastrar Livro</Link>
            </li>
            <li>
              <Link to="pages/livro/disponiveis">Livros Disponiveis</Link>
            </li>
            <li>
              <Link to="pages/livro/emprestados">Livros Emprestados</Link>
            </li>
            <li>
              <Link to="pages/livro/emprestimo">Emprestimo</Link>
            </li>
          </ul>
        </nav>
        <Routes>
          <Route path="/" element={<h1>Biblioteca</h1>} />
        </Routes>
        <Routes>
          <Route path="/pages/livro/listar" element={<ListarLivros/>} />
        </Routes>
        <Routes>
          <Route path="pages/livro/cadastrar" element={<Cadastrarlivros/>} />
        </Routes>
        <Routes>
          <Route path="pages/livro/disponiveis" element={<LivrosDisponiveis/>} />
        </Routes>
        <Routes>
          <Route path="pages/livro/emprestados" element={<LivrosEmprestados/>} />
        </Routes>
        <Routes>
          <Route path="pages/livro/emprestimo" element={<Emprestimo/>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
