"use client";

import { Download, FileText } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const cvOptions = [
  {
    id: "pt",
    label: "Português",
    description: "Currículo em português (PDF)",
    flag: "🇧🇷",
    href: "/resume/Tiago-Alves-CV-PT.pdf",
    fileName: "Tiago-Alves-CV-PT.pdf",
  },
  {
    id: "en",
    label: "English",
    description: "Resume in English (PDF)",
    flag: "🇺🇸",
    href: "/resume/Tiago-Alves-CV-EN.pdf",
    fileName: "Tiago-Alves-CV-EN.pdf",
  },
];

interface CvDownloadDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const CvDownloadDialog = ({
  open,
  onOpenChange,
}: CvDownloadDialogProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-purple-500" />
            Download CV
          </DialogTitle>
          <DialogDescription>
            Choose your preferred language / Escolha o idioma de sua preferência.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-3 pt-2">
          {cvOptions.map((cv) => (
            <a
              key={cv.id}
              href={cv.href}
              download={cv.fileName}
              onClick={() => onOpenChange(false)}
              className="group flex items-center justify-between gap-4 rounded-xl border border-white/10 glass p-4 transition-all duration-300 hover:border-purple-500/50 hover:bg-purple-500/10 hover:-translate-y-0.5"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl" aria-hidden="true">
                  {cv.flag}
                </span>
                <div>
                  <p className="font-medium">{cv.label}</p>
                  <p className="text-xs text-muted-foreground">
                    {cv.description}
                  </p>
                </div>
              </div>
              <Download className="w-5 h-5 text-muted-foreground group-hover:text-purple-500 transition-colors" />
            </a>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
};