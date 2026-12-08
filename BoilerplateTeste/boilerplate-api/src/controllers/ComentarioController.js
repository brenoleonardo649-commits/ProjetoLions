import Comentario from "../models/Comentario.js";
import {
    listarTodos,
    buscarComentario,
    criarComentario,
    atualizarComentario,
    removerComentario,
} from "../services/ComentarioServico.js";

export async function listarOsComentario(req, res) {
    let comentarios = await listarTodos();
    res.send(comentarios);
}

export async function buscarUmComentario(req, res) {
    try {
        let comentario = await buscarComentario(req.params.id);

        if (comentario === null) {
            return res.status(404).send({ erro: "Comentario não encontrado" });
        }

        res.send(comentario);
    } catch (erro) {
        res.status(400).send({ erro: erro.message });
    }
}

export async function criarUmComentario(req, res) {
    try {
        let comentario = await criarComentario(req.body);
        res.status(201).send(Comentario);
    } catch (erro) {
        res.status(400).send({ erro: erro.message });
    }
}

export async function atualizarUmComentario(req, res) {
    try {
        let Comentario = await atualizarComentario(req.params.id, req.body);

        if (Comentario === null) {
            return res.status(404).send({ erro: "Comentario não encontrado" });
        }

        res.send({ mensagem: "Comentario atualizado" });
    } catch (erro) {
        res.status(400).send({ erro: erro.message });
    }
}

export async function removerUmComentario(req, res) {
    try {
        let Comentario = await removerComentario(req.params.id);

        if (comentario === null) {
            return res.status(404).send({ erro: "Comentario não encontrado" });
        }

        res.send({ mensagem: "Comentario removido" });
    } catch (erro) {
        res.status(400).send({ erro: erro.message });
    }
}
export async function mediaNota(req, res) {
  try {
    let resultadoMedia = await media();
    res.send({ media: resultadoMedia });
  } catch (erro) {
    res.status(400).send({ erro: erro.message });
  }
}
