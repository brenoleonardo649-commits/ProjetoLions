
import save from "../models/save.js";

export async function buscarTodos() {
    return await save.find();
}

export async function buscarPorId(jogo) {
    return await save.findById(jogo);
}

export async function salvar(dados) {
    return await save.create(dados);
}

export async function atualizarPorId(id, dados) {
    return await save.findByIdAndUpdate(id, dados);
}

export async function removerPorId(id) {
    return await save.findByIdAndDelete(id);
}
