'use client';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { stack, stackIcons } from '@/content.config';
import type { IconType } from 'react-icons';
import {
  SiCss, SiEsri, SiFigma, SiGit, SiHtml5, SiJavascript, SiMysql,
  SiPhp, SiPostgresql, SiPython, SiSwift, SiTypescript, SiXcode,
} from 'react-icons/si';

// Explicit imports let the bundler discard thousands of unused icons.
const icons: Record<string, IconType> = {
  SiCss, SiEsri, SiFigma, SiGit, SiHtml5, SiJavascript, SiMysql,
  SiPhp, SiPostgresql, SiPython, SiSwift, SiTypescript, SiXcode,
};

function StackIcon({ slug }: { slug: string }) {
  const meta = stackIcons[slug];
  if (!meta) return null;
  const IconComp = meta.siSlug ? icons[meta.siSlug] : null;

  return (
    <motion.div
      className="stack-icon-card"
      whileHover={{ scale: 1.06 }}
      title={meta.label}
      style={{ '--icon-color': meta.color } as React.CSSProperties}
    >
      {IconComp ? (
        <IconComp size={28} style={{ color: meta.color }} aria-hidden="true" />
      ) : (
        <span style={{ fontSize: 24, color: meta.color }}>{meta.label[0]}</span>
      )}
      <span>{meta.label}</span>
    </motion.div>
  );
}

const TERMINAL_LINES = [
  { type: 'prompt', text: '$ npm run build' },
  { type: 'ok',     text: '✓ Compiled successfully in 2.1s' },
  { type: 'info',   text: '  Pages: index.tsx, about.ts, portfolio.ts ...' },
  { type: 'prompt', text: '$ arcgis-pro --check-layers salalah.gdb' },
  { type: 'ok',     text: '✓ 42 layers validated — 0 projection issues' },
  { type: 'prompt', text: '$ python geo_connect.py --platform geooman' },
  { type: 'ok',     text: '✓ Connected to Geo Oman Platform (v2.4.1)' },
  { type: 'info',   text: '  Remote sensing index: 3 paths processed' },
  { type: 'warn',   text: 'coffee.status → brewing ☕' },
];

function FakeTerminal() {
  const [visible, setVisible] = useState(0);

  useEffect(() => {
    if (visible < TERMINAL_LINES.length) {
      const t = setTimeout(() => setVisible(v => v + 1), 320);
      return () => clearTimeout(t);
    } else {
      // pause 3s then restart
      const t = setTimeout(() => setVisible(0), 3000);
      return () => clearTimeout(t);
    }
  }, [visible]);

  return (
    <div className="terminal-block">
      {/* Keep each line in the layout so the animation never moves the next section. */}
      {TERMINAL_LINES.map((line, i) => (
        <div key={line.text}>
          {i === visible && <span style={{ position: 'absolute', color: 'var(--accent)' }}>▌</span>}
          <span style={{ visibility: i < visible ? 'visible' : 'hidden' }}>
            {line.type === 'prompt' && <><span className="term-prompt">❯ </span><span className="term-cmd">{line.text.slice(2)}</span></>}
            {line.type === 'ok'     && <span className="term-ok">{line.text}</span>}
            {line.type === 'info'   && <span className="term-info">{line.text}</span>}
            {line.type === 'warn'   && <span className="term-warn">{line.text}</span>}
          </span>
        </div>
      ))}
    </div>
  );
}

const GROUPS = [
  { label: 'frontend', title: 'Frontend',      exportName: 'frontend' },
  { label: 'backend',  title: 'Backend',        exportName: 'backend'  },
  { label: 'gis',      title: 'GIS / Spatial',  exportName: 'gis'      },
  { label: 'tooling',  title: 'Tooling',         exportName: 'tooling'  },
] as const;

export default function Stack() {
  return (
    <section id="stack" aria-label="Tech Stack" className="section">
      <p className="section-file-comment">{"import { backend, frontend, gis, tooling } from '@stack/core';"}</p>

      <h2 className="section-h2" style={{ marginBottom: 40 }}>
        <span className="glow-accent">stack</span>.config.ts
      </h2>

      {GROUPS.map(group => (
        <div key={group.label} style={{ marginBottom: 36 }}>
          {/* export const syntax header */}
          <p style={{ fontSize: 12, fontFamily: 'JetBrains Mono, monospace', marginBottom: 14, lineHeight: 1.5 }}>
            <span style={{ color: 'var(--syn-keyword)' }}>export const </span>
            <span style={{ color: 'var(--syn-fn)' }}>{group.exportName}</span>
            <span style={{ color: 'var(--text-muted)' }}> = [</span>
            <span style={{ color: 'var(--syn-comment)' }}>  {`/* ${group.title} */`}</span>
            <span style={{ color: 'var(--text-muted)' }}>]</span>
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(88px, 1fr))', gap: 12 }}>
            {stack[group.label].map((slug, i) => (
              <motion.div
                key={slug}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.06 }}
              >
                <StackIcon slug={slug} />
              </motion.div>
            ))}
          </div>
        </div>
      ))}

      {/* Fake terminal — loops */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        style={{ marginTop: 48 }}
      >
        <p style={{ fontSize: 12, fontFamily: 'JetBrains Mono, monospace', color: 'var(--syn-comment)', marginBottom: 12 }}>
          {'// build.output'}
        </p>
        <FakeTerminal />
      </motion.div>
    </section>
  );
}
