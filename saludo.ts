// Importamos el módulo readline para leer datos del usuario
import * as readline from "readline";

// Creamos una interfaz para leer desde la consola
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Pedimos el nombre al usuario
rl.question("Por favor, ingresá tu nombre: ", (nombre) => {
  console.log(`¡Hola, ${nombre}! 👋 Bienvenido/a al programa en TypeScript.`);
  rl.close(); // Cerramos la interfaz
});
