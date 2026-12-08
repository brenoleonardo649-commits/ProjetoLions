import {
    listarjogos,
    buscarUmJogo,
    buscarPelaCategoria,
    buscarPelaPlataforma,
    criarNovoJogo,
    atualizarUmJogo,
    removerUmJogo,
} from "../controllers/jogoController.js";
import { somenteAdmin } from "../middlewares/somenteAdmin.js";
import { autenticar } from "../middlewares/autenticar.js";
import Usuario from "../models/Usuario.js";

// Recebe o router do app.js e cadastra as rotas de itens
export function jogosRoutes(router) {
    router.get("/jogo", listarjogos);
    router.get("/jogo/:id", buscarUmJogo);
    router.post("/jogo/:Categoria", buscarPelaCategoria);
    router.post("/jogo/:Plataforma", buscarPelaPlataforma);
    router.post("/jogo", autenticar, somenteAdmin, criarNovoJogo);
    router.put("/jogo/:id", autenticar, somenteAdmin, atualizarUmJogo);
    router.delete("/jogo/:id", autenticar, somenteAdmin, removerUmJogo);
}
