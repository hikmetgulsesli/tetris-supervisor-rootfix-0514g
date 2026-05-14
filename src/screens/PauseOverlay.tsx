// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Pause Overlay
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { Circle, Play, Settings } from "lucide-react";


export type PauseOverlayActionId = "resume-1" | "restart-2" | "settings-3" | "main-menu-4";

export interface PauseOverlayProps {
  actions?: Partial<Record<PauseOverlayActionId, () => void>>;
}

export function PauseOverlay({ actions }: PauseOverlayProps) {
  return (
    <>
      {/* Mock Background Game State (Dimmed & Blurred) */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none filter blur-sm opacity-40">
      {/* Central Grid Container */}
      <div className="relative w-[320px] h-[640px] bg-surface border border-outline-variant flex flex-col justify-end">
      {/* Background Grid Lines */}
      <div className="absolute inset-0" style={{backgroundImage: "linear-gradient(to right, #3341551a 1px, transparent 1px), linear-gradient(to bottom, #3341551a 1px, transparent 1px)", backgroundSize: "32px 32px"}}></div>
      {/* Mock Placed Blocks */}
      <div className="absolute bottom-0 left-0 w-full flex flex-col items-start px-[1px]">
      {/* Row 1 */}
      <div className="flex w-full">
      <div className="w-[31px] h-[31px] bg-secondary-fixed border border-background"></div>
      <div className="w-[31px] h-[31px] bg-secondary-fixed border border-background"></div>
      <div className="w-[31px] h-[31px] bg-secondary-fixed border border-background"></div>
      <div className="w-[31px] h-[31px] bg-secondary-fixed border border-background"></div>
      <div className="w-[31px] h-[31px] bg-secondary-fixed border border-background"></div>
      <div className="w-[31px] h-[31px] bg-secondary-fixed border border-background"></div>
      <div className="w-[31px] h-[31px] bg-secondary-fixed border border-background"></div>
      <div className="w-[31px] h-[31px] bg-secondary-fixed border border-background"></div>
      <div className="w-[31px] h-[31px] bg-secondary-fixed border border-background"></div>
      <div className="w-[31px] h-[31px] bg-secondary-fixed border border-background"></div>
      </div>
      {/* Row 2 */}
      <div className="flex w-full">
      <div className="w-[31px] h-[31px] bg-tertiary-fixed border border-background"></div>
      <div className="w-[31px] h-[31px] bg-tertiary-fixed border border-background"></div>
      <div className="w-[31px] h-[31px] bg-tertiary-fixed border border-background"></div>
      <div className="w-[31px] h-[31px] bg-tertiary-fixed border border-background"></div>
      <div className="w-[31px] h-[31px] bg-tertiary-fixed border border-background"></div>
      <div className="w-[31px] h-[31px] bg-tertiary-fixed border border-background"></div>
      <div className="w-[31px] h-[31px] bg-tertiary-fixed border border-background"></div>
      <div className="w-[31px] h-[31px] bg-tertiary-fixed border border-background"></div>
      <div className="w-[31px] h-[31px] bg-surface"></div>
      <div className="w-[31px] h-[31px] bg-tertiary-fixed border border-background"></div>
      </div>
      {/* Row 3 */}
      <div className="flex w-full">
      <div className="w-[31px] h-[31px] bg-primary-fixed border border-background"></div>
      <div className="w-[31px] h-[31px] bg-primary-fixed border border-background"></div>
      <div className="w-[31px] h-[31px] bg-primary-fixed border border-background"></div>
      <div className="w-[31px] h-[31px] bg-primary-fixed border border-background"></div>
      <div className="w-[31px] h-[31px] bg-surface"></div>
      <div className="w-[31px] h-[31px] bg-surface"></div>
      <div className="w-[31px] h-[31px] bg-primary-fixed border border-background"></div>
      <div className="w-[31px] h-[31px] bg-primary-fixed border border-background"></div>
      <div className="w-[31px] h-[31px] bg-surface"></div>
      <div className="w-[31px] h-[31px] bg-primary-fixed border border-background"></div>
      </div>
      </div>
      {/* Mock Falling Block */}
      <div className="absolute top-1/3 left-[128px] flex flex-col">
      <div className="flex">
      <div className="w-[31px] h-[31px] bg-primary border border-background"></div>
      <div className="w-[31px] h-[31px] bg-primary border border-background"></div>
      </div>
      <div className="flex">
      <div className="w-[31px] h-[31px] bg-primary border border-background"></div>
      <div className="w-[31px] h-[31px] bg-primary border border-background"></div>
      </div>
      </div>
      </div>
      </div>
      {/* Pause Overlay Canvas */}
      <main className="relative z-10 w-full min-h-screen flex items-center justify-center bg-surface-container-low/70 backdrop-blur-md px-margin-mobile md:px-margin-desktop">
      {/* Pause Menu Container */}
      <section className="bg-surface-container/90 border border-outline-variant p-margin-desktop flex flex-col gap-8 w-full max-w-sm rounded-DEFAULT shadow-lg">
      {/* Header */}
      <header className="text-center pb-4 border-b border-outline-variant">
      <h1 className="font-headline-xl text-headline-xl text-primary tracking-tighter uppercase mb-2">Paused</h1>
      <div className="flex items-center justify-center gap-2 text-on-surface-variant font-label-md text-label-md">
      <Circle className="text-[18px]" aria-hidden={true} focusable="false" />
      <span>MISSION SUSPENDED</span>
      </div>
      </header>
      {/* Actions */}
      <nav className="flex flex-col gap-4">
      {/* Resume (Primary Action) */}
      <button className="h-touch-target flex items-center justify-center gap-3 border border-primary text-primary bg-surface font-label-md text-label-md uppercase tracking-wider neon-bloom-primary hover:bg-primary/10 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-container focus:ring-offset-2 focus:ring-offset-background" type="button" data-action-id="resume-1" onClick={actions?.["resume-1"]}>
      <Play  data-weight="fill" style={{fontVariationSettings: "'FILL' 1"}} aria-hidden={true} focusable="false" />
                          Resume
                      </button>
      {/* Restart */}
      <button className="h-touch-target flex items-center justify-center gap-3 bg-surface-variant text-on-surface border border-outline-variant font-label-md text-label-md uppercase tracking-wider hover:bg-surface-bright hover:text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary-container focus:ring-offset-2 focus:ring-offset-background" type="button" data-action-id="restart-2" onClick={actions?.["restart-2"]}>
      <Circle aria-hidden={true} focusable="false" />
                          Restart
                      </button>
      {/* Settings */}
      <button className="h-touch-target flex items-center justify-center gap-3 bg-surface-variant text-on-surface border border-outline-variant font-label-md text-label-md uppercase tracking-wider hover:bg-surface-bright hover:text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary-container focus:ring-offset-2 focus:ring-offset-background" type="button" data-action-id="settings-3" onClick={actions?.["settings-3"]}>
      <Settings aria-hidden={true} focusable="false" />
                          Settings
                      </button>
      {/* Main Menu (Destructive/Exit) */}
      <button className="h-touch-target flex items-center justify-center gap-3 mt-4 border border-error text-error bg-error-container/10 font-label-md text-label-md uppercase tracking-wider hover:bg-error-container/20 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-container focus:ring-offset-2 focus:ring-offset-background" type="button" data-action-id="main-menu-4" onClick={actions?.["main-menu-4"]}>
      <Circle aria-hidden={true} focusable="false" />
                          Main Menu
                      </button>
      </nav>
      </section>
      </main>
    </>
  );
}
