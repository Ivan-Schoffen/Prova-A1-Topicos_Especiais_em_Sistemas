import { useState } from "react";
import Livro from "../models/Livro";
import api from "../services/api";

function Cadastrarlivros(){

    //Estados
    const [nome, setNome] =  useState("");
    const [autor, setAutor] =  useState("");

    async function enviarlivrosAPI(e : any){
        e.preventDefault();
        
        try {
            const livro : Livro = { 
                nome, 
                autor,
            };


           const resposta = 
            await api.post("/api/livro/cadastrar", livro);

            setNome("");
            setAutor("");

        } catch (error) {
            console.log(error);
        }

    }

    return(
        <div className="Cadastrarlivros">
            <h1>Cadastrar livros</h1>
            <form onSubmit={enviarlivrosAPI}>
                <div>
                    <label>Nome:</label>
                    <input value={nome} required type="text" onChange={
                        (e : any) => {setNome(e.target.value)}
                    }/>
                </div>
                <div>
                    <label>Autor:</label>
                    <input value={autor} required type="text" onChange={
                        (e : any) => {setAutor(e.target.value)}
                    }/>
                </div>
                <div>
                    <button type="submit">
                        Cadastrar
                    </button>
                </div>
            </form>
        </div>
    )
}

export default Cadastrarlivros;