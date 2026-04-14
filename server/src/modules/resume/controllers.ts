import type { Request, Response } from "express";
import jwt from "jsonwebtoken";
import { HTTP_STATUS } from "../../constants/app";
import { ERROR_MESSAGES } from "../../constants/error";
import { MESSAGES } from "../../constants/response";
import { resumeService } from "./services";
import { SaveResumeSchema } from "./types";

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";

type AuthPayload = {
  userId: string;
  email?: string;
  iat?: number;
  exp?: number;
};

function getUserIdFromRequest(req: Request) {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith("Bearer ")) {
    return null;
  }

  const token = authHeader.slice("Bearer ".length);

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as AuthPayload;
    return decoded.userId;
  } catch {
    return null;
  }
}

export const resumeController = {
  async create(req: Request, res: Response) {
    const userId = getUserIdFromRequest(req);

    if (!userId) {
      return res.status(HTTP_STATUS.UNAUTHORIZED).json({
        message: ERROR_MESSAGES.AUTH.UNAUTHORIZED,
      });
    }

    const parsed = SaveResumeSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(HTTP_STATUS.BAD_REQUEST).json({
        message: ERROR_MESSAGES.RESUME.VALIDATION_FAILED,
        errors: parsed.error.issues,
      });
    }

    const resume = await resumeService.createResume({
      userId,
      ...parsed.data,
    });

    return res.status(HTTP_STATUS.CREATED).json({
      message: MESSAGES.RESUME.SAVE_SUCCESS,
      data: resume,
    });
  },

  async latest(req: Request, res: Response) {
    const userId = getUserIdFromRequest(req);

    if (!userId) {
      return res.status(HTTP_STATUS.UNAUTHORIZED).json({
        message: ERROR_MESSAGES.AUTH.UNAUTHORIZED,
      });
    }

    const resume = await resumeService.getLatestResume(userId);

    if (!resume) {
      return res.status(HTTP_STATUS.NOT_FOUND).json({
        message: ERROR_MESSAGES.RESUME.NOT_FOUND,
      });
    }

    return res.status(HTTP_STATUS.SUCCESS).json({
      data: resume,
    });
  },

  async list(req: Request, res: Response) {
    const userId = getUserIdFromRequest(req);

    if (!userId) {
      return res.status(HTTP_STATUS.UNAUTHORIZED).json({
        message: ERROR_MESSAGES.AUTH.UNAUTHORIZED,
      });
    }

    const resumes = await resumeService.getResumes(userId);

    return res.status(HTTP_STATUS.SUCCESS).json({
      data: resumes,
    });
  },
};
