import { useRef, useState } from 'react';
import type { MediaItem } from '../modc/slideTypes';

export default function CaseStudyMedia({ media, autoplay = false }: { media: MediaItem; autoplay?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const show = () => { setOpen(true); dialog.current?.showModal(); };
  return <div className="case-study-media">
    {media.type === 'image' ? <button type="button" className="case-study-image-button" onClick={show} aria-label={`Expand ${media.alt}`}><img src={media.src} alt={media.alt} loading="lazy" /></button> : <video src={media.src} aria-label={media.alt} controls muted playsInline autoPlay={autoplay} loop={autoplay} preload="metadata" />}
    <button type="button" className="case-study-expand" onClick={show} aria-label={`Expand ${media.alt}`}>⛶</button>
    <dialog ref={dialog} className="case-study-dialog" onClose={() => setOpen(false)}><button type="button" className="case-study-close" onClick={() => dialog.current?.close()} aria-label="Close">×</button>{open && (media.type === 'image' ? <img src={media.src} alt={media.alt} /> : <video src={media.src} aria-label={media.alt} controls autoPlay playsInline />)}</dialog>
  </div>;
}
