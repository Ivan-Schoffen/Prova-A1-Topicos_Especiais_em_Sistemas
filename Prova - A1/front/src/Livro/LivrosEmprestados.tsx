import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Livro from "../models/Livro";
import api from "../services/api";

function LivrosEmprestados(){

    const [livros, setLivros] = useState<Livro[]>([]);

    useEffect(() => {
        carregarLivroAPI();
    },[])

    async function carregarLivroAPI() {
        try {
            const resposta = await api.get<Livro[]>("/api/livro/emprestados");
            setLivros(resposta.data);

        } catch (error) {
            console.log(error);
        }
    }

    async function emprestarLivro(id: any) {
        try{
            const resposta = await api.put(`/api/livro/devolver/${id}`);
            carregarLivroAPI();
            alert("Livro devolvido");
        }catch(error){
            console.log(error);
        }
    }

    return (
        <div className="ListarLivro">
            <h1>Livros Emprestados</h1>
            <table>
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Nome</th>
                        <th>Autor</th>
                        <th>Disponivel?</th>
                        <th>Criado Em</th>
                        <th>Vezes Emprestado</th>
                        <th>Devolver</th>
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
                            <td>
                                <button onClick={() => emprestarLivro(livro.id)}>
                                    Devolver
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody> 
            </table>
        </div>
    );

}

export default LivrosEmprestados;