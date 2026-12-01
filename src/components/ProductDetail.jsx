import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from './ProductCard';
import { products } from '../data/products';
import { getProductDetails } from '../data/productKnowledge';

/* Wide Full-Screen Container for Product Details */
function WideContainer({ children, className = '' }) {
  return (
    <div className={`w-full max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-14 ${className}`}>
      {children}
    </div>
  );
}

/* Build 6-8 clean "Title: Description" highlight bullets for any product */
function getHighlightsList(product, details) {
  if (details.highlights) return details.highlights;

  const list = [];
  if (details.features && details.features.length > 0) {
    details.features.forEach((f) => {
      list.push({ title: f.title, description: f.description });
    });
  }
  if (details.specifications && details.specifications.length > 0) {
    details.specifications
      .filter((s) => !/supply\s*&\s*verification|supply\s*partner/i.test(s.label))
      .forEach((s) => {
        list.push({ title: s.label, description: s.value });
      });
  }
  if (details.application) {
    list.push({ title: 'Primary Clinical Application', description: details.application });
  }
  if (details.clinicalUse) {
    list.push({ title: 'Departmental Scope', description: details.clinicalUse });
  }
  return list.slice(0, 8);
}

/* Build 3-step progression for How It Works */
function getHowSteps(details) {
  if (details.howSteps) return details.howSteps;
  const sentences = (details.howItWorks || '')
    .split(/(?<=\.)\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

  return [
    {
      num: '01',
      title: 'System Activation',
      desc: sentences[0] || 'Initializes calibrated clinical operation.',
    },
    {
      num: '02',
      title: 'Controlled Processing',
      desc: sentences[1] || 'Maintains precision output and operational stability.',
    },
    {
      num: '03',
      title: 'Clinical Delivery',
      desc: sentences[2] || details.application || 'Delivers reliable results for frontline patient care.',
    },
  ];
}

/* Parse "Title: Description" or derive structured title + description for What It Is Used For */
function parseUseCases(whatItIsUsedFor = []) {
  return whatItIsUsedFor.map((item, idx) => {
    const colonIdx = item.indexOf(':');
    if (colonIdx > 0 && colonIdx < 45) {
      return {
        num: `0${idx + 1}`,
        title: item.slice(0, colonIdx).trim(),
        desc: item.slice(colonIdx + 1).trim(),
      };
    }
    const words = item.split(' ');
    return {
      num: `0${idx + 1}`,
      title: words.slice(0, 3).join(' '),
      desc: item,
    };
  });
}

function ProductHighlightsList({ highlights }) {
  const [expanded, setExpanded] = useState(true);
  const visibleItems = expanded ? highlights : highlights.slice(0, 4);

  return (
    <div>
      <h2 className="text-lg sm:text-2xl font-bold text-[#111827] tracking-normal mb-3.5 sm:mb-5">
        Product Highlights
      </h2>

      <ul className="list-disc pl-4 sm:pl-5 space-y-3 sm:space-y-4 text-[14.5px] sm:text-base text-[#1F2937] leading-[1.7] sm:leading-[1.8] tracking-[0.01em] [word-spacing:0.03em] sm:[word-spacing:0.04em]">
        {visibleItems.map((item, idx) => (
          <li key={idx} className="pl-1 sm:pl-1.5">
            <span className="font-semibold text-[#111827]">{item.title}: </span>
            <span>{item.description}</span>
          </li>
        ))}
      </ul>

      {highlights.length > 4 && (
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="mt-4 sm:mt-5 inline-flex items-center space-x-2 text-sm sm:text-[15px] font-medium text-[#21409A] sm:text-[#111827] hover:text-[#21409A] transition-colors cursor-pointer"
        >
          <span>{expanded ? 'View Less' : 'View More'}</span>
          <svg
            className={`w-4 h-4 transition-transform duration-200 ${expanded ? '' : 'rotate-180'}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
          </svg>
        </button>
      )}
    </div>
  );
}

export default function ProductDetail({ product, onBack, onSelectProduct }) {
  const topHeadingRef = useRef(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (topHeadingRef.current) {
      topHeadingRef.current.focus();
    }
    const prevTitle = document.title;
    document.title = `${product.name} | FAB Medical Supplies Ltd.`;
    return () => {
      document.title = prevTitle;
    };
  }, [product]);

  const details = product.customDetails || getProductDetails(product);
  const cleanCategory = product.categoryName?.split('(')[0]?.trim() || product.categoryName;
  const highlights = getHighlightsList(product, details);
  const steps = getHowSteps(details);
  const uses = parseUseCases(details.whatItIsUsedFor);

  const relatedProducts = products
    .filter((p) => p.categoryId === product.categoryId && p.id !== product.id && Boolean(p.image))
    .slice(0, 3);

  const fallbackRelated =
    relatedProducts.length > 0
      ? relatedProducts
      : products.filter((p) => p.id !== product.id && Boolean(p.image)).slice(0, 3);

  const whatsappInquiryUrl = `https://wa.me/256704757991?text=${encodeURIComponent(
    `Hello FAB Medical Supplies Ltd., I would like to inquire about the ${product.name}.`
  )}`;

  return (
    <div className="min-h-screen bg-white text-[#111827] antialiased">
      {/* Top Breadcrumb Bar */}
      <div className="border-b border-slate-200 py-3 sm:py-4 bg-white">
        <WideContainer>
          <div className="flex items-center justify-between gap-3 sm:gap-4 text-xs sm:text-sm text-slate-500 tracking-[0.01em]">
            <button
              type="button"
              onClick={onBack}
              className="text-[#111827] hover:text-[#21409A] font-medium transition-colors cursor-pointer shrink-0"
            >
              &larr; Back to Products
            </button>
            <nav className="truncate" aria-label="Breadcrumb">
              <span>{cleanCategory}</span>
              <span className="mx-1.5 sm:mx-2.5 text-slate-300">/</span>
              <span className="text-[#111827] font-medium">{product.name}</span>
            </nav>
          </div>
        </WideContainer>
      </div>

      {/* ==============================================================
          SECTION 1: LARGE FULL-SCREEN WIDTH SIDE-BY-SIDE
          (Large Product Photo Left | Product Name First + Product Highlights + Actions Right)
          ============================================================== */}
      <section className="py-7 sm:py-14 lg:py-20 border-b border-slate-200">
        <WideContainer>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-16 xl:gap-20 items-start">
            {/* Left Side (6 cols): Large Full-Width Product Photo Stage */}
            <div className="lg:col-span-6" data-aos="fade-right" data-aos-duration="750">
              <div className="w-full bg-[#F8FAFC] border border-slate-100 sm:border-0 p-4 sm:p-6 flex items-center justify-center min-h-[250px] sm:min-h-[440px] lg:min-h-[580px]">
                {product.image ? (
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full max-h-[260px] sm:max-h-[420px] lg:max-h-[540px] object-contain"
                    loading="eager"
                  />
                ) : (
                  <div className="text-slate-400 text-sm">
                    Official product photography pending
                  </div>
                )}
              </div>
            </div>

            {/* Right Side (6 cols): Product Name First -> Product Highlights -> Actions (No Description) */}
            <div className="lg:col-span-6 space-y-5 sm:space-y-8" data-aos="fade-left" data-aos-duration="750">
              {/* Product Name First */}
              <h1
                tabIndex={-1}
                ref={topHeadingRef}
                className="text-2xl sm:text-4xl lg:text-[42px] font-bold text-[#111827] leading-[1.25] sm:leading-[1.3] tracking-[0.01em] sm:tracking-[0.015em] [word-spacing:0.05em] sm:[word-spacing:0.08em] focus:outline-none"
              >
                {product.name}
              </h1>

              {/* Product Highlights */}
              <div className="border-t border-slate-200 pt-5 sm:pt-7">
                <ProductHighlightsList highlights={highlights} />
              </div>

              {/* Action Buttons (Blue WhatsApp + Red Request Quotation — Full-Width Symmetrical 2-Col Grid on Mobile) */}
              <div className="pt-2 sm:pt-4 grid grid-cols-2 max-[340px]:grid-cols-1 sm:flex sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-4 w-full sm:w-auto">
                <a
                  href={whatsappInquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 sm:px-7 py-3 sm:py-3.5 bg-[#21409A] hover:bg-[#1B3580] text-white text-xs sm:text-sm font-semibold tracking-wide transition-colors inline-flex items-center justify-center text-center whitespace-nowrap"
                >
                  Inquire via WhatsApp
                </a>
                <Link
                  to="/contact"
                  className="px-2.5 sm:px-7 py-3 sm:py-3.5 bg-[#ED1C24] hover:bg-[#C8141B] text-white text-xs sm:text-sm font-semibold tracking-wide transition-colors inline-flex items-center justify-center text-center whitespace-nowrap"
                >
                  Request Quotation
                </Link>
              </div>
            </div>
          </div>
        </WideContainer>
      </section>

      {/* ==============================================================
          SECTION 2 (DIRECTION 1): ARCHITECTURAL SPLIT WITH 3-STEP SPINE & HAIRLINE LEDGER
          Generous word/line spacing across all texts.
          ============================================================== */}
      <section className="bg-[#F8FAFC] border-b border-slate-200 py-12 sm:py-20 lg:py-28">
        <WideContainer>
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200/90">
            {/* Left Side (6 cols): How It Works + 3-Step Spine */}
            <div className="lg:col-span-6 pb-10 sm:pb-14 lg:pb-0 lg:pr-14 xl:pr-20 space-y-7 sm:space-y-10" data-aos="fade-up" data-aos-duration="750">
              <div className="space-y-3 sm:space-y-4">
                <div className="flex items-center space-x-3">
                  <span className="w-8 h-[2.5px] bg-[#21409A]" />
                  <span className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-[0.2em] sm:tracking-[0.22em] text-[#21409A]">
                    Operating Principle
                  </span>
                </div>
                <h2 className="text-xl sm:text-3xl font-bold text-[#0F172A] tracking-normal leading-[1.3]">
                  How It Works
                </h2>
                <p className="text-[14.5px] sm:text-base text-slate-700 leading-[1.75] sm:leading-[1.9] tracking-[0.01em] [word-spacing:0.03em] sm:[word-spacing:0.04em] pt-0.5 sm:pt-1">
                  {details.howItWorks}
                </p>
              </div>

              {/* 3-Step Connected Vertical Progression */}
              <div className="relative pl-5 sm:pl-7 border-l-2 border-[#21409A]/30 space-y-6 sm:space-y-8 pt-1 sm:pt-2">
                {steps.map((s) => (
                  <div key={s.num} className="relative space-y-1 sm:space-y-1.5">
                    <span className="absolute -left-[27px] sm:-left-[35px] top-1.5 w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#21409A] ring-4 ring-[#F8FAFC]" />
                    <div className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[#21409A]">
                      Step {s.num} &mdash; {s.title}
                    </div>
                    <p className="text-[14px] sm:text-[15px] text-slate-600 leading-[1.7] sm:leading-[1.8] tracking-[0.01em] [word-spacing:0.03em] sm:[word-spacing:0.04em]">
                      {s.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Side (6 cols): What It Is Used For — Open Hairline Ledger */}
            <div className="lg:col-span-6 pt-10 sm:pt-14 lg:pt-0 lg:pl-14 xl:pl-20 space-y-6 sm:space-y-8" data-aos="fade-up" data-aos-duration="750" data-aos-delay="100">
              <div className="space-y-3 sm:space-y-4">
                <div className="flex items-center space-x-3">
                  <span className="w-8 h-[2.5px] bg-[#ED1C24]" />
                  <span className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-[0.2em] sm:tracking-[0.22em] text-[#ED1C24]">
                    Clinical Applications
                  </span>
                </div>
                <h2 className="text-xl sm:text-3xl font-bold text-[#0F172A] tracking-normal leading-[1.3]">
                  What It Is Used For
                </h2>
              </div>

              <div className="border-t border-slate-300 divide-y divide-slate-200">
                {uses.map((u) => (
                  <div key={u.num} className="py-4 sm:py-7 flex items-start space-x-3.5 sm:space-x-5">
                    <span className="text-xs font-mono font-black text-[#ED1C24] pt-1 shrink-0">
                      {u.num}
                    </span>
                    <div className="space-y-1.5 sm:space-y-2">
                      <h3 className="text-[15px] sm:text-[17px] font-bold text-[#0F172A] tracking-normal leading-snug">
                        {u.title}
                      </h3>
                      <p className="text-[14px] sm:text-base text-slate-600 leading-[1.7] sm:leading-[1.8] tracking-[0.01em] [word-spacing:0.03em] sm:[word-spacing:0.04em]">
                        {u.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </WideContainer>
      </section>

      {/* ==============================================================
          SECTION 3: RELATED PRODUCTS (Matching Main Products Page Card Design)
          ============================================================== */}
      {fallbackRelated.length > 0 && (
        <section className="py-12 sm:py-20 lg:py-24">
          <WideContainer>
            <div className="flex items-center justify-between gap-3 mb-6 sm:mb-10">
              <h2 className="text-lg sm:text-2xl font-bold text-[#111827] tracking-normal">
                Related Products
              </h2>
              <button
                type="button"
                onClick={onBack}
                className="text-xs sm:text-sm font-medium text-[#21409A] hover:underline cursor-pointer tracking-wide shrink-0"
              >
                View All Products &rarr;
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {fallbackRelated.map((item, idx) => (
                <ProductCard
                  key={item.id}
                  product={item}
                  index={idx}
                  onSelect={(p) => {
                    if (onSelectProduct) {
                      onSelectProduct(p);
                    }
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                />
              ))}
            </div>
          </WideContainer>
        </section>
      )}
    </div>
  );
}
