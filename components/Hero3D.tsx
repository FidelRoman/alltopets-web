"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const PawScene = dynamic(() => import("./PawScene"), { ssr: false });

function PawFallback() {
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full p-10" aria-hidden="true">
      <g fill="#ff8a3d">
        <ellipse cx="100" cy="132" rx="46" ry="36" />
        <ellipse cx="46" cy="90" rx="15" ry="20" />
        <ellipse cx="82" cy="60" rx="16" ry="22" />
        <ellipse cx="118" cy="60" rx="16" ry="22" />
        <ellipse cx="154" cy="90" rx="15" ry="20" />
      </g>
    </svg>
  );
}

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export function Hero3D() {
  const [mode, setMode] = useState<"loading" | "3d" | "static">("loading");

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = setTimeout(() => setMode(!reduce && hasWebGL() ? "3d" : "static"), 0);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="relative h-full w-full" role="img" aria-label="Huella de mascota en 3D">
      {mode === "3d" ? <PawScene /> : <PawFallback />}
    </div>
  );
}
