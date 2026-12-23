import { ChevronRight, Home } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { JOURNAL_ARTICLES } from '../../content/journal';
import { ECOSYSTEM_PROJECTS } from '../../content/site';
import { type Locale, useI18n } from '../../lib/i18n';
import { Link, useRouter } from '../../lib/router';
import { useSound } from '../../lib/sound';
import { PRECISION_EASE } from './Reveal';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

const SEGMENT_LABELS: Record<string, Record<Locale, string>> = {
  ecosystem: { es: 'Ecosistema', en: 'Ecosystem' },
  products: { es: 'Ecosistema', en: 'Ecosystem' },
  projects: { es: 'Ecosistema', en: 'Ecosystem' },
  vision: { es: 'Ecosistema', en: 'Ecosystem' },
  technology: { es: 'Tecnología', en: 'Technology' },
  about: { es: 'Nosotros', en: 'About' },
  journal: { es: 'Journal', en: 'Journal' },
  careers: { es: 'Carreras', en: 'Careers' },
  contact: { es: 'Contacto', en: 'Contact' },
  design: { es: 'Sistema de diseño', en: 'Design System' },
  privacy: { es: 'Privacidad', en: 'Privacy' },
  terms: { es: 'Términos', en: 'Terms' },
};

function formatSegmentLabel(segment: string): string {
  const decoded = decodeURIComponent(segment).replace(/-/g, ' ').trim();
  if (!decoded) return segment;
  return decoded.charAt(0).toUpperCase() + decoded.slice(1);
}

/**
 * Resolves an ordered, accessible breadcrumb trail dynamically from the current URL path.
 */
export function resolveBreadcrumbs(pathname: string, locale: Locale): BreadcrumbItem[] {
  const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '') || '/';
  if (cleanPath === '/') return [];

  const homeLabel = locale === 'es' ? 'Inicio' : 'Home';
  const trail: BreadcrumbItem[] = [{ label: homeLabel, to: '/' }];

  // Match ecosystem project routes (/products/nexo, /projects/byle, /vision/byos)
  const ecosystemMatch = ECOSYSTEM_PROJECTS.find((proj) => proj.route === cleanPath);
  if (ecosystemMatch) {
    trail.push({
      label: SEGMENT_LABELS.ecosystem[locale],
      to: '/ecosystem',
    });
    trail.push({ label: ecosystemMatch.name });
    return trail;
  }

  // Match Journal article routes (/journal/:slug)
  if (cleanPath.startsWith('/journal/')) {
    const slug = cleanPath.slice('/journal/'.length);
    const article = JOURNAL_ARTICLES.find((art) => art.slug === slug);
    trail.push({ label: 'Journal', to: '/journal' });
    trail.push({
      label: article
        ? article.title[locale]
        : locale === 'es'
          ? 'Artículo no encontrado'
          : 'Article not found',
    });
    return trail;
  }

  // Dynamic segment-based resolution for top-level and arbitrary nested paths
  const segments = cleanPath.split('/').filter(Boolean);
  let cumulativePath = '';

  segments.forEach((seg, idx) => {
    cumulativePath += `/${seg}`;
    const isLast = idx === segments.length - 1;

    // Group virtual ecosystem prefixes (/products, /projects, /vision) to /ecosystem
    if (idx === 0 && (seg === 'products' || seg === 'projects' || seg === 'vision')) {
      trail.push({
        label: SEGMENT_LABELS.ecosystem[locale],
        to: isLast ? undefined : '/ecosystem',
      });
      return;
    }

    const mapped = SEGMENT_LABELS[seg]?.[locale];
    const label = mapped ?? formatSegmentLabel(seg);

    trail.push({
      label,
      to: isLast ? undefined : cumulativePath,
    });
  });

  return trail;
}

interface BreadcrumbsProps {
  items?: BreadcrumbItem[];
  className?: string;
  center?: boolean;
}

export function Breadcrumbs({ items, className = '', center = false }: BreadcrumbsProps) {
  const { pathname } = useRouter();
  const { locale, t } = useI18n();
  const { playCue } = useSound();
  const prefersReduced = useReducedMotion();

  const resolvedItems = items ?? resolveBreadcrumbs(pathname, locale);
  if (resolvedItems.length === 0) return null;

  return (
    <motion.nav
      key={pathname}
      aria-label={t('Migas de pan', 'Breadcrumb')}
      initial={prefersReduced ? false : { opacity: 0, y: -3 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: prefersReduced ? 0 : 0.2, ease: PRECISION_EASE }}
      className={`mb-6 ${className}`}
    >
      <ol
        className={`flex flex-wrap items-center gap-1.5 font-mono text-xs text-[var(--text-2)] ${
          center ? 'justify-center' : ''
        }`}
      >
        {resolvedItems.map((item, idx) => {
          const isFirst = idx === 0;
          const isLast = idx === resolvedItems.length - 1;
          const showHomeIcon = isFirst && item.to === '/';

          return (
            <li key={`${idx}-${item.to ?? item.label}`} className="inline-flex items-center gap-1.5 min-w-0">
              {idx > 0 && (
                <ChevronRight
                  className="w-3.5 h-3.5 text-[var(--text-muted)] shrink-0"
                  aria-hidden="true"
                />
              )}

              {item.to && !isLast ? (
                <Link
                  to={item.to}
                  onMouseEnter={() => playCue('hover')}
                  onClick={() => playCue('tap')}
                  className="group inline-flex items-center gap-1.5 rounded-[4px] py-0.5 text-[var(--text-2)] hover:text-[var(--text)] transition-colors whitespace-nowrap"
                >
                  {showHomeIcon && (
                    <Home
                      className="w-3 h-3 text-[var(--text-muted)] group-hover:text-[var(--violet)] transition-colors shrink-0"
                      aria-hidden="true"
                    />
                  )}
                  <span className="group-hover:underline underline-offset-4">{item.label}</span>
                </Link>
              ) : (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  title={item.label}
                  className={`truncate max-w-[30ch] sm:max-w-[54ch] py-0.5 ${
                    isLast ? 'text-[var(--text)] font-medium' : 'text-[var(--text-2)]'
                  }`}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </motion.nav>
  );
}
