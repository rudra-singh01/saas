import React from "react";

export default function AuthCard({
  title,
  subtitle,
  children,
  footer,
}: Readonly<{
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}>) {
  return (
    <div className="relative rounded-3xl border border-white/20 bg-white/10 p-8 shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] backdrop-blur-xl">
      {/* Glassmorphism shine effect */}
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none"></div>
      
      {/* Inner glow */}
      <div className="absolute inset-0 rounded-3xl shadow-[inset_0_0_20px_rgba(255,255,255,0.1)] pointer-events-none"></div>
      
      <div className="relative z-10">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-semibold tracking-tight text-white drop-shadow-lg">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-2 text-sm text-slate-200/90 drop-shadow">
              {subtitle}
            </p>
          )}
        </div>
        
        <div className="space-y-4">{children}</div>
        
        {footer && (
          <div className="mt-6 pt-6 border-t border-white/10 text-center text-sm">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}