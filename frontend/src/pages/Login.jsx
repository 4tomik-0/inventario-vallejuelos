import { useState, useEffect, useRef } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { Lock, Mail } from "lucide-react";

const ParticleBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 2 + 1,
      dx: Math.random() * 0.6 - 0.3,
      dy: Math.random() * 0.6 - 0.3,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,255,255,0.4)";
        ctx.fill();
        p.x += p.dx;
        p.y += p.dy;
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
      });
      requestAnimationFrame(draw);
    };

    draw();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#020617] via-[#1e1b4b] to-[#312e81]"
    />
  );
};

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:4000/api/auth/login", {
        email,
        password,
      });

      // ✅ Guardar token y usuario
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("usuario", JSON.stringify(res.data.usuario));

      // ✅ Redirigir según el rol
      const rol = res.data.usuario.rol;
      if (rol === "admin") {
        window.location.href = "/dashboard";
      } else {
        window.location.href = "/perfil";
      }
    } catch (err) {
      console.error("❌ Error en login:", err.response?.data || err);
      setError("⚠️ Usuario o contraseña incorrectos");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center overflow-hidden">
      <ParticleBackground />

      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 w-[420px] bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl p-10 shadow-[0_0_60px_rgba(0,0,0,0.4)] text-white"
      >
        <motion.div
          whileHover={{ rotate: [0, 3, -3, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-indigo-500 to-fuchsia-500 rounded-full flex items-center justify-center shadow-2xl"
        >
          <span className="text-3xl font-extrabold">CV</span>
        </motion.div>

        <h1 className="text-3xl font-extrabold text-center mb-1 tracking-wide">
          Sistema Vallejuelos
        </h1>
        <p className="text-center text-sm text-white/60 mb-8">
          Acceso restringido • Área administrativa
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="relative">
            <Mail className="absolute left-3 top-3 text-white/50" size={20} />
            <input
              type="email"
              placeholder="Correo institucional"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full p-3 pl-10 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-3 top-3 text-white/50" size={20} />
            <input
              type="password"
              placeholder="Contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full p-3 pl-10 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-fuchsia-400"
            />
          </div>

          {error && (
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center text-red-400 text-sm bg-red-500/10 py-2 rounded-lg"
            >
              {error}
            </motion.p>
          )}

          <motion.button
            whileHover={{
              scale: 1.05,
              background:
                "linear-gradient(90deg, rgba(99,102,241,1) 0%, rgba(217,70,239,1) 100%)",
              boxShadow: "0 0 20px rgba(217,70,239,0.5)",
            }}
            whileTap={{ scale: 0.97 }}
            disabled={loading}
            type="submit"
            className={`py-2 rounded-lg font-semibold text-white transition-all duration-300 shadow-lg ${
              loading
                ? "bg-gray-500 cursor-not-allowed"
                : "bg-gradient-to-r from-indigo-600 to-fuchsia-600"
            }`}
          >
            {loading ? "Iniciando sesión..." : "Iniciar sesión"}
          </motion.button>

          <p className="text-sm text-center text-white/70 mt-3">
            ¿No tienes cuenta?{" "}
            <a
              href="/register"
              className="text-fuchsia-400 hover:text-fuchsia-300 font-semibold transition-colors"
            >
              Crear cuenta
            </a>
          </p>
        </form>

        <p className="text-xs text-center text-white/50 mt-8">
          © 2025 Colegio Vallejuelos — Sistema de Gestión Empresarial
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
