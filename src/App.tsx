/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { Search, Plus, Archive, ChevronRight, Check, AlertTriangle, ShieldCheck, HelpCircle } from 'lucide-react';
import { Poster, PosterCategory } from './types';
import { DEFAULT_POSTERS } from './components/DefaultPosters';
import { PosterRenderer } from './components/PosterRenderer';
import { PosterDetailModal } from './components/PosterDetailModal';
import { PosterUploadDialog } from './components/PosterUploadDialog';
import { AdminPinDialog } from './components/AdminPinDialog';
import { getUploadedPosters, savePoster, deletePoster } from './lib/db';

export default function App() {
  // State elements
  const [posters, setPosters] = useState<Poster[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | PosterCategory>('All');
  
  // UI States
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [isPinOpen, setIsPinOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  
  // Selection matrices
  const [selectedPoster, setSelectedPoster] = useState<Poster | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);

  // Load posters once on startup
  useEffect(() => {
    let active = true;
    async function loadInitialData() {
      try {
        const uploaded = await getUploadedPosters();
        if (active) {
          // Defaults are compiled after the newly registered ones
          setPosters([...uploaded, ...DEFAULT_POSTERS]);
        }
      } catch (err) {
        console.error('Failed to load posters from IndexedDB:', err);
        if (active) {
          setPosters(DEFAULT_POSTERS);
        }
      }
    }
    loadInitialData();
    return () => {
      active = false;
    };
  }, []);

  // Filter computation loop
  const filteredPosters = useMemo(() => {
    return posters.filter((poster) => {
      // 1. Category Filter
      if (selectedCategory !== 'All' && poster.category !== selectedCategory) {
        return false;
      }
      
      // 2. Text Search Match
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase().trim();
        const titleMatch = poster.title.toLowerCase().includes(query);
        const descMatch = poster.description.toLowerCase().includes(query);
        const categoryMatch = poster.category.toLowerCase().includes(query);
        const hashtagMatch = poster.hashtags.some(tag => tag.toLowerCase().includes(query));
        
        return titleMatch || descMatch || categoryMatch || hashtagMatch;
      }

      return true;
    });
  }, [posters, selectedCategory, searchQuery]);

  // Handle registering uploaded poster
  const handleRegisterPoster = async (newPoster: Poster) => {
    try {
      await savePoster(newPoster);
      // Place new poster at the very top of our view list
      setPosters(prev => [newPoster, ...prev]);
    } catch (err) {
      console.error('Failed to store poster inside IndexedDB database:', err);
    }
  };

  // Click delete controller
  const handleDeleteRequest = (id: string) => {
    if (isAdmin) {
      // Authorized immediately
      executeDeletion(id);
    } else {
      // Hold ID and prompt PIN authorization dialog
      setPendingDeleteId(id);
      setIsPinOpen(true);
    }
  };

  // Perform actual deletion from database and client state
  const executeDeletion = async (id: string) => {
    try {
      // Default posters cannot be deleted (to preserve archive integrity!)
      const isDefault = DEFAULT_POSTERS.some(p => p.id === id);
      if (isDefault) {
        alert('CURATED SYSTEM CLASSICS CANNOT BE DELETED.');
        return;
      }

      await deletePoster(id);
      setPosters(prev => prev.filter(p => p.id !== id));
      
      // Close detail view if currently deleting that poster
      if (selectedPoster?.id === id) {
        setIsDetailOpen(false);
        setSelectedPoster(null);
      }
    } catch (err) {
      console.error('Error during poster deletion:', err);
    }
  };

  // Click handler when authorized successfully
  const handlePinSuccess = () => {
    setIsAdmin(true);
    if (pendingDeleteId) {
      executeDeletion(pendingDeleteId);
      setPendingDeleteId(null);
    }
  };

  // Safe revoke curator access
  const handleRevokeAdmin = () => {
    setIsAdmin(false);
  };

  return (
    <div className="min-h-screen bg-[#F0F0F0] text-black font-sans selection:bg-black selection:text-white flex flex-col justify-between antialiased">
      
      {/* 1. Header & Minimal Navigation Grid */}
      <header className="border-b border-black bg-white select-none">
        {/* Asymmetric 12-Column Grid Banner */}
        <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-0">
          
          {/* Logo / Brand block (5 cols) */}
          <div className="md:col-span-5 p-6 md:p-8 flex flex-col justify-between border-b md:border-b-0 md:border-r border-black">
            <div className="space-y-1">
              <span className="font-mono text-[9px] font-bold text-zinc-500 tracking-widest block uppercase">
                DIGITAL MUSEUM ARCHIVE
              </span>
              <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight uppercase leading-none text-zinc-950 font-sans">
                SCHWEIZER GRÄFIK
              </h1>
            </div>
            
            <div className="mt-8 flex justify-between items-end font-mono text-[8px] text-zinc-500">
              <span>ZÜRICH - DEPARTEMENT KUNST</span>
              <span>CH-8002 ARCHIVE SYSTEM</span>
            </div>
          </div>

          {/* Core Philosophy Info Box (4 cols) */}
          <div className="md:col-span-4 p-6 md:p-8 flex flex-col justify-between border-b md:border-b-0 md:border-r border-black bg-zinc-50/50">
            <p className="font-mono text-[10px] leading-relaxed text-zinc-600 uppercase">
              Swiss Design International Style. Strong mathematical grid systems, strict sans-serif proportions, generous negative spaces, with zero stylistic ornamentation. 100% responsive preservation.
            </p>
            <div className="flex justify-between items-center mt-6">
              <div className="flex items-center gap-1.5 font-mono text-[8px] text-zinc-500 uppercase">
                <span className="w-2 h-2 rounded-full bg-zinc-400 inline-block animate-pulse"></span>
                <span>DATA INTEGRITY: VERIFIED</span>
              </div>
              <span className="font-mono text-[8.5px] text-zinc-400">REF: 121.80A</span>
            </div>
          </div>

          {/* Interactive Action Blocks (3 cols) */}
          <div className="md:col-span-3 p-6 md:p-8 flex flex-col justify-between bg-zinc-100">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[8px] uppercase tracking-wider text-zinc-400">SECURITY INDEX</span>
              
              {isAdmin ? (
                <span className="px-2 py-0.5 bg-black text-white font-mono text-[8px] font-extrabold uppercase tracking-widest flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block"></span> CURATOR
                </span>
              ) : (
                <span className="px-2 py-0.5 border border-zinc-300 text-zinc-500 font-mono text-[8px] uppercase tracking-wider">
                  VISITOR
                </span>
              )}
            </div>

            <div className="mt-6">
              <button
                onClick={() => setIsUploadOpen(true)}
                className="w-full flex items-center justify-between bg-zinc-950 hover:bg-zinc-800 text-white p-3 font-mono text-[11px] uppercase tracking-wide transition-all group rounded-none"
              >
                <span>REGISTER NEW WORK</span>
                <Plus size={14} className="group-hover:rotate-90 transition-transform" />
              </button>
            </div>
          </div>

        </div>
      </header>

      {/* 2. Interactive Search & Categorization Rail */}
      <section className="bg-[#EAEAEA] border-b border-black select-none py-2 px-4">
        <div className="max-w-[1550px] mx-auto flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4">
          
          {/* A. Menu System Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1">
            <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest mr-3 block">
              FILTER DIVISION:
            </span>
            {(['All', 'Form', 'Typo', 'Image'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setSelectedCategory(tab)}
                className={`px-4 py-1.5 font-mono text-[11px] uppercase transition-all duration-150 border rounded-none ${
                  selectedCategory === tab
                    ? 'bg-black text-white border-black font-extrabold'
                    : 'bg-white/80 border-zinc-300 text-zinc-700 hover:bg-white hover:text-black hover:border-zinc-400'
                }`}
              >
                {tab === 'All' ? 'ALL DESIGN' : tab.toUpperCase()}
              </button>
            ))}
          </div>

          {/* B. Integrated Minimalist Search */}
          <div className="relative flex items-center w-full md:max-w-sm">
            <div className="absolute left-3.5 text-zinc-500 pointer-events-none">
              <Search size={14} />
            </div>
            <input
              type="text"
              placeholder="SEARCH BY HASHTAG, TITLE OR CONTENT..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-zinc-300 py-2.5 pl-10 pr-4 font-mono text-[10px] text-zinc-900 outline-none placeholder-zinc-500 focus:border-black uppercase transition-colors rounded-none"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 text-[8px] font-mono text-zinc-400 hover:text-black uppercase"
                title="Clear query"
              >
                Clear
              </button>
            )}
          </div>

        </div>
      </section>

      {/* 3. Main Poster Matrix (Responsive Grid Layout) */}
      <main className="flex-1 max-w-[1600px] w-full mx-auto p-4 md:p-8">
        {filteredPosters.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
            
            {filteredPosters.map((poster) => (
              <div
                key={poster.id}
                onClick={() => {
                  setSelectedPoster(poster);
                  setIsDetailOpen(true);
                }}
                className="group relative bg-white border border-zinc-200/80 p-4 cursor-pointer transition-all duration-300 hover:border-black hover:shadow-lg flex flex-col justify-between aspect-[1/1.55]"
              >
                {/* Image Section in Poster Standard Aspect Ratio */}
                <div className="relative flex-1 bg-zinc-150 overflow-hidden aspect-[1/1.414]">
                  <PosterRenderer poster={poster} />

                  {/* Hover Interaction Overlay */}
                  <div className="absolute inset-0 bg-black/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-between font-mono text-white">
                    <div className="space-y-2">
                      <span className="text-[8px] border border-zinc-700 px-1.5 py-0.5 tracking-wider text-zinc-400 uppercase">
                        {poster.category} DIVISION
                      </span>
                      <h4 className="font-sans font-extrabold text-[#E0E0E0] text-base leading-snug uppercase tracking-tight line-clamp-2 mt-1">
                        {poster.title}
                      </h4>
                    </div>

                    <div className="space-y-3">
                      <p className="text-[10px] text-zinc-400 line-clamp-3 leading-relaxed normal-case font-sans">
                        {poster.description}
                      </p>
                      
                      <div className="flex flex-wrap gap-1.5">
                        {poster.hashtags.slice(0, 3).map((tag, idx) => (
                          <span key={idx} className="text-[8.5px] text-zinc-500 uppercase">
                            #{tag}
                          </span>
                        ))}
                        {poster.hashtags.length > 3 && (
                          <span className="text-[8px] text-zinc-600">+{poster.hashtags.length - 3}</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Visible Info Card (Minimal footer alignment) */}
                <div className="pt-4 border-t border-zinc-100 flex items-baseline justify-between select-none">
                  <div className="max-w-[70%]">
                    <h3 className="font-sans font-bold text-xs uppercase text-zinc-900 truncate tracking-wide">
                      {poster.title}
                    </h3>
                    <p className="font-mono text-[8px] text-zinc-400 uppercase mt-0.5 tracking-wider">
                      {poster.isDefault ? 'CURATED CLASSIC' : 'ARCHIVE REQUISITION'}
                    </p>
                  </div>
                  <span className="font-mono text-[9px] font-bold text-zinc-500 border border-zinc-200 px-1.5 py-0.5 text-right uppercase">
                    {poster.category}
                  </span>
                </div>
              </div>
            ))}

          </div>
        ) : (
          /* Empty Search Outcome state */
          <div className="text-center py-24 select-none max-w-md mx-auto">
            <Archive size={40} className="mx-auto text-zinc-400 mb-4 stroke-1" />
            <h3 className="font-sans font-extrabold text-[15px] uppercase tracking-wider text-zinc-800">
              ZERO FILES ARCHIVED
            </h3>
            <p className="font-mono text-[10px] text-zinc-500 leading-relaxed uppercase mt-2">
              No Swiss poster models correspond to input parameters. Alter search guidelines or register a new print artwork.
            </p>
            <div className="mt-6 flex justify-center">
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="px-4 py-2 bg-black hover:bg-zinc-800 text-white font-mono text-[10px] uppercase tracking-widest"
              >
                RESET GUIDELINES
              </button>
            </div>
          </div>
        )}
      </main>

      {/* 4. Swiss Architecture Metric footer */}
      <footer className="border-t border-black bg-white select-none py-6 px-6 font-mono text-[8.5px] text-zinc-500 leading-normal">
        <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-4 uppercase">
          
          <div>
            <p className="text-zinc-400 font-bold">REPRESENTATION</p>
            <p className="text-zinc-800 mt-1">SWISS INTERNATIONAL SYSTEM TYPEFACE</p>
            <p>SANS-SERIF METRIC GEOMETRY</p>
          </div>

          <div>
            <p className="text-zinc-400 font-bold">DATABASE METRICS</p>
            <p className="text-zinc-800 mt-1">INDEX COMPILATION: {posters.length} ACTIVE WORKS</p>
            <p>USER UPLOADS: {posters.filter(p => !p.isDefault).length} PERSISTED ITEMS</p>
          </div>

          <div>
            <p className="text-zinc-400 font-bold">ADMINISTRATIVE CODE</p>
            <p className="text-zinc-800 mt-1">CURATOR PIN: 1957 (HELVETICA RELEASE)</p>
            <p>DELETER: PROTECTED MODE</p>
          </div>

          <div className="md:text-right flex flex-col md:items-end justify-between">
            <div>
              <p className="text-zinc-400 font-bold">REQUISITION LICENSING</p>
              <p className="text-zinc-800 mt-1">PUBLIC EXHIBITION FREE USE</p>
            </div>
            <p className="text-zinc-400 mt-2">SYS_UPDATE: 2026_06_12</p>
          </div>

        </div>
      </footer>

      {/* ————————————————— 5. Auxiliary Interaction Dialogs ————————————————— */}
      
      {/* Upload Dialogue */}
      <PosterUploadDialog
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        onUploadSuccess={handleRegisterPoster}
      />

      {/* Detail Showcase Lightbox */}
      {selectedPoster && (
        <PosterDetailModal
          isOpen={isDetailOpen}
          poster={selectedPoster}
          onClose={() => {
            setIsDetailOpen(false);
            setSelectedPoster(null);
          }}
          onDeleteClick={handleDeleteRequest}
          isAdmin={isAdmin}
          toggleAdmin={() => {
            if (isAdmin) {
              handleRevokeAdmin();
            } else {
              setIsPinOpen(true);
            }
          }}
        />
      )}

      {/* Admin overriding Security pin entry */}
      <AdminPinDialog
        isOpen={isPinOpen}
        onClose={() => {
          setIsPinOpen(false);
          setPendingDeleteId(null);
        }}
        onSuccess={handlePinSuccess}
      />

    </div>
  );
}
