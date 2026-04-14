import type { StoredResume } from "./types";
import type { ChangeEvent, RefObject } from "react";
import { ArrowUpRight, LoaderCircle, UploadCloud } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
type ResumeUploadCardProps = {
  fileInputRef: RefObject<HTMLInputElement | null>;
  isUploading: boolean;
  selectedFileName: string | null;
  error: string | null;
  resume: StoredResume | null;
  resumes: StoredResume[];
  onUploadClick: () => void;
  onFileChange: (event: ChangeEvent<HTMLInputElement>) => Promise<void>;
};

export function ResumeUploadCard({
  fileInputRef,
  isUploading,
  selectedFileName,
  error,
  resume,
  resumes,
  onUploadClick,
  onFileChange,
}: ResumeUploadCardProps) {
  return (
    <Card className="border-stone-200 bg-white py-0 shadow-sm">
      <CardHeader className="gap-3 py-6">
        <CardTitle className="text-xl text-stone-900">Resume upload</CardTitle>
        <CardDescription className="text-sm leading-6 text-stone-600">
          Keep one current resume connected to your account. We save the file in
          Cloudinary and store the metadata in your database.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 pb-6">
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          className="hidden"
          onChange={(event) => {
            void onFileChange(event);
          }}
        />

        <button
          type="button"
          onClick={onUploadClick}
          disabled={isUploading}
          className="flex w-full flex-col items-center justify-center rounded-[28px] border border-dashed border-stone-300 bg-stone-50 px-6 py-10 text-center transition hover:border-stone-400 hover:bg-stone-100/80 disabled:cursor-not-allowed disabled:opacity-70"
        >
          <div className="rounded-full bg-white p-4 text-stone-700 shadow-sm">
            {isUploading ? (
              <LoaderCircle className="size-6 animate-spin" />
            ) : (
              <UploadCloud className="size-6" />
            )}
          </div>
          <p className="mt-4 text-base font-semibold text-stone-900">
            {selectedFileName ?? "Choose one or more resumes"}
          </p>
          <p className="mt-2 max-w-sm text-sm text-stone-600">
            PDF, DOC, or DOCX up to 5MB each.
          </p>
        </button>

        {error ? (
          <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        ) : null}

        <div className="rounded-[24px] border border-stone-200 bg-stone-50 p-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-stone-500">Current file</p>
              <p className="mt-1 text-base font-semibold text-stone-900">
                {resume ? resume.originalFilename : "No resume on file"}
              </p>
              <p className="mt-1 text-sm text-stone-600">
                {resume
                  ? `Uploaded ${new Date(resume.uploadedAt).toLocaleString()}`
                  : "Upload once and the latest file will stay connected to your dashboard."}
              </p>
            </div>
            {resume?.url ? (
              <Button asChild variant="outline" className="shrink-0 border-stone-200">
                <a href={resume.url} target="_blank" rel="noreferrer">
                  Open file
                  <ArrowUpRight />
                </a>
              </Button>
            ) : null}
          </div>
        </div>

        <div className="rounded-[24px] border border-stone-200 bg-white p-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-stone-500">Saved resumes</p>
              <p className="mt-1 text-sm text-stone-600">
                {resumes.length > 0
                  ? `${resumes.length} resume${resumes.length > 1 ? "s" : ""} available`
                  : "No saved resumes yet"}
              </p>
            </div>
          </div>

          {resumes.length > 0 ? (
            <div className="mt-4 space-y-3">
              {resumes.map((item) => (
                <div
                  key={item.id ?? item.fileHash ?? item.originalFilename}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-stone-900">
                      {item.originalFilename}
                    </p>
                    <p className="text-xs text-stone-500">
                      {new Date(item.uploadedAt).toLocaleString()}
                    </p>
                  </div>
                  <Button asChild variant="outline" size="sm" className="border-stone-200">
                    <a href={item.url} target="_blank" rel="noreferrer">
                      Open
                    </a>
                  </Button>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </CardContent>
    </Card>
  );
}
