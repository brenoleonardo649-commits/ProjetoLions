import express from "express";
import { registrarLog } from "./middlewares/registrarLog.js";
import { ComentarioRoutes } from "./routes/ComentarioRouter.js";
import { jogosRoutes } from "./routes/jogosRouter.js";
import { saveRoutes } from "./routes/saveRouter.js";
import { authRoutes } from "./routes/authRouter.js";

let router = express();

router.use(express.json());

// router.use aplica o middleware em TODAS as rotas
router.use(registrarLog);


// Rotas: cada recurso cadastra as suas
ComentarioRoutes(router);
jogosRoutes(router);
saveRoutes(router);
authRoutes(router);

export default router;
