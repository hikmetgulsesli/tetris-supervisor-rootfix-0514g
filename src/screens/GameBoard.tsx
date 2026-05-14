// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Game Board
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { Circle, Pause, Settings } from "lucide-react";


export type GameBoardActionId = "button-1-1" | "button-2-2" | "button-3-3";

export interface GameBoardProps {
  actions?: Partial<Record<GameBoardActionId, () => void>>;
}

export function GameBoard({ actions }: GameBoardProps) {
  return (
    <>
      {/* SideNavBar (Desktop) */}
      <nav className="hidden lg:flex flex-col fixed left-0 top-0 h-full py-8 gap-grid-unit w-64 border-r border-outline-variant bg-surface-container-low z-40">
      <div className="px-8 mb-8">
      <h1 className="font-headline-lg text-headline-lg text-primary">NODE_01</h1>
      <p className="font-label-md text-label-md text-secondary-container">SECTOR-7G</p>
      </div>
      {/* Tab: MISSION (Active) */}
      <a className="flex items-center px-8 py-4 gap-4 text-primary border-r-2 border-primary bg-surface-variant/20 hover:text-primary-fixed hover:bg-surface-container-high transition-colors duration-200 ease-in-out" href="#">
      <Circle aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md">MISSION</span>
      </a>
      {/* Tab: STATS (Inactive) */}
      <a className="flex items-center px-8 py-4 gap-4 text-secondary-container hover:text-primary-fixed hover:bg-surface-container-high transition-colors duration-200 ease-in-out" href="#">
      <Circle aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md">STATS</span>
      </a>
      {/* Tab: ARCHIVE (Inactive) */}
      <a className="flex items-center px-8 py-4 gap-4 text-secondary-container hover:text-primary-fixed hover:bg-surface-container-high transition-colors duration-200 ease-in-out" href="#">
      <Circle aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md">ARCHIVE</span>
      </a>
      {/* Tab: SYSTEM (Inactive) */}
      <a className="flex items-center px-8 py-4 gap-4 text-secondary-container hover:text-primary-fixed hover:bg-surface-container-high transition-colors duration-200 ease-in-out" href="#">
      <Circle aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md">SYSTEM</span>
      </a>
      </nav>
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col relative w-full lg:ml-64">
      {/* TopAppBar */}
      <header className="fixed w-full lg:w-[calc(100%-16rem)] top-0 flex justify-between items-center px-margin-mobile md:px-margin-desktop h-touch-target z-50 border-b border-outline-variant bg-surface-container">
      <div className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg font-bold tracking-tighter text-primary">SUPERVISOR_OS</div>
      <div className="flex gap-2">
      <button className="text-on-surface-variant hover:bg-surface-variant hover:text-primary transition-colors hover:scale-95 duration-100 flex items-center justify-center w-touch-target h-touch-target rounded-DEFAULT" type="button" data-action-id="button-1-1" onClick={actions?.["button-1-1"]}>
      <Pause aria-hidden={true} focusable="false" />
      </button>
      <button className="text-on-surface-variant hover:bg-surface-variant hover:text-primary transition-colors hover:scale-95 duration-100 flex items-center justify-center w-touch-target h-touch-target rounded-DEFAULT" type="button" data-action-id="button-2-2" onClick={actions?.["button-2-2"]}>
      <Circle aria-hidden={true} focusable="false" />
      </button>
      <button className="text-on-surface-variant hover:bg-surface-variant hover:text-primary transition-colors hover:scale-95 duration-100 flex items-center justify-center w-touch-target h-touch-target rounded-DEFAULT" type="button" data-action-id="button-3-3" onClick={actions?.["button-3-3"]}>
      <Settings aria-hidden={true} focusable="false" />
      </button>
      </div>
      </header>
      {/* Game Interface Container */}
      <main className="flex-1 mt-[44px] p-margin-mobile md:p-margin-desktop overflow-y-auto flex items-center justify-center">
      <div className="flex flex-col md:flex-row gap-gutter md:gap-8 items-center md:items-start max-w-5xl w-full justify-center">
      {/* Left HUD: Hold & Stats */}
      <div className="flex flex-row md:flex-col gap-gutter w-full md:w-48 shrink-0 order-2 md:order-1">
      {/* Hold Panel */}
      <div className="bg-surface-container-high/60 border border-outline-variant rounded-lg p-4 flex flex-col items-center">
      <span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-widest mb-4">Hold</span>
      <div className="w-24 h-24 bg-surface-container-lowest border border-outline-variant rounded-DEFAULT flex items-center justify-center">
      {/* Mock Tetromino (T-piece) */}
      <div className="grid grid-cols-3 grid-rows-2 gap-[1px] w-[60px] h-[40px]">
      <div className="bg-tertiary block-inner-glow rounded-sm"></div>
      <div className="bg-tertiary block-inner-glow rounded-sm"></div>
      <div className="bg-tertiary block-inner-glow rounded-sm"></div>
      <div className="col-start-2 bg-tertiary block-inner-glow rounded-sm"></div>
      </div>
      </div>
      </div>
      {/* Stats Panel */}
      <div className="bg-surface-container-high/60 border border-outline-variant rounded-lg p-6 flex flex-col gap-6 w-full">
      <div className="flex flex-col">
      <span className="font-label-md text-label-md text-on-surface-variant uppercase">Score</span>
      <span className="font-stats-lg text-stats-lg text-primary drop-shadow-[0_0_8px_rgba(75,226,119,0.5)]">001420</span>
      </div>
      <div className="flex flex-col">
      <span className="font-label-md text-label-md text-on-surface-variant uppercase">Level</span>
      <span className="font-stats-lg text-stats-lg text-on-surface">04</span>
      </div>
      <div className="flex flex-col">
      <span className="font-label-md text-label-md text-on-surface-variant uppercase">Lines</span>
      <span className="font-stats-lg text-stats-lg text-on-surface">12</span>
      </div>
      </div>
      </div>
      {/* Central Game Board (10x20 Grid) */}
      <div className="order-1 md:order-2 shrink-0 bg-surface-container-lowest border border-outline-variant p-2 rounded-lg shadow-[0_0_30px_rgba(75,226,119,0.05)] relative">
      <div className="w-[240px] aspect-[1/2] bg-background relative grid grid-cols-10 grid-rows-20 gap-0 border border-outline-variant/50 overflow-hidden bg-grid-pattern">
      {/* Placed Blocks (Mockup Bottom Rows) */}
      <div className="col-start-1 row-start-20 bg-surface-variant border border-outline-variant rounded-[1px]"></div>
      <div className="col-start-2 row-start-20 bg-surface-variant border border-outline-variant rounded-[1px]"></div>
      <div className="col-start-3 row-start-20 bg-surface-variant border border-outline-variant rounded-[1px]"></div>
      <div className="col-start-8 row-start-20 bg-surface-variant border border-outline-variant rounded-[1px]"></div>
      <div className="col-start-9 row-start-20 bg-surface-variant border border-outline-variant rounded-[1px]"></div>
      <div className="col-start-10 row-start-20 bg-surface-variant border border-outline-variant rounded-[1px]"></div>
      <div className="col-start-1 row-start-19 bg-surface-variant border border-outline-variant rounded-[1px]"></div>
      <div className="col-start-2 row-start-19 bg-surface-variant border border-outline-variant rounded-[1px]"></div>
      <div className="col-start-9 row-start-19 bg-surface-variant border border-outline-variant rounded-[1px]"></div>
      {/* Ghost Piece (O-piece projection) */}
      <div className="col-start-5 row-start-19 border border-primary/40 bg-primary/10 rounded-[1px]"></div>
      <div className="col-start-6 row-start-19 border border-primary/40 bg-primary/10 rounded-[1px]"></div>
      <div className="col-start-5 row-start-20 border border-primary/40 bg-primary/10 rounded-[1px]"></div>
      <div className="col-start-6 row-start-20 border border-primary/40 bg-primary/10 rounded-[1px]"></div>
      {/* Active Falling Piece (O-piece) */}
      <div className="col-start-5 row-start-8 bg-primary neon-glow rounded-sm border border-white/20 z-10"></div>
      <div className="col-start-6 row-start-8 bg-primary neon-glow rounded-sm border border-white/20 z-10"></div>
      <div className="col-start-5 row-start-9 bg-primary neon-glow rounded-sm border border-white/20 z-10"></div>
      <div className="col-start-6 row-start-9 bg-primary neon-glow rounded-sm border border-white/20 z-10"></div>
      </div>
      </div>
      {/* Right HUD: Next Pieces */}
      <div className="flex flex-row md:flex-col gap-gutter w-full md:w-48 shrink-0 order-3">
      <div className="bg-surface-container-high/60 border border-outline-variant rounded-lg p-4 flex flex-col items-center">
      <span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-widest mb-4">Next</span>
      {/* Next Piece 1 */}
      <div className="w-24 h-24 bg-surface-container-lowest border border-outline-variant rounded-DEFAULT flex items-center justify-center mb-4">
      {/* Mock Tetromino (L-piece) */}
      <div className="grid grid-cols-3 grid-rows-2 gap-[1px] w-[60px] h-[40px]">
      <div className="col-start-3 bg-tertiary-container block-inner-glow rounded-sm"></div>
      <div className="col-start-1 row-start-2 bg-tertiary-container block-inner-glow rounded-sm"></div>
      <div className="col-start-2 row-start-2 bg-tertiary-container block-inner-glow rounded-sm"></div>
      <div className="col-start-3 row-start-2 bg-tertiary-container block-inner-glow rounded-sm"></div>
      </div>
      </div>
      {/* Next Piece 2 (Smaller/Faded) */}
      <div className="w-16 h-16 bg-surface-container-lowest border border-outline-variant/50 rounded-DEFAULT flex items-center justify-center opacity-60 mb-2">
      <div className="grid grid-cols-4 grid-rows-1 gap-[1px] w-[60px] h-[15px]">
      <div className="bg-secondary block-inner-glow rounded-sm"></div>
      <div className="bg-secondary block-inner-glow rounded-sm"></div>
      <div className="bg-secondary block-inner-glow rounded-sm"></div>
      <div className="bg-secondary block-inner-glow rounded-sm"></div>
      </div>
      </div>
      {/* Next Piece 3 (Smaller/Faded) */}
      <div className="w-16 h-16 bg-surface-container-lowest border border-outline-variant/30 rounded-DEFAULT flex items-center justify-center opacity-30">
      <div className="grid grid-cols-2 grid-rows-2 gap-[1px] w-[30px] h-[30px]">
      <div className="bg-error block-inner-glow rounded-sm"></div>
      <div className="bg-error block-inner-glow rounded-sm"></div>
      <div className="bg-error block-inner-glow rounded-sm"></div>
      <div className="bg-error block-inner-glow rounded-sm"></div>
      </div>
      </div>
      </div>
      </div>
      </div>
      </main>
      </div>
    </>
  );
}
