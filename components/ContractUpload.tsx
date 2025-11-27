"use client";

import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, FileText, Loader2 } from "lucide-react";

interface ContractUploadProps {
  onUpload: (file: File) => void;
  isAnalyzing: boolean;
}

export default function ContractUpload({
  onUpload,
  isAnalyzing,
}: ContractUploadProps) {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        onUpload(acceptedFiles[0]);
      }
    },
    [onUpload]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [".pdf"],
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
        [".docx"],
      "text/plain": [".txt"],
    },
    maxFiles: 1,
    disabled: isAnalyzing,
  });

  return (
    <div className="w-full max-w-2xl">
      <div
        {...getRootProps()}
        className={`
          border-2 border-dashed rounded-xl p-12 text-center cursor-pointer
          transition-all duration-200 ease-in-out
          ${
            isDragActive
              ? "border-primary-500 bg-primary-50"
              : "border-gray-300 hover:border-primary-400 hover:bg-gray-50"
          }
          ${isAnalyzing ? "opacity-60 cursor-not-allowed" : ""}
        `}
      >
        <input {...getInputProps()} />

        {isAnalyzing ? (
          <div className="flex flex-col items-center gap-4">
            <Loader2 className="w-12 h-12 text-primary-600 animate-spin" />
            <div>
              <p className="text-lg font-medium text-gray-700">
                Analyzing contract...
              </p>
              <p className="text-sm text-gray-500 mt-1">
                This may take a moment
              </p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-4">
            <div className="flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full">
              {isDragActive ? (
                <FileText className="w-8 h-8 text-primary-600" />
              ) : (
                <Upload className="w-8 h-8 text-primary-600" />
              )}
            </div>
            <div>
              <p className="text-lg font-medium text-gray-700">
                {isDragActive
                  ? "Drop your contract here"
                  : "Drag & drop your contract"}
              </p>
              <p className="text-sm text-gray-500 mt-1">
                or click to browse files
              </p>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <span className="px-2 py-1 bg-gray-100 rounded text-xs text-gray-600">
                PDF
              </span>
              <span className="px-2 py-1 bg-gray-100 rounded text-xs text-gray-600">
                DOCX
              </span>
              <span className="px-2 py-1 bg-gray-100 rounded text-xs text-gray-600">
                TXT
              </span>
            </div>
          </div>
        )}
      </div>

      <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="font-medium text-blue-900 mb-2">What you can ask:</h3>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• "What are the key terms of this contract?"</li>
          <li>• "What are the termination clauses?"</li>
          <li>• "Are there any liability limitations?"</li>
          <li>• "Summarize the payment terms"</li>
          <li>• "What are my obligations under this contract?"</li>
        </ul>
      </div>
    </div>
  );
}
