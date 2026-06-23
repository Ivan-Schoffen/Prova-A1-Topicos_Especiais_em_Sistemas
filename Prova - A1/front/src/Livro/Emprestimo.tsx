import { useState } from "react";
import Livro from "../models/Livro";
import api from "../services/api";

function Emprestimo(){

    const [id, setId] =  useState(0);

    async function emprestarLivro(id: number) {
        try{
            const resposta = await api.put(`/api/livro/emprestar/${id}`);
            setId(0);
            alert("Livro Emprestado!");
        }catch(error){
            console.log(error);
        }
    }

    async function devolverLivro(id: number) {
        try{
            const resposta = await api.put(`/api/livro/devolver/${id}`);
            setId(0);
            alert("Livro devolvido!");
        }catch(error){
            console.log(error);
        }
    }

    return(
        <div className="Emprestimo">
            <h1>Emprestimo</h1>
            <form>
                <div>
                    <label>Emprestar Livro:</label> <br />
                    <input value={id} required type="number" onChange={
                        (e : any) => {setId(e.target.value)}
                    }/>
                </div>
                <div>
                    <button onClick={() => emprestarLivro(id)}>
                        Emprestar
                    </button>
                </div>
                <br />
                <br />
                <div>
                    <label>Devolver Livro:</label> <br />
                    <input value={id} required type="number" onChange={
                        (e : any) => {setId(e.target.value)}
                    }/>
                </div>
                <div>
                    <button onClick={() => devolverLivro(id)}>
                        Devolver
                    </button>
                </div>
            </form>
        </div>
    )
}

export default Emprestimo;