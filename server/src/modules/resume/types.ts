import { z } from "zod";

export const SaveResumeSchema = z.object({
  originalFilename: z.string().min(1, "Filename is required"),
  fileUrl: z.url("Valid file URL is required"),
  fileType: z.string().min(1, "File type is required"),
  fileHash: z.string().min(1, "File hash is required"),
  status: z.enum(["UPLOADED", "PARSED", "FAILED"]).default("UPLOADED"),
});
