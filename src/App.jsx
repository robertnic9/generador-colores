import './App.css'
import Form from './components/Ejercio2/form'
import ColorList from './components/Ejercio2/colorlist'
import Values from 'values.js';

import { useState, useEffect } from 'react';
import { ToastContainer, toast } from "react-toastify";

function App() {
  const [colors, setColors] = useState([]);

  useEffect(()=>{
    const colorines = new Values("#fb20fb").all(10);
    setColors(colorines);
  },[]);

  const addColor = (e, colorValue) => {
    e.preventDefault();

    if (!colorValue) {
      toast.error("Por favor, introduce un valor de color");
      return;
    }

    try {
      const newColors = new Values(colorValue).all(10);
      setColors(newColors);
      toast.success(`Colores generados para ${colorValue}`);
    } catch (error) {
      toast.error(`No se pudo generar el color: ${error.message}`);
    }
  };

  return (
    <main>
      <Form addColor={addColor} />
      <ColorList colores={colors} />
      <ToastContainer position="top-center" />
    </main>
  );
}

export default App
