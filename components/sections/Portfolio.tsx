'use client';
import { motion } from 'framer-motion';
import { Smartphone, Trophy, MapPin, Globe } from 'lucide-react';
import { projects } from '@/content.config';
import { useLanguage } from '@/components/LanguageProvider';

const ICON_MAP: Record<string, React.ReactNode> = {
  Smartphone: <Smartphone size={18} />,
  Trophy:     <Trophy size={18} />,
  MapPin:     <MapPin size={18} />,
  Globe:      <Globe size={18} />,
};

// Per-project accent colors for the top border
const PROJECT_COLORS = [
  '#FF2A6D', // pink
  '#05D9E8', // cyan
  '#FFC000', // yellow
  '#01FFC3', // teal
  '#B026FF', // purple
  '#FF6B35', // orange
];

export default function Portfolio({ sectionRef }: { sectionRef?: React.RefObject<HTMLElement> }) {
  const { t } = useLanguage();
  return (
    <section id="portfolio" ref={sectionRef} aria-label="Portfolio" className="section">
      <p className="section-file-comment">{t('portfolio_file')}</p>
      <h2 className="section-h2" style={{ marginBottom: 40 }}>
        {t('portfolio_heading')} <span className="glow-accent">{t('portfolio_accent')}</span>
      </h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(320px, 100%), 1fr))', gap: 24 }}>
        {projects.map((project, i) => {
          const accentColor = PROJECT_COLORS[i % PROJECT_COLORS.length];
          return (
            <motion.div
              key={project.id}
              className="project-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              style={{ padding: 0, overflow: 'hidden' }}
            >
              {/* Colored top accent line */}
              <div
                className="project-card-top"
                style={{ background: `linear-gradient(90deg, ${accentColor}cc, ${accentColor}22)` }}
              />

              {/* Card body */}
              <div style={{ padding: 20 }}>
                {/* Header row */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                  <div style={{ color: accentColor, background: `${accentColor}22`, padding: '7px', borderRadius: 8 }}>
                    {ICON_MAP[project.icon]}
                  </div>
                  <span style={{
                    padding: '3px 8px',
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border)',
                    borderRadius: 4,
                    fontSize: 10,
                    fontFamily: 'JetBrains Mono, monospace',
                    color: 'var(--text-muted)',
                  }}>
                    {project.badge ?? project.id}
                  </span>
                </div>

                <p className="project-namespace">{'// '}{project.namespace}</p>
                <h3 className="project-title" style={{ fontSize: 16, marginBottom: 6 }}>{project.title}</h3>
                <p className="project-desc" style={{ fontSize: 13, marginBottom: 14 }}>{project.description}</p>

                {/* Color-coded tags — technologies used */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                  {project.tags.map((tag, ti) => {
                    // Cycle tag tints
                    const tints = ['#05D9E8', '#FF2A6D', '#FFC000', '#01FFC3', '#B026FF'];
                    const tint = tints[ti % tints.length];
                    return (
                      <span
                        key={tag}
                        style={{
                          padding: '2px 7px',
                          background: `${tint}18`,
                          border: `1px solid ${tint}44`,
                          borderRadius: 4,
                          fontSize: 10,
                          fontFamily: 'JetBrains Mono, monospace',
                          color: tint,
                        }}
                      >
                        {tag}
                      </span>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
