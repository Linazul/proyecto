const mysql = require("mysql2");
    
const conexion = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Yopuedo2025*",
    database: "proyecto"
});

conexion.connect((err) => {
    if(err) {
        console.error("Error en la conexión con MySQL", err);
        return;
    }
    console.log("Conexión exitosa con MySQL");
});

module.exports = conexion;