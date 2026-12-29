"use client";

import { useState, type ReactNode } from "react";
import { Header, type City } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ConsultationModal } from "@/components/ConsultationModal";
import { ChatWidget } from "@/components/ChatWidget";

interface SiteShellProps {
  children:
    | ReactNode
    | ((props: {
        selectedCity: City;
        onSelectCity: (city: City) => void;
        onOpenInquiry: (projectType?: string) => void;
      }) => ReactNode);
}

export function SiteShell({ children }: SiteShellProps) {
  const [selectedCity, setSelectedCity] = useState<City>("Bengaluru");
  const [modalOpen, setModalOpen] = useState(false);
  const [projectType, setProjectType] = useState("Residential Construction");

  const handleOpenInquiry = (type?: string) => {
    if (type) setProjectType(type);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header
        selectedCity={selectedCity}
        onSelectCity={setSelectedCity}
        onOpenInquiry={handleOpenInquiry}
      />

      <main className="flex-1 overflow-x-hidden">
        {typeof children === "function"
          ? children({
              selectedCity,
              onSelectCity: setSelectedCity,
              onOpenInquiry: handleOpenInquiry,
            })
          : children}
      </main>

      <Footer onOpenInquiry={handleOpenInquiry} />

      <ChatWidget />

      <ConsultationModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        selectedCity={selectedCity}
        onSelectCity={setSelectedCity}
        projectType={projectType}
        onChangeProjectType={setProjectType}
      />
    </div>
  );
}
