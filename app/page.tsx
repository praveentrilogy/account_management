"use client";

import { useState } from "react";
import ContractUpload from "@/components/ContractUpload";
import ChatInterface from "@/components/ChatInterface";
import Header from "@/components/Header";

export interface ContractData {
  fileName: string;
  content: string;
  uploadedAt: Date;
}

export default function Home() {
  const [contract, setContract] = useState<ContractData | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleContractUpload = async (file: File) => {
    setIsAnalyzing(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Failed to upload contract");
      }

      const data = await response.json();
      setContract({
        fileName: file.name,
        content: data.content,
        uploadedAt: new Date(),
      });
    } catch (error) {
      console.error("Upload error:", error);
      alert("Failed to upload and parse the contract. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleClearContract = () => {
    setContract(null);
  };

  return (
    <main className="min-h-screen flex flex-col">
      <Header />

      <div className="flex-1 container mx-auto px-4 py-6 max-w-6xl">
        {!contract ? (
          <div className="h-full flex items-center justify-center">
            <ContractUpload
              onUpload={handleContractUpload}
              isAnalyzing={isAnalyzing}
            />
          </div>
        ) : (
          <ChatInterface
            contract={contract}
            onClearContract={handleClearContract}
          />
        )}
      </div>
    </main>
  );
}
