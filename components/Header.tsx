"use client";

import { FileText, Scale } from "lucide-react";

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 shadow-sm">
      <div className="container mx-auto px-4 py-4 max-w-6xl">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 bg-primary-600 rounded-lg">
            <Scale className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">
              Contract Analysis Chatbot
            </h1>
            <p className="text-sm text-gray-500">
              Upload a contract and ask questions about it
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
