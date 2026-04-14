import type { Application, NextFunction, Request, Response } from "express";
import { ROUTES } from "../../constants/routes";
import { resumeController } from "./controllers";

const wrapAsync =
  (fn: (req: Request, res: Response, next: NextFunction) => Promise<any>) =>
  (req: Request, res: Response, next: NextFunction) =>
    fn(req, res, next).catch(next);

export const resumeRoutes = (app: Application) => {
  app.post(ROUTES.RESUMES.CREATE, wrapAsync(resumeController.create));
  app.get(ROUTES.RESUMES.CREATE, wrapAsync(resumeController.list));
  app.get(ROUTES.RESUMES.LATEST, wrapAsync(resumeController.latest));
};
