"use client";

import { fonts } from "@/config/fonts";
import React, { createContext, useContext, useEffect, useState } from "react";

type Font = (typeof fonts)[number];

interface FontContextType {
  font: Font;
  setFont: (font: Font) => void;
}

const FontContext = createContext<FontContextType | undefined>(undefined);

export const FontProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [font, _setFont] = useState<Font>(fonts[0]); // Define um valor padrão inicial

  // Carrega a fonte salva no localStorage apenas no cliente
  useEffect(() => {
    const savedFont = localStorage.getItem("font") as Font | null;
    if (savedFont && fonts.includes(savedFont)) {
      _setFont(savedFont);
    }
  }, []);

  // Aplica a classe da fonte no <html> sempre que a fonte mudar
  useEffect(() => {
    const applyFont = (font: string) => {
      const root = document.documentElement;
      root.classList.forEach((cls) => {
        if (cls.startsWith("font-")) root.classList.remove(cls);
      });
      root.classList.add(`font-${font}`);
    };

    applyFont(font);
  }, [font]);

  // Atualiza a fonte no localStorage e no estado
  const setFont = (newFont: Font) => {
    localStorage.setItem("font", newFont);
    _setFont(newFont);
  };

  return (
    <FontContext.Provider value={{ font, setFont }}>
      {children}
    </FontContext.Provider>
  );
};

// Hook para acessar o contexto
export const useFont = () => {
  const context = useContext(FontContext);
  if (!context) {
    throw new Error("useFont must be used within a FontProvider");
  }
  return context;
};
