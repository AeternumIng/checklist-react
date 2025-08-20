// frontend/src/App.js
import React, { useState } from "react";
import axios from "axios";
import "./App.css";

const checklistData = [
  {
    seccion: "INTERIOR CABINA INSTRUMENTOS",
    items: [
      "ENCENDIDO/PARO DE MOTOR",
      "CÓDIGOS DE FALLA MOTOR",
      "TESTIGOS",
      "FUNCIONAMIENTO DE INDICADORES/ALARMAS",
      "PRESIÓN DE ACEITE (FRÍO Y CALIENTE)",
      "TEMPERATURA DE MOTOR",
      "PRESIÓN DE AIRE SISTEMA NEUMATICO",
      "FUNCIONAMIENTO EMBRAGUE",
      "FUNCIONAMIENTO DE TRANSMISIÓN",
      "FUNCIONAMIENTO Y RUIDOS DE MOTOR",
      "ACCIONAMIENTO DE FRENOS/VÁLVULA ESTACIONAMIENTO",
      "ACCIONAMIENTO DE FRENO DE MOTOR/ESCAPE",
      "FUNCIONAMIENTO DE LA DIRECCIÓN (DUREZA, JUEGO , VIBRACIÓN)",
      "AIRE ACONDICIONADO",
      "CLAXON",
      "BOTONES, MANDOS, PALANCAS",
      "FUNCIONAMIENTO LIMPIAPARABRISAS",
      "ESTADO FISICO DE CABINA",
    ],
  },
  {
    seccion: "ÁREA MOTOR",
    items: [
      "NIVEL Y ESTADO DE ACEITE",
      "NIVEL Y ESTADO DE REFRIGERANTE",
      "NIVEL Y ESTADO ACEITE DIRECCION",
      "FUGAS",
      "RUIDOS",
      "SISTEMA DE SOBREALIMENTACION (TURBOCOMPRESOR, POST ENFRIADOR)",
      "SISTEMA DE ESCAPE",
      "FAN",
      "SISTEMA DE REFRIGERACION",
      "BANDAS",
      "ADICIONALES",
    ],
  },
  {
    seccion: "SISTEMA DE POSTRATAMIENTO (SI APLICA)",
    items: ["CODIGOS DE FALLA", "DPF", "DEF"],
  },
  {
    seccion: "EJE DELANTERO",
    items: ["SUSPENSION", "MECANISMO DE DIRECCION", "SISTEMA DE FRENOS", "NEUMATICOS", "FUGAS"],
  },
  {
    seccion: "TRANSMISION",
    items: ["NIVEL ACEITE ESTADO", "FUGAS", "RUIDOS", "EMBRAGUE", "COLLARIN"],
  },
  {
    seccion: "EJE CARDAN",
    items: ["LUBRICACION", "ESTADO FISICO", "BUJE BALERO"],
  },
  {
    seccion: "EJE TRASERO 1",
    items: ["NIVEL DE ACEITE ESTADO", "SUSPENSION", "FUGAS", "SISTEMA DE FRENOS", "NEUMATICOS"],
  },
  {
    seccion: "EJE TRASERO 2 (SI APLICA)",
    items: ["NIVEL DE ACEITE ESTADO", "SUSPENSION", "FUGAS", "SISTEMA DE FRENOS", "NEUMATICOS"],
  },
  {
    seccion: "SISTEMA NEUMATICO",
    items: ["FUGAS", "TANQUES", "COMPRESOR", "SECADOR"],
  },
  {
    seccion: "SISTEMA DE LUCES",
    items: [
      "LUCES BAJAS",
      "LUCES ALTAS",
      "LUCES DE NIEBLA",
      "LUCES DE POSICION (CUARTOS)",
      "DIRECCIONAL IZQUIERDA",
      "DIRECCIONAL DERECHA",
      "INTERMITENTES",
      "LUZ DE STOP",
    ],
  },
];

function App() {
  const [unidad, setUnidad] = useState("");
  const [fecha, setFecha] = useState("");
  const [kilometraje, setKilometraje] = useState("");
  const [proveedor, setProveedor] = useState("");
  const [anioModelo, setAnioModelo] = useState("");
  const [marca, setMarca] = useState("");
  const [motor, setMotor] = useState("");
  const [serieChasis, setSerieChasis] = useState("");
  const [nsMotor, setNsMotor] = useState("");
  const [observaciones, setObservaciones] = useState("");
  const [formData, setFormData] = useState({});

  const handleChange = (seccion, item, estado) => {
    setFormData((prev) => ({
      ...prev,
      [`${seccion}-${item}`]: { estado, observacion: prev[`${seccion}-${item}`]?.observacion || "" },
    }));
  };

  const handleObservationChange = (seccion, item, text) => {
    setFormData((prev) => ({
      ...prev,
      [`${seccion}-${item}`]: { estado: prev[`${seccion}-${item}`]?.estado || "", observacion: text },
    }));
  };

  const handleSubmit = async () => {
    const items = Object.entries(formData).map(([key, value]) => {
      const [seccion, item] = key.split("-");
      return { seccion, item, estado: value.estado, observacion: value.observacion };
    });

    try {
      await axios.post("http://localhost:4000/api/inspections", {
        unidad,
        fecha,
        kilometraje,
        proveedor,
        anioModelo,
        marca,
        motor,
        serieChasis,
        nsMotor,
        observaciones,
        items,
      });
      alert("Checklist guardado con éxito ✅");
    } catch (error) {
      console.error(error);
      alert("Error al guardar el checklist ❌");
    }
  };

  return (
    <div className="app">
      <h1>Formato de Inspección Unidades</h1>

      <div className="form-header">
        <label>Fecha:</label>
        <input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} />
        <label>Kilometraje:</label>
        <input type="text" value={kilometraje} onChange={(e) => setKilometraje(e.target.value)} />
        <label>Proveedor:</label>
        <input type="text" value={proveedor} onChange={(e) => setProveedor(e.target.value)} />
        <label>Año Modelo:</label>
        <input type="text" value={anioModelo} onChange={(e) => setAnioModelo(e.target.value)} />
        <label>Marca:</label>
        <input type="text" value={marca} onChange={(e) => setMarca(e.target.value)} />
        <label>Motor:</label>
        <input type="text" value={motor} onChange={(e) => setMotor(e.target.value)} />
        <label>Serie de Chasis:</label>
        <input type="text" value={serieChasis} onChange={(e) => setSerieChasis(e.target.value)} />
        <label>NS Motor:</label>
        <input type="text" value={nsMotor} onChange={(e) => setNsMotor(e.target.value)} />
        <label>Tipo de unidad:</label>
        <input type="text" value={unidad} onChange={(e) => setUnidad(e.target.value)} />
      </div>

      {checklistData.map((section, idx) => (
        <div key={idx} className="checklist-section">
          <h2>{section.seccion}</h2>
          <table>
            <thead>
              <tr>
                <th>ITEM</th>
                <th>B</th>
                <th>M</th>
                <th>OBSERVACIONES</th>
              </tr>
            </thead>
            <tbody>
              {section.items.map((item, i) => (
                <tr key={i}>
                  <td>{item}</td>
                  <td>
                    <input
                      type="radio"
                      name={`${section.seccion}-${item}`}
                      value="B"
                      onChange={() => handleChange(section.seccion, item, "B")}
                    />
                  </td>
                  <td>
                    <input
                      type="radio"
                      name={`${section.seccion}-${item}`}
                      value="M"
                      onChange={() => handleChange(section.seccion, item, "M")}
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      placeholder="Observaciones"
                      onChange={(e) => handleObservationChange(section.seccion, item, e.target.value)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}

      <div className="form-section">
        <label>Observaciones Generales:</label>
        <textarea value={observaciones} onChange={(e) => setObservaciones(e.target.value)} />
      </div>

      <button onClick={handleSubmit}>Guardar Checklist</button>
    </div>
  );
}

export default App;
