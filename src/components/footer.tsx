"use client";

import { useTheme } from "next-themes";
import { ThemeToggle } from "./theme-toggle";

export function Footer() {
  const { theme } = useTheme();

  return (
    <footer className="relative pt-24 pb-12 px-6 bg-slate-50 border-t border-slate-100 z-10">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        {/* Footer Top Info Columns */}
        <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-12 items-start mb-16 relative z-10">
          
          <div className="md:col-span-6 flex flex-col items-start text-left">
            <span className="font-sans text-xs font-semibold text-indigo-600 uppercase tracking-widest block mb-4">
              // CONNECT
            </span>
            <p className="text-xl md:text-2xl font-display font-extrabold uppercase text-slate-800 tracking-tight leading-none mb-3">
              Ready to grow your online business?
            </p>
            <a 
              href="mailto:hello@getyourhost.com" 
              className="text-lg font-sans font-semibold text-slate-600 hover:text-indigo-600 transition-colors border-b border-slate-300 hover:border-indigo-600"
            >
              hello@getyourhost.com
            </a>
          </div>

          <div className="md:col-span-3 flex flex-col items-start text-left font-sans text-xs font-medium text-slate-500 gap-3">
            <span className="font-bold text-slate-800 tracking-wider uppercase">Platform Features</span>
            <a href="#" className="hover:text-indigo-600 transition-colors">Managed Cloud Servers</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">1-Click App Installs</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Backup Isolated Grids</a>
          </div>

          <div className="md:col-span-3 flex justify-end items-center md:self-end">
            <div className="flex flex-col items-end gap-3">
              <span className="font-sans text-[10px] font-semibold uppercase tracking-wider text-slate-400">Switch Theme</span>
              <ThemeToggle />
            </div>
          </div>
        </div>

        {/* Dynamic legal & status row */}
        <div className="w-full flex flex-col sm:flex-row justify-between items-center border-t border-slate-200 pt-10 gap-6 text-xs font-sans text-slate-400 font-medium">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span>© 2026 getyourhost.com. Cloud grids stable.</span>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-900 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
