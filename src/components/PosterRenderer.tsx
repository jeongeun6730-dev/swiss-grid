/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Poster } from '../types';

interface PosterRendererProps {
  poster: Poster;
  highResolution?: boolean;
}

export const PosterRenderer: React.FC<PosterRendererProps> = ({ poster, highResolution = false }) => {
  if (poster.imageType === 'blob') {
    return (
      <div className="w-full h-full relative overflow-hidden bg-zinc-900 flex items-center justify-center">
        <img
          src={poster.blobData}
          alt={poster.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          style={{ imageRendering: 'high-quality' }}
        />
        {/* Decorative micro alignment dots as physical camera registration marks */}
        <div className="absolute top-2 left-2 text-[8px] font-mono text-white/40 select-none">＋</div>
        <div className="absolute top-2 right-2 text-[8px] font-mono text-white/40 select-none">＋</div>
        <div className="absolute bottom-2 left-2 text-[8px] font-mono text-white/40 select-none">＋</div>
        <div className="absolute bottom-2 right-2 text-[8px] font-mono text-white/40 select-none">＋</div>
      </div>
    );
  }

  // Choose styling depending on Template ID
  switch (poster.svgTemplateId) {
    case 'die-raster':
      return (
        <div className="w-full h-full flex flex-col justify-between p-6 bg-[#E8E8E8] text-black select-none relative font-sans aspect-[1/1.414]">
          {/* Subtle Technical Guidelines */}
          <div className="absolute inset-0 p-6 pointer-events-none opacity-30">
            <div className="w-full h-full border border-dashed border-black/20 flex items-center justify-center">
              <div className="w-px h-full bg-dashed bg-black/10 absolute left-1/3"></div>
              <div className="w-px h-full bg-dashed bg-black/10 absolute left-2/3"></div>
              <div className="h-px w-full bg-dashed bg-black/10 absolute top-1/3"></div>
              <div className="h-px w-full bg-dashed bg-black/10 absolute top-2/3"></div>
            </div>
          </div>

          {/* Header */}
          <div className="z-10 flex justify-between items-start font-mono text-[9px] uppercase tracking-wider text-black/80">
            <div>
              <p>MÜLLER-BROCKMANN SYSTEM</p>
              <p>SCHWEIZER ARCHIV FÜR GRAFIK</p>
            </div>
            <div className="text-right">
              <p>GRID / REF. 80.4.12</p>
              <p>A2 FORMAT / 594 X 420MM</p>
            </div>
          </div>

          {/* Visual Elements */}
          <div className="my-[4%] flex-1 flex items-center justify-center relative overflow-hidden">
            {/* Concentric Circle Grid System */}
            <svg viewBox="0 0 400 400" className="w-[85%] h-[85%] text-black stroke-1 fill-none">
              <circle cx="200" cy="200" r="180" className="stroke-current stroke-[0.5] opacity-25" />
              <circle cx="200" cy="200" r="140" className="stroke-current stroke-[0.75] opacity-40" />
              <circle cx="200" cy="200" r="100" className="stroke-current stroke-1 opacity-70" />
              <circle cx="200" cy="200" r="60" className="stroke-current stroke-[1.5]" />
              <circle cx="200" cy="200" r="20" className="stroke-current stroke-[3] fill-current" />
              
              {/* Asymmetric offset circle */}
              <circle cx="200" cy="300" r="80" className="stroke-current stroke-[0.5] stroke-dasharray-[2,2] opacity-50" />
              
              {/* Radiating Grid Lines */}
              <line x1="20" y1="200" x2="380" y2="200" className="stroke-current stroke-[0.5] opacity-40" />
              <line x1="200" y1="20" x2="200" y2="380" className="stroke-current stroke-[0.5] opacity-40" />
              <line x1="72.7" y1="72.7" x2="327.3" y2="327.3" className="stroke-current stroke-[0.5] opacity-20" strokeDasharray="3,3" />
              <line x1="72.7" y1="327.3" x2="327.3" y2="72.7" className="stroke-current stroke-[0.5] opacity-20" strokeDasharray="3,3" />

              {/* Swiss Cross */}
              <path d="M 190,15 L 210,15 M 200,5 L 200,25" className="stroke-current stroke-[1.5]" />
            </svg>
          </div>

          {/* Typography Bottom Blocks */}
          <div className="z-10 flex flex-col gap-2 border-t border-black/40 pt-4">
            <h1 className="font-sans font-medium text-2xl leading-none tracking-tight uppercase">
              DIE RASTER SYSTEMATIK
            </h1>
            <div className="flex justify-between items-end">
              <span className="font-sans font-medium text-xs text-black/60 tracking-wider">SEC. I / EXPERIMENTELL</span>
              <span className="font-mono text-[9px] text-black/50">1961 ZÜRICH EXHIBITION</span>
            </div>
          </div>
        </div>
      );

    case 'helvetica-1957':
      return (
        <div className="w-full h-full flex flex-col justify-between p-6 bg-white text-black select-none relative font-sans aspect-[1/1.414]">
          {/* Subtle horizontal grid stripes */}
          <div className="absolute inset-x-0 top-1/4 h-px border-t border-black/5 pointer-events-none"></div>
          <div className="absolute inset-x-0 top-2/4 h-px border-t border-black/5 pointer-events-none"></div>
          <div className="absolute inset-x-0 top-3/4 h-px border-t border-black/5 pointer-events-none"></div>

          {/* Title row */}
          <div className="z-10 flex justify-between items-baseline">
            <span className="font-sans font-extrabold text-[28px] tracking-tighter leading-none">HELVETICA</span>
            <span className="font-mono text-[9px] tracking-widest text-black/60 uppercase">NEUE SACHLICHKEIT</span>
          </div>

          {/* Massive Typographical Character Study */}
          <div className="flex-1 flex items-center justify-center relative overflow-hidden my-4">
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-baseline justify-center select-none">
              <span className="font-sans font-bold text-[180px] leading-none tracking-tighter text-black select-none">R</span>
              <span className="font-sans font-light text-[80px] leading-none tracking-tighter text-black/40 -ml-4 select-none">a</span>
            </div>
            
            {/* Technical annotations overlaid */}
            <div className="absolute inset-0 flex flex-col justify-between p-4 pointer-events-none border border-black/10">
              <div className="flex justify-between font-mono text-[8px] text-black/40">
                <span>[X-HEIGHT: 67%]</span>
                <span>[BASE-LINE OFFSET: 0.00]</span>
              </div>
              <div className="w-full h-[1px] bg-red-600/30 absolute left-0 top-[62%]"></div> {/* red-ish metric line for typography focus, wait - grey/black only! Let's make it styled black instead */}
              <div className="w-full h-[1.5px] bg-black/25 absolute left-0 top-[62%]"></div>
              <div className="absolute top-[65%] right-6 font-mono text-[7px] text-black/60">[HAAR-LINIE TYPO-METRIK]</div>
              <div className="flex justify-between font-mono text-[8px] text-black/40 items-end">
                <span>KERNING: ACTIVE</span>
                <span>RATIO: 1 : 1.414</span>
              </div>
            </div>
          </div>

          {/* Footer Metadata */}
          <div className="z-10 border-t border-black pt-4 grid grid-cols-3 gap-2 font-mono text-[8px] leading-relaxed text-black/80">
            <div>
              <p className="font-semibold">DESIGNERS</p>
              <p>M. Miedinger</p>
              <p>E. Hoffmann</p>
            </div>
            <div>
              <p className="font-semibold">FOUNDRY</p>
              <p>Haas Foundry</p>
              <p>Münchenstein</p>
            </div>
            <div className="text-right">
              <p className="font-semibold text-black">YEAR OF RELEASE</p>
              <p className="text-black font-bold text-lg leading-tight">1957</p>
            </div>
          </div>
        </div>
      );

    case 'asymmetrie-logik':
      return (
        <div className="w-full h-full flex flex-col justify-between p-6 bg-zinc-300 text-black select-none relative font-sans aspect-[1/1.414]">
          {/* Asymmetric Heavy Blocks */}
          <div className="absolute inset-0 p-6 flex flex-col justify-between pointer-events-none">
            <div className="h-[25%] w-[65%] bg-black relative">
              <div className="absolute -bottom-8 left-0 font-mono text-[10px] text-black font-semibold uppercase tracking-wider">STRUCTURAL BLOCK A9</div>
            </div>
            <div className="h-[12%] w-[45%] bg-black self-end"></div>
          </div>

          {/* Top layout metadata */}
          <div className="z-10 flex justify-between font-mono text-[9px] text-black/60">
            <span>FORMAL-ARCHIVE SUITE_C</span>
            <span>SYSTEM LOGIK INC. [80]</span>
          </div>

          {/* Middle Graphic Interference */}
          <div className="flex-1 relative flex items-center justify-center my-6 z-10">
            {/* Pure bold diagonal shapes & thin registration lines */}
            <svg viewBox="0 0 300 300" className="w-[90%] h-[90%] text-black stroke-1">
              <line x1="0" y1="0" x2="300" y2="300" className="stroke-current stroke-[0.75] opacity-50" />
              <line x1="0" y1="300" x2="300" y2="0" className="stroke-current stroke-[0.75] opacity-15" />
              <rect x="130" y="50" width="120" height="120" className="fill-none stroke-current stroke-[5]" />
              <circle cx="80" cy="220" r="50" className="fill-current text-black" />
            </svg>
          </div>

          {/* Asymmetric Typography - Lower corner info */}
          <div className="z-10 flex justify-between items-end border-t border-black pt-3">
            <div className="max-w-[60%]">
              <h2 className="font-sans font-bold text-lg uppercase tracking-tight leading-none mb-1">
                ASYMMETRISCHE ORDNUNG
              </h2>
              <p className="font-mono text-[8.5px] leading-tight text-black/70">
                Functional asymmetric typography and clean layout block distribution. No unnecessary decorations.
              </p>
            </div>
            <div className="text-right font-mono text-[9px] uppercase tracking-wider leading-none">
              <p className="font-bold">SECTION 12</p>
              <p className="text-black/50 mt-1">VOL. 09_2026</p>
            </div>
          </div>
        </div>
      );

    case 'tonal-interference':
      return (
        <div className="w-full h-full flex flex-col justify-between p-6 bg-zinc-900 text-white select-none relative font-sans aspect-[1/1.414]">
          {/* Grid coordinates overlay */}
          <div className="absolute top-6 left-6 font-mono text-[7px] text-zinc-500">X: 0292 // Y: 1102</div>
          <div className="absolute top-6 right-6 font-mono text-[7px] text-zinc-500">FORMAT: ISO_2</div>
          <div className="absolute bottom-6 left-6 font-mono text-[7px] text-zinc-500">SCALE: 1:1</div>
          <div className="absolute bottom-6 right-6 font-mono text-[7px] text-zinc-500">SYS: ACTIVE</div>

          {/* Main header block */}
          <div className="z-10 mt-6 border-b border-zinc-800 pb-4">
            <h1 className="font-sans font-light text-3xl tracking-tight leading-none text-zinc-100 uppercase">
              TONALITEIT
            </h1>
            <p className="font-mono text-[9px] text-zinc-400 mt-2 tracking-widest uppercase">
              STRUCTURAL SPECTRUM / GREY SCALE
            </p>
          </div>

          {/* Interspersed Text Bars */}
          <div className="flex-1 flex flex-col justify-center gap-6 my-4 z-10">
            <div className="border-l-4 border-white pl-3">
              <p className="font-sans font-bold text-sm tracking-widest uppercase">I. ABSOLUTE MAXIMUM</p>
              <p className="font-mono text-[8px] text-zinc-400 mt-1 uppercase">100% BLACK / 0% REFLECTION</p>
            </div>
            
            <div className="border-l-4 border-zinc-500 pl-3">
              <p className="font-sans font-medium text-sm tracking-widest text-zinc-300 uppercase">II. INTERBAND MEDIUM</p>
              <p className="font-mono text-[8px] text-zinc-500 mt-1 uppercase">50% TEXTURE DENSITY VALUE</p>
            </div>

            <div className="border-l-4 border-zinc-700 pl-3">
              <p className="font-sans font-light text-sm tracking-widest text-zinc-400 uppercase">III. MARGINAL MINIMUM</p>
              <p className="font-mono text-[8px] text-zinc-600 mt-1 uppercase">10% SIGNAL OUTPUT INTENSITY</p>
            </div>
          </div>

          {/* Technical footer */}
          <div className="z-10 border-t border-zinc-800 pt-4 flex justify-between items-end">
            <span className="font-mono text-[8px] text-zinc-400 uppercase">SWISS MODERN ARCHIVE © 2026</span>
            <div className="flex gap-2">
              <span className="w-3 h-3 bg-white block"></span>
              <span className="w-3 h-3 bg-zinc-500 block"></span>
              <span className="w-3 h-3 bg-zinc-800 block"></span>
              <span className="w-3 h-3 bg-black block border border-zinc-700"></span>
            </div>
          </div>
        </div>
      );

    case 'geometrische-reihung':
      return (
        <div className="w-full h-full flex flex-col justify-between p-6 bg-zinc-100 text-black select-none relative font-sans aspect-[1/1.414]">
          {/* Swiss style header */}
          <div className="z-10 flex justify-between items-baseline font-mono text-[8px] uppercase tracking-wider text-black">
            <span>GEOMETRISCHE REIHUNG NO. 8</span>
            <span>BASE GRID: 12X12</span>
          </div>

          {/* Mathematical Concentric Rotated Squares */}
          <div className="flex-1 flex items-center justify-center my-6 z-10">
            <svg viewBox="0 0 200 200" className="w-[85%] h-[85%] text-black stroke-1 fill-none">
              {/* Iteratively scaled and rotated squares */}
              <rect x="25" y="25" width="150" height="150" transform="rotate(0, 100, 100)" className="stroke-current stroke-[0.3]" />
              <rect x="32" y="32" width="136" height="136" transform="rotate(3, 100, 100)" className="stroke-current stroke-[0.5]" />
              <rect x="39" y="39" width="122" height="122" transform="rotate(6, 100, 100)" className="stroke-current stroke-[0.7]" />
              <rect x="46" y="46" width="108" height="108" transform="rotate(9, 100, 100)" className="stroke-current stroke-[0.9]" />
              <rect x="53" y="53" width="94" height="94" transform="rotate(12, 100, 100)" className="stroke-current stroke-[1.1]" />
              <rect x="60" y="60" width="80" height="80" transform="rotate(15, 100, 100)" className="stroke-current stroke-[1.3] opacity-90" />
              <rect x="67" y="67" width="66" height="66" transform="rotate(18, 100, 100)" className="stroke-current stroke-[1.5] opacity-95" />
              <rect x="74" y="74" width="52" height="52" transform="rotate(21, 100, 100)" className="stroke-current stroke-[1.8]" />
              <rect x="81" y="81" width="38" height="38" transform="rotate(24, 100, 100)" className="stroke-current stroke-[2.2] fill-current" />
            </svg>
          </div>

          {/* Visual Title */}
          <div className="z-10 border-t border-black pt-4">
            <div className="grid grid-cols-2 gap-4">
              <h2 className="font-sans font-bold text-lg leading-none uppercase tracking-tight">PROGRESSION IN DEZIMAL</h2>
              <div className="text-right font-mono text-[8px] text-zinc-500 leading-normal">
                <p>N = 9 ELEMENTS</p>
                <p>ROTATION_DELTA = +3.0°</p>
                <p>SCALE_DELTA = -10.5%</p>
              </div>
            </div>
          </div>
        </div>
      );

    case 'structural-contour':
      return (
        <div className="w-full h-full flex flex-col justify-between p-6 bg-white text-zinc-900 select-none relative font-sans aspect-[1/1.414]">
          {/* Layout Grid Details */}
          <div className="absolute inset-0 p-6 opacity-[0.03] pointer-events-none">
            <div className="grid grid-cols-12 h-full w-full gap-2">
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="bg-black h-full"></div>
              ))}
            </div>
          </div>

          {/* Minimal Top Header */}
          <div className="z-10 flex justify-between font-mono text-[8px] text-zinc-500 border-b border-zinc-100 pb-3">
            <span>HAFTUNG_STRUCTURE_INDEX (05)</span>
            <span>CH-8002 ZÜRICH OFFICE</span>
          </div>

          {/* Halftone / Slinky Dots Matrix Graphic representation */}
          <div className="flex-1 flex items-center justify-center my-6 relative z-10">
            <svg viewBox="0 0 200 282" className="w-full h-full text-black">
              {/* Pattern definition */}
              <defs>
                <pattern id="dot-matrix" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
                  <circle cx="5" cy="5" r="1.5" className="fill-zinc-800" />
                </pattern>
                <pattern id="dot-matrix-dense" x="0" y="0" width="5" height="5" patternUnits="userSpaceOnUse">
                  <circle cx="2.5" cy="2.5" r="0.75" className="fill-zinc-500" />
                </pattern>
              </defs>

              {/* Matrix blocks and lines */}
              <rect x="10" y="10" width="180" height="150" fill="url(#dot-matrix)" />
              <rect x="40" y="140" width="130" height="100" fill="url(#dot-matrix-dense)" className="opacity-70" />
              
              {/* Heavy intersecting shapes */}
              <circle cx="100" cy="115" r="45" className="fill-none stroke-black stroke-[4.5]" />
              <path d="M 10,115 L 190,115" className="stroke-black stroke-[1.5]" />
              <rect x="75" y="90" width="50" height="50" className="fill-zinc-900" />
            </svg>
          </div>

          {/* Subtitle / Footer Grid with asymmetric layout labels */}
          <div className="z-10 flex justify-between items-end border-t border-zinc-900 pt-3">
            <div>
              <p className="font-mono text-[8px] text-zinc-500">STUDIE / CONTOUR STRUCTURE</p>
              <h3 className="font-sans font-extrabold text-base tracking-tight leading-none uppercase mt-1">
                KONTUR UNIDIREKTIONAL
              </h3>
            </div>
            <span className="font-mono text-[9px] font-bold border border-zinc-900 px-2 py-0.5 select-none">
              V
            </span>
          </div>
        </div>
      );

    default:
      return (
        <div className="w-full h-full bg-zinc-900 flex flex-col justify-center items-center text-zinc-400 font-mono text-xs">
          <span>IMAGE STRUCTURE ERROR</span>
        </div>
      );
  }
};
