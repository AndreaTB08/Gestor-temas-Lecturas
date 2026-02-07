"use client";

import { useTemas } from "../../context/TemasContext";
import { useRouter } from "next/navigation";

export default function Interesantes() {
  const { temas } = useTemas();
  const router = useRouter();

  const lista = temas.filter(t => t.interesante);

  return (
    <div style={contenedor}>
      <div style={card}>
        <h2>Temas Interesantes</h2>

        {lista.map(t => (
          <div key={t.id} style={tema}>
            {t.titulo}
          </div>
        ))}

        <button style={botonPrincipal} onClick={() => router.push("/")}>
          Volver
        </button>
      </div>
    </div>
  );
}

const contenedor = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  minHeight: "100vh"
};

const card = {
  backgroundColor: "#1f1f1f",
  padding: 40,
  borderRadius: 12,
  width: 700
};

const tema = {
  backgroundColor: "#51cf66",
  padding: 12,
  borderRadius: 6,
  marginBottom: 10
};

const botonPrincipal = {
  marginTop: 20,
  width: "100%",
  padding: 12,
  backgroundColor: "#4c6ef5",
  color: "white",
  border: "none",
  borderRadius: 8
};