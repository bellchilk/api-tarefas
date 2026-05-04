import type {
  Request,
  Response,
  NextFunction,
  ErrorRequestHandler,
} from "express";
import { Prisma } from "../../generated/prisma/index.js";

export const errorHandler: ErrorRequestHandler = (
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === "P2025") {
      res.status(404).json({ error: "Tarefa não encontrada" });
      return;
    }
    if (err.code === "P2002") {
      res.status(409).json({ error: "Já existe uma tarefa com este título" });
      return;
    }
  }

  console.error("Erro inesperado:", err);
  res.status(500).json({ error: "Erro interno do servidor" });
};
