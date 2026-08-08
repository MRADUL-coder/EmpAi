import { Router } from "express";
import { askAiController } from "./ai.controller";

const aiRouter = Router();

aiRouter.post("/", askAiController);

export default aiRouter;