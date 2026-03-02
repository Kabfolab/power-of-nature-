import React from "react";
import { motion } from "motion/react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  key?: React.Key;
}

export const Card = ({ children, className = "" }: CardProps) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className={`bg-white p-8 rounded-2xl shadow-sm border border-emerald-50 hover:shadow-md transition-shadow ${className}`}
  >
    {children}
  </motion.div>
);
