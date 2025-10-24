import bcrypt from "bcryptjs";

const passwordPlano = "admin123";
const hashGuardado = "$2b$10$JPAXkbt7kT4Is8j5BeKXyO.LD.5r89s2zPy/3gFDeChQuWLCNMWo2"; // el que tienes en la BD

const resultado = await bcrypt.compare(passwordPlano, hashGuardado);

console.log("¿Coincide la contraseña?", resultado);

