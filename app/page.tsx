'use client';
import { useRef, useState, useEffect } from 'react';
import TitleBar from '@/components/ide/TitleBar';
import TabBar   from '@/components/ide/TabBar';
import Sidebar  from '@/components/ide/Sidebar';
import StatusBar from '@/components/ide/StatusBar';
import Hero      from '@/components/sections/Hero';
import About     from '@/components/sections/About';
import Stack     from '@/components/sections/Stack';
import Portfolio from '@/components/sections/Portfolio';
import Offline   from '@/components/sections/Offline';
import World     from '@/components/sections/World';
import Resume    from '@/components/sections/Resume';
import Contact   from '@/components/sections/Contact';

const SECTIONS = ['hero','about','stack','portfolio','offline','world','resume','contact'] as const;
type SectionId = typeof SECTIONS[number];

export default function Page() {
  const [activeSection, setActiveSection] = useState<SectionId>('hero');
  const [scrollLine, setScrollLine] = useState(1);
  const contentRef = useRef<HTMLElement>(null);

  // Track active section on scroll
  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;

    const onScroll = () => {
      const scrollTop = el.scrollTop;
      const totalH    = el.scrollHeight - el.clientHeight;
      setScrollLine(Math.max(1, Math.round((scrollTop / (totalH || 1)) * 200)));

      let current: SectionId = 'hero';
      for (const id of SECTIONS) {
        const sec = document.getElementById(id);
        if (sec && sec.offsetTop - 60 <= scrollTop) current = id;
      }
      // The last section can be shorter than the viewport.
      setActiveSection(totalH > 0 && scrollTop >= totalH - 1 ? 'contact' : current);
    };

    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    const sec = document.getElementById(id);
    if (sec) {
      contentRef.current?.scrollTo({ top: sec.offsetTop, behavior: 'smooth' });
    }
  };

  return (
    <div className="ide-shell">
      <TitleBar />
      <TabBar activeSection={activeSection} onTabClick={scrollTo} />
      <Sidebar activeSection={activeSection} onFileClick={scrollTo} />

      {/* Main scrollable content */}
      <main className="ide-content" ref={contentRef} id="main-content">
        <Hero />
        <div style={{ height: 1, background: 'var(--border)', margin: '0 48px' }} />
        <About />
        <div style={{ height: 1, background: 'var(--border)', margin: '0 48px' }} />
        <Stack />
        <div style={{ height: 1, background: 'var(--border)', margin: '0 48px' }} />
        <Portfolio />
        <div style={{ height: 1, background: 'var(--border)', margin: '0 48px' }} />
        <Offline />
        <div style={{ height: 1, background: 'var(--border)', margin: '0 48px' }} />
        <World />
        <div style={{ height: 1, background: 'var(--border)', margin: '0 48px' }} />
        <Resume />
        <div style={{ height: 1, background: 'var(--border)', margin: '0 48px' }} />
        <Contact />
        <div style={{ height: 48 }} />
      </main>

      {/* Mobile bottom nav */}
      <nav className="mobile-nav" aria-label="Mobile navigation">
        {SECTIONS.map(id => (
          <button
            key={id}
            className={`mobile-nav-item ${activeSection === id ? 'active' : ''}`}
            onClick={() => scrollTo(id)}
            aria-label={id}
          >
            <span style={{ fontSize: 16 }}>
              {id === 'hero' ? '⚛' : id === 'world' ? '🌍' : id === 'resume' ? '📄' : '#'}
            </span>
            <span>{id}</span>
          </button>
        ))}
      </nav>

      <StatusBar scrollLine={scrollLine} />
    </div>
  );
}
