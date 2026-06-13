/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { X } from 'lucide-react';

interface AdminPinDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const AdminPinDialog: React.FC<AdminPinDialogProps> = ({ isOpen, onClose, onSuccess }) => {
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // The Helvetica pin: 1957
    if (pin === '1957') {
      onSuccess();
      setPin('');
      setError('');
      onClose();
    } else {
      setError('INVALID OVERRIDE CODE');
      setPin('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div className="w-full max-w-sm bg-[#121212] border border-zinc-800 text-white font-sans p-6 rounded-none relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-zinc-500 hover:text-white transition-colors"
          aria-label="Close dialog"
        >
          <X size={16} />
        </button>

        <div className="mb-6">
          <p className="font-mono text-[9px] text-zinc-500 tracking-wider">ADMINISTRATIVE ACCESS</p>
          <h3 className="text-lg font-bold tracking-tight uppercase mt-1">PERMISSION OVERRIDE</h3>
          <p className="text-zinc-400 font-mono text-[10px] mt-2 leading-relaxed">
            Deleting posters from this museum-grade archive requires authentication. Enter the release year of the Helvetica typeface.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="pin-input" className="block font-mono text-[9px] uppercase tracking-wider text-zinc-500 mb-1.5">
              4-DIGIT YEAR CODE
            </label>
            <input
              id="pin-input"
              type="password"
              maxLength={4}
              value={pin}
              placeholder="••••"
              onChange={(e) => {
                setError('');
                setPin(e.target.value.replace(/[^0-9]/g, ''));
              }}
              className="w-full bg-zinc-900 border border-zinc-800 p-2.5 font-mono text-center text-lg tracking-[0.5em] text-white outline-none focus:border-white transition-colors"
              autoFocus
            />
          </div>

          {error && (
            <p className="font-mono text-[9px] text-zinc-400 uppercase tracking-wide text-center bg-zinc-900/50 py-1.5 border border-zinc-800/60">
              ✖ {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full bg-white hover:bg-zinc-200 text-black font-mono text-[11px] font-bold uppercase tracking-widest py-3 transition-colors active:bg-zinc-300"
          >
            AUTHORIZE DELETION
          </button>
          
          <div className="text-center">
            <span className="font-mono text-[8px] text-zinc-600 uppercase">HINT: HOMAGE TO MIEDINGER (1957)</span>
          </div>
        </form>
      </div>
    </div>
  );
};
