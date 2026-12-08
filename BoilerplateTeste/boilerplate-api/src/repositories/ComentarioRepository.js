import Comentario from "../models/Comentario.js";

export async function buscarTodos() {
    return await Comentario.find();
}

export async function buscarPorId(id) {
    return await Comentario.findById(id);
}

export async function salvar(dados) {
    return await Comentario.create(dados);
}

export async function atualizarPorId(id, dados) {
    return await Comentario.findByIdAndUpdate(id, dados);
}

export async function removerPorId(id) {
    return await Comentario.findByIdAndDelete(id);
}
