"use client";

import { useTemas } from "../context/TemasContext";
import { useRouter } from "next/navigation";

export default function Home() {
  const { temas, alternarInteres } = useTemas();
  const router = useRouter();

  return (
    <div style={contenedor}>
      <h2>Pantalla Principal</h2>

      {temas.map(t => (
        <div key={t.id} style={fila}>
          <div style={tema}>{t.titulo}</div>

          <button
            style={t.interesante ? botonActivo : boton}
            onClick={() => alternarInteres(t.id)}
          >
            {t.interesante ? "Interesante" : "No interesante"}
          </button>
        </div>
      ))}

      <button style={botonPrincipal} onClick={() => router.push("/interesantes")}>
        Visualizar temas interesantes
      </button>
    </div>
  );
}

const contenedor = {
  maxWidth: 500,
  margin: "40px auto",
  padding: 30,
  backgroundColor: "#2a2a2a",
  borderRadius: 10
};

const fila = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: 8
};

const tema = {
  backgroundColor: "#3b3b3b",
  padding: 12,
  borderRadius: 6,
  width: 220
};

const boton = {
  backgroundColor: "#6c8cd5",
  border: "none",
  padding: "10px 16px",
  borderRadius: 6,
  cursor: "pointer",
  color: "white"
};

const botonActivo = {
  backgroundColor: "#8ccf7e",
  border: "none",
  padding: "10px 16px",
  borderRadius: 6,
  cursor: "pointer",
  color: "white"
};

const botonPrincipal = {
  marginTop: 25,
  width: "100%",
  padding: 12,
  backgroundColor: "#6c8cd5",
  border: "none",
  borderRadius: 6,
  cursor: "pointer",
  color: "white"
};