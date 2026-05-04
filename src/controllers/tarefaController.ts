import type { Request, Response, NextFunction } from "express";
import { prisma } from "../infra/prisma.js";

class TarefaController {
  static async listarTarefas(_req: Request, res: Response, next: NextFunction) {
    try {
      const tarefas = await prisma.tarefa.findMany();
      res.status(200).json(tarefas);
    } catch (erro) {
      next(erro);
    }
  }

  static async listarTarefaPorId(
    req: Request<{ id: string }>,
    res: Response,
    next: NextFunction,
  ) {
    try {
      const { id } = req.params;
      const tarefa = await prisma.tarefa.findUnique({ where: { id } });

      if (!tarefa) {
        res.status(404).json({ error: "Tarefa não encontrada" });
        return;
      }

      res.status(200).json(tarefa);
    } catch (erro) {
      next(erro);
    }
  }

  static async criarTarefa(
    req: Request<
      {},
      {},
      { title: string; description?: string; done?: boolean }
    >,
    res: Response,
    next: NextFunction,
  ) {
    try {
      const { title, description, done } = req.body;

      if (!title || title.trim().length < 3) {
        res
          .status(400)
          .json({ error: "O título deve ter no mínimo 3 caracteres" });
        return;
      }

      const tarefa = await prisma.tarefa.create({
        data: {
          title: title.trim(),
          description: description ?? "",
          done: done ?? false,
        },
      });

      res.status(201).json({ message: "Tarefa criada com sucesso", tarefa });
    } catch (erro) {
      next(erro);
    }
  }

  static async atualizarTarefa(
    req: Request<
      { id: string },
      {},
      { title?: string; description?: string; done?: boolean }
    >,
    res: Response,
    next: NextFunction,
  ) {
    try {
      const { id } = req.params;
      const { title, description, done } = req.body;

      const data = Object.fromEntries(
        Object.entries({ title, description, done }).filter(
          ([, v]) => v !== undefined,
        ),
      );

      if (Object.keys(data).length === 0) {
        res
          .status(400)
          .json({ error: "Nenhum campo informado para atualização" });
        return;
      }

      if (title !== undefined && title.trim().length < 3) {
        res
          .status(400)
          .json({ error: "O título deve ter no mínimo 3 caracteres" });
        return;
      }

      if (title !== undefined) data.title = title.trim();

      const tarefa = await prisma.tarefa.update({ where: { id }, data });
      res.status(200).json(tarefa);
    } catch (erro) {
      next(erro);
    }
  }

  static async deletarTarefa(
    req: Request<{ id: string }>,
    res: Response,
    next: NextFunction,
  ) {
    try {
      const { id } = req.params;
      await prisma.tarefa.delete({ where: { id } });
      res.status(200).json({ message: "Tarefa deletada com sucesso" });
    } catch (erro) {
      next(erro);
    }
  }
}

export default TarefaController;
