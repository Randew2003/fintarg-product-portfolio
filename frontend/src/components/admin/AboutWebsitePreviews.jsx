/**
 * Copyright (c) 2026 Mobixa Portfolio authors and/or Raxwo (Pvt) Ltd (rights holder to be confirmed). All rights reserved.
 * Proprietary and confidential. See the LICENSE file in the project root.
 */
import { useEffect, useRef, useState } from 'react';
import { ABOUT_PREVIEW_GROUPS, findAboutPreview } from '@/components/mobixa/aboutPreviewSlots';
import { usePortfolio } from '@/components/mobixa/adminTools';
import { Badge, Card, Icon, Spinner } from './ui';
import { useToast } from './Toast';

const MAX_BYTES = 2 * 1024 * 1024;
const TYPES = ['image/jpeg', 'image/png', 'image/webp'];

function PreviewSlot({ group, slot, items, reload }) {
  const item = findAboutPreview(items, slot);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [brokenSource, setBrokenSource] = useState('');
  const input = useRef(null);
  const toast = useToast();

  useEffect(() => {
    if (!file) { setPreview(''); return; }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const current = item?.imageUrl ?? `/portfolio/raxwo/${slot.filename}`;
  const source = preview || (current !== brokenSource ? current : '');
  const pick = (event) => {
    const next = event.target.files?.[0] ?? null;
    setError('');
    setFile(null);
    if (!next) return;
    if (!TYPES.includes(next.type) || next.size > MAX_BYTES || next.size === 0) {
      setError('Choose a non-empty JPG, PNG or WebP image up to 2 MB.');
      event.target.value = '';
      return;
    }
    setFile(next);
  };

  async function save(event) {
    event.preventDefault();
    if (!file || busy) return;
    setBusy(true);
    setError('');
    try {
      const body = new FormData();
      body.set('kind', 'screen');
      body.set('title', slot.title);
      body.set('device', slot.device);
      body.set('file', file);
      const res = await fetch('/api/admin/portfolio', { method: 'POST', credentials: 'same-origin', body });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(res.status === 401 ? 'Your session expired. Sign in again.' : data.error || 'Upload failed. Please try again.');
      setFile(null);
      if (input.current) input.current.value = '';
      reload();
      toast('success', 'Preview saved. It is now live on the website.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed.');
      toast('error', 'Could not save the preview.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={save} className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-slate-50/60">
      <div className="relative flex aspect-video items-center justify-center overflow-hidden border-b border-slate-200 bg-slate-100">
        {source ? (
          <img key={source} src={source} alt={`${group.name} — ${slot.label}`} className="h-full w-full object-contain" onError={() => { if (!preview) setBrokenSource(current); }} />
        ) : (
          <div className="flex flex-col items-center gap-2 text-xs text-copy-secondary"><Icon name="image" size={26} className="text-slate-400" /> No preview uploaded</div>
        )}
      </div>
      <div className="flex flex-col gap-3 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-sm font-semibold text-copy-heading">{slot.label}</h4>
          <Badge tone={item ? 'green' : 'slate'}>{item ? 'Uploaded' : 'No CMS image'}</Badge>
        </div>
        <label className="flex min-w-0 cursor-pointer items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-center text-xs font-semibold text-copy-body hover:bg-slate-100 focus-within:ring-2 focus-within:ring-brand-600/30">
          <Icon name="upload" size={16} />
          <span className="truncate">{file ? file.name : item ? 'Choose replacement' : 'Choose screenshot'}</span>
          <input ref={input} type="file" accept="image/jpeg,image/png,image/webp" aria-label={`Choose ${group.name} ${slot.label}`} disabled={busy} onChange={pick} className="sr-only" />
        </label>
        {error && <p role="alert" className="text-xs font-medium text-red-600">{error}</p>}
        <button disabled={!file || busy} type="submit" className="btn-admin justify-center text-xs">
          {busy ? <><Spinner /> Saving…</> : item ? 'Replace preview' : 'Publish preview'}
        </button>
      </div>
    </form>
  );
}

export function AboutWebsitePreviews() {
  const { items, reload } = usePortfolio();
  return (
    <div className="mt-6 space-y-5">
      <div>
        <h3 className="text-lg font-semibold text-copy-heading">Website previews</h3>
        <p className="mt-1 text-sm text-copy-secondary">Manage the six About card images independently. JPG, PNG or WebP, up to 2 MB each. Changes are published only when you save the selected image.</p>
      </div>
      {ABOUT_PREVIEW_GROUPS.map((group) => (
        <Card key={group.key} title={group.name} subtitle="One main preview and two secondary previews">
          <div className="grid gap-3 sm:grid-cols-2 2xl:grid-cols-3">
            {group.slots.map((slot) => <PreviewSlot key={slot.title} group={group} slot={slot} items={items} reload={reload} />)}
          </div>
        </Card>
      ))}
    </div>
  );
}
