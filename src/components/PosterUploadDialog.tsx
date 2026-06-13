/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { X, Upload, FileImage, ClipboardCheck } from 'lucide-react';
import { Poster, PosterCategory } from '../types';

interface PosterUploadDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onUploadSuccess: (newPoster: Poster) => void;
}

export const PosterUploadDialog: React.FC<PosterUploadDialogProps> = ({ isOpen, onClose, onUploadSuccess }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<PosterCategory>('Form');
  const [hashtagsStr, setHashtagsStr] = useState('');
  const [format, setFormat] = useState<'A2' | 'A3' | 'A4'>('A2');
  
  const [file, setFile] = useState<File | null>(null);
  const [base64Data, setBase64Data] = useState<string>('');
  const [fileDetails, setFileDetails] = useState<{ name: string; size: string } | null>(null);
  
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processSelectedFile(e.target.files[0]);
    }
  };

  const processSelectedFile = (selectedFile: File) => {
    setError('');
    // Accept standard image files
    if (!selectedFile.type.startsWith('image/')) {
      setError('UNSUPPORTED TYPE. UPLOAD GRAPHIC IMAGES ONLY.');
      return;
    }

    // Capture file details
    const sizeInMB = (selectedFile.size / (1024 * 1024)).toFixed(2);
    setFileDetails({
      name: selectedFile.name,
      size: `${sizeInMB} MB`
    });
    setFile(selectedFile);
    setIsProcessing(true);

    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        setBase64Data(e.target.result as string);
        setIsProcessing(false);
      }
    };
    reader.onerror = () => {
      setError('ERROR PROCESSING IMAGE DATA.');
      setIsProcessing(false);
    };
    reader.readAsDataURL(selectedFile);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processSelectedFile(e.dataTransfer.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('TITLE IS REQUIRED.');
      return;
    }
    if (!base64Data) {
      setError('POSTER GRAPHIC FILE IS REQUIRED.');
      return;
    }

    setIsProcessing(true);

    // Format dimensions
    let dimensionsStr = 'A2 (420 × 594 mm)';
    if (format === 'A3') dimensionsStr = 'A3 (297 × 420 mm)';
    else if (format === 'A4') dimensionsStr = 'A4 (210 × 297 mm)';

    // Parse hashtags (split on commas, dots, spaces, trim, remove empty)
    const processedHashtags = hashtagsStr
      .split(/[,# ]+/)
      .map(tag => tag.trim().toLowerCase())
      .filter(tag => tag.length > 0);

    const newPoster: Poster = {
      id: `poster-${Date.now()}`,
      title: title.trim().toUpperCase(),
      description: description.trim() || 'A minimalist typographic expression of architectural and graphic alignments.',
      category,
      hashtags: processedHashtags.length > 0 ? processedHashtags : ['uploaded', category.toLowerCase()],
      imageType: 'blob',
      blobData: base64Data,
      fileSize: fileDetails?.size || 'Unknown size',
      dimensions: dimensionsStr,
      createdAt: Date.now()
    };

    onUploadSuccess(newPoster);
    
    // Reset form
    setTitle('');
    setDescription('');
    setCategory('Form');
    setHashtagsStr('');
    setFormat('A2');
    setFile(null);
    setBase64Data('');
    setFileDetails(null);
    setError('');
    setIsProcessing(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs overflow-y-auto">
      <div className="w-full max-w-2xl bg-[#1C1C1C] border border-zinc-800 text-white font-sans p-8 rounded-none relative my-8">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-zinc-500 hover:text-white transition-colors"
          aria-label="Close upload window"
        >
          <X size={20} />
        </button>

        {/* Title Indicator */}
        <div className="mb-6 pb-4 border-b border-zinc-800">
          <p className="font-mono text-[9px] text-zinc-500 tracking-wider">ARCHIVE REGISTRATION</p>
          <h2 className="text-xl font-bold tracking-tight uppercase mt-0.5">REGISTER GRAPHIC WORK</h2>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Column A: File upload interaction */}
          <div className="flex flex-col gap-4">
            <span className="block font-mono text-[9px] uppercase tracking-wider text-zinc-500">
              POSTER PLATFORM PREPARATION
            </span>

            {/* Drop Zone */}
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`flex-1 min-h-[220px] border-2 border-dashed flex flex-col items-center justify-center p-4 cursor-pointer transition-all duration-300 relative ${
                isDragging
                  ? 'border-white bg-zinc-900 text-white'
                  : 'border-zinc-800 bg-zinc-900/40 text-zinc-500 hover:border-zinc-400 hover:text-zinc-300'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
                id="file-input-uploader"
              />

              {base64Data ? (
                <div className="w-full h-full flex flex-col items-center justify-center text-center gap-3">
                  <div className="w-20 h-28 border border-zinc-700 bg-black overflow-hidden flex items-center justify-center relative shadow-md">
                    <img
                      src={base64Data}
                      alt="Thumbnail preview"
                      className="w-full h-full object-cover opacity-80"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/10 border-2 border-white/20"></div>
                  </div>
                  <div className="space-y-1 font-mono text-[10px]">
                    <p className="text-white font-bold truncate max-w-[200px]" title={fileDetails?.name}>
                      {fileDetails?.name}
                    </p>
                    <p className="text-zinc-500 uppercase">{fileDetails?.size}</p>
                  </div>
                  <span className="font-mono text-[8.5px] uppercase bg-white/10 px-2 py-0.5 text-zinc-300 tracking-wider">
                    CLICK TO ALTER
                  </span>
                </div>
              ) : (
                <div className="text-center flex flex-col items-center p-4">
                  <Upload size={32} className="mb-4 text-zinc-400 stroke-[1.5]" />
                  <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-200 mb-1">
                    DRAG DESIGN HERE
                  </p>
                  <p className="font-mono text-[9px] text-zinc-500 max-w-[200px] leading-relaxed uppercase">
                    or click to search system files
                  </p>
                  <div className="mt-4 border-t border-zinc-800/80 pt-3 w-full">
                    <span className="font-mono text-[8px] text-zinc-600 block uppercase">
                      LIMIT: A4 – A2 HIGH PERFORMANCE
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Print Standard / Size selector */}
            <div>
              <label className="block font-mono text-[9px] uppercase tracking-wider text-zinc-500 mb-2">
                PRINT PROPORTION SCALING
              </label>
              <div className="grid grid-cols-3 gap-2 font-mono text-[10px]">
                {(['A2', 'A3', 'A4'] as const).map((fmt) => (
                  <button
                    key={fmt}
                    type="button"
                    onClick={() => setFormat(fmt)}
                    className={`py-2 text-center transition-colors border ${
                      format === fmt
                        ? 'bg-white border-white text-black font-extrabold'
                        : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-white'
                    }`}
                  >
                    <span>{fmt}</span>
                    <span className="block text-[8px] opacity-60 mt-0.5">
                      {fmt === 'A2' && '420×594 mm'}
                      {fmt === 'A3' && '297×420 mm'}
                      {fmt === 'A4' && '210×297 mm'}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Column B: Metadata configuration */}
          <div className="flex flex-col justify-between gap-6">
            <span className="block font-mono text-[9px] uppercase tracking-wider text-zinc-500">
              CATALOG DESCRIPTION DATA
            </span>

            <div className="space-y-4 flex-1">
              {/* Title input */}
              <div>
                <label htmlFor="input-poster-title" className="block font-mono text-[9px] uppercase tracking-wider text-zinc-500 mb-1.5">
                  POSTER TITLE *
                </label>
                <input
                  id="input-poster-title"
                  type="text"
                  required
                  placeholder="e.g. SONDERDRUCK 1982"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 p-2.5 font-mono text-[11px] text-white outline-none focus:border-white uppercase placeholder-zinc-700 transition-colors"
                />
              </div>

              {/* Categorization tab selection */}
              <div>
                <label className="block font-mono text-[9px] uppercase tracking-wider text-zinc-500 mb-1.5">
                  SYSTEM CATEGORIZATION *
                </label>
                <div className="grid grid-cols-3 gap-2 font-mono text-[10px]">
                  {(['Form', 'Typo', 'Image'] as const).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
                      className={`py-2 text-center border transition-colors ${
                        category === cat
                          ? 'bg-zinc-200 border-zinc-200 text-black font-extrabold'
                          : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-white'
                      }`}
                    >
                      {cat.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              {/* Description field */}
              <div>
                <label htmlFor="input-poster-desc" className="block font-mono text-[9px] uppercase tracking-wider text-zinc-500 mb-1.5">
                  MINIMAL DESCRIPTION
                </label>
                <textarea
                  id="input-poster-desc"
                  rows={2}
                  maxLength={180}
                  placeholder="Short, factual description about grid layout, colors, or structural patterns."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 p-2.5 font-mono text-[10px] text-white outline-none focus:border-white placeholder-zinc-700 transition-colors resize-none"
                />
              </div>

              {/* Hashtags input */}
              <div>
                <label htmlFor="input-poster-tags" className="block font-mono text-[9px] uppercase tracking-wider text-zinc-500 mb-1.5">
                  INDEX INTERSECT TAGS
                </label>
                <input
                  id="input-poster-tags"
                  type="text"
                  placeholder="e.g. brutalist, grid, landscape, bold"
                  value={hashtagsStr}
                  onChange={(e) => setHashtagsStr(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 p-2.5 font-mono text-[10px] text-white outline-none focus:border-white placeholder-zinc-700 transition-colors"
                />
                <span className="font-mono text-[8px] text-zinc-600 mt-1 block uppercase">
                  separate with space or commas
                </span>
              </div>
            </div>

            {/* Message center */}
            {error && (
              <p className="font-mono text-[9.5px] uppercase bg-red-950/20 text-red-400 p-2 border border-red-900/50">
                ✖ ERROR: {error}
              </p>
            )}

            {/* Execute Form / Button */}
            <button
              type="submit"
              disabled={isProcessing}
              className={`w-full font-mono text-[12px] font-bold uppercase tracking-widest py-3.5 transition-all flex items-center justify-center gap-2 ${
                isProcessing
                  ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
                  : 'bg-white text-black hover:bg-zinc-200 active:bg-zinc-300'
              }`}
            >
              {isProcessing ? 'REGISTERING WORK...' : 'COMMIT TO ARCHIVE'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
