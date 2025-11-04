import React from "react";

export default function Brand({ center = true }: { center?: boolean }) {
  return (
    <div className={`${center ? "mx-auto" : ""} flex items-center gap-2 text-white`}> 
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-cyan-500 text-sm font-bold">✦</span>
      <span className="text-lg font-semibold tracking-wide">FitnessPro</span>
    </div>
  );
}


