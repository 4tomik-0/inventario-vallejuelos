import jwt from "jsonwebtoken";

const verificarToken = (req, res, next) => {
  try {
    const header = req.headers["authorization"];
    if (!header) {
      return res.status(401).json({ mensaje: "⚠️ No se proporcionó el token." });
    }

    const token = header.split(" ")[1];
    if (!token) {
      return res.status(401).json({ mensaje: "⚠️ Token inválido o malformado." });
    }

    // ✅ Verificar token con clave secreta
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "clave_secreta_jwt");
    req.usuario = decoded; // contiene: id, rol, email

    next();
  } catch (error) {
    console.error("❌ Error al verificar token:", error.message);
    res.status(403).json({ mensaje: "Token inválido o expirado." });
  }
};

export default verificarToken;
