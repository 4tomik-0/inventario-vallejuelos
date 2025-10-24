import express from "express";
import { transporter } from "../config/emailConfig.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    await transporter.sendMail({
      from: `"Sistema Vallejuelos" <${process.env.EMAIL_USER}>`,
      to: "test@example.com", // 👈 ESTE CAMPO DEBE EXISTIR Y TENER VALOR
      // subject: "📧 Prueba de correo SMTP",
      // text: "¡El sistema Vallejuelos está enviando correos correctamente!",
    });

    res.send("✅ Correo de prueba enviado correctamente");
  } catch (error) {
    console.error("❌ Error al enviar correo:", error);
    res.status(500).send("Error al enviar correo");
  }
});

export default router;
