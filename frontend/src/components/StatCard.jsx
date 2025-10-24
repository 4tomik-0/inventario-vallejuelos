import { motion } from "framer-motion";

export default function StatCard({ title, value, icon: Icon, color }) {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.3 }}
      className={`relative overflow-hidden rounded-2xl p-5 bg-glass backdrop-blur-md border border-white/10 shadow-soft`}
    >
      {/* efecto glow interno */}
      <div className={`absolute inset-0 bg-gradient-to-br from-${color}-500/20 to-transparent blur-3xl`} />
      
      <div className="relative z-10 flex items-center justify-between">
        <div>
          <h3 className="text-sm text-gray-300 font-medium">{title}</h3>
          <p className="text-2xl font-bold text-white mt-1">{value}</p>
        </div>
        <div className={`p-3 rounded-xl bg-${color}-500/20 text-${color}-400`}>
          <Icon size={24} />
        </div>
      </div>
    </motion.div>
  );
}
