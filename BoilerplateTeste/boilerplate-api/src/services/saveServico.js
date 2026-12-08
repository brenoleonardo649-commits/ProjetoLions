import save from "../models/save.js";
import {
    buscarTodos,
    buscarPorId,
    salvar,
    atualizarPorId,
    removerPorId,
} from "../repositories/saveRepository.js";

export async function listarTodos() {
    return await buscarTodos();
    if (!save) {
    throw new Error("Jogo não encontrado");
  }
  return save;
}

export async function buscarSave(jogo) {
    return await buscarPorId(jogo);
}

export async function criarSave(dados) {
    return await salvar(dados);
     if (dados.extencao && dados.extencao !== ".sav") {
    return res.status(400).send({erro :"O arquivo precisa ter a extensão .sav"});
  }
  return save;
}

export async function atualizarSave(id, dados) {
    return await atualizarPorId(id, dados);
     if (!save) {
    throw new Error("Jogo não encontrado");
  }
  return save;
}

export async function removerSave(id) {
    return await removerPorId(id);
     if (!save) {
    throw new Error("Save não encontrado");
  }
  return save;
}

export async function tempo(tempoSave) {
    try {if(tempoSave < TempoDeJogo)
    {
        return res.status(400).send({erro: "O tempo de jogo não pode diminuir"})
    }
    } catch (error) {
        return res.status(400).send({erro: "Jogo não emcontrado"})
    }
}
