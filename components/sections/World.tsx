'use client';
import { motion } from 'framer-motion';
import { travel } from '@/content.config';
import dynamic from 'next/dynamic';

// Load cobe globe client-side only (needs browser canvas/WebGL)
const GlobeCanvas = dynamic(() => import('./GlobeCanvas'), { ssr: false });

export default function World({ sectionRef }: { sectionRef?: React.RefObject<HTMLElement> }) {
  return (
    <section id="world" ref={sectionRef} aria-label="World globe" className="section">
      <p className="section-file-comment">{'$ render world.ts'}</p>
      <h2 className="section-h2" style={{ marginBottom: 8 }}>
        Places I&apos;ve <span className="glow-accent">mapped</span>
      </h2>
      <p style={{
        color: 'var(--text-muted)', fontSize: 13, marginBottom: 32,
        fontFamily: 'JetBrains Mono, monospace',
      }}>
        <span style={{ color: 'var(--accent)' }}>●</span>
        {' '}amber pins = places worked / visited{' '}
        <span style={{ color: 'var(--text-dim)' }}>·</span>
        {' '}drag to rotate
      </p>

      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <GlobeCanvas visited={travel.visited} />
      </motion.div>

      <p style={{
        marginTop: 14,
        fontSize: 12,
        fontFamily: 'JetBrains Mono, monospace',
        color: 'var(--text-muted)',
        textAlign: 'center',
      }}>
        {travel.visited.length} locations &nbsp;·&nbsp; Oman-based
      </p>
    </section>
  );
}
