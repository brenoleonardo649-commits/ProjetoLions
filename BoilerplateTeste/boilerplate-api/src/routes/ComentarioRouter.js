import {
    listarOsComentario,
    buscarUmComentario,
    criarUmComentario,
    mediaNota,
    atualizarUmComentario,
    removerUmComentario,
} from "../controllers/ComentarioController.js";
import { autenticar } from "../middlewares/autenticar.js";
import { somenteAdmin } from "../middlewares/somenteAdmin.js";

export function ComentarioRoutes(router) {
    router.get("/Comentario", listarOsComentario);
    router.get("/Comentario/:id", buscarUmComentario);
    router.post("/Comentario", criarUmComentario);
    router.put("/Comentarios/:id", autenticar, somenteAdmin, mediaNota,)
    router.put("/Comentario/:id", atualizarUmComentario);
    router.delete("/Comentario/:id", removerUmComentario);

}
