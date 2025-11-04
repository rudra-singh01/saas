import React from "react";

export default function AuthLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="min-h-screen w-full bg-[#0f172a]">
      <div className="mx-auto max-w-md px-6">
        {/* <Brand /> */}
      </div>
      <div className="mx-auto flex min-h-[60vh] max-w-2xl items-start justify-center px-6 pb-24 pt-8">
        <div className="w-full max-w-xl rounded-2xl border border-white/5 bg-white/5 p-8 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.6)] backdrop-blur">
          {children}
        </div>
      </div>
    </div>
  );
}


