import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Livro from "../models/Livro";
import api from "../services/api";

function ListarLivros(){
    
    const [livros, setLivros] = useState<Livro[]>([]);

    useEffect(() => {
        carregarLivroAPI();
    },[])

    async function carregarLivroAPI() {
        try {
            const resposta = await api.get<Livro[]>("/api/livro/listar");
            setLivros(resposta.data);

        } catch (error) {
            console.log(error);
        }
    }

    return (
        <div className="ListarLivro">
            <h1>Listar livros</h1>
            <table>
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Nome</th>
                        <th>Autor</th>
                        <th>Disponivel?</th>
                        <th>Vezes Emprestado</th>
                        <th>Criado Em</th>
                    </tr>
                </thead>
                <tbody>
                    {livros.map((livro : Livro) => (
                        <tr key={livro.id}>
                            <td>{livro.id}</td>
                            <td>{livro.nome}</td>
                            <td>{livro.autor}</td>
                            <td>{String(livro.estaDisponivel)}</td>
                            <td>{livro.xemprestado}</td>
                            <td>{livro.criadoEm}</td>
                        </tr>
                    ))}
                </tbody> 
            </table>
        </div>
    );

}

export default ListarLivros;