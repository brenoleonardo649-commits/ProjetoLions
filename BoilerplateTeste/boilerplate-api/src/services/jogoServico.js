import {
    buscarTodos,
    buscarPorId,
    buscarPorcategoria,
    buscarPorPlataforma,
    salvar,
    atualizarPorId,
    removerPorId,
} from "../repositories/jogoRepository.js";

export async function listarTodos() {
    return await buscarTodos();
}

export async function buscarjogo(id) {
    return await buscarPorId(id);
        if (!save) {
    throw new Error("Jogo não encontrado");
  }
  return save;
}

export async function buscarJogoPorCategoria(categoria) {
    return await buscarPorcategoria(categoria);
}

export async function buscarJogoPorPlataforma(Plataforma) {
    return await buscarPorPlataforma(Plataforma);
}

export async function criar(dados) {
    return await salvar(dados);
}

export async function atualizarJogo(id, dados) {
    return await atualizarPorId(id, dados);
}

export async function removerjogo(id) {
    return await removerPorId(id);
}


