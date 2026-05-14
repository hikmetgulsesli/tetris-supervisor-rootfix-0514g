// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Controls Help
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { Circle, MousePointerClick, Pause, Settings, User } from "lucide-react";


export type ControlsHelpActionId = "button-1-1" | "button-2-2" | "button-3-3" | "execute-test-sequence-4";

export interface ControlsHelpProps {
  actions?: Partial<Record<ControlsHelpActionId, () => void>>;
}

export function ControlsHelp({ actions }: ControlsHelpProps) {
  return (
    <>
      {/* DESKTOP SIDE NAV */}
      <aside className="hidden md:flex flex-col fixed left-0 top-0 h-full w-64 bg-surface-container-low border-r border-outline-variant py-8 gap-grid-unit z-50">
      <div className="px-6 mb-8">
      <h1 className="font-headline-lg text-headline-lg text-primary tracking-tighter uppercase">NODE_01</h1>
      <p className="font-label-md text-label-md text-secondary uppercase mt-1">SECTOR-7G</p>
      </div>
      <nav className="flex flex-col gap-2 px-4 w-full">
      <a className="flex items-center gap-4 px-4 py-3 rounded-lg text-secondary-container hover:text-primary-fixed hover:bg-surface-container-high transition-colors duration-200 ease-in-out" href="#">
      <Circle  data-icon="terminal" aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md uppercase">MISSION</span>
      </a>
      <a className="flex items-center gap-4 px-4 py-3 rounded-lg text-secondary-container hover:text-primary-fixed hover:bg-surface-container-high transition-colors duration-200 ease-in-out" href="#">
      <Circle  data-icon="monitoring" aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md uppercase">STATS</span>
      </a>
      <a className="flex items-center gap-4 px-4 py-3 rounded-lg text-secondary-container hover:text-primary-fixed hover:bg-surface-container-high transition-colors duration-200 ease-in-out" href="#">
      <Circle  data-icon="database" aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md uppercase">ARCHIVE</span>
      </a>
      {/* Active Tab: SYSTEM */}
      <a className="flex items-center gap-4 px-4 py-3 rounded-lg text-primary border-r-2 border-primary bg-surface-variant/20 transition-colors duration-200 ease-in-out" href="#">
      <Circle  data-icon="settings_input_component" aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md uppercase">SYSTEM</span>
      </a>
      </nav>
      <div className="mt-auto px-6">
      <div className="flex items-center gap-3 py-4 border-t border-outline-variant/50">
      <div className="w-8 h-8 rounded-full bg-surface-variant flex items-center justify-center border border-outline-variant overflow-hidden">
      <User  data-icon="person" className="text-secondary text-sm" aria-hidden={true} focusable="false" />
      </div>
      <div>
      <p className="font-label-md text-label-md text-on-surface text-[10px]">OPERATOR</p>
      <p className="font-label-md text-label-md text-primary">ACTIVE</p>
      </div>
      </div>
      </div>
      </aside>
      {/* MAIN CANVAS */}
      <main className="flex-1 md:ml-64 flex flex-col h-full relative overflow-y-auto bg-grid-pattern">
      {/* MOBILE TOP NAV */}
      <header className="md:hidden flex justify-between items-center w-full px-margin-mobile h-touch-target z-50 bg-surface-container border-b border-outline-variant sticky top-0">
      <div className="font-headline-lg-mobile text-headline-lg-mobile font-bold tracking-tighter text-primary uppercase">
                      SUPERVISOR_OS
                  </div>
      <div className="flex items-center gap-4 text-primary">
      <button className="hover:bg-surface-variant hover:text-primary transition-colors p-2 rounded-full active:scale-95 transition-transform duration-100 flex items-center justify-center" type="button" data-action-id="button-1-1" onClick={actions?.["button-1-1"]}>
      <Pause  data-icon="pause" aria-hidden={true} focusable="false" />
      </button>
      <button className="hover:bg-surface-variant hover:text-primary transition-colors p-2 rounded-full active:scale-95 transition-transform duration-100 flex items-center justify-center" type="button" data-action-id="button-2-2" onClick={actions?.["button-2-2"]}>
      <Circle  data-icon="help" aria-hidden={true} focusable="false" />
      </button>
      <button className="hover:bg-surface-variant hover:text-primary transition-colors p-2 rounded-full active:scale-95 transition-transform duration-100 flex items-center justify-center" type="button" data-action-id="button-3-3" onClick={actions?.["button-3-3"]}>
      <Settings  data-icon="settings" aria-hidden={true} focusable="false" />
      </button>
      </div>
      </header>
      {/* CONTENT */}
      <div className="p-margin-mobile md:p-margin-desktop flex flex-col gap-8 w-full max-w-[1200px] mx-auto pb-24">
      {/* Page Header */}
      <div className="flex flex-col gap-2 border-b border-outline-variant pb-6">
      <p className="font-label-md text-label-md text-secondary-container tracking-widest uppercase">Subsystem // Interface</p>
      <h2 className="font-headline-xl text-headline-xl text-on-surface uppercase tracking-tight">Controls Calibration</h2>
      <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
                          Review and internalize the primary input directives for successful operation. Both physical and haptic overrides are detailed below.
                      </p>
      </div>
      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 auto-rows-min">
      {/* KEYBOARD CONTROLS PANEL */}
      <section className="lg:col-span-7 bg-surface-container/80 backdrop-blur-sm border border-outline-variant rounded-xl overflow-hidden flex flex-col">
      <div className="bg-surface-container-high border-b border-outline-variant px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3 text-primary">
      <Circle  data-icon="keyboard" aria-hidden={true} focusable="false" />
      <h3 className="font-label-md text-label-md uppercase tracking-wider">Keyboard Interface</h3>
      </div>
      <span className="font-label-md text-label-md text-secondary text-[10px] px-2 py-1 bg-surface-variant rounded border border-outline-variant">PRIMARY</span>
      </div>
      <div className="p-6 md:p-8 flex-1 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
      {/* Directional Cluster */}
      <div className="flex flex-col items-center gap-6">
      <p className="font-label-md text-label-md text-on-surface-variant uppercase text-center w-full border-b border-outline-variant/30 pb-2">Movement Matrix</p>
      {/* WASD / Arrows Visual */}
      <div className="grid grid-cols-3 gap-2">
      <div></div>
      <div className="w-12 h-12 bg-surface-container-high border-b-4 border-outline-variant rounded flex items-center justify-center text-primary font-stats-lg text-stats-lg">W</div>
      <div></div>
      <div className="w-12 h-12 bg-surface-container-high border-b-4 border-outline-variant rounded flex items-center justify-center text-primary font-stats-lg text-stats-lg">A</div>
      <div className="w-12 h-12 bg-surface-container-high border-b-4 border-outline-variant rounded flex items-center justify-center text-primary font-stats-lg text-stats-lg">S</div>
      <div className="w-12 h-12 bg-surface-container-high border-b-4 border-outline-variant rounded flex items-center justify-center text-primary font-stats-lg text-stats-lg">D</div>
      </div>
      <p className="font-label-md text-label-md text-secondary text-center">or Arrow Keys</p>
      </div>
      {/* Action Keys List */}
      <div className="flex flex-col gap-4 w-full">
      <div className="flex items-center justify-between p-3 border border-outline-variant rounded bg-surface-container-low group hover:border-primary transition-colors">
      <span className="font-body-md text-body-md text-on-surface">Hard Drop</span>
      <kbd className="px-4 py-1.5 bg-surface-container-high border-b-4 border-outline-variant rounded text-primary font-label-md text-label-md group-hover:bg-surface-variant transition-colors">SPACE</kbd>
      </div>
      <div className="flex items-center justify-between p-3 border border-outline-variant rounded bg-surface-container-low group hover:border-primary transition-colors">
      <span className="font-body-md text-body-md text-on-surface">Hold Piece</span>
      <kbd className="px-4 py-1.5 bg-surface-container-high border-b-4 border-outline-variant rounded text-primary font-label-md text-label-md group-hover:bg-surface-variant transition-colors">H</kbd>
      </div>
      <div className="flex items-center justify-between p-3 border border-outline-variant rounded bg-surface-container-low group hover:border-primary transition-colors">
      <span className="font-body-md text-body-md text-on-surface">Pause Operation</span>
      <kbd className="px-4 py-1.5 bg-surface-container-high border-b-4 border-outline-variant rounded text-primary font-label-md text-label-md group-hover:bg-surface-variant transition-colors">P</kbd>
      </div>
      <div className="flex items-center justify-between p-3 border border-outline-variant rounded bg-surface-container-low group hover:border-primary transition-colors">
      <span className="font-body-md text-body-md text-on-surface">Rotate Clockwise</span>
      <kbd className="px-4 py-1.5 bg-surface-container-high border-b-4 border-outline-variant rounded text-primary font-label-md text-label-md group-hover:bg-surface-variant transition-colors">UP / X</kbd>
      </div>
      </div>
      </div>
      </section>
      {/* TOUCH CONTROLS PANEL */}
      <section className="lg:col-span-5 bg-surface-container/80 backdrop-blur-sm border border-outline-variant rounded-xl overflow-hidden flex flex-col">
      <div className="bg-surface-container-high border-b border-outline-variant px-6 py-4 flex items-center gap-3 text-secondary-container">
      <MousePointerClick  data-icon="touch_app" aria-hidden={true} focusable="false" />
      <h3 className="font-label-md text-label-md text-on-surface uppercase tracking-wider">Haptic Overrides</h3>
      </div>
      <div className="p-6 flex flex-col gap-6 flex-1">
      <div className="flex items-start gap-4 p-4 border border-outline-variant/50 rounded-lg bg-surface-container-low">
      <div className="w-10 h-10 rounded-full bg-surface-variant flex items-center justify-center text-primary shrink-0 border border-outline-variant">
      <Circle  data-icon="swipe_left" aria-hidden={true} focusable="false" />
      </div>
      <div>
      <h4 className="font-label-md text-label-md text-primary uppercase mb-1">Swipe L/R</h4>
      <p className="font-body-md text-body-md text-on-surface-variant text-sm">Translate active entity horizontally across the grid.</p>
      </div>
      </div>
      <div className="flex items-start gap-4 p-4 border border-outline-variant/50 rounded-lg bg-surface-container-low">
      <div className="w-10 h-10 rounded-full bg-surface-variant flex items-center justify-center text-primary shrink-0 border border-outline-variant">
      <Circle  data-icon="swipe_down" aria-hidden={true} focusable="false" />
      </div>
      <div>
      <h4 className="font-label-md text-label-md text-primary uppercase mb-1">Swipe Down</h4>
      <p className="font-body-md text-body-md text-on-surface-variant text-sm">Accelerate descent velocity (Soft Drop).</p>
      </div>
      </div>
      <div className="flex items-start gap-4 p-4 border border-outline-variant/50 rounded-lg bg-surface-container-low">
      <div className="w-10 h-10 rounded-full bg-surface-variant flex items-center justify-center text-primary shrink-0 border border-outline-variant">
      <Circle  data-icon="tap_and_play" aria-hidden={true} focusable="false" />
      </div>
      <div>
      <h4 className="font-label-md text-label-md text-primary uppercase mb-1">Single Tap</h4>
      <p className="font-body-md text-body-md text-on-surface-variant text-sm">Rotate entity 90 degrees clockwise.</p>
      </div>
      </div>
      </div>
      </section>
      {/* STATUS / META PANEL */}
      <section className="lg:col-span-12 bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden p-6 flex flex-col md:flex-row items-center justify-between gap-6">
      <div className="flex items-center gap-4">
      <div className="w-3 h-3 rounded-full bg-primary animate-pulse shadow-[0_0_10px_theme(colors.primary)]"></div>
      <p className="font-label-md text-label-md text-on-surface uppercase">Input Subsystem Online &amp; Calibrated</p>
      </div>
      <button className="px-6 py-3 border border-primary text-primary hover:bg-primary/10 transition-colors font-label-md text-label-md rounded uppercase tracking-widest min-w-[44px] min-h-[44px] flex items-center justify-center" type="button" data-action-id="execute-test-sequence-4" onClick={actions?.["execute-test-sequence-4"]}>
                              Execute Test Sequence
                          </button>
      </section>
      </div>
      </div>
      </main>
    </>
  );
}
