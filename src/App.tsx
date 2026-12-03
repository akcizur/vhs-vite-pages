import { useCallback, useEffect, useRef, useState } from 'react';
import type { FormEvent, KeyboardEvent, CSSProperties } from 'react';
import { GlitchArchive } from './components/GlitchArchive';
import { resolveGlitch } from './data/glitches';
import {
  ChevronRight,
  Clock,
  CornerDownLeft,
  Globe,
  SettingsCog,
  Terminal,
  Tv,
  Video,
} from 'pixelarticons/react';

type Phosphor = 'GREEN' | 'AMBER' | 'WHITE';
type PhosphorConfig = {
  primary: string;
  dim: string;
  bright: string;
  glow: string;
  label: string;
};
type ShellStyle = CSSProperties & {
  '--phosphor': string;
  '--phosphor-dim': string;
  '--phosphor-bright': string;
  '--phosphor-glow': string;
};

const MENU_ITEMS = [
  'SET UP VCR',
  'SET UP FEATURE',
  'SET CLOCK',
  'SET UP CHANNEL',
  'IDIOMA/LANGUE:ENGLISH',
  'GLITCH ARCHIVE',
] as const;

const MENU_ICONS = [Video, SettingsCog, Clock, Tv, Globe, Terminal] as const;

const PHOSPHORS: Record<Phosphor, PhosphorConfig> = {
  GREEN: {
    primary: '#00FF41',
    dim: '#008F2B',
    bright: '#B6FFB6',
    glow: '0 0 8px #00FF41, 0 0 22px rgba(0,255,65,0.45)',
    label: 'ZELENÝ',
  },
  AMBER: {
    primary: '#FFB000',
    dim: '#8A5A00',
    bright: '#FFE9A8',
    glow: '0 0 8px #FFB000, 0 0 22px rgba(255,157,0,0.45)',
    label: 'ORANŽOVÝ',
  },
  WHITE: {
    primary: '#E8FFE8',
    dim: '#8AA88A',
    bright: '#FFFFFF',
    glow: '0 0 8px #E8FFE8, 0 0 22px rgba(232,255,232,0.4)',
    label: 'BÍLÝ',
  },
};

const PHOSPHOR_KEYS = Object.keys(PHOSPHORS) as Phosphor[];
const STORAGE_KEY = 'vhs-menu-phosphor-v1';
const INITIAL_LOG = [
  'LOADING VCR.SYS... OK',
  'MEMORY CHECK: 640K OK',
  'Napis HELP pro seznam prikazu.',
];

function normalizeCommand(value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase()
    .trim()
    .replace(/\s+/g, ' ');
}

function readStoredPhosphor(): Phosphor {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored && PHOSPHOR_KEYS.includes(stored as Phosphor)) {
      return stored as Phosphor;
    }
  } catch {
    // The app remains usable for the current session when storage is blocked.
  }
  return 'GREEN';
}

export default function App() {
  const [phosphor, setPhosphor] = useState<Phosphor>(readStoredPhosphor);
  const [storageError, setStorageError] = useState(false);
  const [menuIndex, setMenuIndex] = useState(0);
  const [executing, setExecuting] = useState(false);
  const [glitchTop, setGlitchTop] = useState(32);
  const [glitchOn, setGlitchOn] = useState(false);
  const [logLines, setLogLines] = useState<string[]>([]);
  const [isTyping, setIsTyping] = useState(true);
  const [showMenu, setShowMenu] = useState(true);
  const [showGlitchArchive, setShowGlitchArchive] = useState(false);
  const [activeGlitchId, setActiveGlitchId] = useState('missing-textures');
  const [demoActive, setDemoActive] = useState(true);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const draftRef = useRef('');
  const inputRef = useRef<HTMLInputElement | null>(null);
  const menuButtonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const logRef = useRef<HTMLDivElement | null>(null);
  const typingQueueRef = useRef<string[]>(INITIAL_LOG);
  const currentTypingLineRef = useRef('');
  const currentTypingIndexRef = useRef(0);
  const typingTimerRef = useRef<number | null>(null);
  const executeTimer = useRef<number | null>(null);
  const glitchTimer = useRef<number | null>(null);

  const ph = PHOSPHORS[phosphor];

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, phosphor);
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }, [phosphor]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setGlitchTop(8 + Math.floor(Math.random() * 76));
      setGlitchOn(true);
      if (glitchTimer.current !== null) window.clearTimeout(glitchTimer.current);
      glitchTimer.current = window.setTimeout(() => setGlitchOn(false), 170);
    }, 2600);

    return () => {
      window.clearInterval(interval);
      if (glitchTimer.current !== null) window.clearTimeout(glitchTimer.current);
    };
  }, []);

  useEffect(() => {
    const element = logRef.current;
    if (element) element.scrollTop = element.scrollHeight;
  }, [logLines]);

  useEffect(() => {
    if (!isTyping) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const queued = [...typingQueueRef.current];
      typingQueueRef.current = [];
      currentTypingLineRef.current = '';
      currentTypingIndexRef.current = 0;
      if (queued.length > 0) {
        setLogLines((previous) => [...previous, ...queued].slice(-120));
      }
      setIsTyping(false);
      return;
    }

    typingTimerRef.current = window.setInterval(() => {
      if (!currentTypingLineRef.current) {
        const nextLine = typingQueueRef.current.shift();
        if (nextLine === undefined) {
          setIsTyping(false);
          return;
        }

        currentTypingLineRef.current = nextLine;
        currentTypingIndexRef.current = 0;
        setLogLines((previous) => [...previous, ''].slice(-120));
      }

      const line = currentTypingLineRef.current;
      if (currentTypingIndexRef.current < line.length) {
        currentTypingIndexRef.current += 1;
        const visibleText = line.slice(0, currentTypingIndexRef.current);
        setLogLines((previous) => {
          const next = [...previous];
          if (next.length > 0) next[next.length - 1] = visibleText;
          return next.slice(-120);
        });
      } else {
        currentTypingLineRef.current = '';
        currentTypingIndexRef.current = 0;
        if (typingQueueRef.current.length === 0) setIsTyping(false);
      }
    }, 22);

    return () => {
      if (typingTimerRef.current !== null) {
        window.clearInterval(typingTimerRef.current);
        typingTimerRef.current = null;
      }
    };
  }, [isTyping]);

  useEffect(() => () => {
    if (executeTimer.current !== null) window.clearTimeout(executeTimer.current);
    if (typingTimerRef.current !== null) window.clearInterval(typingTimerRef.current);
  }, []);

  const appendLog = useCallback((lines: string[]) => {
    if (lines.length === 0) return;
    typingQueueRef.current.push(...lines);
    setIsTyping(true);
  }, []);

  const selectPhosphor = useCallback((next: Phosphor) => {
    setPhosphor(next);
  }, []);

  const triggerExecute = useCallback((index: number) => {
    setMenuIndex(index);
    setExecuting(true);
    if (executeTimer.current !== null) window.clearTimeout(executeTimer.current);
    executeTimer.current = window.setTimeout(() => setExecuting(false), 1400);
  }, []);

  const runMenuItem = useCallback((index: number) => {
    if (index === 5) {
      setMenuIndex(index);
      setExecuting(false);
      setShowMenu(false);
      setShowGlitchArchive(true);
      setDemoActive(true);
      appendLog(['> GLITCH ARCHIVE', 'DATABASE READY // 24 VISUAL FAILURE SIMULATIONS']);
      return;
    }
    triggerExecute(index);
    appendLog([`> ${MENU_ITEMS[index]}`, `EXECUTING: ${MENU_ITEMS[index]}... OK`]);
  }, [appendLog, triggerExecute]);

  const executeCommand = useCallback(() => {
    const raw = input.trim();
    if (!raw) return;

    const command = normalizeCommand(raw);
    const echo = `> ${raw}`;
    setHistory((previous) => [...previous, raw].slice(-80));
    setHistoryIndex(-1);
    draftRef.current = '';
    setInput('');

    if (['CLEAR', 'CLS', 'CISTIT', 'CLEAR SCREEN'].includes(command)) {
      typingQueueRef.current = [];
      currentTypingLineRef.current = '';
      currentTypingIndexRef.current = 0;
      setIsTyping(false);
      setLogLines([]);
      setShowGlitchArchive(false);
      setShowMenu(true);
      return;
    }

    if (['HELP', '?', 'POMOC'].includes(command)) {
      appendLog([
        echo,
        'HELP - SEZNAM PRIKAZU:',
        'MENU / 1-5 / VCR / FEATURE / CLOCK / CHANNEL',
        'SET COLOR GREEN / ORANGE / NEUTRAL',
        'GLITCHES / GLITCH 01-24 / RUN DEMO / STOP DEMO',
        'CLEAR / PLAY / STOP / EJECT / EXIT',
      ]);
      return;
    }

    if (command === 'MENU') {
      setShowGlitchArchive(false);
      setShowMenu(true);
      appendLog([echo, 'MENU... OK']);
      return;
    }

    if (['GLITCHES', 'ARCHIVE', 'GLITCH', 'GLITCH ARCHIVE'].includes(command)) {
      setShowMenu(false);
      setShowGlitchArchive(true);
      setDemoActive(true);
      appendLog([echo, 'GLITCH ARCHIVE... READY // 24 EFFECTS']);
      return;
    }

    if (command.startsWith('GLITCH ')) {
      const query = raw.trim().slice(raw.trim().indexOf(' ') + 1);
      const entry = resolveGlitch(query);
      if (entry) {
        setActiveGlitchId(entry.id);
        setShowMenu(false);
        setShowGlitchArchive(true);
        setDemoActive(true);
        appendLog([echo, `LOADING GLITCH ${entry.code}: ${entry.title}... OK`]);
      } else {
        appendLog([echo, `GLITCH NOT FOUND: ${query}. USE GLITCHES OR GLITCH 01-24`]);
      }
      return;
    }

    if (command === 'STOP DEMO') {
      setDemoActive(false);
      appendLog([echo, 'DEMO PAUSED']);
      return;
    }

    if (command === 'RUN DEMO') {
      setDemoActive(true);
      appendLog([echo, 'DEMO RUNNING']);
      return;
    }

    const menuCommands: Record<string, number> = {
      'SET UP VCR': 0,
      'SETUP VCR': 0,
      VCR: 0,
      '1': 0,
      'SET UP FEATURE': 1,
      'SETUP FEATURE': 1,
      FEATURE: 1,
      '2': 1,
      'SET CLOCK': 2,
      CLOCK: 2,
      '3': 2,
      'SET UP CHANNEL': 3,
      'SETUP CHANNEL': 3,
      CHANNEL: 3,
      '4': 3,
      IDIOMA: 4,
      LANGUE: 4,
      ENGLISH: 4,
      '5': 4,
      'IDIOMA/LANGUE:ENGLISH': 4,
      'IDIOMA/LANGUE': 4,
      'GLITCH ARCHIVE': 5,
      '6': 5,
    };

    if (Object.prototype.hasOwnProperty.call(menuCommands, command)) {
      const index = menuCommands[command];
      triggerExecute(index);
      appendLog([echo, `EXECUTING: ${MENU_ITEMS[index]}... OK`]);
      return;
    }

    if (command === 'SET COLOR GREEN') {
      selectPhosphor('GREEN');
      appendLog([echo, 'SET COLOR: GREEN... OK']);
      return;
    }

    if (command === 'SET COLOR ORANGE') {
      selectPhosphor('AMBER');
      appendLog([echo, 'SET COLOR: ORANGE... OK']);
      return;
    }

    if (command === 'SET COLOR NEUTRAL') {
      selectPhosphor('WHITE');
      appendLog([echo, 'SET COLOR: NEUTRAL... OK']);
      return;
    }

    if (['PLAY', 'STOP', 'EJECT'].includes(command)) {
      appendLog([echo, `${command}...`]);
      return;
    }

    if (['EXIT', 'KONEC', 'END'].includes(command)) {
      appendLog([echo, 'PRESS (MENU) TO END']);
      return;
    }

    appendLog([echo, `UNKNOWN COMMAND: ${raw} - napis HELP`]);
  }, [appendLog, input, selectPhosphor, triggerExecute]);

  const handleInputKeyDown = useCallback((event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (history.length === 0) return;
      if (historyIndex === -1) draftRef.current = input;
      const nextIndex = historyIndex === -1
        ? history.length - 1
        : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIndex);
      setInput(history[nextIndex]);
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (historyIndex === -1) return;
      const nextIndex = historyIndex + 1;
      if (nextIndex >= history.length) {
        setHistoryIndex(-1);
        setInput(draftRef.current);
      } else {
        setHistoryIndex(nextIndex);
        setInput(history[nextIndex]);
      }
      return;
    }

    if (event.key === 'Escape') {
      event.preventDefault();
      inputRef.current?.blur();
      setShowGlitchArchive(false);
      setShowMenu(true);
      appendLog(['MENU... OK']);
    }
  }, [appendLog, history, historyIndex, input]);

  useEffect(() => {
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.tagName === 'INPUT') return;

      const focusedMenuButton = target?.closest<HTMLButtonElement>('[data-menu-item]');
      if (focusedMenuButton) {
        const currentIndex = Number(focusedMenuButton.dataset.menuItem);
        let nextIndex: number | null = null;

        if (event.key === 'ArrowDown') {
          nextIndex = (currentIndex + 1) % MENU_ITEMS.length;
        } else if (event.key === 'ArrowUp') {
          nextIndex = (currentIndex - 1 + MENU_ITEMS.length) % MENU_ITEMS.length;
        } else if (event.key === 'Home') {
          nextIndex = 0;
        } else if (event.key === 'End') {
          nextIndex = MENU_ITEMS.length - 1;
        }

        if (nextIndex !== null) {
          event.preventDefault();
          setExecuting(false);
          setMenuIndex(nextIndex);
          menuButtonRefs.current[nextIndex]?.focus();
          return;
        }

        // Keep native Enter/Space activation for the button that actually has focus.
        if (event.key === 'Enter' || event.key === ' ') return;
      }

      if (event.key === 'Escape') {
        setShowGlitchArchive(false);
        setShowMenu(true);
        return;
      }

      // Toolbar and submit buttons keep their native keyboard behavior.
      if (target?.closest('button')) return;

      if (event.key === 'ArrowDown') {
        event.preventDefault();
        setExecuting(false);
        setMenuIndex((index) => (index + 1) % MENU_ITEMS.length);
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        setExecuting(false);
        setMenuIndex((index) => (index - 1 + MENU_ITEMS.length) % MENU_ITEMS.length);
      } else if (event.key === 'Home') {
        event.preventDefault();
        setExecuting(false);
        setMenuIndex(0);
      } else if (event.key === 'End') {
        event.preventDefault();
        setExecuting(false);
        setMenuIndex(MENU_ITEMS.length - 1);
      } else if (event.key === 'Enter') {
        event.preventDefault();
        runMenuItem(menuIndex);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuIndex, runMenuItem, showGlitchArchive]);

  const focusInput = () => inputRef.current?.focus();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    executeCommand();
  };

  const shellStyle = {
    '--phosphor': ph.primary,
    '--phosphor-dim': ph.dim,
    '--phosphor-bright': ph.bright,
    '--phosphor-glow': ph.glow,
  } as ShellStyle;

  return (
    <div className="vhs-shell" style={shellStyle}>
      <div className="screen-effects scanlines" aria-hidden="true" />
      <div className="screen-effects vignette" aria-hidden="true" />
      {glitchOn && (
        <div
          className="glitch-flash"
          aria-hidden="true"
          style={{ top: `${glitchTop}%`, background: ph.primary, boxShadow: ph.glow }}
        />
      )}

      {storageError && (
        <p className="storage-warning" role="status">
          LOCAL SAVE UNAVAILABLE — SESSION ONLY
        </p>
      )}

      <main className="terminal-main" onClick={focusInput}>
        <div className="terminal-frame">
          <h1 className="terminal-title">
            <Terminal className="terminal-title-icon" width={24} height={24} aria-hidden="true" focusable="false" />
            <span className="glitch-text" data-text="&gt; VHS://MENU.EXE">&gt; VHS://MENU.EXE</span>
          </h1>

          {showMenu && !showGlitchArchive && (
            <section className="terminal-menu" aria-label="Hlavní menu">
              <h2 className="menu-heading glitch-text" data-text="---------- MENU ----------">
                ---------- MENU ----------
              </h2>
              <div className="menu-options" role="menu" aria-label="VHS menu">
                {MENU_ITEMS.map((item, index) => {
                  const active = index === menuIndex;
                  const MenuIcon = MENU_ICONS[index];
                  return (
                    <button
                      key={item}
                      type="button"
                      role="menuitem"
                      aria-current={active ? 'true' : undefined}
                      className={`menu-option${active ? ' is-active' : ''}`}
                      data-menu-item={index}
                      ref={(element) => { menuButtonRefs.current[index] = element; }}
                      tabIndex={active ? 0 : -1}
                      onMouseEnter={() => {
                        setExecuting(false);
                        setMenuIndex(index);
                      }}
                      onFocus={() => setMenuIndex(index)}
                      onClick={(event) => {
                        event.stopPropagation();
                        runMenuItem(index);
                        inputRef.current?.blur();
                      }}
                    >
                      <MenuIcon className="menu-icon" width={24} height={24} aria-hidden="true" focusable="false" />
                      <span className="menu-label">{item}</span>
                      {active && <ChevronRight className="menu-active-icon" width={24} height={24} aria-hidden="true" focusable="false" />}
                    </button>
                  );
                })}
              </div>
              <p className="menu-help">
                SELECT: [↑] [↓] KEY <span aria-hidden="true">|</span> SET: [ENTER] KEY <span aria-hidden="true">|</span> END: [ACTION] KEY
              </p>
            </section>
          )}

          {showGlitchArchive && (
            <GlitchArchive
              selectedId={activeGlitchId}
              demoActive={demoActive}
              onSelect={(id) => { setActiveGlitchId(id); setDemoActive(true); }}
              onToggleDemo={() => setDemoActive((active) => !active)}
              onClose={() => { setShowGlitchArchive(false); setShowMenu(true); }}
            />
          )}

          <div
            ref={logRef}
            className="terminal-log"
            role="log"
            aria-live="polite"
            aria-label="Terminal log"
          >
            {logLines.length === 0 ? (
              <p className="log-line is-empty">_</p>
            ) : (
              logLines.map((line, index) => (
                <p className={`log-line${isTyping && index === logLines.length - 1 ? ' is-typing' : ''}`} key={`${index}-${line}`}>{line}</p>
              ))
            )}
          </div>

          <p className="execution-status" aria-live="polite">
            {executing ? `&gt; EXECUTING: ${MENU_ITEMS[menuIndex]}...` : '\u00A0'}
          </p>

          <form className="command-form" onSubmit={handleSubmit} onClick={(event) => event.stopPropagation()}>
            <label htmlFor="vhs-command" className="command-label">C:\VHS&gt;&nbsp;</label>
            <input
              id="vhs-command"
              ref={inputRef}
              className="command-input"
              value={input}
              onChange={(event) => {
                setInput(event.target.value);
                setHistoryIndex(-1);
              }}
              onKeyDown={handleInputKeyDown}
              aria-label="Příkazový řádek"
              autoCapitalize="off"
              autoCorrect="off"
              autoComplete="off"
              spellCheck={false}
              enterKeyHint="go"
              style={{ width: `${Math.max(input.length, 1)}ch` }}
            />
            <span className="command-cursor" aria-hidden="true">▯</span>
            <button className="command-submit" type="submit" aria-label="Spustit příkaz">
              <CornerDownLeft className="command-submit-icon" width={20} height={20} aria-hidden="true" focusable="false" />
            </button>
          </form>
          <p className="command-hint">HISTORIE: [↑] [↓] V ŘÁDKU <span aria-hidden="true">•</span> GLITCHES = ARCHIV <span aria-hidden="true">•</span> ESC = MENU</p>
        </div>
      </main>

      <footer className="system-footer">
        <span>VCR.SYS&nbsp; / &nbsp;640K OK</span>
        <span>{storageError ? 'SESSION MODE' : 'LOCAL MODE'}</span>
      </footer>
    </div>
  );
}
