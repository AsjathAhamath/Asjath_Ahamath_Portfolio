import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

export function ExperienceItem({ company, role, period, description, index }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{
        opacity: 0,
        x: -20,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
      }}
      viewport={{
        once: true,
      }}
      transition={{
        delay: index * 0.1,
      }}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-left p-4 rounded-lg border border-zinc-200 hover:border-teal-300 hover:bg-teal-50 transition-all duration-300 flex items-center justify-between"
      >
        <div>
          <h3 className="font-semibold text-zinc-900">{role}</h3>
          <p className="text-sm text-zinc-500 font-mono">{company}</p>
          <p className="text-xs text-zinc-400 mt-1">{period}</p>
        </div>
        <ChevronDown
          size={20}
          className={`text-teal-600 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{
              opacity: 0,
              height: 0,
            }}
            animate={{
              opacity: 1,
              height: "auto",
            }}
            exit={{
              opacity: 0,
              height: 0,
            }}
            className="overflow-hidden"
          >
            <p className="p-4 text-zinc-600 text-sm leading-relaxed">
              {description}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
