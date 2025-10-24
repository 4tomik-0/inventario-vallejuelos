import { useState, useEffect, useRef } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { User, Mail, Lock } from "lucide-react";

// 🎇 Fondo de partículas
const ParticleBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const particles = Array.from({ length: 50 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 2 + 1,
      dx: Math.random() * 0.5 - 0.25,
      dy: Math.random() * 0.5 - 0.25,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,255,255,0.3)";
        ctx.fill();
        p.x += p.dx;
        p.y += p.dy;

        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
      });
      requestAnimationFrame(draw);
    };
    draw();

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#020617] via-[#1e1b4b] to-[#312e81]"
    />
  );
};

const Register = () => {
  const [data, setData] = useState({
    nombre: "",
    email: "",
    password: "",
  });
  const [alert, setAlert] = useState("");

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:4000/api/auth/register", data);
      setAlert("✅ Cuenta creada. Espera la aprobación del administrador.");
      setData({ nombre: "", email: "", password: "" });
    } catch (err) {
      console.error("❌ Error en registro:", err.response?.data || err);
      setAlert(
        err.response?.data?.mensaje ||
          "⚠️ Error al crear la cuenta. Intenta nuevamente."
      );
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center overflow-hidden">
      <ParticleBackground />

      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 w-[380px] bg-white/10 backdrop-blur-2xl border border-white/20 rounded-2xl p-8 shadow-[0_0_40px_rgba(0,0,0,0.4)] text-white"
      >
        <h1 className="text-2xl font-bold text-center mb-6">Crear cuenta</h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="relative">
            <User className="absolute left-3 top-3 text-white/50" size={20} />
            <input
              name="nombre"
              value={data.nombre}
              onChange={handleChange}
              placeholder="Nombre completo"
              required
              className="w-full p-3 pl-10 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          <div className="relative">
            <Mail className="absolute left-3 top-3 text-white/50" size={20} />
            <input
              type="email"
              name="email"
              value={data.email}
              onChange={handleChange}
              placeholder="Correo institucional"
              required
              className="w-full p-3 pl-10 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-fuchsia-400"
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-3 top-3 text-white/50" size={20} />
            <input
              type="password"
              name="password"
              value={data.password}
              onChange={handleChange}
              placeholder="Contraseña"
              required
              className="w-full p-3 pl-10 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          {alert && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={`text-center text-sm py-2 rounded-lg ${
                alert.includes("✅")
                  ? "text-green-400 bg-green-500/10"
                  : "text-red-400 bg-red-500/10"
              }`}
            >
              {alert}
            </motion.p>
          )}

          <motion.button
            whileHover={{
              scale: 1.05,
              background:
                "linear-gradient(90deg, rgba(99,102,241,1) 0%, rgba(217,70,239,1) 100%)",
            }}
            whileTap={{ scale: 0.97 }}
            type="submit"
            className="bg-gradient-to-r from-indigo-600 to-fuchsia-600 py-2 rounded-lg font-semibold text-white transition-all duration-300 shadow-lg"
          >
            Enviar solicitud
          </motion.button>

          <p className="text-sm text-center text-white/70 mt-2">
            ¿Ya tienes cuenta?{" "}
            <a
              href="/"
              className="text-fuchsia-400 hover:text-fuchsia-300 font-semibold"
            >
              Iniciar sesión
            </a>
          </p>
        </form>
      </motion.div>
    </div>
  );
};

export default Register;
