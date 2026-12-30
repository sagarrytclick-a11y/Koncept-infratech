"use client";

import { useState, type ReactNode } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ConsultationModal } from "@/components/ConsultationModal";
import { ChatWidget } from "@/components/ChatWidget";

interface SiteShellProps {
  children:
    | ReactNode
    | ((props: {
        onOpenInquiry: (projectType?: string) => void;
      }) => ReactNode);
}

export function SiteShell({ children }: SiteShellProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [projectType, setProjectType] = useState("Safety Solutions");

  const handleOpenInquiry = (type?: string) => {
    if (type) setProjectType(type);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header onOpenInquiry={handleOpenInquiry} />

      <main className="flex-1 overflow-x-hidden">
        {typeof children === "function"
          ? children({ onOpenInquiry: handleOpenInquiry })
          : children}
      </main>

      <Footer onOpenInquiry={handleOpenInquiry} />

      <ChatWidget />

      <ConsultationModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        projectType={projectType}
        onChangeProjectType={setProjectType}
      />
    </div>
  );
}
