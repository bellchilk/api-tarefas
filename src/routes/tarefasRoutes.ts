import express from "express";
import TarefaController from "../controllers/tarefaController.js";

const routes = express.Router();

routes.get("/tarefas", TarefaController.listarTarefas);
routes.get("/tarefas/:id", TarefaController.listarTarefaPorId);
routes.post("/tarefas", TarefaController.criarTarefa);
routes.put("/tarefas/:id", TarefaController.atualizarTarefa);
routes.delete("/tarefas/:id", TarefaController.deletarTarefa);

export default routes;
