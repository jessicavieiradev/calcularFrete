import type { NextFunction, Request, Response } from "express";

export const validarDados = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const { cep, numero } = req.body;
  if (!cep || !numero) {
    return res.status(400).json({
      erro: "Campos obrigatórios ausentes",
      mensagem: "CEP e número da casa são obrigatórios.",
    });
  }
  next();
};
