import {
    listarTodos,
    buscarjogo,
    buscarJogoPorCategoria,
    buscarJogoPorPlataforma,
    criar,
    atualizarJogo,
    removerjogo,
} from "../services/jogoServico.js";

export async function listarjogos(req, res) {
    let jogo = await listarTodos();
    res.send(jogo);
}

export async function buscarUmJogo(req, res) {
    try {
        let jogo = await buscarjogo(req.params.id);

        if (jogo === null) {
            return res.status(404).send({ erro: "Jogo não encontrado" });
        }

        res.send(jogo);
    } catch (erro) {
        res.status(400).send({ erro: erro.message });
    }
}

export async function buscarPelaCategoria(req, res) {
    try {
        let jogo = await buscarJogoPorCategoria(req.params.id);

        if (jogo === null) {
            return res.status(404).send({ erro: "Jogo não encontrado nessa Cetegoria" });
        }

        res.send(jogo);
    } catch (erro) {
        res.status(400).send({ erro: erro.message });
    }
}

export async function buscarPelaPlataforma(req, res) {
    try {
        let jogo = await buscarJogoPorPlataforma(req.params.id);

        if (jogo === null) {
            return res.status(404).send({ erro: "Jogo não encontrado nessa Plataforma" });
        }

        res.send(jogo);
    } catch (erro) {
        res.status(400).send({ erro: erro.message });
    }
}

export async function criarNovoJogo(req, res) {
    try {
        let jogo = await criar(req.body);
        res.status(201).send(jogo);
    } catch (erro) {
        res.status(400).send({ erro: erro.message });
    }
}

export async function atualizarUmJogo(req, res) {
    try {
        let jogo = await atualizarJogo(req.params.id, req.body);

        if (jogo === null) {
            return res.status(404).send({ erro: "Jogo não encontrado" });
        }

        res.send({ mensagem: "Jogo atualizado" });
    } catch (erro) {
        res.status(400).send({ erro: erro.message });
    }
}

export async function removerUmJogo(req, res) {
    try {
        let jogo = await removerjogo(req.params.id);

        if (jogo === null) {
            return res.status(404).send({ erro: "Jogo não encontrado" });
        }

        res.send({ mensagem: "Jogo removido" });
    } catch (erro) {
        res.status(400).send({ erro: erro.message });
    }
}
