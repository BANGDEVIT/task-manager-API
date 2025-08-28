import { Router } from "express";
import * as controller from "../controllers/user.controller";
import * as middleware from "../middleware/auth.middleware";
const route: Router = Router();

route.post("/register", controller.register);

route.post("/login", controller.login);

route.get("/detail/:id", middleware.requireAuth, controller.detail);

export const userRoutes: Router = route;
