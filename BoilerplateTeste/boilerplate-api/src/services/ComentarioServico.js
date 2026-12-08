import Comentario from "../models/Comentario.js";
import{
    buscarTodos,
    buscarPorId,
    salvar,
    atualizarPorId,
    removerPorId,
} from  "../repositories/ComentarioRepository.js";

export async function listarTodos() {
    return await buscarTodos();
}

export async function buscarComentario(id) {
    return await buscarPorId(id);
}

export async function criarComentario(dados) {
    return await salvar(dados);
}

export async function atualizarComentario(id, dados) {
    return await atualizarPorId(id, dados);
}

export async function removerComentario(id) {
    return await removerPorId(id);
}

export async function media() {
    const comentarios = await buscarTodos();
  if (comentarios.length === 0) return 0;
  let total = 0;
  comentarios.forEach((comentario) => {
    total += comentario.nota;
  });
const media = total / comentarioNota.length
return media
}
