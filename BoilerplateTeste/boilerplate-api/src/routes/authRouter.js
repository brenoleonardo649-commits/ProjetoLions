import { cadastrar, login } from "../controllers/authController.js";
export function authRoutes(router) {
router.post("/cadastro", cadastrar);
router.post("/login", login);
}

// router.get("/recursos/meus", autenticar, listarMeus); ← antes do /recursos/:id
export async function listarMeus(req, res) {
let recursos = await listarRecursosDoUsuario(req.usuario.email);
res.send(recursos);
}

// POST /recursos: 201 ou 400
export async function criar(req, res) {
try {
// Quem fez a ação vem do token, nunca do body
req.body.dono = { nome: req.usuario.nome, email: req.usuario.email };
let recurso = await criarRecurso(req.body);
res.status(201).send(recurso);
} catch (erro) {
res.status(400).send({ erro: erro.message });
}
}

// DELETE /recursos/:id: 200, 403, 404 ou 400
export async function remover(req, res) {
try {
let recurso = await buscarRecurso(req.params.id);
if (recurso === null) {
return res.status(404).send({ erro: "Recurso não encontrado" });
}
let ehDono = recurso.dono.email === req.usuario.email;
let ehAdmin = req.usuario.tipo === "admin";
if (!ehDono && !ehAdmin) {
return res.status(403).send({ erro: "Você só pode remover os seus" });
}
await removerRecurso(req.params.id);
res.send({ mensagem: "Recurso removido" });
} catch (erro) {
res.status(400).send({ erro: erro.message });
}
}