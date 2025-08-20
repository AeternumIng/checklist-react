// backend/server.js
const express = require("express");
const cors = require("cors");
const sqlite3 = require("sqlite3").verbose();
const path = require("path");
const morgan = require("morgan");

const app = express();
const PORT = 4000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan("dev")); // 👈 Logs automáticos tipo "POST /api/inspections 200"

// Conexión a SQLite
const dbPath = path.resolve(__dirname, "checklist.db");
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) console.error("❌ Error al conectar la base de datos:", err.message);
  else console.log("✅ Conectado a SQLite en", dbPath);
});

// Crear tablas si no existen
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS inspections (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      unidad TEXT,
      fecha TEXT,
      kilometraje TEXT,
      proveedor TEXT,
      anioModelo TEXT,
      marca TEXT,
      motor TEXT,
      serieChasis TEXT,
      nsMotor TEXT,
      observaciones TEXT
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS checklist_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      inspection_id INTEGER,
      seccion TEXT,
      item TEXT,
      estado TEXT,
      observacion TEXT,
      FOREIGN KEY (inspection_id) REFERENCES inspections(id)
    )
  `);
});

// Endpoint: crear inspección
app.post("/api/inspections", (req, res) => {
  const {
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
  } = req.body;

  console.log("📩 Recibida nueva inspección para unidad:", unidad);

  db.run(
    `INSERT INTO inspections (unidad, fecha, kilometraje, proveedor, anioModelo, marca, motor, serieChasis, nsMotor, observaciones)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [unidad, fecha, kilometraje, proveedor, anioModelo, marca, motor, serieChasis, nsMotor, observaciones],
    function (err) {
      if (err) {
        console.error("❌ Error al guardar inspección:", err.message);
        return res.status(500).json({ error: err.message });
      }

      const inspectionId = this.lastID;

      const stmt = db.prepare(
        `INSERT INTO checklist_items (inspection_id, seccion, item, estado, observacion) VALUES (?, ?, ?, ?, ?)`
      );

      items.forEach((i) => {
        stmt.run(inspectionId, i.seccion, i.item, i.estado, i.observacion || "");
      });

      stmt.finalize();

      console.log("✅ Inspección guardada con ID:", inspectionId);

      res.json({ message: "Inspección guardada con éxito", id: inspectionId });
    }
  );
});

// Endpoint: obtener todas las inspecciones
app.get("/api/inspections", (req, res) => {
  db.all(
    `SELECT i.id, i.unidad, i.fecha, i.kilometraje, i.proveedor, i.anioModelo, i.marca, i.motor, i.serieChasis, i.nsMotor, i.observaciones,
            c.seccion, c.item, c.estado, c.observacion
     FROM inspections i
     LEFT JOIN checklist_items c ON i.id = c.inspection_id`,
    [],
    (err, rows) => {
      if (err) {
        console.error("❌ Error al obtener inspecciones:", err.message);
        return res.status(500).json({ error: err.message });
      }

      console.log("📤 Enviando", rows.length, "registros de inspecciones");
      res.json(rows);
    }
  );
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
