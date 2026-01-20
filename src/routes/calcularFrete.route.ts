import { Router } from "express";
import { obterValorFrete } from "../controllers/calcularFrete.controller.js";
import { validarDados } from "../middleware/validarDados.middleware.js";

const router = Router();

router.post("/calcularFrete",validarDados, obterValorFrete);

export default router;