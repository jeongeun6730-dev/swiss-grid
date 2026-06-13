/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type PosterCategory = 'Form' | 'Typo' | 'Image';

export interface Poster {
  id: string;
  title: string;
  description: string;
  category: PosterCategory;
  hashtags: string[];
  imageType: 'svg' | 'blob';
  svgTemplateId?: string; // If it's a pre-rendered dynamic custom SVG template
  blobData?: string;      // Base64-encoded file data or Object URL
  fileSize?: string;      // Human-readable size (e.g. "8.4 MB")
  dimensions?: string;    // Poster layout format (e.g., "A2 (420 x 594mm)")
  createdAt: number;
  isDefault?: boolean;
}

export interface PermissionState {
  isAdmin: boolean;
  pinEntered: string;
}
