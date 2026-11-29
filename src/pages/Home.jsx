import React from 'react';
import { Link } from 'react-router-dom';
import { LogoLoader, HomeHero } from '../components';

// Verified authentic client equipment photography for the 9 Official Departments
import veinFinderImg from '../assets/products/vein_finder_clinical.webp';
import otoscopeImg from '../assets/products/diagnostic_otoscope_clinical.webp';
import oxygenConcentratorImg from '../assets/products/oxygen_concentrator_double_flow.webp';
import penguinSuckerImg from '../assets/products/neonatal_penguin_sucker.webp';
import theatreLightsImg from '../assets/products/theatre_lights_ceiling_led.webp';
import microscopeImg from '../assets/products/microscope_olympus_cx23.webp';
import wheelchairMatrixImg from '../assets/products/wheelchair_matrix_manual.webp';
import mobilityWalkerImg from '../assets/products/mobility_walker_foldable.webp';
import autoclaveSterilizerImg from '../assets/products/autoclave_steam_sterilizer.webp';

// Section 4: Complete Healthcare Ecosystem Scene
import { CompleteHealthcareEcosystemScene } from './HomeSection4Test';

const DEPARTMENTS = [
  {
    num: '01',
    id: 'radiology-imaging',
    tag: 'Diagnostic Care',
    title: 'Radiology & Diagnostics',
    items: [
      'Vein Finders (Clinical Vascular Access)',
      'Touchscreen Vital Signs Telemetry',
      'Ultrasound Probe Cleanser Hygiene',
    ],
    image: veinFinderImg,
  },
  {
    num: '02',
    id: 'opd-consultation',
    tag: 'Outpatient Care',
    title: 'OPD & Consultation',
    items: [
      'Otoscopes & Clinical Pen Torches',
      'Littman Classic III & Professional Stethoscopes',
      'Hygienic Silicone Clip-on Nurse Watches',
    ],
    image: otoscopeImg,
  },
  {
    num: '03',
    id: 'emergency-icu',
    tag: 'Critical Care',
    title: 'Emergency & ICU',
    items: [
      'Double-Flow Oxygen Concentrators',
      'Glossy Black Oxygen Cylinders & Regulators',
      'Multi-Parameter Patients Monitors & Nebulizers',
    ],
    image: oxygenConcentratorImg,
  },
  {
    num: '04',
    id: 'maternity-pediatrics',
    tag: 'Maternal & Neonatal',
    title: 'Maternity & Pediatrics',
    items: [
      'Penguin Sucker Neonatal Resuscitation Bulbs',
      'Inpatient Hospital Recovery Beds',
      'Ward Screens & Clinical Privacy Partitions',
    ],
    image: penguinSuckerImg,
  },
  {
    num: '05',
    id: 'theatre-room',
    tag: 'Surgical Suite',
    title: 'Operating Theatre',
    items: [
      'Theatre Ceiling Lights (Dual-Dome & Single-Head)',
      'Theatre Light Rechargeable Battery Units',
      'Operating Table Hydraulic & Portable Suction Machines',
    ],
    image: theatreLightsImg,
  },
  {
    num: '06',
    id: 'laboratory',
    tag: 'Pathology & Diagnostics',
    title: 'Clinical Laboratory',
    items: [
      'Olympus CX23 Biological Microscopes',
      'Purple Top (EDTA) & Red Top (Clot) Vacuum Tubes',
      'Plastic Pasteur Pipettes 3ml & 5ml',
    ],
    image: microscopeImg,
  },
  {
    num: '07',
    id: 'hospital-furniture',
    tag: 'Ward Infrastructure',
    title: 'Hospital Furniture',
    items: [
      'Matrix Wheelchairs (Aluminum Alloy / Steel)',
      'Adjustable Rolling Overbed Tables',
      'Ordinary Beds With No Wheels & Privacy Screens',
    ],
    image: wheelchairMatrixImg,
  },
  {
    num: '08',
    id: 'specialized-departments',
    tag: 'Mobility & Therapy',
    title: 'Mobility & Rehabilitation',
    items: [
      'Foldable Rehabilitation Mobility Walkers',
      'Treatment Trolleys 2 Shelves & 3 Shelves',
      'Assisted Living Patient Support Hardware',
    ],
    image: mobilityWalkerImg,
  },
  {
    num: '09',
    id: 'utility-services',
    tag: 'Sterilization & Utility',
    title: 'Supporting & Utility',
    items: [
      'Stainless Steel Steam Sterilizers',
      'Medical Foot-Pedal Waste Bins (Biohazard)',
      'Multi-Tier Mobile Stainless Treatment Trolleys',
    ],
    image: autoclaveSterilizerImg,
  },
];

export default function Home({ onNavigate }) {
  const corePillars = [
    {
      num: '01',
      title: 'Direct Equipment Supply',
      desc: 'Sourcing verified diagnostic and surgical apparatus from world-leading manufacturers conforming to ISO and NDA guidelines.',
    },
    {
      num: '02',
      title: 'Secure National Logistics',
      desc: 'Ensuring uninterrupted, cold-chain compliant delivery of sensitive medical equipment and diagnostic reagents across Uganda.',
    },
    {
      num: '03',
      title: 'On-Site Engineering',
      desc: 'Comprehensive commissioning, preventative maintenance, rapid calibration, and responsive technical support from Bombo Road.',
    },
  ];

  return (
    <div>
      {/* Brand Transition Loader */}
      <LogoLoader duration={1600} />

      {/* Section 1: Hero */}
      <HomeHero />

      {/* ========================================================
          SECTION 2: WHO WE ARE (2-COLUMN SIDE-BY-SIDE SPLIT)
          ======================================================== */}
      <section
        className="bg-[#F8FAFC] border-b border-slate-200 py-12 sm:py-16 lg:py-24"
        aria-labelledby="who-we-are-heading"
      >
        <div className="w-full max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200/90">
            {/* Left Side (6 cols): Who We Are Narrative & CTA */}
            <div
              className="lg:col-span-6 pb-8 lg:pb-0 lg:pr-14 xl:pr-20 flex flex-col justify-between space-y-6 sm:space-y-8"
              data-aos="fade-right"
              data-aos-duration="800"
            >
              <div className="space-y-4 sm:space-y-5">
                <div className="flex items-center space-x-3">
                  <span className="w-8 h-[2.5px] bg-[#21409A]" aria-hidden="true" />
                  <span className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#21409A]">
                    Who We Are &bull; Kampala, Uganda
                  </span>
                </div>

                <h2
                  id="who-we-are-heading"
                  className="text-2xl sm:text-3xl lg:text-[44px] font-bold text-[#111827] tracking-tight sm:tracking-[0.01em] leading-[1.25] sm:leading-[1.22]"
                >
                  Reliable Medical Supply. <br className="hidden sm:inline" />
                  Dedicated <span className="text-[#21409A]">Clinical Support.</span>
                </h2>

                <p className="text-base sm:text-lg text-slate-700 leading-[1.75] sm:leading-[1.85] pt-1">
                  FAB Medical Supplies Ltd. provides diagnostic and therapeutic equipment to hospitals, surgical centers, and laboratories across Uganda. From our central headquarters on Bombo Road, Kampala, we manage the complete equipment lifecycle from international sourcing and delivery to ongoing biomedical maintenance.
                </p>
              </div>

              <div className="pt-2 grid grid-cols-2 sm:flex sm:flex-row items-center gap-2.5 sm:gap-4 w-full sm:w-auto">
                <Link
                  to="/about"
                  className="px-3.5 sm:px-7 py-2.5 sm:py-3.5 bg-[#21409A] hover:bg-[#1B3580] text-white text-xs sm:text-sm font-semibold tracking-wide transition-colors text-center truncate"
                >
                  Learn More About FAB &rarr;
                </Link>
                <Link
                  to="/services"
                  className="px-3.5 sm:px-7 py-2.5 sm:py-3.5 bg-[#ED1C24] hover:bg-[#C8141B] text-white text-xs sm:text-sm font-semibold tracking-wide transition-colors text-center truncate"
                >
                  Our Services
                </Link>
              </div>
            </div>

            {/* Right Side (6 cols): Open Numbered Hairline Ledger */}
            <div
              className="lg:col-span-6 pt-8 lg:pt-0 lg:pl-14 xl:pl-20 space-y-6 sm:space-y-8"
              data-aos="fade-left"
              data-aos-duration="800"
            >
              <div className="space-y-3 sm:space-y-4">
                <div className="flex items-center space-x-3">
                  <span className="w-8 h-[2.5px] bg-[#ED1C24]" aria-hidden="true" />
                  <span className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#ED1C24]">
                    Core Capabilities
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#0F172A] leading-snug">
                  How We Support Facilities
                </h3>
              </div>

              <div className="border-t border-slate-300 divide-y divide-slate-200">
                {corePillars.map((item, idx) => (
                  <div
                    key={item.num}
                    className="py-4 sm:py-6 flex items-start space-x-4 sm:space-x-5"
                    data-aos="fade-up"
                    data-aos-duration="600"
                    data-aos-delay={idx * 100}
                  >
                    <span className="text-xs font-mono font-black text-[#ED1C24] pt-1 shrink-0">
                      {item.num}
                    </span>
                    <div className="space-y-1 sm:space-y-2">
                      <h4 className="text-base sm:text-[17px] font-bold text-[#0F172A] leading-snug">
                        {item.title}
                      </h4>
                      <p className="text-sm sm:text-base text-slate-600 leading-[1.65] sm:leading-[1.8]">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 3: CLINICAL DEPARTMENTS WE EQUIP
          ======================================================== */}
      <section
        className="bg-white border-b border-slate-200 py-12 sm:py-16 lg:py-24"
        aria-labelledby="departments-heading"
      >
        <div className="w-full max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-14">
          {/* Top Header Row with Horizontal Action Buttons */}
          <div
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 lg:pb-14"
            data-aos="fade-up"
            data-aos-duration="750"
          >
            <div className="space-y-3 sm:space-y-4 max-w-2xl">
              <div className="flex items-center space-x-3">
                <span className="w-8 h-[2.5px] bg-[#ED1C24]" aria-hidden="true" />
                <span className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#21409A]">
                  09 Clinical Departments
                </span>
              </div>
              <h2
                id="departments-heading"
                className="text-2xl sm:text-3xl lg:text-[44px] font-bold text-[#111827] tracking-tight sm:tracking-[0.01em] leading-[1.25] sm:leading-[1.22]"
              >
                Clinical Departments <span className="text-[#21409A]">We Equip.</span>
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:flex sm:flex-row items-center gap-2.5 sm:gap-4 w-full sm:w-auto shrink-0">
              <Link
                to="/products"
                className="px-3 sm:px-7 py-2.5 sm:py-3.5 bg-[#21409A] hover:bg-[#1B3580] text-white text-xs sm:text-sm font-semibold tracking-wide transition-colors text-center truncate"
              >
                View All Equipment &rarr;
              </Link>
              <Link
                to="/contact"
                className="px-3 sm:px-7 py-2.5 sm:py-3.5 bg-[#ED1C24] hover:bg-[#C8141B] text-white text-xs sm:text-sm font-semibold tracking-wide transition-colors text-center truncate"
              >
                Request Quotation
              </Link>
            </div>
          </div>

          {/* 3x3 Grid of Cards Matching the Exact Products Page Card Architecture */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {DEPARTMENTS.map((dept, idx) => (
              <Link
                key={dept.id}
                to={`/products/${dept.id}`}
                className="group bg-white border border-slate-200 hover:border-[#21409A] transition-all duration-200 rounded-xs overflow-hidden shadow-xs hover:shadow-md flex flex-col"
                data-aos="fade-up"
                data-aos-duration="650"
                data-aos-delay={(idx % 3) * 100}
              >
                {/* Top: 16:10 Equipment Photography Stage + Floating Pill (Matches ProductCard.jsx) */}
                <div className="w-full aspect-[16/10] bg-white relative overflow-hidden border-b border-slate-100 select-none flex items-center justify-center p-5 sm:p-6">
                  <img
                    src={dept.image}
                    alt={dept.title}
                    width="640"
                    height="400"
                    loading="lazy"
                    decoding="async"
                    className="max-w-full max-h-full w-auto h-auto object-contain object-center transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Floating Top-Left Pill with Red Dot */}
                  <div className="absolute top-2.5 left-2.5 max-w-[85%] bg-white/95 backdrop-blur-xs border border-slate-200 px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-wider text-[#21409A] flex items-center space-x-1.5 rounded-xs shadow-xs z-10">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ED1C24] flex-shrink-0" aria-hidden="true" />
                    <span className="truncate">{dept.tag}</span>
                  </div>
                </div>

                {/* Middle: Bulleted Supplied Equipment List */}
                <div className="px-5 pt-5 pb-3 flex-grow">
                  <ul className="list-disc pl-5 space-y-2 text-[14.5px] text-[#1F2937] leading-[1.7]">
                    {dept.items.map((item, i) => (
                      <li key={i} className="pl-1">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom: Title & Solid Blue VIEW Action Bar (Exact Match to ProductCard.jsx Footer) */}
                <div className="p-4 sm:p-5 border-t border-slate-100 flex items-center justify-between gap-4">
                  <h3 className="font-bold text-[#0F172A] text-base sm:text-[17px] leading-[1.45] group-hover:text-[#21409A] transition-colors">
                    {dept.title}
                  </h3>

                  <span className="flex-shrink-0 inline-flex items-center space-x-1 px-3 py-2 bg-[#21409A] group-hover:bg-[#1B3580] text-white text-[10.5px] sm:text-[11px] font-mono font-bold uppercase tracking-wider transition-colors shadow-xs rounded-xs">
                    <span>VIEW</span>
                    <span
                      className="text-white font-bold transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    >
                      &rarr;
                    </span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 4: COMPLETE HEALTHCARE ECOSYSTEM SCENE
          ======================================================== */}
      <CompleteHealthcareEcosystemScene />
    </div>
  );
}
