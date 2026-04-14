import { resumeDao } from "./dao";

interface CreateResumeInput {
  userId: string;
  originalFilename: string;
  fileUrl: string;
  fileType: string;
  fileHash: string;
  status: "UPLOADED" | "PARSED" | "FAILED";
}

export const resumeService = {
  async createResume(data: CreateResumeInput) {
    return resumeDao.createResume(data);
  },

  async getLatestResume(userId: string) {
    return resumeDao.findLatestResumeByUserId(userId);
  },

  async getResumes(userId: string) {
    return resumeDao.findResumesByUserId(userId);
  },
};
