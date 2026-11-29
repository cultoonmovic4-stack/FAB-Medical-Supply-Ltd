import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

// Authentic client medical equipment photography assets
import patientMonitorImg from '../assets/products/patient_monitor_clinical.webp';
import theatreLightsImg from '../assets/products/theatre_lights_ceiling_led.webp';
import microscopeImg from '../assets/products/microscope_olympus_cx23.webp';
import operatingTableImg from '../assets/products/operating_table_hydraulic.webp';
import suctionMachineImg from '../assets/products/suction_machine_portable.webp';
import autoclaveImg from '../assets/products/autoclave_steam_sterilizer.webp';

const AUTOPLAY_MS = 6000;

export const HERO_PRODUCTS = [
  {
    id: 'patient-monitor',
    productId: 'patients-monitor',
    categoryId: 'emergency-icu',
    index: '01',
    category: 'Emergency & ICU',
    name: 'Patients Monitor',
    shortName: 'Patients Monitor',
    image: patientMonitorImg,
    alt: 'Multi-parameter clinical patient monitor with vital signs telemetry',
  },
  {
    id: 'theatre-lights',
    productId: 'theatre-ceiling-lights',
    categoryId: 'theatre-room',
    index: '02',
    category: 'Theatre Room',
    name: 'Theatre Ceiling Lights',
    shortName: 'Ceiling Lights',
    image: theatreLightsImg,
    alt: 'Ceiling-mounted dual-dome surgical shadowless LED operating theatre lighting system',
  },
  {
    id: 'microscope',
    productId: 'olympus-cx23',
    categoryId: 'laboratory',
    index: '03',
    category: 'Laboratory',
    name: 'Olympus CX23',
    shortName: 'Olympus CX23',
    image: microscopeImg,
    alt: 'High-precision clinical Olympus CX23 laboratory microscope',
  },
  {
    id: 'operating-table',
    productId: 'operating-table-hydraulic',
    categoryId: 'theatre-room',
    index: '04',
    category: 'Theatre Room',
    name: 'Operating Table Hydraulic',
    shortName: 'Operating Table',
    image: operatingTableImg,
    alt: 'Multi-position surgical hydraulic operating table',
  },
  {
    id: 'suction-machine',
    productId: 'portable-suction-machine',
    categoryId: 'theatre-room',
    index: '05',
    category: 'Theatre Room',
    name: 'Portable Suction Machine',
    shortName: 'Suction Machine',
    image: suctionMachineImg,
    alt: 'Portable clinical medical electric suction machine',
  },
  {
    id: 'autoclave-sterilizer',
    productId: 'stainless-steel-steam-sterilizer',
    categoryId: 'utility-services',
    index: '06',
    category: 'Supporting & Utility',
    name: 'Stainless Steel Steam Sterilizer',
    shortName: 'Steam Sterilizer',
    image: autoclaveImg,
    alt: 'Stainless steel steam sterilizer vertical autoclave unit',
  },
];

export default function HomeHero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const activeProduct = HERO_PRODUCTS[activeIndex];
  const autoPlayRef = useRef(null);

  useEffect(() => {
    if (isPaused) return;

    autoPlayRef.current = setInterval(() => {
      switchProduct((activeIndex + 1) % HERO_PRODUCTS.length);
    }, AUTOPLAY_MS);

    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    };
  }, [activeIndex, isPaused, isTransitioning]);

  const switchProduct = (newIndex) => {
    if (newIndex === activeIndex || isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setActiveIndex(newIndex);
      setIsTransitioning(false);
    }, 180);
  };

  const handleNext = () => {
    switchProduct((activeIndex + 1) % HERO_PRODUCTS.length);
  };

  const handlePrev = () => {
    switchProduct((activeIndex - 1 + HERO_PRODUCTS.length) % HERO_PRODUCTS.length);
  };

  const productSheetUrl = `/products/${activeProduct.categoryId}?product=${activeProduct.productId}`;

  return (
    <section
      className="bg-white border-b border-slate-200 py-10 sm:py-16 lg:py-24"
      aria-label="Medical Equipment Showcase"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="w-full max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 xl:gap-20 items-center">
          {/* LEFT COLUMN (6 cols): Spacious Typography & Solid Action Buttons */}
          <div
            className="lg:col-span-6 space-y-5 sm:space-y-7"
            data-aos="fade-right"
            data-aos-duration="850"
          >
            <div className="flex items-center space-x-3">
              <span className="w-8 h-[2.5px] bg-[#ED1C24]" aria-hidden="true" />
              <span className="text-[11px] sm:text-xs font-mono font-bold tracking-[0.18em] sm:tracking-[0.22em] uppercase text-[#21409A]">
                Medical Equipment &bull; Supplies &bull; Support
              </span>
            </div>

            <h1
              id="hero-heading"
              className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-bold text-[#111827] tracking-tight sm:tracking-[0.01em] leading-[1.22] sm:leading-[1.2]"
            >
              Equipping Healthcare. <br className="hidden sm:inline" />
              Supporting <span className="text-[#21409A]">Better Care.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-[1.75] sm:leading-[1.85] max-w-xl">
              FAB Medical Supplies Ltd. supplies medical equipment, diagnostic instruments, and clinical consumables to hospitals, laboratories, and healthcare providers across Uganda.
            </p>

            {/* Flat Rectangular Action Buttons in a Clean Horizontal Row on All Screens */}
            <div className="pt-2 grid grid-cols-2 sm:flex sm:flex-row items-center gap-2.5 sm:gap-4 w-full sm:w-auto">
              <Link
                to="/products"
                className="px-3.5 sm:px-7 py-2.5 sm:py-3.5 bg-[#21409A] hover:bg-[#1B3580] text-white text-xs sm:text-sm font-semibold tracking-wide transition-colors text-center truncate"
              >
                Explore Equipment
              </Link>
              <Link
                to="/contact"
                className="px-3.5 sm:px-7 py-2.5 sm:py-3.5 bg-[#ED1C24] hover:bg-[#C8141B] text-white text-xs sm:text-sm font-semibold tracking-wide transition-colors text-center truncate"
              >
                Request Quotation
              </Link>
            </div>
          </div>

          {/* RIGHT COLUMN (6 cols): Product Card Matching Main Products Page Design */}
          <div
            className="lg:col-span-6"
            data-aos="fade-left"
            data-aos-duration="850"
          >
            <article className="group bg-white border border-slate-200 hover:border-[#21409A] transition-all duration-200 rounded-xs overflow-hidden shadow-xs hover:shadow-md flex flex-col">
              {/* Top: Full 16:10 Equipment Stage — object-contain prevents tall machines from clipping or overlapping the badge */}
              <Link
                to={productSheetUrl}
                aria-label={`View details for ${activeProduct.name}`}
                className={`w-full aspect-[16/10] bg-white relative overflow-hidden border-b border-slate-100 select-none flex items-center justify-center p-5 sm:p-8 transition-opacity duration-200 ${
                  isTransitioning ? 'opacity-0' : 'opacity-100'
                }`}
              >
                <img
                  src={activeProduct.image}
                  alt={activeProduct.alt}
                  width="720"
                  height="450"
                  fetchpriority="high"
                  decoding="async"
                  className="max-w-full max-h-full w-auto h-auto object-contain object-center transition-transform duration-500 group-hover:scale-105"
                />

                {/* Floating Department Pill (Exact Match to Products Page Card) */}
                <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 max-w-[85%] bg-white/95 backdrop-blur-xs border border-slate-200 px-2.5 sm:px-3 py-1 sm:py-1.5 text-[10px] sm:text-[10.5px] font-mono font-bold uppercase tracking-wider text-[#21409A] flex items-center space-x-1.5 sm:space-x-2 rounded-xs shadow-xs z-10">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ED1C24] flex-shrink-0" aria-hidden="true" />
                  <span className="truncate">{activeProduct.category}</span>
                </div>
              </Link>

              {/* Bottom: Title with Generous Word/Letter Spacing & VIEW Action Bar */}
              <div className="p-4 sm:p-5 lg:p-6 flex items-center justify-between gap-3 sm:gap-5 bg-white">
                <Link
                  to={productSheetUrl}
                  className="font-bold text-[#0F172A] text-base sm:text-lg lg:text-xl leading-[1.35] sm:leading-[1.45] tracking-[0.01em] group-hover:text-[#21409A] transition-colors line-clamp-1 sm:line-clamp-none"
                >
                  {activeProduct.name}
                </Link>

                <div className="flex items-center gap-2.5 flex-shrink-0">
                  <Link
                    to={productSheetUrl}
                    className="inline-flex items-center space-x-1 sm:space-x-1.5 px-3 sm:px-4 py-2 sm:py-2.5 bg-[#21409A] hover:bg-[#1B3580] text-white text-[11px] sm:text-xs font-mono font-bold uppercase tracking-wider transition-colors shadow-xs rounded-xs"
                  >
                    <span>VIEW</span>
                    <span
                      className="text-white font-bold transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    >
                      &rarr;
                    </span>
                  </Link>
                </div>
              </div>
            </article>

            {/* Minimal Line Selector & Prev/Next Bar Underneath Card (With Accessible Mobile Touch Area) */}
            <div className="mt-3 sm:mt-4 flex items-center justify-between gap-3 sm:gap-4">
              <div className="grid grid-cols-6 gap-2 sm:gap-2.5 flex-grow" role="tablist" aria-label="Featured equipment">
                {HERO_PRODUCTS.map((prod, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={prod.id}
                      type="button"
                      onClick={() => switchProduct(idx)}
                      className="group py-3 cursor-pointer focus:outline-none"
                      aria-label={`Show ${prod.name}`}
                      aria-selected={isActive}
                      role="tab"
                    >
                      <div
                        className={`h-[3px] sm:h-[3.5px] w-full transition-colors rounded-xs ${
                          isActive ? 'bg-[#ED1C24]' : 'bg-slate-200 group-hover:bg-slate-400'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center space-x-1.5 shrink-0">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="w-8 h-8 sm:w-8 sm:h-8 bg-white hover:bg-[#21409A] border border-slate-200 hover:border-[#21409A] text-[#0F172A] hover:text-white flex items-center justify-center transition-colors rounded-xs cursor-pointer text-xs"
                  aria-label="Previous equipment"
                >
                  &larr;
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="w-8 h-8 sm:w-8 sm:h-8 bg-white hover:bg-[#21409A] border border-slate-200 hover:border-[#21409A] text-[#0F172A] hover:text-white flex items-center justify-center transition-colors rounded-xs cursor-pointer text-xs"
                  aria-label="Next equipment"
                >
                  &rarr;
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
