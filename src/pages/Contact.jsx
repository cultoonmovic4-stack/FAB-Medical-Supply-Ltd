import React from 'react';
import { Link } from 'react-router-dom';
import Container from '../components/Container';
import { companyInfo } from '../data/company';

// Authentic clinical photographic asset
import contactHeroDoctorImg from '../assets/contact-hero-doctor.jpg';

/**
 * Contact Page — FAB Medical Supplies Ltd.
 * 
 * Strict Architectural Layout:
 * - Section 1: Hero Broadsheet with direct support guarantee and framed clinical photography.
 * - Section 2: Three Open Communication Channels (Call, WhatsApp, Office Visit) with solid action buttons.
 * - Strictly NO contact form, NO fake gradients, and NO artificial SVG lines.
 */
export default function Contact() {
  const primaryPhoneFormatted = '0786 062 191';
  const primaryPhoneTel = 'tel:0786062191';
  const whatsappFormatted = '0704 757 991';
  const whatsappUrl = `https://wa.me/256704757991?text=${encodeURIComponent(
    'Hello FAB Medical Supplies Ltd., I am reaching out regarding medical equipment and supply inquiries.'
  )}`;
  const mapsUrl = 'https://www.google.com/maps/search/?api=1&query=Emka+House+Bombo+Road+Kampala+Uganda';

  return (
    <div className="bg-white min-h-screen text-[#0F172A] selection:bg-[#21409A] selection:text-white">
      {/* ========================================================
          SECTION 1 — CONTACT INTRODUCTION (HERO)
          ======================================================== */}
      <section
        className="relative bg-white pt-10 pb-14 sm:pt-14 sm:pb-18 lg:pt-18 lg:pb-24 border-b border-slate-200"
        aria-labelledby="contact-hero-heading"
      >
        <div className="w-full max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 xl:gap-20 items-center">
            
            {/* Left Column (7 Cols): Eyebrow, Iconic Headline & Direct Access Premise */}
            <div
              className="lg:col-span-7 space-y-6 text-left"
              data-aos="fade-right"
              data-aos-duration="850"
            >
              {/* Signature Eyebrow */}
              <div className="flex items-center space-x-3">
                <span className="w-8 h-[2.5px] bg-[#ED1C24]" aria-hidden="true" />
                <span className="text-[11px] sm:text-xs font-mono font-bold tracking-[0.2em] text-[#21409A] uppercase">
                  CONTACT &bull; DIRECT ACCESS KAMPALA
                </span>
              </div>

              {/* Iconic Oversized Headline */}
              <h1
                id="contact-hero-heading"
                className="text-5xl sm:text-7xl lg:text-[84px] xl:text-[92px] font-black tracking-tight leading-[0.92] uppercase select-none text-left"
              >
                <span className="text-[#0F172A] block">LET&apos;S</span>
                <span className="text-[#21409A] block">
                  TALK<span className="text-[#ED1C24]">.</span>
                </span>
              </h1>

              {/* Supporting Premise */}
              <div className="space-y-2 max-w-xl text-left pt-1">
                <div className="flex items-center space-x-2.5">
                  <span className="w-6 h-[2px] bg-[#21409A]" aria-hidden="true" />
                  <span className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#21409A]">
                    DIRECT ACCESS TO
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight leading-tight text-left">
                  FAB Medical Supplies Ltd.
                </h2>

                <p className="text-base sm:text-lg text-slate-600 font-normal leading-[1.75] sm:leading-[1.85] pt-1 text-left">
                  Whether you&apos;re sourcing medical equipment, making a procurement inquiry, or requesting technical assistance, connect directly with our team in Kampala.
                </p>
              </div>

              {/* Flat Rectangular Action Buttons in a Clean Horizontal Row */}
              <div className="pt-2 grid grid-cols-2 sm:flex sm:flex-row items-center gap-2.5 sm:gap-4 w-full sm:w-auto">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 sm:px-7 py-2.5 sm:py-3.5 bg-[#21409A] hover:bg-[#1B3580] text-white text-xs sm:text-sm font-semibold tracking-wide transition-colors inline-flex items-center justify-center space-x-1.5 sm:space-x-2 text-center truncate"
                >
                  <span>WhatsApp Direct</span>
                  <span aria-hidden="true">&rarr;</span>
                </a>
                <a
                  href={primaryPhoneTel}
                  className="px-3.5 sm:px-7 py-2.5 sm:py-3.5 bg-[#ED1C24] hover:bg-[#C8141B] text-white text-xs sm:text-sm font-semibold tracking-wide transition-colors text-center truncate"
                >
                  Call {primaryPhoneFormatted}
                </a>
              </div>

              {/* Direct Support Guarantee */}
              <div className="flex items-center space-x-3 pt-3 border-t border-slate-200">
                <div className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center text-[#21409A] shrink-0 bg-slate-50">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.16em] text-slate-500 font-semibold leading-relaxed">
                  REAL PEOPLE &bull; DIRECT SUPPORT &bull; FAST RESPONSE
                </div>
              </div>
            </div>

            {/* Right Column (5 Cols): Framed Authentic Clinical Photograph */}
            <div
              className="lg:col-span-5"
              data-aos="fade-left"
              data-aos-duration="850"
            >
              <div className="border border-slate-200 bg-white p-2.5 sm:p-3 shadow-xs rounded-xs">
                <div className="aspect-[4/3] overflow-hidden bg-slate-100 border border-slate-200">
                  <img
                    src={contactHeroDoctorImg}
                    alt="Clinical professional with digital tablet and stethoscope in a modern healthcare environment"
                    className="w-full h-full object-cover object-center"
                    width="1024"
                    height="768"
                    fetchpriority="high"
                    decoding="async"
                  />
                </div>
                <div className="pt-3 px-1 flex items-center justify-between text-[11px] font-mono text-slate-500 uppercase tracking-wider">
                  <span className="font-semibold text-[#0F172A]">KAMPALA OPERATIONS</span>
                  <span>UGANDA HEALTHCARE SUPPLY</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 2 — HOW DO YOU WANT TO REACH US?
          ======================================================== */}
      <section
        className="py-14 sm:py-18 lg:py-24 bg-white border-b border-slate-200"
        aria-labelledby="contact-channels-heading"
      >
        <div className="w-full max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-14">
          
          {/* Section Header */}
          <div
            className="max-w-3xl mb-12 sm:mb-16 space-y-3 text-left"
            data-aos="fade-up"
            data-aos-duration="750"
          >
            <div className="flex items-center space-x-2.5">
              <span className="w-8 h-[2.5px] bg-[#ED1C24]" aria-hidden="true" />
              <span className="text-xs sm:text-sm font-mono font-bold tracking-[0.22em] text-[#21409A] uppercase">
                02 &bull; COMMUNICATION CHANNELS
              </span>
            </div>

            <h2
              id="contact-channels-heading"
              className="text-3xl sm:text-4xl lg:text-[44px] font-black text-[#0F172A] tracking-tight uppercase leading-[1.05] text-left"
            >
              HOW DO YOU WANT TO <br className="hidden sm:inline" />
              <span className="text-[#21409A]">REACH US?</span>
            </h2>

            <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed pt-1 text-left">
              Select your preferred communication channel below for immediate assistance from our team.
            </p>
          </div>

          {/* 3 Channels: Clean Open Layout with Hairline Dividers */}
          <div>
            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200 pt-2">
              {/* 01: CALL FAB */}
              <div
                className="py-8 md:py-0 md:pr-8 lg:pr-10 space-y-5 flex flex-col justify-between text-left"
                data-aos="fade-up"
                data-aos-duration="700"
                data-aos-delay="0"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-mono font-bold text-[#ED1C24]">01</span>
                      <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#0F172A]">
                        CALL FAB
                      </span>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-red-50 border border-red-100 flex items-center justify-center text-[#ED1C24]">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                  </div>

                  <div>
                    <a
                      href={primaryPhoneTel}
                      className="text-2xl sm:text-[28px] lg:text-3xl font-black font-mono text-[#0F172A] tracking-tight hover:text-[#21409A] transition-colors block leading-tight"
                      aria-label={`Call ${primaryPhoneFormatted}`}
                    >
                      {primaryPhoneFormatted}
                    </a>
                    <span className="text-xs font-mono text-slate-500 uppercase tracking-wider block mt-1">
                      PRIMARY PHONE LINE
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 font-normal leading-relaxed">
                    Direct telephone line for equipment procurement inquiries, product availability, and urgent orders.
                  </p>
                </div>

                <div className="pt-2">
                  <a
                    href={primaryPhoneTel}
                    className="inline-flex items-center justify-center space-x-2 bg-[#21409A] hover:bg-[#1B3580] text-white text-xs font-mono font-bold uppercase tracking-wider py-3.5 px-6 transition-colors shadow-xs w-full sm:w-auto text-center"
                  >
                    <span>CALL NOW</span>
                    <span aria-hidden="true">&rarr;</span>
                  </a>
                </div>
              </div>

              {/* 02: MESSAGE FAB */}
              <div
                className="py-8 md:py-0 md:px-8 lg:px-10 space-y-5 flex flex-col justify-between text-left"
                data-aos="fade-up"
                data-aos-duration="700"
                data-aos-delay="100"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-mono font-bold text-[#21409A]">02</span>
                      <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#0F172A]">
                        MESSAGE FAB
                      </span>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-[#21409A]">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                      </svg>
                    </div>
                  </div>

                  <div>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-2xl sm:text-[28px] lg:text-3xl font-black font-mono text-[#0F172A] tracking-tight hover:text-[#21409A] transition-colors block leading-tight"
                      aria-label={`Open WhatsApp with ${whatsappFormatted}`}
                    >
                      {whatsappFormatted}
                    </a>
                    <span className="text-xs font-mono text-slate-500 uppercase tracking-wider block mt-1">
                      WHATSAPP &amp; PHONE LINE
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 font-normal leading-relaxed">
                    Send equipment lists, tender documents, or questions directly to our team via WhatsApp message.
                  </p>
                </div>

                <div className="pt-2">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center space-x-2 bg-[#21409A] hover:bg-[#1B3580] text-white text-xs font-mono font-bold uppercase tracking-wider py-3.5 px-6 transition-colors shadow-xs w-full sm:w-auto text-center"
                  >
                    <span>OPEN WHATSAPP</span>
                    <span aria-hidden="true">&rarr;</span>
                  </a>
                </div>
              </div>

              {/* 03: VISIT OUR OFFICE */}
              <div
                className="py-8 md:py-0 md:pl-8 lg:pl-10 space-y-5 flex flex-col justify-between text-left"
                data-aos="fade-up"
                data-aos-duration="700"
                data-aos-delay="200"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-mono font-bold text-[#0F172A]">03</span>
                      <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#0F172A]">
                        VISIT OUR OFFICE
                      </span>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-[#0F172A]">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                  </div>

                  <div>
                    <div className="text-2xl sm:text-[28px] lg:text-3xl font-black font-mono text-[#0F172A] tracking-tight block leading-tight uppercase">
                      EMKA HOUSE
                    </div>
                    <span className="text-xs font-mono text-slate-500 uppercase tracking-wider block mt-1">
                      BOMBO ROAD, SHOP G01, KAMPALA
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 font-normal leading-relaxed">
                    Ground Floor, Shop G01, Bombo Road, Kampala, Uganda. Visit us for in-person consultation and procurement review.
                  </p>
                </div>

                <div className="pt-2">
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center space-x-2 border border-slate-300 hover:border-slate-400 bg-white hover:bg-slate-50 text-[#0F172A] text-xs font-mono font-bold uppercase tracking-wider py-3.5 px-6 transition-colors w-full sm:w-auto text-center"
                  >
                    <span>GET DIRECTIONS</span>
                    <span aria-hidden="true">&rarr;</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Bottom Technical Identity Marker */}
            <div className="pt-10 sm:pt-14 mt-10 sm:mt-14 border-t border-slate-200 flex items-center justify-between text-[11px] font-mono font-semibold tracking-wider text-slate-400">
              <div className="flex items-center space-x-2">
                <span className="w-4 h-[1.5px] bg-[#21409A]" aria-hidden="true" />
                <span className="text-[#21409A] font-bold">FAB MEDICAL SUPPLIES LTD.</span>
              </div>
              <span className="hidden sm:inline-block">KAMPALA, UGANDA</span>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
