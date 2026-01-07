"use client";

import Link from "next/link";

import { motion } from "framer-motion";
import { useActivePath } from "@/lib/hooks/useActivePath";

const NavLink = ({ page, label }: { page: string; label: string }) => {
  const isActive = useActivePath(page);
  return (
    <Link href={page}>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`relative px-4 py-2 text-sm font-medium transition-colors ${
          isActive ? "text-sky-400" : "text-gray-300 hover:text-white"
        }`}
      >
        {label}
        {isActive && (
          <motion.div
            layoutId="activeTab"
            className="absolute bottom-0 left-0 right-0 h-0.5 bg-sky-400"
          />
        )}
      </motion.button>
    </Link>
  );
};

export default NavLink;
