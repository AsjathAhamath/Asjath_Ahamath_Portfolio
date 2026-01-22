import { motion } from "framer-motion";

export function SocialLink({ href, icon: Icon, label }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{
        scale: 1.05,
        y: -2,
      }}
      className="inline-flex items-center gap-2 px-4 py-3 border border-teal-200 text-teal-600 hover:border-teal-600 hover:bg-teal-50 rounded-lg transition-all duration-300 font-mono text-sm"
    >
      <Icon size={18} />
      {label}
    </motion.a>
  );
}
