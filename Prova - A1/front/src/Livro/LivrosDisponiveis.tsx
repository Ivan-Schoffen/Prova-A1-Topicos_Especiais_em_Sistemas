import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Livro from "../models/Livro";
import api from "../services/api";

function LivrosDisponiveis(){

    const [livros, setLivros] = useState<Livro[]>([]);

    useEffect(() => {
        carregarLivroAPI();
    },[])

    async function carregarLivroAPI() {
        try {
            const resposta = await api.get<Livro[]>("/api/livro/disponiveis");
            setLivros(resposta.data);

        } catch (error) {
            console.log(error);
        }
    }

    async function emprestarLivro(id: any) {
        try{
            const resposta = await api.put(`/api/livro/emprestar/${id}`);
            carregarLivroAPI();
        }catch(error){
            console.log(error);
        }
    }

    return (
        <div className="ListarLivro">
            <h1>Livros Disponiveis</h1>
            <table>
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Nome</th>
                        <th>Autor</th>
                        <th>Disponivel?</th>
                        <th>Vezes Emprestado</th>
                        <th>Criado Em</th>
                        <th>Emprestar</th>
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
                                    Emprestar
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody> 
            </table>
        </div>
    );

}

export default LivrosDisponiveis;