import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface TocItem {
  id: string;
  label: string;
}

interface PageShellProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow: string;
  title: string;
  subtitle: string;
  icon?: React.ReactNode;
  iconBgClassName?: string;
  metaNote?: string;
  toc?: TocItem[];
  maxWidthClass?: string;
  structuredData?: Record<string, unknown> | Record<string, unknown>[];
  children: React.ReactNode;
}

export default function PageShell({
  breadcrumbs,
  eyebrow,
  title,
  subtitle,
  icon,
  iconBgClassName = 'bg-[#111111] text-[#ffd20a]',
  metaNote,
  toc,
  maxWidthClass = 'max-w-[1200px]',
  structuredData,
  children,
}: PageShellProps) {
  const hasSidebar = Boolean(toc && toc.length > 0);

  return (
    <div className="bg-[#f5f5f7] min-h-screen py-8 sm:py-12 text-[#2a2b2a]">
      {structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      )}

      <div className={`${maxWidthClass} mx-auto px-4 sm:px-6 lg:px-8`}>
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-5">
          <ol className="flex flex-wrap items-center gap-1.5 text-[13px] text-neutral-500 font-medium">
            {breadcrumbs.map((item, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <React.Fragment key={`${item.label}-${idx}`}>
                  {idx > 0 && (
                    <li aria-hidden="true" className="text-neutral-400">
                      <ChevronRight className="w-3.5 h-3.5" />
                    </li>
                  )}
                  <li>
                    {item.href && !isLast ? (
                      <Link href={item.href} className="hover:text-[#111111] transition-colors">
                        {item.label}
                      </Link>
                    ) : (
                      <span className="text-[#111111] font-semibold">{item.label}</span>
                    )}
                  </li>
                </React.Fragment>
              );
            })}
          </ol>
        </nav>

        {/* Page Hero Card */}
        <header className="bg-white rounded-2xl p-6 sm:p-10 border border-black/[0.08] shadow-[0_2px_14px_rgba(0,0,0,0.03)] mb-7 sm:mb-8">
          <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-5">
            {icon && (
              <div
                className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center shrink-0 shadow-xs ${iconBgClassName}`}
              >
                {icon}
              </div>
            )}
            <div className="min-w-0 flex-1 space-y-2.5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-[#ffd20a]/25 text-[#111111] text-[11px] font-bold uppercase tracking-wider">
                  {eyebrow}
                </span>
                {metaNote && (
                  <span className="text-xs font-medium text-neutral-500">{metaNote}</span>
                )}
              </div>
              <h1 className="font-heading text-2xl sm:text-4xl font-bold text-[#111111] tracking-[-0.015em] leading-tight">
                {title}
              </h1>
              <p className="text-[15px] sm:text-base text-neutral-600 leading-relaxed max-w-4xl">
                {subtitle}
              </p>
            </div>
          </div>
        </header>

        {/* Body Layout */}
        {hasSidebar ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            <aside className="lg:col-span-4 lg:sticky lg:top-28">
              <div className="bg-white rounded-2xl p-5 border border-black/[0.08] shadow-[0_2px_12px_rgba(0,0,0,0.025)]">
                <h2 className="font-heading text-xs font-bold uppercase tracking-wider text-neutral-500 mb-3">
                  On This Page
                </h2>
                <nav aria-label="Section navigation">
                  <ul className="space-y-1.5 text-[13.5px]">
                    {toc!.map((item) => (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className="block px-3 py-1.5 rounded-lg text-neutral-700 hover:text-[#111111] hover:bg-[#f4f4f4] font-medium transition-colors"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
            </aside>

            <div className="lg:col-span-8 space-y-6 min-w-0">{children}</div>
          </div>
        ) : (
          <div className="space-y-7">{children}</div>
        )}
      </div>
    </div>
  );
}
