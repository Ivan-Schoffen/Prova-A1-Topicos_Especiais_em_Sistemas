export default interface Livro{
    id?: number;
    nome: string;
    autor: string;
    estaDisponivel?: Boolean;
    xemprestado?: number;
    criadoEm?: string;
}