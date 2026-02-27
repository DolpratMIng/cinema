"use client";
import Link from "next/link";

type ButtonProps = {
  href: string;
  label: string;
  className?: string; // <- Added className
  target?: string;
  onClick?: () => void;
};

function ButtonMenu({ href, label, className, target, onClick }: ButtonProps) {
  return (
    <Link
      href={href}
      className={`bg-green-400 text-black font-bold text-lg text-center max-w-60 h-10 rounded-lg p-2 ${
        className ?? ""
      }`}
      target={target}
      onClick={onClick}
    >
      {label}
    </Link>
  );
}

export default ButtonMenu;
