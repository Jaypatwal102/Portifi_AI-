import { prisma } from "../../../lib/prisma";

interface CreateResumeDTO {
  userId: string;
  originalFilename: string;
  fileUrl: string;
  fileType: string;
  fileHash: string;
  status: "UPLOADED" | "PARSED" | "FAILED";
}

export const resumeDao = {
  async createResume(data: CreateResumeDTO) {
    return prisma.resume.create({
      data,
      select: {
        id: true,
        userId: true,
        originalFilename: true,
        fileUrl: true,
        fileType: true,
        fileHash: true,
        status: true,
        uploadedAt: true,
      },
    });
  },

  async findLatestResumeByUserId(userId: string) {
    return prisma.resume.findFirst({
      where: { userId },
      orderBy: { uploadedAt: "desc" },
      select: {
        id: true,
        userId: true,
        originalFilename: true,
        fileUrl: true,
        fileType: true,
        fileHash: true,
        status: true,
        uploadedAt: true,
      },
    });
  },

  async findResumesByUserId(userId: string) {
    return prisma.resume.findMany({
      where: { userId },
      orderBy: { uploadedAt: "desc" },
      select: {
        id: true,
        userId: true,
        originalFilename: true,
        fileUrl: true,
        fileType: true,
        fileHash: true,
        status: true,
        uploadedAt: true,
      },
    });
  },
};
