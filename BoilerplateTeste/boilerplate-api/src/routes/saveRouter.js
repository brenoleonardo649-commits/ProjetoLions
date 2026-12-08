import {
    listarOsSaves,
    buscarUmSave,
    criarUmSave,
    atualizarUmSave,
    removerUmSave,
}  from "../controllers/saveController.js";

// Recebe o router do app.js e cadastra as rotas de itens
export function saveRoutes(router) {
    router.get("/save", listarOsSaves);
    router.get("/save/:id", buscarUmSave);
    router.post("/save", criarUmSave);
    router.put("/save/:id", atualizarUmSave);
    router.delete("/save/:id", removerUmSave);
}