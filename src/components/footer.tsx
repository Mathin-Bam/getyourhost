"use client";

import { ThemeToggle } from "./theme-toggle";

export function Footer() {
  return (
    <footer className="relative pt-32 pb-12 px-[5vw] overflow-hidden bg-background border-t border-border-subtle z-10">
      <div className="max-w-[90vw] mx-auto flex flex-col items-center">
        
        {/* Top Info Columns */}
        <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-12 items-start mb-24 relative z-10">
          
          <div className="md:col-span-6 flex flex-col items-start text-left">
            <span className="font-mono text-xs text-accent uppercase tracking-widest block mb-4">// GET IN TOUCH</span>
            <p className="text-lg font-sans font-semibold uppercase tracking-widest text-foreground/50">
              Ready to scale your local application?
            </p>
            <a 
              href="mailto:hello@getyourhost.com" 
              className="text-2xl md:text-4xl font-display font-bold mt-2 inline-block hover:text-accent transition-colors border-b-2 border-transparent hover:border-accent"
              data-cursor-hover="true"
              data-cursor-label="MAIL"
            >
              hello@getyourhost.com
            </a>
          </div>

          <div className="md:col-span-3 flex flex-col items-start text-left font-mono text-[11px] gap-3">
            <span className="font-bold text-accent tracking-widest uppercase">// CORE PLATFORM</span>
            <a href="#" className="hover:text-accent transition-colors">EPYC Server Nodes</a>
            <a href="#" className="hover:text-accent transition-colors">BDIX Fiber Peering</a>
            <a href="#" className="hover:text-accent transition-colors">Backup isolated grids</a>
          </div>

          <div className="md:col-span-3 flex justify-end items-center md:self-end">
            <div className="flex flex-col items-end gap-3">
              <span className="font-mono text-[10px] uppercase tracking-wider opacity-60">Switch Interface Mode</span>
              <ThemeToggle />
            </div>
          </div>
        </div>

        {/* Massive Brand Name Footer */}
        <div className="w-full relative py-8 border-y border-border-subtle select-none">
          <h1 className="text-[12vw] leading-none font-display font-bold uppercase text-center tracking-tighter w-full overflow-hidden whitespace-nowrap text-stroke transition-all duration-500 hover:text-foreground">
            GETYOURHOST
          </h1>
        </div>
        
        {/* Dynamic Legal & Status indicator */}
        <div className="w-full flex flex-col sm:flex-row justify-between items-center mt-12 gap-6 text-[11px] font-mono text-foreground/50 uppercase tracking-wider">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            <span>© 2026 getyourhost.com. Core server nodes stable.</span>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-foreground transition-colors" data-cursor-hover="true">Privacy</a>
            <a href="#" className="hover:text-foreground transition-colors" data-cursor-hover="true">Terms</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
