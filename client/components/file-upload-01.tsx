"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { HelpCircle, Trash2, Upload } from "lucide-react";
import { useRef, useState } from "react";

export default function FileUpload01() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [fileProgresses, setFileProgresses] = useState<Record<string, number>>(
    {},
  );

  const handleFileSelect = (files: FileList | null) => {
    if (!files) return;

    const newFiles = Array.from(files);
    setUploadedFiles((prev) => [...prev, ...newFiles]);

    newFiles.forEach((file) => {
      let progress = 0;
      const interval = setInterval(() => {
        progress += Math.random() * 10;
        if (progress >= 100) {
          progress = 100;
          clearInterval(interval);
        }
        setFileProgresses((prev) => ({
          ...prev,
          [file.name]: Math.min(progress, 100),
        }));
      }, 300);
    });
  };

  const handleBoxClick = () => {
    fileInputRef.current?.click();
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    handleFileSelect(e.dataTransfer.files);
  };

  const removeFile = (filename: string) => {
    setUploadedFiles((prev) => prev.filter((file) => file.name !== filename));
    setFileProgresses((prev) => {
      const newProgresses = { ...prev };
      delete newProgresses[filename];
      return newProgresses;
    });
  };

  return (
    <div className="w-full px-2 sm:px-0">
      <Card className="w-full mx-auto max-w-2xl bg-background rounded-lg shadow-md">
        <CardContent className="p-0">
          {/* Header */}
          <div className="p-4 sm:p-6 pb-4">
            <h2 className="text-lg font-medium">Create a new project</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Drag and drop files to create a new project.
            </p>
          </div>

          {/* Form Section */}
          <div className="px-4 sm:px-6 pb-4 mt-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="projectName" className="mb-2">
                  Project name
                </Label>
                <Input
                  id="projectName"
                  type="text"
                  defaultValue="Open Source Stripe"
                />
              </div>

              <div>
                <Label htmlFor="projectLead" className="mb-2">
                  Project lead
                </Label>
                <Select defaultValue="1">
                  <SelectTrigger id="projectLead" className="ps-2 w-full">
                    <SelectValue placeholder="Select project lead" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="1">Ephraim Duncan</SelectItem>
                      <SelectItem value="2">Lucas Smith</SelectItem>
                      <SelectItem value="3">Timur Ercan</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Drag & Drop Box */}
          <div className="px-4 sm:px-6">
            <div
              className="border-2 border-dashed border-border rounded-md p-6 sm:p-8 flex flex-col items-center justify-center text-center cursor-pointer"
              onClick={handleBoxClick}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
            >
              <div className="mb-2 bg-muted rounded-full p-3">
                <Upload className="h-5 w-5 text-muted-foreground" />
              </div>
              <p className="text-sm font-medium">Upload a project image</p>
              <p className="text-sm text-muted-foreground mt-1">
                or, click to browse (4MB max)
              </p>

              <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                accept="image/*"
                onChange={(e) => handleFileSelect(e.target.files)}
              />
            </div>
          </div>

          {/* Uploaded Files */}
          <div
            className={cn(
              "px-4 sm:px-6 pb-5 space-y-3",
              uploadedFiles.length > 0 ? "mt-4" : "",
            )}
          >
            {uploadedFiles.map((file, index) => {
              const imageUrl = URL.createObjectURL(file);

              return (
                <div
                  key={file.name + index}
                  className="border rounded-lg p-2 flex flex-col sm:flex-row gap-2"
                >
                  <img
                    src={imageUrl}
                    alt={file.name}
                    className="w-20 h-14 object-cover rounded-sm"
                  />

                  <div className="flex-1">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <span className="text-sm truncate max-w-[200px]">
                          {file.name}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          {Math.round(file.size / 1024)} KB
                        </span>
                      </div>

                      <Button
                        variant="ghost"
                        size="icon-sm"
                        onClick={() => removeFile(file.name)}
                      >
                        <Trash2 className="h-4 w-4 text-red-500" />
                      </Button>
                    </div>

                    <div className="flex items-center gap-2 mt-1">
                      <div className="h-2 bg-muted rounded-full overflow-hidden flex-1">
                        <div
                          className="h-full bg-primary"
                          style={{
                            width: `${fileProgresses[file.name] || 0}%`,
                          }}
                        ></div>
                      </div>
                      <span className="text-xs">
                        {Math.round(fileProgresses[file.name] || 0)}%
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Footer Buttons */}
          <div className="px-4 sm:px-6 py-3 border-t bg-muted rounded-b-lg flex flex-col sm:flex-row justify-between items-center gap-3">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="sm">
                    <HelpCircle className="h-4 w-4 mr-1" />
                    Need help?
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  Upload JPG, PNG, or SVG up to 4MB.
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>

            <div className="flex gap-2">
              <Button variant="outline">Cancel</Button>
              <Button>Continue</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
