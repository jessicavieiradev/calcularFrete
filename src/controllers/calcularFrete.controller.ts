import { haversineDistance } from "../services/haversineCalculo.js";
import type { Request, Response } from "express";

export async function obterValorFrete(req: Request, res: Response) {
  const { cep, numero } = req.body;
  try {
    const result = await haversineDistance(cep, numero);
    return res.status(200).json({ distanciaKm: result });
  } catch (error: any) {
    return res
      .status(500)
      .json({ mensagem: "Erro ao calcular o frete.", erro: error.message });
  }
}
