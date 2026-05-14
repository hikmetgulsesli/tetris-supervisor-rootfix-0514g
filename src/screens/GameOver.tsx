// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Game Over
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { Circle, Home } from "lucide-react";


export type GameOverActionId = "reboot-system-1" | "main-console-2";

export interface GameOverProps {
  actions?: Partial<Record<GameOverActionId, () => void>>;
}

export function GameOver({ actions }: GameOverProps) {
  return (
    <>
      {/* Top Navigation Anchor - Suppressed based on transactional/end state rules, but retaining the brand header */}
      <header className="bg-surface-container border-b border-outline-variant flex justify-center md:justify-between items-center w-full px-margin-mobile md:px-margin-desktop h-touch-target z-50 flat no shadows absolute top-0 left-0">
      <div className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg font-bold tracking-tighter text-primary">
                  SUPERVISOR_OS
              </div>
      <div className="hidden md:flex gap-4">
      {/* No interactive nav items for this terminal state */}
      </div>
      </header>
      {/* Main Content Canvas */}
      <main className="flex-1 flex flex-col items-center justify-center p-margin-mobile md:p-margin-desktop mt-[44px] z-10 relative">
      {/* Game Over Container */}
      <div className="w-full max-w-md md:max-w-2xl bg-surface-container/90 border border-outline-variant p-8 flex flex-col items-center gap-8 backdrop-blur-sm relative">
      {/* Corner Accents */}
      <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary -mt-[1px] -ml-[1px]"></div>
      <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-primary -mt-[1px] -mr-[1px]"></div>
      <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary -mb-[1px] -ml-[1px]"></div>
      <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary -mb-[1px] -mr-[1px]"></div>
      {/* Title */}
      <div className="text-center">
      <h1 className="font-headline-xl text-headline-xl text-error uppercase tracking-widest text-shadow: 0 0 15px rgba(255, 180, 171, 0.5);">
                          SYSTEM FAILURE
                      </h1>
      <p className="font-label-md text-label-md text-on-surface-variant uppercase mt-2">
                          Session Terminated
                      </p>
      </div>
      {/* Stats Grid */}
      <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-grid-unit bg-surface-dim p-4 border border-outline-variant">
      {/* Final Score */}
      <div className="flex flex-col items-center p-4 bg-surface-container-high border border-outline-variant">
      <span className="font-label-md text-label-md text-secondary uppercase">FINAL SCORE</span>
      <span className="font-stats-lg text-stats-lg text-primary neon-text-glow mt-2">124,500</span>
      </div>
      {/* Level Reached */}
      <div className="flex flex-col items-center p-4 bg-surface-container-high border border-outline-variant">
      <span className="font-label-md text-label-md text-secondary uppercase">LEVEL</span>
      <span className="font-stats-lg text-stats-lg text-on-surface mt-2">14</span>
      </div>
      {/* Lines Cleared */}
      <div className="flex flex-col items-center p-4 bg-surface-container-high border border-outline-variant">
      <span className="font-label-md text-label-md text-secondary uppercase">LINES</span>
      <span className="font-stats-lg text-stats-lg text-on-surface mt-2">108</span>
      </div>
      </div>
      {/* Action Buttons */}
      <div className="flex flex-col md:flex-row w-full gap-4 mt-4">
      <button className="flex-1 h-touch-target bg-transparent border border-primary text-primary font-label-md text-label-md uppercase tracking-wider hover:bg-primary/10 transition-colors flex items-center justify-center gap-2 neon-glow focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background" type="button" data-action-id="reboot-system-1" onClick={actions?.["reboot-system-1"]}>
      <Circle  style={{fontVariationSettings: "'FILL' 1"}} aria-hidden={true} focusable="false" />
                          Reboot System
                      </button>
      <button className="flex-1 h-touch-target bg-surface-variant border border-outline-variant text-on-surface font-label-md text-label-md uppercase tracking-wider hover:bg-surface-bright transition-colors flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background" type="button" data-action-id="main-console-2" onClick={actions?.["main-console-2"]}>
      <Home  style={{fontVariationSettings: "'FILL' 0"}} aria-hidden={true} focusable="false" />
                          Main Console
                      </button>
      </div>
      </div>
      </main>
      {/* Scanlines overlay */}
      <div className="fixed inset-0 pointer-events-none z-50 bg-[linear-gradient(rgba(18,32,51,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] opacity-20"></div>
    </>
  );
}
