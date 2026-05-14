// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Main Menu
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { Circle, Play, Settings } from "lucide-react";


export type MainMenuActionId = "button-1-1" | "button-2-2" | "new-game-3" | "continue-4" | "options-5" | "controls-6";

export interface MainMenuProps {
  actions?: Partial<Record<MainMenuActionId, () => void>>;
}

export function MainMenu({ actions }: MainMenuProps) {
  return (
    <>
      {/* Dimmed Game Background Overlay */}
      <div className="absolute inset-0 z-0">
      {/* Structural Background Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30"></div>
      {/* Blurred Gameplay Representation */}
      <div className="absolute inset-0 bg-cover bg-center opacity-40 blur-sm scale-105" data-alt="A blurred, abstract representation of a minimalist arcade puzzle game interface in dark mode. The scene features a faint, structural grid pattern receding into a deep, utilitarian navy-blue space. Sparse, geometric blocks in high-contrast neon green and pale red are faintly visible, out of focus, suggesting an active gameplay session paused in the background. The lighting is low and moody, mimicking the soft glow of a CRT monitor or a high-end mission control dashboard." style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDWLTpoUouWoKaBZDhZbt52fjnLLIUbpmpp_bS2osdfgh0qqyz6TDM-y-7_ZlFwidWvNZSlgOzjbislEp3N8LxyDNEgrhfrAFZoYcZpN4TQ-phfwZ7tw0EAzj9uJHPzXO3AOw_-faZ1SwMPtOeZRZ8DbWdd20H3Vs_B6NvOLklcvmJnSVo8lT-SRF-Uf0wBTCpV28RQ-Bb_XY_FrIGiJKKSKruYk7dQQA5Yz4rjATfRq6hGs8zl0faZ7foA76w9dlw01LkXrA6Z-uA')"}}>
      </div>
      {/* Tonal Overlay for Readability */}
      <div className="absolute inset-0 bg-background/60"></div>
      </div>
      {/* TopAppBar (Minimalist implementation for Main Menu) */}
      <header className="relative z-50 flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop h-touch-target border-b border-outline-variant bg-surface-container/80 backdrop-blur-md">
      <div className="flex items-center gap-gutter">
      {/* Logo area using precise TopAppBar logic */}
      <span className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg font-bold tracking-tighter text-primary">SUPERVISOR_OS</span>
      </div>
      {/* Trailing Actions (Disabled/Dimmed for Main Menu context) */}
      <div className="flex items-center gap-grid-unit text-on-surface-variant">
      <button className="h-touch-target w-touch-target flex items-center justify-center hover:bg-surface-variant hover:text-primary transition-colors rounded" type="button" data-action-id="button-1-1" onClick={actions?.["button-1-1"]}>
      <Settings  data-icon="settings" aria-hidden={true} focusable="false" />
      </button>
      <button className="h-touch-target w-touch-target flex items-center justify-center hover:bg-surface-variant hover:text-primary transition-colors rounded" type="button" data-action-id="button-2-2" onClick={actions?.["button-2-2"]}>
      <Circle  data-icon="help" aria-hidden={true} focusable="false" />
      </button>
      </div>
      </header>
      {/* Main Menu Canvas */}
      <main className="relative z-10 flex-1 flex items-center justify-center p-margin-mobile md:p-margin-desktop">
      {/* HUD Menu Panel */}
      <div className="w-full max-w-sm bg-surface-container/90 backdrop-blur-xl border border-outline-variant rounded-lg p-margin-desktop flex flex-col gap-6 shadow-2xl shadow-background/50">
      {/* System Status Header */}
      <div className="flex items-center justify-between border-b border-outline-variant pb-4 mb-2">
      <div className="flex flex-col">
      <span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-widest">System Status</span>
      <span className="font-stats-lg text-stats-lg text-primary">STANDBY</span>
      </div>
      <div className="h-2 w-2 rounded-full bg-primary animate-pulse"></div>
      </div>
      {/* Navigation Actions */}
      <nav className="flex flex-col gap-4">
      {/* Primary Action: New Game (Neon Bloom & Outline) */}
      <button className="group relative h-12 flex items-center justify-center border border-primary text-primary font-label-md text-label-md uppercase tracking-wider rounded transition-colors duration-200 neon-bloom hover:bg-primary/10 active:scale-95 overflow-hidden" type="button" data-action-id="new-game-3" onClick={actions?.["new-game-3"]}>
      <div className="absolute inset-0 w-0 bg-primary/5 transition-colors duration-300 ease-out group-hover:w-full"></div>
      <span className="relative z-10 flex items-center gap-2">
      <Play  data-icon="play_arrow" className="text-[18px]" aria-hidden={true} focusable="false" />
                              NEW GAME
                          </span>
      </button>
      {/* Neutral Action: Continue */}
      <button className="h-12 flex items-center justify-center bg-surface-container-high border border-outline-variant text-on-surface font-label-md text-label-md uppercase tracking-wider rounded transition-colors duration-200 hover:border-primary/50 hover:text-primary active:scale-95" type="button" data-action-id="continue-4" onClick={actions?.["continue-4"]}>
      <span className="flex items-center gap-2">
      <Circle  data-icon="fast_forward" className="text-[18px]" aria-hidden={true} focusable="false" />
                              CONTINUE
                          </span>
      </button>
      {/* Neutral Action: Options */}
      <button className="h-12 flex items-center justify-center bg-surface-container-high border border-outline-variant text-on-surface font-label-md text-label-md uppercase tracking-wider rounded transition-colors duration-200 hover:border-primary/50 hover:text-primary active:scale-95" type="button" data-action-id="options-5" onClick={actions?.["options-5"]}>
      <span className="flex items-center gap-2">
      <Circle  data-icon="tune" className="text-[18px]" aria-hidden={true} focusable="false" />
                              OPTIONS
                          </span>
      </button>
      {/* Neutral Action: Controls */}
      <button className="h-12 flex items-center justify-center bg-surface-container-high border border-outline-variant text-on-surface font-label-md text-label-md uppercase tracking-wider rounded transition-colors duration-200 hover:border-primary/50 hover:text-primary active:scale-95" type="button" data-action-id="controls-6" onClick={actions?.["controls-6"]}>
      <span className="flex items-center gap-2">
      <Circle  data-icon="gamepad" className="text-[18px]" aria-hidden={true} focusable="false" />
                              CONTROLS
                          </span>
      </button>
      </nav>
      {/* Metadata Footer */}
      <div className="mt-4 pt-4 border-t border-outline-variant flex justify-between items-center opacity-70">
      <span className="font-label-md text-[10px] text-on-surface-variant uppercase tracking-widest">Build V.1.0.4</span>
      <span className="font-label-md text-[10px] text-on-surface-variant uppercase tracking-widest flex items-center gap-1">
      <Circle  data-icon="terminal" className="text-[12px]" aria-hidden={true} focusable="false" />
                          Ready
                      </span>
      </div>
      </div>
      </main>
    </>
  );
}
