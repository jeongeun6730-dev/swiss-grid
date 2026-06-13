/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { X, Trash2, Calendar, FileText, LayoutGrid, Tag, ShieldCheck } from 'lucide-react';
import { Poster } from '../types';
import { PosterRenderer } from './PosterRenderer';

interface PosterDetailModalProps {
  poster: Poster;
  isOpen: boolean;
  onClose: () => void;
  onDeleteClick: (id: string) => void;
  isAdmin: boolean;
  toggleAdmin: () => void;
}

export const PosterDetailModal: React.FC<PosterDetailModalProps> = ({
  poster,
  isOpen,
  onClose,
  onDeleteClick,
  isAdmin,
  toggleAdmin
}) => {
  if (!isOpen) return null;

  // Format creation time
  const formattedDate = new Date(poster.createdAt).toLocaleDateString('de-CH', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div className="w-full max-w-5xl bg-black border border-zinc-900 text-white font-sans p-6 md:p-8 rounded-none relative my-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-zinc-500 hover:text-white transition-colors z-50 p-1 bg-black/45"
          aria-label="Close detailed view"
        >
          <X size={24} />
        </button>

        {/* Outer Split Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
          
          {/* Column A: Huge Graphic Canvas (7/12 cols) */}
          <div className="md:col-span-7 flex justify-center items-center">
            <div className="w-full max-w-md aspect-[1/1.414] bg-zinc-950 border border-zinc-900 shadow-2xl relative group overflow-hidden">
              <PosterRenderer poster={poster} highResolution={true} />
              
              {/* Technical crop marks simulation in detail page */}
              <div className="absolute top-0 left-0 w-3 h-px bg-zinc-700 pointer-events-none"></div>
              <div className="absolute top-0 left-0 w-px h-3 bg-zinc-700 pointer-events-none"></div>
              <div className="absolute top-0 right-0 w-3 h-px bg-zinc-700 pointer-events-none"></div>
              <div className="absolute top-0 right-0 w-px h-3 bg-zinc-700 pointer-events-none"></div>
              <div className="absolute bottom-0 left-0 w-3 h-px bg-zinc-700 pointer-events-none"></div>
              <div className="absolute bottom-0 left-0 w-px h-3 bg-zinc-700 pointer-events-none"></div>
              <div className="absolute bottom-0 right-0 w-3 h-px bg-zinc-700 pointer-events-none"></div>
              <div className="absolute bottom-0 right-0 w-px h-3 bg-zinc-700 pointer-events-none"></div>
            </div>
          </div>

          {/* Column B: Curated Typography Information (5/12 cols) */}
          <div className="md:col-span-5 flex flex-col justify-between h-full space-y-8">
            
            {/* Header Content */}
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                <span className="font-mono text-[9px] font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-1.5">
                  <LayoutGrid size={10} /> {poster.category} DIVISION
                </span>
                {poster.isDefault && (
                  <span className="font-mono text-[8px] text-zinc-400 border border-zinc-800 px-2 py-0.5 tracking-wider">
                    CURATED INDEX
                  </span>
                )}
              </div>

              <h1 className="font-sans font-bold text-2xl md:text-3xl leading-tight tracking-tight uppercase text-white">
                {poster.title}
              </h1>

              <div className="space-y-4 pt-1">
                <p className="text-zinc-300 font-sans text-sm leading-relaxed antialiased">
                  {poster.description}
                </p>

                {/* Hashtags tags visual structure */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {poster.hashtags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="font-mono text-[10px] text-zinc-500 bg-zinc-900 border border-zinc-800/80 px-2.5 py-1 uppercase"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Core Metadata Grid */}
            <div className="border-t border-zinc-900 pt-6 space-y-4">
              <p className="font-mono text-[9px] text-zinc-600 uppercase tracking-wider">
                PHYSICAL FILE METRICS
              </p>

              <div className="grid grid-cols-2 gap-y-4 gap-x-2 font-mono text-[10px] uppercase text-zinc-400">
                <div className="space-y-1">
                  <p className="text-zinc-600 text-[8px] tracking-wider">ARCHIVE REGISTRATION</p>
                  <p className="flex items-center gap-1.5 font-medium text-white">{formattedDate}</p>
                </div>

                <div className="space-y-1">
                  <p className="text-zinc-600 text-[8px] tracking-wider">REPRESENTATIVE SCALE</p>
                  <p className="flex items-center gap-1.5 font-medium text-white">
                    {poster.dimensions || 'A2 (420 × 594 mm)'}
                  </p>
                </div>

                <div className="space-y-1">
                  <p className="text-zinc-600 text-[8px] tracking-wider">FILE LOAD DENSITY</p>
                  <p className="flex items-center gap-1.5 font-medium text-white">
                    {poster.fileSize || '380 KB (Vector)'}
                  </p>
                </div>

                <div className="space-y-1">
                  <p className="text-zinc-600 text-[8px] tracking-wider">STORAGE INDEX TYPE</p>
                  <p className="flex items-center gap-1.5 font-medium text-white">
                    {poster.imageType === 'svg' ? 'EMBED VECTOR' : 'BLOB DATASTREAM'}
                  </p>
                </div>
              </div>
            </div>

            {/* Deletion & Authorization Section */}
            <div className="bg-zinc-950 p-4 border border-zinc-900/60 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest flex items-center gap-1.5">
                  <ShieldCheck size={12} className={isAdmin ? 'text-white' : 'text-zinc-600'} /> 
                  ADMINISTRATIVE ACCESS
                </span>
                
                <button
                  type="button"
                  onClick={toggleAdmin}
                  className="font-mono text-[9px] hover:underline underline-offset-4 text-zinc-400 uppercase tracking-wider"
                >
                  {isAdmin ? 'REVOKE LOCK' : 'INPUT ACCESS PIN'}
                </button>
              </div>

              <div className="flex items-center gap-4 justify-between mt-1">
                <p className="font-mono text-[8.5px] text-zinc-600 leading-snug uppercase max-w-[70%]">
                  Deletions require authorized permission. Curator status can be toggled using security override pin (1957).
                </p>

                <button
                  onClick={() => onDeleteClick(poster.id)}
                  className="px-4 py-2 bg-zinc-900 hover:bg-red-950/20 hover:border-red-800/40 hover:text-red-400 border border-zinc-800/80 transition-all font-mono text-[10px] font-semibold text-zinc-400 flex items-center justify-center gap-1.5 uppercase tracking-wider"
                >
                  <Trash2 size={12} /> DELETE
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};
