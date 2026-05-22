import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import FloatingShowcaseCard from './FloatingShowcaseCard';

function HeadingLine({ parts, className = '' }) {
  return (
    <h1 className={`font-serif font-bold leading-[0.95] tracking-tight ${className}`}>
      {parts.map((part, i) => (
        <span
          key={`${part.text}-${i}`}
          className={part.red ? 'text-[#E3342F]' : 'text-white'}
          style={part.block ? { display: 'block' } : undefined}
        >
          {part.text}
        </span>
      ))}
    </h1>
  );
}

export default function CinematicHero({
  breadcrumb,
  badge,
  headingParts,
  headingSize = 'text-[3.4rem] md:text-[4.25rem] lg:text-[4.75rem]',
  description,
  quote,
  primaryCta,
  secondaryCta,
  stats = [],
  featureTags = [],
  layout = 'split',
  floatingCards = [],
  centerElement = null,
  scrollIndicator = false,
  children,
}) {
  const content = (
    <motion.div
      initial={{ opacity: 0, x: -28 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className={layout === 'centered' ? 'mx-auto max-w-[920px] text-center' : 'max-w-[560px]'}
    >
      {breadcrumb && (
        <p className="mb-6 text-[13px] text-[#94A3B8]">{breadcrumb}</p>
      )}
      {badge && (
        <div className="hero-badge mb-7">
          {badge.icon}
          <span>{badge.text}</span>
        </div>
      )}
      <HeadingLine parts={headingParts} className={`${headingSize} mb-7`} />
      {description && (
        <p className="mb-5 max-w-[520px] text-[17px] leading-[1.75] text-[#94A3B8]">{description}</p>
      )}
      {quote && (
        <p className="mb-8 text-[15px] italic text-[#E3342F]">{quote}</p>
      )}
      {featureTags.length > 0 && (
        <div className={`mb-9 flex flex-wrap gap-3 ${layout === 'centered' ? 'justify-center' : ''}`}>
          {featureTags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-[13px] text-[#cbd5e1]"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[#E3342F]/50 text-[10px] text-[#E3342F]">✓</span>
              {tag}
            </span>
          ))}
        </div>
      )}
      {(primaryCta || secondaryCta) && (
        <div className={`mb-12 flex flex-wrap items-center gap-4 ${layout === 'centered' ? 'justify-center' : ''}`}>
          {primaryCta && (primaryCta.to?.startsWith('http') || primaryCta.to?.startsWith('mailto') ? (
            <a href={primaryCta.to} className="btn-primary-red" target="_blank" rel="noreferrer">
              {primaryCta.label}
              {primaryCta.arrow && <span>→</span>}
            </a>
          ) : (
            <Link to={primaryCta.to || '#'} className="btn-primary-red">
              {primaryCta.label}
              {primaryCta.arrow && <span>→</span>}
            </Link>
          ))}
          {secondaryCta && (secondaryCta.to?.startsWith('http') || secondaryCta.to?.startsWith('mailto') ? (
            <a href={secondaryCta.to} className="btn-outline-red" target="_blank" rel="noreferrer">
              {secondaryCta.label}
            </a>
          ) : (
            <Link to={secondaryCta.to || '#'} className="btn-outline-red">
              {secondaryCta.label}
            </Link>
          ))}
        </div>
      )}
      {stats.length > 0 && (
        <div className={`flex flex-wrap gap-12 ${layout === 'centered' ? 'justify-center' : ''}`}>
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="font-serif text-[2.35rem] font-bold leading-none text-[#E3342F]">{stat.value}</p>
              <p className="mt-2 text-[13px] text-[#94A3B8]">{stat.label}</p>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );

  const showcase = floatingCards.length > 0 && (
    <div className="relative mx-auto h-[520px] w-full max-w-[640px]">
      {floatingCards.map((card, index) => (
        <FloatingShowcaseCard key={card.label || index} {...card} delay={0.15 + index * 0.08} />
      ))}
      {centerElement}
    </div>
  );

  if (layout === 'centered') {
    return (
      <section className="relative min-h-[calc(100vh-80px)] px-6 pb-20 pt-14 md:px-12 lg:px-20">
        <div className="relative z-10 mx-auto max-w-[1400px]">
          {content}
          {showcase}
          {children}
        </div>
        {scrollIndicator && (
          <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-center">
            <p className="text-[10px] uppercase tracking-[0.35em] text-[#64748b]">Scroll to explore</p>
            <ChevronDown className="mx-auto mt-2 h-4 w-4 text-[#E3342F]" />
          </div>
        )}
      </section>
    );
  }

  return (
    <section className="relative min-h-[calc(100vh-80px)] px-6 pb-16 pt-10 md:px-12 lg:px-20">
      <div className="relative z-10 mx-auto grid max-w-[1400px] items-center gap-10 lg:grid-cols-[44%_56%] lg:gap-6">
        {content}
        <div className="relative min-h-[500px]">
          {showcase || children}
        </div>
      </div>
      {scrollIndicator && (
        <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-center">
          <p className="text-[10px] uppercase tracking-[0.35em] text-[#64748b]">Scroll to explore</p>
          <ChevronDown className="mx-auto mt-2 h-4 w-4 text-[#E3342F]" />
        </div>
      )}
    </section>
  );
}
