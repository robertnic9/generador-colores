import React from "react";
import { toast } from "react-toastify";

const SingleColor = ({ color, index }) => {
  const { hex, weight } = color;
  const isLightColor = index < 10;

  async function copyToClipboard(text) {
    text = "#" + text;
    try {
      await navigator.clipboard.writeText(text);
      toast.success("¡Color copiado al portapapeles!", { theme: "dark" });
    } catch (error) {
      toast.error("Error al copiar el color", { theme: "dark" });
    }
  }

  return (
    <article
      className="color"
      style={{
        backgroundColor: `#${hex}`,
        color: isLightColor ? "#000" : "#fff",
      }}
      onClick={() => copyToClipboard(hex)}
    >
      <p className="color-value">{weight}%</p>
      <p className="percent-value">#{hex}</p>
    </article>
  );
};

export default SingleColor;
