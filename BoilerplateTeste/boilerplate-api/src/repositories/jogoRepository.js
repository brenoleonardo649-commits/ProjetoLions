import jogo from "../models/jogo.js";

export async function buscarTodos() {
    return await jogo.find();
}

export async function buscarPorId(id) {
    return await jogo.findById(id);
}

export async function buscarPorcategoria(categoria) {
    return await jogo.findById(categoria);
}

export async function buscarPorPlataforma(Plataforma) {
    return await jogo.findById(Plataforma);
}

export async function salvar(dados) {
    return await jogo.create(dados);
}

export async function atualizarPorId(id, dados) {
    return await jogo.findByIdAndUpdate(id, dados);
}

export async function removerPorId(id) {
    return await jogo.findByIdAndDelete(id);
}