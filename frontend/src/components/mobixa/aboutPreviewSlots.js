/**
 * Copyright (c) 2026 Mobixa Portfolio authors and/or Raxwo (Pvt) Ltd (rights holder to be confirmed). All rights reserved.
 * Proprietary and confidential. See the LICENSE file in the project root.
 */

// Dedicated cover keys avoid changing screenshots used elsewhere. Legacy main previews remain valid fallbacks.
const slot = (title, device, label, filename, legacy = []) => ({ title, device, label, filename, legacy });
export const ABOUT_PREVIEW_GROUPS = [
  {
    key: 'fintarg',
    name: 'Fintarg — Official Application',
    cover: slot('fintarg-about-cover', 'pc', 'Cover image', 'fintarg-app-1.png', [['fintarg-sign-in', 'pc']]),
  },
  {
    key: 'raxwo',
    name: 'Raxwo (Pvt) Ltd',
    cover: slot('raxwo-about-cover', 'pc', 'Cover image', 'raxwo-1.png', [['raxwo-about-home', 'pc']]),
  },
];

export function aboutPreviewGroup(website) {
  const name = (website?.name ?? '').trim().toLowerCase();
  let hostname = '';
  try { hostname = new URL(website?.url).hostname.toLowerCase().replace(/^www\./, ''); } catch { /* optional link */ }
  if (hostname === 'fintarg-official.vercel.app' || name === 'fintarg — official application') return ABOUT_PREVIEW_GROUPS[0];
  if (['raxwo.lk', 'raxwo.net'].includes(hostname) || name === 'raxwo (pvt) ltd') return ABOUT_PREVIEW_GROUPS[1];
  return undefined;
}

export function findAboutPreview(items, slot) {
  const candidates = [[slot.title, slot.device], ...slot.legacy];
  for (const [title, device] of candidates) {
    const item = items.find((i) => i.kind === 'screen' && i.title === title && i.device === device && i.imageUrl);
    if (item) return item;
  }
  return undefined;
}

export function aboutCoverSources(website, items, fallbackImages = []) {
  const group = aboutPreviewGroup(website);
  if (!group) {
    const filename = (website.images ?? fallbackImages)[0];
    return filename ? [`/portfolio/raxwo/${filename}`] : [];
  }
  const { cover } = group;
  // If a dedicated upload fails to load, try the previous main screenshot before static assets.
  const candidates = [[cover.title, cover.device], ...cover.legacy];
  return [...new Set([
    ...candidates.map(([title, device]) => findAboutPreview(items, { title, device, legacy: [] })?.imageUrl),
    `/portfolio/raxwo/${website.images?.[0] ?? cover.filename}`,
  ].filter(Boolean))];
}
