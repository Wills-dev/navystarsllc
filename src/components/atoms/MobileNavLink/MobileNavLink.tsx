"use client";

import Link from "next/link";

import { useActivePath } from "@/lib/hooks/useActivePath";

const MobileNavLink = ({
  page,
  label,
  setIsOpen,
}: {
  page: string;
  label: string;
  setIsOpen: (isOpen: boolean) => void;
}) => {
  const isActive = useActivePath(page);

  return (
    <Link href={page}>
      <button
        onClick={() => {
          setIsOpen(false);
        }}
        className={`block w-full text-left px-4 py-3 rounded-lg transition-colors ${
          isActive
            ? "bg-sky-500/20 text-sky-400"
            : "text-gray-300 hover:bg-white/5"
        }`}
      >
        {label}
      </button>
    </Link>
  );
};

export default MobileNavLink;
