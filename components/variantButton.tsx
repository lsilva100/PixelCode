"use client";

type VariantButtonProps = {
  theme: "green" | "blue";
  active?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
};

const themes = {
   green: {
    active:
      "bg-emerald-500 text-white shadow-[0_0_20px_rgba(16,185,129,0.45)]",
    inactive: "bg-zinc-800 text-zinc-400",
  },
  
  blue: {
    active:
      "bg-blue-500 text-white shadow-[0_0_20px_rgba(59,130,246,0.45)]",
    inactive: "bg-zinc-800 text-zinc-400",
  },
};

export default function VariantButton({
  theme,
  active = false,
  children,
  onClick,
}: VariantButtonProps) {
  return (
    <button
      className={`
        px-4 py-2 rounded-full border border-white/10
        transition-all duration-300
        hover:scale-105
        ${
          active
            ? themes[theme].active
            : themes[theme].inactive
        }
      `}
    >
      {children}
    </button>
  );
}