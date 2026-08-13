// Estamos creando una constante.
// fs: Es el nombre que nosotros elegimos para guardar las herramientas del sistema de archivos.
// require("fs"): Cargame el módulo fs para que pueda trabajar con archivos.
// podemos entenderlo como: "Creo una constante llamada fs y le asigno el módulo de Node.js 
// que permite trabajar con archivos."
const fs = require("fs");

// readFileSync: Significa: Leer un archivo de manera síncrona.
// "envios.json" Es el nombre del archivo que queremos leer.
// "utf8" Le indica a Node.js que queremos recibir el contenido del archivo como texto.
const datos = fs.readFileSync("envios.json", "utf8");

// JSON.parse() sirve para convertir un texto JSON en un objeto o array de JavaScript.
const envios = JSON.parse(datos); 
