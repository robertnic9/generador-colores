import { useState } from "react";

const Form = ({ addColor }) => {
  const [color, setColor] = useState("");
  const [codigoColor, setCodigoColor] = useState("");

  const handleColorChange = (e) => {
    setColor(e.target.value);
    setCodigoColor(e.target.value);
  };

  const handleCodigoColor = (e) => {
    setCodigoColor(e.target.value);
    setColor(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
   addColor(e, color);
  };

  return (
    <form className="container color-form" onSubmit={handleSubmit}>
      <h4>Seleciona un color</h4>
      <div>
        <label htmlFor="color" className="form-label">
          Selecciona el color:
        </label>
        <input
          type="color"
          id="color"
          value={color}
          onChange={handleColorChange}
        />
      </div>

      <div>
        <label htmlFor="colorCode" className="form-label">
          Escribe el codigo del color
        </label>
        <input
          type="text"
          id="codigoColor"
          value={codigoColor}
          onChange={handleCodigoColor}
          placeholder="#FFFFFF"
        />
      </div>
      <button className="btn" type="submit">
        Enviar
      </button>
    </form>
  );
};

export default Form;
