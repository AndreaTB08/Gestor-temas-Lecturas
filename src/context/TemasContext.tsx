"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { temasIniciales } from "../data/temas";

type Tema = {
  id: number;
  titulo: string;
  interesante: boolean;
};

type TemasContextType = {
  temas: Tema[];
  alternarInteres: (id: number) => void;
};

const TemasContext = createContext<TemasContextType | undefined>(undefined);

export const TemasProvider = ({ children }: { children: ReactNode }) => {
  const [temas, setTemas] = useState<Tema[]>(temasIniciales);

  const alternarInteres = (id: number) => {
    setTemas(prev =>
      prev.map(t =>
        t.id === id ? { ...t, interesante: !t.interesante } : t
      )
    );
  };

  return (
    <TemasContext.Provider value={{ temas, alternarInteres }}>
      {children}
    </TemasContext.Provider>
  );
};

export const useTemas = () => {
  const context = useContext(TemasContext);
  if (!context) throw new Error("Error contexto");
  return context;
};