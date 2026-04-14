"use client";

import type { ChangeEvent } from "react";
import { useEffect, useRef, useState } from "react";
import { apiFetch } from "@/lib/api";
import {
  defaultPortfolioFromResume,
  portfolioStorageKey,
  resumeStorageKey,
  resumesStorageKey,
} from "./data";
import type {
  PortfolioPreview,
  ResumeApiItem,
  ResumeStatus,
  StoredResume,
} from "./types";

type ResumeApiResponse = {
  data: ResumeApiItem;
};
type ResumesApiResponse = { data: ResumeApiItem[] };

function mapResume(item: ResumeApiItem): StoredResume {
  return {
    id: item.id,
    url: item.fileUrl,
    publicId: "",
    originalFilename: item.originalFilename,
    fileType: item.fileType,
    fileHash: item.fileHash,
    status: item.status,
    uploadedAt: item.uploadedAt,
  };
}

export function useDashboardData() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [resume, setResume] = useState<StoredResume | null>(null);
  const [resumes, setResumes] = useState<StoredResume[]>([]);
  const [portfolio, setPortfolio] = useState<PortfolioPreview | null>(null);
  const [selectedFileName, setSelectedFileName] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const storedResume = localStorage.getItem(resumeStorageKey);
    const storedResumes = localStorage.getItem(resumesStorageKey);
    const storedPortfolio = localStorage.getItem(portfolioStorageKey);

    if (storedResume) {
      try {
        setResume(JSON.parse(storedResume) as StoredResume);
      } catch {
        localStorage.removeItem(resumeStorageKey);
      }
    }

    if (storedResumes) {
      try {
        setResumes(JSON.parse(storedResumes) as StoredResume[]);
      } catch {
        localStorage.removeItem(resumesStorageKey);
      }
    }

    if (storedPortfolio) {
      try {
        setPortfolio(JSON.parse(storedPortfolio) as PortfolioPreview);
      } catch {
        localStorage.removeItem(portfolioStorageKey);
      }
    }

    const loadResumes = async () => {
      try {
        const response = await apiFetch<ResumesApiResponse>("/resumes");
        const savedResumes = response.data.map(mapResume);
        const latestResume = savedResumes[0] ?? null;

        setResumes(savedResumes);
        setResume(latestResume);
        localStorage.setItem(resumesStorageKey, JSON.stringify(savedResumes));
        if (latestResume) {
          localStorage.setItem(resumeStorageKey, JSON.stringify(latestResume));
        }
      } catch {
        // Ignore empty state and auth timing issues on first load.
      }
    };

    void loadResumes();
  }, []);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (
    event: ChangeEvent<HTMLInputElement>,
  ) => {
    const files = Array.from(event.target.files ?? []);

    if (files.length === 0) return;

    setSelectedFileName(
      files.length === 1 ? files[0].name : `${files.length} files selected`,
    );
    setError(null);

    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    for (const file of files) {
      if (!allowedTypes.includes(file.type)) {
        setError("Please upload only PDF, DOC, or DOCX resumes.");
        event.target.value = "";
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        setError("Each resume must be under 5MB.");
        event.target.value = "";
        return;
      }
    }

    setIsUploading(true);

    try {
      const uploadedResumes: StoredResume[] = [];

      for (const file of files) {
        const formData = new FormData();
        formData.append("file", file);

        const uploadResponse = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });
        const uploadData = await uploadResponse.json();

        if (!uploadResponse.ok) {
          throw new Error(uploadData.error || "Upload failed");
        }

        const fileHash = [
          file.name,
          file.size,
          file.lastModified,
          uploadData.public_id,
        ].join(":");

        const savedResumeResponse = await apiFetch<ResumeApiResponse>("/resumes", {
          method: "POST",
          body: JSON.stringify({
            originalFilename: file.name,
            fileUrl: uploadData.url,
            fileType: file.type,
            fileHash,
            status: "UPLOADED",
          }),
        });

        uploadedResumes.push({
          id: savedResumeResponse.data.id,
          url: savedResumeResponse.data.fileUrl,
          publicId: uploadData.public_id,
          originalFilename: savedResumeResponse.data.originalFilename,
          fileType: savedResumeResponse.data.fileType,
          fileHash: savedResumeResponse.data.fileHash,
          status: savedResumeResponse.data.status,
          uploadedAt: savedResumeResponse.data.uploadedAt,
        });
      }

      const combinedResumes = [...uploadedResumes, ...resumes].sort(
        (a, b) =>
          new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime(),
      );
      const nextResume = combinedResumes[0] ?? null;
      const nextPortfolio =
        portfolio ?? defaultPortfolioFromResume(files[0].name);

      if (nextResume) {
        localStorage.setItem(resumeStorageKey, JSON.stringify(nextResume));
      }
      localStorage.setItem(resumesStorageKey, JSON.stringify(combinedResumes));
      localStorage.setItem(portfolioStorageKey, JSON.stringify(nextPortfolio));

      setResume(nextResume);
      setResumes(combinedResumes);
      setPortfolio(nextPortfolio);
    } catch (uploadError) {
      setError(
        uploadError instanceof Error
          ? uploadError.message
          : "Upload failed. Please try again.",
      );
    } finally {
      setIsUploading(false);
      event.target.value = "";
    }
  };

  return {
    fileInputRef,
    resume,
    resumes,
    portfolio,
    selectedFileName,
    isUploading,
    error,
    handleUploadClick,
    handleFileChange,
  };
}
