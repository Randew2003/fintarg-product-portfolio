/**
 * Copyright (c) 2026 Mobixa Portfolio authors and/or Raxwo (Pvt) Ltd (rights holder to be confirmed). All rights reserved.
 * Proprietary and confidential. See the LICENSE file in the project root.
 */

// Stable CMS identities; only the public About cards use the Raxwo and additional preview keys.
const slot = (title, device, label, filename, legacy = []) => ({ title, device, label, filename, legacy });
export const ABOUT_PREVIEW_GROUPS = [
  {
    key: 'fintarg',
    name: 'Fintarg — Official Application',
    slots: [
      slot('fintarg-sign-in', 'pc', 'Main preview · Sign in', 'fintarg-app-1.png'),
      slot('fintarg-create-account', 'pc', 'Secondary preview · Create account', 'fintarg-app-2.png'),
      slot('fintarg-about-extra', 'pc', 'Secondary preview · Additional screen', 'fintarg-app-3.png', [
        ['fintarg-create-account', 'tab'],
      ]),
    ],
  },
  {
    key: 'raxwo',
    name: 'Raxwo (Pvt) Ltd',
    slots: [
      slot('raxwo-about-home', 'pc', 'Main preview · Home', 'raxwo-1.png'),
      slot('raxwo-about-services', 'pc', 'Secondary preview · Services', 'raxwo-2.png'),
      slot('raxwo-about-products', 'pc', 'Secondary preview · Products', 'raxwo-3.png'),
    ],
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

export function aboutPreviewSources(website, items, fallbackImages = []) {
  const group = aboutPreviewGroup(website);
  if (!group) return (website.images ?? fallbackImages).map((filename) => [`/portfolio/raxwo/${filename}`]);
  return group.slots.map((slot, index) => [
    findAboutPreview(items, slot)?.imageUrl,
    `/portfolio/raxwo/${website.images?.[index] ?? slot.filename}`,
  ].filter(Boolean));
}
