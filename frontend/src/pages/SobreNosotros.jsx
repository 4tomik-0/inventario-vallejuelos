import { motion } from "framer-motion";
import Sidebar from "../components/layout/Sidebar";
import { Users, Target, Heart, Sparkles, Home, User } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import grupoImg from "../../public/grupo-vallejuelos.jpeg";
import cristianImg from "../../public/sobre-mi.jpeg";

// 🌌 Fondo animado con partículas
const FondoAnimado = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = Array.from({ length: 70 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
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
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full bg-gradient-to-br from-[#020617] via-[#1e1b4b] to-[#312e81] -z-10"
    />
  );
};

export default function SobreNosotros() {
  const [open, setOpen] = useState(true);
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen text-white overflow-hidden relative">
      <FondoAnimado />
      <Sidebar open={open} setOpen={setOpen} />

      <motion.main
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`flex-1 transition-all duration-500 ${
          open ? "ml-[240px]" : "ml-[70px]"
        } p-8 overflow-y-auto relative z-10`}
      >
        {/* HERO */}
        <motion.section
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-extrabold text-cyan-400 drop-shadow-lg mb-4">
            Proyecto de Inventario Escolar{" "}
            <span className="text-fuchsia-400">Vallejuelos</span>
          </h1>
          <p className="text-white/70 max-w-2xl mx-auto text-lg leading-relaxed">
            Una plataforma creada con propósito, innovación y dedicación para el
            Colegio Vallejuelos, orientada a optimizar la gestión de recursos
            escolares con precisión, elegancia y tecnología moderna.
          </p>
        </motion.section>

        {/* CUERPO */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto bg-white/10 backdrop-blur-2xl border border-white/10 rounded-3xl p-10 shadow-[0_0_40px_rgba(0,0,0,0.4)]"
        >
          {/* PRESENTACIÓN */}
          <h2 className="text-3xl font-bold text-center text-cyan-400 mb-6">
            Presentación del Proyecto
          </h2>

       {/* SOBRE MÍ */}
<motion.div
  initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  className="text-center mb-10 mt-10"
>
  <h3 className="text-4xl font-extrabold text-fuchsia-400 mb-3 tracking-wide">
    Sobre mí
  </h3>
  <div className="flex justify-center mb-6">
    <motion.div
      initial={{ width: 0 }}
      animate={{ width: 180 }}
      transition={{ duration: 1, ease: "easeOut" }}
      className="h-[3px] bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-indigo-400 rounded-full shadow-[0_0_10px_rgba(217,70,239,0.6)]"
    />
  </div>
  <p className="text-white/70 max-w-3xl mx-auto text-lg leading-relaxed">
    Un espacio para compartir quién soy, qué me inspira y cómo nació la idea
    detrás de este proyecto de inventario. Aquí comienza mi historia como joven
    apasionado por la tecnología, la innovación y el aprendizaje constante.
  </p>
</motion.div>

<div className="flex flex-col md:flex-row items-center gap-8 mb-10">
  <motion.img
    src={cristianImg}
    alt="Cristian Figueroa"
    className="rounded-2xl border border-white/20 shadow-[0_0_25px_rgba(255,255,255,0.1)] w-full md:w-1/3 object-cover"
  />
  <div className="flex-1">
    <p className="text-white/80 leading-relaxed mb-6">
      Mi nombre es{" "}
      <span className="font-semibold text-white">Cristian Figueroa</span>, un
      joven apasionado por la tecnología y la innovación. Desde pequeño me ha
      motivado comprender cómo funcionan los sistemas, los programas y las
      herramientas que hacen que el mundo digital avance día a día.
    </p>
    <p className="text-white/80 leading-relaxed mb-4">
      A lo largo de mi formación, he descubierto que la tecnología no solo sirve
      para automatizar procesos, sino que tiene el poder de transformar
      realidades, simplificar tareas y abrir caminos hacia un futuro más
      organizado, justo y sostenible. Por eso, decidí aplicar mis conocimientos
      en este proyecto, con el fin de aportar una solución concreta y útil a mi
      institución educativa.
    </p>
    <p className="text-white/80 leading-relaxed">
      Este sistema de inventario es la representación de muchas horas de
      trabajo, aprendizaje, errores y mejoras. Más que una aplicación, es una
      muestra de crecimiento personal y técnico que busca dejar huella en mi
      colegio y en la comunidad académica.
    </p>
  </div>
</div>


          {/* VISIÓN */}
          <div className="bg-white/10 rounded-2xl p-6 border border-white/10 shadow-md mb-10">
            <div className="flex items-center gap-2 mb-3">
              <User className="text-cyan-400" />
              <h3 className="text-xl font-semibold">Visión y Propósito</h3>
            </div>
            <p className="text-white/70 leading-relaxed">
              La visión de este proyecto es promover la modernización dentro de
              las instituciones educativas, mostrando cómo la tecnología puede
              servir como una herramienta de cambio y eficiencia. El propósito
              principal es brindar una experiencia digital fluida, práctica y
              adaptada a las necesidades reales del entorno escolar, integrando
              estética, funcionalidad y responsabilidad.
            </p>
          </div>

          {/* BLOQUES */}
          <div className="grid md:grid-cols-2 gap-8 my-10">
            {/* GRUPO */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white/10 rounded-2xl p-6 border border-white/10 shadow-md"
            >
              <div className="flex items-center gap-2 mb-3">
                <Users className="text-indigo-400" />
                <h3 className="text-xl font-semibold">Mi grupo de trabajo</h3>
              </div>
              <p className="text-white/70 leading-relaxed mb-6">
                Este proyecto fue posible gracias al trabajo conjunto con mis
                compañeras de la Media Técnica, quienes aportaron ideas,
                compromiso y apoyo en cada etapa. Juntos demostramos que cuando
                se combina la colaboración con el deseo de aprender, los
                resultados son extraordinarios. Cada integrante del grupo tuvo
                un papel esencial para lograr este resultado profesional y
                significativo.
              </p>
              <div className="flex justify-center">
                <motion.img
                  src={grupoImg}
                  alt="Compañeras de la media técnica"
                  className="rounded-2xl border border-white/20 shadow-[0_0_25px_rgba(255,255,255,0.1)] w-full md:w-4/5 object-cover"
                />
              </div>
            </motion.div>

            {/* OBJETIVO */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white/10 rounded-2xl p-6 border border-white/10 shadow-md"
            >
              <div className="flex items-center gap-2 mb-3">
                <Target className="text-emerald-400" />
                <h3 className="text-xl font-semibold">Objetivo del Inventario</h3>
              </div>
              <p className="text-white/70 leading-relaxed">
                El principal objetivo del sistema de inventario es brindar al
                Colegio Vallejuelos una herramienta moderna que centralice la
                administración de sus recursos, materiales y equipos de manera
                eficiente y segura.  
                <br /><br />
                Este inventario permite gestionar en tiempo real las entradas y
                salidas de productos, supervisar las existencias y generar
                reportes precisos que facilitan la toma de decisiones.  
                <br /><br />
                Además, fomenta el sentido de responsabilidad y transparencia en
                la comunidad educativa. Cada movimiento registrado representa
                una acción controlada, trazable y responsable, fortaleciendo la
                cultura de orden y administración dentro del colegio.  
                <br /><br />
                Más allá de su funcionalidad, este proyecto busca servir como
                base tecnológica para futuras versiones y sistemas de control
                interno, impulsando el desarrollo digital institucional y
                demostrando que los estudiantes podemos ser parte activa del
                progreso tecnológico de nuestra comunidad educativa.  
                <br /><br />
                En resumen, el inventario no solo ordena los recursos del
                colegio: refleja compromiso, innovación y una visión de mejora
                continua.
              </p>
            </motion.div>
          </div>

          {/* REFLEXIÓN */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-white/10 rounded-2xl p-6 border border-white/10 shadow-md mt-10"
          >
            <div className="flex items-center gap-2 mb-3">
              <Heart className="text-fuchsia-400" />
              <h3 className="text-xl font-semibold">Reflexión Personal</h3>
            </div>
            <p className="text-white/70 leading-relaxed">
              Este proyecto me enseñó que el conocimiento adquiere valor cuando
              se pone al servicio de los demás.  
              Aprendí a enfrentar desafíos técnicos, a trabajar en equipo y a
              transformar ideas en soluciones reales.  
              <br /><br />
              Me siento orgulloso del resultado final y de haber contribuido al
              crecimiento digital de mi institución.  
              Hoy sé que cada línea de código representa esfuerzo, aprendizaje y
              una historia que seguirá creciendo.
            </p>
          </motion.div>

          {/* CRÉDITOS */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
            className="text-center mt-16"
          >
            <motion.div
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500/20 via-fuchsia-500/20 to-indigo-500/20 border border-white/10 rounded-full backdrop-blur-md shadow-lg"
            >
              <Sparkles className="text-fuchsia-400" />
              <span className="text-white/80 font-medium tracking-wide">
                Desarrollado por{" "}
                <span className="text-white font-semibold">Cristian Figueroa</span>  
                <br />Junto a mis compañeras de la Media Técnica — Institución Educativa Vallejuelos, 2025
              </span>
              <Sparkles className="text-cyan-400" />
            </motion.div>

            <motion.button
              whileHover={{
                scale: 1.05,
                background:
                  "linear-gradient(90deg, rgba(99,102,241,1) 0%, rgba(217,70,239,1) 100%)",
                boxShadow: "0 0 25px rgba(217,70,239,0.6)",
              }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate("/dashboard")}
              className="mt-8 inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-fuchsia-600 rounded-full text-white font-semibold shadow-lg transition-all duration-300"
            >
              <Home size={18} />
              Volver al Inicio
            </motion.button>
          </motion.div>
        </motion.div>
      </motion.main>
    </div>
  );
}
