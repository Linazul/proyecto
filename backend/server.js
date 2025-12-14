const express = require("express");
const cors = require("cors");
const db = require("./db.js");


const app = express();
app.use(express.json());
app.use(cors());

// GET usuario por id (¡importante que vaya primero!)
app.get("/api/usuarios/:id", (req, res) => {
    const { id } = req.params;
    db.query("SELECT * FROM usuarios WHERE id = ?", [id], (err, resultado) => {
        if(err) return res.status(500).json({ error: err });
        if(resultado.length === 0) return res.status(404).json({ mensaje: "Usuario no encontrado" });
        res.json(resultado[0]);
    });
});

// GET todos los usuarios
app.get("/api/usuarios", (req, res) => {
    db.query("SELECT * FROM usuarios", (err, resultados) => {
        if(err) return res.status(500).json({ error: "Error en la base de datos" });
        res.json(resultados);
    });
});

// POST crear usuario
app.post("/api/usuarios", (req, res) => {
    const { email, password } = req.body;
    if(!email || !password) return res.status(400).json({ error: "Todos los campos son requeridos" });

    db.query("INSERT INTO usuarios (email, password) VALUES (?, ?)", [email, password], (err, resultado) => {
        if(err) return res.status(500).json({ error: "Error al insertar los datos" });
        res.json({ id: resultado.insertId, email, password });
    });
});

// PUT actualizar usuario por id
app.put("/api/usuarios/:id", (req, res) => {
    const { id } = req.params;
    const { email, password } = req.body;
    db.query("UPDATE usuarios SET email = ?, password = ? WHERE id = ?", [email, password, id], (err) => {
        if(err) return res.status(500).json({ error: err });
        res.json({ mensaje: "Usuario actualizado" });
    });
});

// DELETE usuario por id
app.delete("/api/usuarios/:id", (req, res) => {
    const { id } = req.params;
    db.query("DELETE FROM usuarios WHERE id = ?", [id], (err) => {
        if(err) return res.status(500).json({ error: err });
        res.json({ mensaje: "Usuario eliminado" });
    });
});

// =================== PRODUCTOS ===================

// GET producto por id
app.get("/api/productos/:id", (req, res) => {
    const { id } = req.params;
    db.query("SELECT * FROM productos WHERE id = ?", [id], (err, resultado) => {
        if(err) return res.status(500).json({ error: err });
        if(resultado.length === 0) return res.status(404).json({ mensaje: "Producto no encontrado" });
        res.json(resultado[0]);
    });
});

// GET todos los productos
app.get("/api/productos", (req, res) => {
    db.query("SELECT * FROM productos", (err, resultados) => {
        if(err) return res.status(500).json({ error: err });
        res.json(resultados);
    });
});

// POST crear producto
app.post("/api/productos", (req, res) => {
    const { nombre, descripcion, precio } = req.body;
    if(!nombre || !precio) return res.status(400).json({ error: "Nombre y precio son requeridos" });

    db.query("INSERT INTO productos (nombre, descripcion, precio) VALUES (?, ?, ?)", [nombre, descripcion, precio], (err, resultado) => {
        if(err) return res.status(500).json({ error: err });
        res.json({ id: resultado.insertId, nombre, descripcion, precio });
    });
});

// PUT actualizar producto por id
app.put("/api/productos/:id", (req, res) => {
    const { id } = req.params;
    const { nombre, descripcion, precio } = req.body;
    db.query("UPDATE productos SET nombre = ?, descripcion = ?, precio = ? WHERE id = ?", [nombre, descripcion, precio, id], (err) => {
        if(err) return res.status(500).json({ error: err });
        res.json({ mensaje: "Producto actualizado" });
    });
});

// DELETE producto por id
app.delete("/api/productos/:id", (req, res) => {
    const { id } = req.params;
    db.query("DELETE FROM productos WHERE id = ?", [id], (err) => {
        if(err) return res.status(500).json({ error: err });
        res.json({ mensaje: "Producto eliminado" });
    });
});

app.listen(3000, () => {
    console.log("El servidor esta corriendo en el puerto http://localhost:3000");
});