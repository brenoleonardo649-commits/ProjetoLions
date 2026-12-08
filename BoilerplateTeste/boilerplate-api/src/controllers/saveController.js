import {
    listarTodos,
    buscarSave,
    criarSave,
    atualizarSave,
    removerSave,
} from "../services/saveServico.js";

export async function listarOsSaves(req, res) {
    let saves = await listarTodos();
    res.send(saves);
}

export async function buscarUmSave(req, res) {
    try {
        let save = await buscarSave(req.params.id);

        if (save === null) {
            return res.status(404).send({ erro: "save não encontrado" });
        }

        res.send(save);
    } catch (erro) {
        res.status(400).send({ erro: erro.message });
    }
}

export async function criarUmSave(req, res) {
    try {
        let save = await criarSave(req.body);
        res.status(201).send(save);
    } catch (erro) {
        res.status(400).send({ erro: erro.message });
    }
}

export async function atualizarUmSave(req, res) {
    try {
        let Save = await atualizarSave(req.params.id, req.body);

        if (Save === null) {
            return res.status(404).send({ erro: "Save não encontrado" });
        }

        res.send({ mensagem: "Save atualizado" });
    } catch (erro) {
        res.status(400).send({ erro: erro.message });
    }
}

export async function removerUmSave(req, res) {
    try {
        let save = await removerSave(req.params.id);

        if (save === null) {
            return res.status(404).send({ erro: "Save não encontrado" });
        }

        res.send({ mensagem: "Save removido" });
    } catch (erro) {
        res.status(400).send({ erro: erro.message });
    }
}
