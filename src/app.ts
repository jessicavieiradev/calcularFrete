import express, { type NextFunction } from "express";
import dotenv from "dotenv";
import router from "./routes/calcularFrete.route.js";
import cors from "cors";
import { validarDados } from "./middleware/validarDados.middleware.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;


app.use(cors({ origin: process.env.URL_FRONTEND}));
app.use(express.json());

app.use("/api",router);

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});

export default app;
