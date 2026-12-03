import { useMemo, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { GLITCHES, type GlitchCategory } from '../data/glitches';

type Props = {
  selectedId: string;
  demoActive: boolean;
  onSelect: (id: string) => void;
  onToggleDemo: () => void;
  onClose: () => void;
};

type Filter = 'ALL' | GlitchCategory;
const FILTERS: Filter[] = ['ALL', '3D / ENGINE', 'VIDEO SIGNAL', 'DISPLAY'];

export function GlitchArchive({ selectedId, demoActive, onSelect, onToggleDemo, onClose }: Props) {
  const [filter, setFilter] = useState<Filter>('ALL');
  const visibleGlitches = useMemo(
    () => GLITCHES.filter((item) => filter === 'ALL' || item.category === filter),
    [filter],
  );
  const selected = GLITCHES.find((item) => item.id === selectedId) ?? GLITCHES[0];

  const handleListKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
    if (!(event.target as HTMLElement).closest('[data-glitch-item]')) return;
    event.preventDefault();
    const current = visibleGlitches.findIndex((item) => item.id === selected.id);
    const next = event.key === 'Home' ? 0 : event.key === 'End'
      ? visibleGlitches.length - 1
      : (current + (event.key === 'ArrowDown' ? 1 : -1) + visibleGlitches.length) % visibleGlitches.length;
    const item = visibleGlitches[next];
    if (item) {
      onSelect(item.id);
      window.requestAnimationFrame(() => {
        document.querySelector<HTMLButtonElement>(`[data-glitch-item="${item.id}"]`)?.focus();
      });
    }
  };

  return (
    <section className="glitch-archive" aria-label="Glitch archive" onClick={(event) => event.stopPropagation()} onKeyDown={handleListKeyDown}>
      <header className="glitch-archive__header">
        <div>
          <p className="glitch-archive__eyebrow">DATABASE // GRAPHICS FAILURE INDEX</p>
          <h2 className="glitch-archive__title">GLITCH ARCHIVE <span>[24]</span></h2>
          <p className="glitch-archive__notice">SIMULATED VISUALS ONLY — NO HARDWARE OR DISPLAY DAMAGE</p>
        </div>
        <button className="glitch-control glitch-control--back" type="button" onClick={onClose}>[ ESC ] MENU</button>
      </header>

      <div className={`glitch-feature${demoActive ? ' is-running' : ' is-paused'}`}>
        <div className={`glitch-visual fx-${selected.id}`} aria-label={`Simulace efektu ${selected.title}`} role="img">
          <div className="glitch-visual__grid" />
          <div className="glitch-visual__surface" />
          <div className="glitch-visual__object">
            <span className="glitch-visual__head" />
            <span className="glitch-visual__torso" />
            <span className="glitch-visual__arm glitch-visual__arm--left" />
            <span className="glitch-visual__arm glitch-visual__arm--right" />
            <span className="glitch-visual__leg glitch-visual__leg--left" />
            <span className="glitch-visual__leg glitch-visual__leg--right" />
          </div>
          <div className="glitch-visual__ghost" />
          <div className="glitch-visual__artifacts" />
          <div className="glitch-visual__noise" />
          <div className="glitch-visual__readout"><span>FRAME 0x{selected.code}</span><span>{demoActive ? 'SIGNAL LIVE' : 'SIGNAL HOLD'}</span></div>
          <div className="glitch-visual__target">VHS / 3D TEST OBJECT</div>
        </div>

        <div className="glitch-feature__info">
          <div className="glitch-feature__meta"><span>NO. {selected.code}</span><span>{selected.category}</span></div>
          <h3>{selected.title}</h3>
          <p>{selected.summary}</p>
          <p className="glitch-feature__cause"><strong>LIKELY SOURCE:</strong> {selected.cause}</p>
          <div className="glitch-feature__signature">DIAGNOSTIC // {selected.signature}</div>
          <button className="glitch-control glitch-control--run" type="button" onClick={onToggleDemo}>
            {demoActive ? '[ PAUSE DEMO ]' : '[ RUN DEMO ]'}
          </button>
        </div>
      </div>

      <div className="glitch-library__bar"><span>FAILURE CATALOG</span><span>{visibleGlitches.length.toString().padStart(2, '0')} / 24</span></div>
      <nav className="glitch-filters" aria-label="Filtrovat glitch efekty">
        {FILTERS.map((item) => (
          <button key={item} type="button" className={`glitch-filter${filter === item ? ' is-active' : ''}`}
            aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>
        ))}
      </nav>
      <div className="glitch-library" role="group" aria-label="Seznam glitch efektů">
        {visibleGlitches.map((item) => (
          <button key={item.id} type="button" data-glitch-item={item.id}
            className={`glitch-entry${selected.id === item.id ? ' is-selected' : ''}`}
            aria-pressed={selected.id === item.id} onClick={() => onSelect(item.id)}>
            <span className="glitch-entry__code">{item.code}</span>
            <span className="glitch-entry__text"><strong>{item.title}</strong><small>{item.signature}</small></span>
            <span className="glitch-entry__marker" aria-hidden="true">›</span>
          </button>
        ))}
      </div>
      <p className="glitch-archive__footer">↑ / ↓ SELECT // ENTER = OPEN // GLITCH 01-24 = DIRECT ACCESS</p>
    </section>
  );
}
