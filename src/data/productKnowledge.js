/**
 * Authoritative Clinical Equipment Knowledge Base for FAB Medical Supplies Ltd.
 * 
 * Provides clinically accurate, technically sound medical equipment knowledge
 * for the Product Detail view:
 * - Operating Principles ("How It Works")
 * - Clinical Indications ("What It Is Used For")
 * - Key Features with understated technical icons
 * - Verified Structured Specifications
 */

// Category and product-specific clinical information dictionary
const equipmentKnowledge = {
  // 1. CT Scanner
  'ct-scanner': {
    productType: 'Computed Tomography (CT) Scanner',
    application: 'Multi-Slice Cross-Sectional Diagnostic Imaging',
    clinicalUse: 'Diagnostic Radiology, Trauma Evaluation, Oncology Staging',
    manufacturer: 'Diagnostic Imaging Partner (FAB Verified Supply)',
    overview: 'The Computed Tomography (CT) Scanner is an advanced diagnostic imaging system designed to provide high-resolution, volumetric anatomical imaging. It enables rapid acquisition of cross-sectional slices across all bodily regions with exceptional contrast resolution and spatial clarity.',
    howItWorks: 'The system utilizes a high-frequency X-ray tube mounted on a balanced rotating gantry opposite a curved solid-state detector array. As the gantry rotates rapidly around the patient, fan-beam X-ray pulses attenuate through bodily tissue. Sophisticated computational algorithms reconstruct the resulting attenuation profiles into 2D axial tomograms and 3D volumetric clinical reconstructions.',
    whatItIsUsedFor: [
      'Neurovascular & Head Trauma: Rapid evaluation of acute skull fractures and intracranial hemorrhage.',
      'Oncology Staging & Monitoring: Whole-body contrast-enhanced tumor staging and anatomical lesion tracking.',
      'Thoracic & Pulmonary Imaging: High-resolution evaluation for pulmonary embolism and interstitial lung disease.',
      'Musculoskeletal & Polytrauma: Detailed 3D assessment of complex orthopedic and spinal fractures.',
    ],
    features: [
      {
        title: 'Multi-Slice Diagnostic Clarity',
        description: 'Delivers rapid sub-millimeter axial slice reconstruction for precise diagnostic evaluations.',
        icon: 'scan',
      },
      {
        title: 'Low-Dose Radiation Protocol',
        description: 'Employs intelligent beam filtering and anatomical modulation to minimize patient exposure.',
        icon: 'shield',
      },
      {
        title: 'Continuous High-Speed Gantry',
        description: 'Engineered for smooth mechanical rotation with optimized thermal heat dissipation.',
        icon: 'refresh',
      },
      {
        title: 'DICOM 3.0 Clinical Integration',
        description: 'Seamless network interoperability with hospital PACS workstations and diagnostic archives.',
        icon: 'network',
      },
    ],
    specifications: [
      { label: 'Equipment Classification', value: 'Diagnostic Radiology Imaging System' },
      { label: 'Gantry Configuration', value: 'High-speed continuous slip-ring rotation' },
      { label: 'Patient Couch Capacity', value: 'Up to 205 kg with motorized horizontal & vertical traverse' },
      { label: 'Bore Aperture', value: '70 cm clinical patient aperture' },
      { label: 'Network Interoperability', value: 'Full DICOM 3.0 protocol compliant (PACS / RIS / HIS)' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  // 2. Ultrasound Scanner
  'ultrasound-scanner': {
    productType: 'Diagnostic Ultrasound Scanner (Trolley System)',
    application: 'Real-Time Non-Invasive B-Mode & M-Mode Imaging',
    clinicalUse: 'Abdominal, Obstetrics, Gynecology, Small Parts & Cardiology',
    manufacturer: 'Clinical Sonography Partner (FAB Verified Supply)',
    overview: 'The Ultrasound Scanner is a mobile clinical diagnostic console designed for high-resolution non-invasive imaging across outpatient clinics, imaging suites, and point-of-care departments. It delivers real-time anatomical visualization with intuitive workflow controls.',
    howItWorks: 'Piezoelectric crystals within connected multi-frequency probes emit high-frequency acoustic waves into human tissue. Acoustic impedance differentials between anatomical structures reflect acoustic echoes back to the transducer, which the digital signal processor converts into real-time grayscale B-mode images.',
    whatItIsUsedFor: [
      'Obstetrics & Prenatal Care: Comprehensive gestational age calculation and fetal anatomy scans.',
      'Abdominal Organ Surveys: Diagnostic imaging of the liver, gallbladder, kidneys, pancreas, and spleen.',
      'Gynecological & Pelvic Exams: Detailed pelvic assessments and non-invasive bladder volume monitoring.',
      'Soft Tissue & Small Parts: High-frequency examination of thyroid, breast, and musculoskeletal structures.',
    ],
    features: [
      {
        title: 'Multi-Frequency Probe Support',
        description: 'Accommodates convex, linear, and transvaginal acoustic transducers for broad clinical utility.',
        icon: 'probe',
      },
      {
        title: 'High-Definition LCD Console',
        description: 'Equipped with an adjustable medical-grade monitor with anti-glare wide-angle viewing.',
        icon: 'monitor',
      },
      {
        title: 'Digital Speckle Reduction',
        description: 'Proprietary spatial compounding filters minimize acoustic artifacting and sharpen tissue borders.',
        icon: 'filter',
      },
      {
        title: 'Cine-Loop & Digital Archiving',
        description: 'Instant multi-frame playback with integrated USB image export and patient archiving.',
        icon: 'database',
      },
    ],
    specifications: [
      { label: 'Equipment Classification', value: 'Diagnostic Medical Sonography Console' },
      { label: 'Display Console', value: 'High-resolution adjustable LED/LCD clinical monitor' },
      { label: 'Active Transducer Ports', value: 'Multiple active probe connectors with electronic switching' },
      { label: 'Scanning Modalities', value: 'B, 2B, 4B, B/M, M-Mode' },
      { label: 'Power Requirements', value: '100–240 V AC, 50/60 Hz stable hospital mains' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  // 3. Color Doppler Ultrasound
  'color-doppler-ultrasound': {
    productType: 'Digital Color Doppler Diagnostic Ultrasound System',
    application: 'Hemodynamic Blood Flow & Echocardiographic Evaluation',
    clinicalUse: 'Vascular Surgery, Cardiology, High-Risk Obstetrics, Radiology',
    manufacturer: 'Advanced Sonography Partner (FAB Verified Supply)',
    overview: 'The Color Doppler Ultrasound Scanner is a specialized clinical imaging console that superimposes real-time hemodynamic flow vectors onto standard grayscale anatomical tissue structures, enabling accurate non-invasive vascular and cardiac diagnostics.',
    howItWorks: 'Utilizes the acoustic Doppler shift principle: when ultrasonic sound waves strike moving erythrocytes (red blood cells), the reflected frequency shifts proportionally to flow velocity and direction. Autocorrelation processors calculate these frequency differentials and color-code flow vectors in real time.',
    whatItIsUsedFor: [
      'Peripheral Vascular Assessment: Non-invasive diagnosis of peripheral arterial disease and deep vein thrombosis (DVT).',
      'Carotid & Cerebral Flow: Measurement of carotid artery stenosis and cerebrovascular blood flow velocity.',
      'Transthoracic Echocardiography: Real-time evaluation of cardiac valve function and ventricular ejection fraction.',
      'High-Risk Obstetric Doppler: Monitoring maternal-fetal umbilical and middle cerebral artery resistance indices.',
    ],
    features: [
      {
        title: 'Triplex Mode Imaging',
        description: 'Simultaneous synchronized B-mode, Color Flow, and Spectral Pulsed-Wave Doppler display.',
        icon: 'pulse',
      },
      {
        title: 'Continuous Wave Doppler',
        description: 'Captures high-velocity cardiac blood flow without spectral aliasing distortion.',
        icon: 'activity',
      },
      {
        title: 'Tissue Harmonic Imaging',
        description: 'Leverages non-linear acoustic harmonics to improve signal-to-noise ratio in difficult patients.',
        icon: 'wave',
      },
      {
        title: 'Ergonomic Mobility Chassis',
        description: 'Counterbalanced articulating display arm with four hospital-grade locking castor wheels.',
        icon: 'mobility',
      },
    ],
    specifications: [
      { label: 'Equipment Classification', value: 'Color Doppler Diagnostic Ultrasound' },
      { label: 'Doppler Modalities', value: 'Color Doppler (CFM), Power Doppler (PDI), PW, CW, Directional PDI' },
      { label: 'Dynamic Range', value: 'Adjustable wide-band dynamic range (>150 dB)' },
      { label: 'Connectivity', value: 'DICOM 3.0, Ethernet RJ-45, High-Speed USB 3.0' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  // 4. Patient Monitor ICU
  'patient-monitor-icu': {
    productType: 'Intensive Care Multi-Parameter Patient Monitor',
    application: 'Continuous Real-Time Vital Signs Hemodynamic Surveillance',
    clinicalUse: 'Intensive Care Unit (ICU), High Dependency Unit (HDU), Recovery',
    manufacturer: 'Critical Care Monitoring Partner (FAB Verified Supply)',
    overview: 'The ICU Patient Monitor is an essential clinical surveillance instrument designed for the continuous, uninterrupted monitoring of critically ill patients. It provides clear, configurable waveform tracings and numerical vital sign data with programmable audible and visual clinical alarm boundaries.',
    howItWorks: 'Detects biological physiological signals through specialized transcutaneous sensors, including silver/silver-chloride ECG leads, optical pulse oximeter finger probes, pneumatic oscillometric blood pressure cuffs, and thermistor temperature probes. Embedded microcontrollers filter bio-noise and compute live cardiac rates, perfusion indexes, and oxygenation levels.',
    whatItIsUsedFor: [
      'Continuous ECG Surveillance: Real-time 3-lead or 5-lead electrocardiography and arrhythmia detection.',
      'Automated Blood Pressure (NIBP): Programmable cyclic non-invasive systolic, diastolic, and mean arterial readings.',
      'Arterial Oxygenation (SpO2): Continuous pulse oximetry and peripheral perfusion plethysmogram tracking.',
      'Multi-Channel Vital Telemetry: Simultaneous core body temperature, respiration rate, and critical care alarm monitoring.',
    ],
    features: [
      {
        title: 'Multi-Parameter Waveform Display',
        description: 'High-contrast medical color screen with up to 8 configurable simultaneous physiological waveforms.',
        icon: 'monitor',
      },
      {
        title: 'Multi-Tiered Alarm Hierarchy',
        description: 'Audible and 360-degree flashing visual alarm alerts categorized by physiological urgency.',
        icon: 'bell',
      },
      {
        title: 'Internal Battery Backup',
        description: 'Heavy-duty rechargeable lithium battery enables continuous monitoring during in-hospital patient transport.',
        icon: 'battery',
      },
      {
        title: 'Extended Trend Data Memory',
        description: 'Stores up to 120 hours of detailed numerical and graphical physiological trend history.',
        icon: 'history',
      },
    ],
    specifications: [
      { label: 'Equipment Classification', value: 'Intensive Care Multi-Parameter Vital Signs Monitor' },
      { label: 'Standard Parameters', value: 'ECG, NIBP, SpO2, Pulse Rate, Respiration Rate, Dual-Channel Temp' },
      { label: 'Display Size', value: '12.1-inch color TFT medical LCD with anti-glare treatment' },
      { label: 'Battery Runtime', value: 'Integrated lithium-ion backup (>4 hours operating time)' },
      { label: 'Clinical Standards', value: 'Defibrillation proof and electro-surgical interference protection' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  // 5. Oxygen Concentrator
  'oxygen-concentrator': {
    productType: 'Medical-Grade Molecular Sieve Oxygen Concentrator',
    application: 'Continuous High-Purity Supplemental Oxygen Generation',
    clinicalUse: 'Emergency, Ward Care, Pediatric Units, Post-Operative Recovery',
    manufacturer: 'Respiratory Medical Partner (FAB Verified Supply)',
    overview: 'The Medical Oxygen Concentrator is a continuous respiratory therapy unit that extracts medical-grade oxygen directly from ambient room air, providing a safe, reliable, and cost-effective alternative to pressurized oxygen cylinders for clinical care facilities.',
    howItWorks: 'Operates on Pressure Swing Adsorption (PSA) technology. Ambient air is drawn through high-efficiency particulate air filters, compressed, and directed into dual zeolite molecular sieve beds. Under pressure, zeolite minerals selectively adsorb atmospheric nitrogen molecules, allowing high-purity medical oxygen (93% ± 3%) to flow through to the delivery regulator.',
    whatItIsUsedFor: [
      'Acute Hypoxia & Respiratory Distress: Continuous supplemental oxygen delivery for hypoxic inpatient and emergency cases.',
      'Chronic Pulmonary Support: Long-term oxygen therapy in chronic obstructive pulmonary disease (COPD) management.',
      'Pediatric & Neonatal Wards: Controlled low-flow oxygenation for pediatric pneumonia and neonatal stabilization.',
      'Backup Ward Oxygen Supply: Independent bedside oxygen generation during cylinder or pipeline shortages.',
    ],
    features: [
      {
        title: 'Continuous High Flow Output',
        description: 'Delivers steady, adjustable flow rates up to 10 liters per minute with consistent purity.',
        icon: 'wind',
      },
      {
        title: 'Integrated Oxygen Purity Sensor',
        description: 'Continuous ultrasonic sensor verifies oxygen concentration above 90% in real time.',
        icon: 'gauge',
      },
      {
        title: 'Low Operating Sound Level',
        description: 'Precision acoustic insulation ensures quiet operation conducive to patient ward recovery.',
        icon: 'volume',
      },
      {
        title: 'Heavy-Duty Industrial Compressor',
        description: 'Engineered for continuous 24/7 clinical operation with thermal overload safety protection.',
        icon: 'cpu',
      },
    ],
    specifications: [
      { label: 'Equipment Classification', value: 'Stationary Medical Oxygen Generator' },
      { label: 'Oxygen Concentration', value: '93% ± 3% across entire flow spectrum' },
      { label: 'Flow Rate Range', value: '0.5 to 10 L/min adjustable via calibrated flowmeter' },
      { label: 'Outlet Pressure', value: '0.04 to 0.07 MPa clinical delivery pressure' },
      { label: 'Filtration System', value: 'Multi-stage coarse air intake filter, fine particle filter, bacteria filter' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  // 6. Autoclave Benchtop
  'autoclave-benchtop': {
    productType: 'Class B High-Pressure Benchtop Steam Sterilizer',
    application: 'Pressurized Saturated Steam Autoclave Sterilization',
    clinicalUse: 'Dental Clinics, Minor Surgery Theatres, Laboratories, OPD',
    manufacturer: 'Sterilization Technology Partner (FAB Verified Supply)',
    overview: 'The Benchtop Autoclave is a compact, high-precision Class B steam sterilizer engineered for the complete microbial eradication of surgical instruments, hollow lumens, dental handpieces, and heat-resistant medical apparatus.',
    howItWorks: 'Employs a fractionated pre-vacuum air removal pump to evacuate ambient air from the sealed pressure chamber, ensuring complete penetration of saturated steam into porous and hollow instrument loads. The chamber maintains pressurized saturated steam at 134°C or 121°C for a validated duration, followed by post-vacuum drying.',
    whatItIsUsedFor: [
      'Surgical Instrument Trays: High-pressure steam sterilization of wrapped and unwrapped metal surgical instruments.',
      'Dental & Minor Theatre Kits: Rapid turnaround sterilization for dental handpieces, extraction sets, and probes.',
      'Laboratory Glassware & Media: Microbiological decontamination of culture flasks, pipettes, and heat-stable labware.',
      'Sterile Dressings & Packs: Preparation of hospital gauze packs, surgical drapes, and maternity procedure kits.',
    ],
    features: [
      {
        title: 'Fractionated Pre-Vacuum Pump',
        description: 'Removes air pockets from complex hollow instruments for 100% steam contact.',
        icon: 'vacuum',
      },
      {
        title: 'Microprocessor Cycle Automation',
        description: 'Pre-programmed validated cycles for solid, hollow, porous, and liquid sterilizing.',
        icon: 'cpu',
      },
      {
        title: 'Integrated Thermal Micro-Printer',
        description: 'Automatically records cycle time, temperature, and pressure for sterilization compliance.',
        icon: 'printer',
      },
      {
        title: 'Dual Safety Interlock Door',
        description: 'Electronic and mechanical pressure sensors prevent door opening while pressurized.',
        icon: 'lock',
      },
    ],
    specifications: [
      { label: 'Sterilizer Classification', value: 'EN 13060 Class B Hospital-Grade Autoclave' },
      { label: 'Chamber Material', value: 'Medical-grade 304/316 seamless stainless steel' },
      { label: 'Operating Temperatures', value: '121°C (unwrapped/liquid) and 134°C (rapid wrapped)' },
      { label: 'Drying System', value: 'Deep vacuum thermal drying with residual humidity < 0.2%' },
      { label: 'Safety Protections', value: 'Over-pressure safety relief valve, thermal cutoff fuse, dual door locks' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  // 6. Blood Pressure Monitors
  'blood-pressure-monitors': {
    productType: 'Diagnostic Blood Pressure Monitor (Aneroid / Digital)',
    application: 'Non-Invasive Arterial Blood Pressure Measurement (NIBP)',
    clinicalUse: 'Outpatient Consultations, Inpatient Wards, Emergency Triage',
    manufacturer: 'Clinical Diagnostic Instruments (FAB Verified Supply)',
    overview: 'The Blood Pressure Monitor is a clinical diagnostic instrument engineered for precise, rapid, and repeatable non-invasive measurement of systolic and diastolic blood pressure across adult and pediatric patients.',
    howItWorks: 'Utilizes precision inflatable cuffs coupled with a sensitive aneroid gauge mechanism or high-accuracy digital oscillometric pressure transducer to detect arterial pulse wave dynamics and acoustic Korotkoff sounds, yielding validated systolic and diastolic pressure readings.',
    whatItIsUsedFor: [
      'Outpatient Consultations: Routine arterial blood pressure checks and vital sign screenings.',
      'Hypertension Management: Clinical diagnosis, therapeutic monitoring, and patient follow-up.',
      'Emergency Department Triage: Rapid hemodynamic assessment during acute patient admission.',
      'Pre- & Post-Operative Care: Bedside blood pressure monitoring before and after clinical procedures.',
    ],
    features: [
      {
        title: 'Clinical Measurement Precision',
        description: 'Engineered and calibrated to deliver validated readings within ±3 mmHg.',
        icon: 'pulse',
      },
      {
        title: 'Multi-Size Cuff Compatibility',
        description: 'Supports standard adult, large adult, and pediatric hook-and-loop cuffs.',
        icon: 'shield',
      },
      {
        title: 'Shock-Resistant Housing',
        description: 'Constructed with impact-resistant casing suitable for high-traffic clinics.',
        icon: 'check',
      },
      {
        title: 'Clear High-Contrast Display',
        description: 'Features large, legible dial graduation or backlit digital LCD readout.',
        icon: 'monitor',
      },
    ],
    specifications: [
      { label: 'Equipment Classification', value: 'Non-Invasive Blood Pressure (NIBP) Diagnostic Instrument' },
      { label: 'Measurement Range', value: 'Systolic: 60–255 mmHg | Diastolic: 30–200 mmHg | Pulse: 40–200 bpm' },
      { label: 'Pressure Accuracy', value: '±3 mmHg across full calibrated clinical scale' },
      { label: 'Cuff Construction', value: 'Latex-free antimicrobial nylon with secure hook-and-loop closure' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  // 7. Sphygmomanometer
  'sphygmomanometer': {
    productType: 'Clinical Aneroid Sphygmomanometer',
    application: 'Manual Auscultatory Blood Pressure Measurement',
    clinicalUse: 'Outpatient Clinics, Doctor Consultation Rooms, Ward Triage',
    manufacturer: 'Diagnostic Instrument Partner (FAB Verified Supply)',
    overview: 'The Sphygmomanometer is a standard clinical manual blood pressure instrument designed for reliable auscultatory systolic and diastolic pressure assessment in hospital and clinical settings.',
    howItWorks: 'A calibrated inflation cuff compresses the brachial artery while the clinician listens for Korotkoff sounds through a stethoscope, reading exact pressure thresholds from a precision aneroid manometer gauge.',
    whatItIsUsedFor: [
      'Manual Auscultatory Verification: Gold-standard manual systolic and diastolic blood pressure measurement.',
      'General Practice Examinations: Physical health screenings across outpatient consultation rooms.',
      'Emergency Triage Assessment: Rapid bedside hemodynamic evaluation without electrical power.',
      'Cardiovascular Follow-Up: Ongoing monitoring of hypertensive and cardiac patients.',
    ],
    features: [
      {
        title: 'Precision Aneroid Gauge',
        description: 'Certified manometer mechanism with clear 300 mmHg dial graduations.',
        icon: 'pulse',
      },
      {
        title: 'Ergonomic Inflation Bulb',
        description: 'Ribbed latex-free rubber bulb with fine-control chromium air release valve.',
        icon: 'refresh',
      },
      {
        title: 'Durable Washable Cuff',
        description: 'Constructed from heavy-duty nylon fabric resistant to routine clinic wear.',
        icon: 'shield',
      },
      {
        title: 'Protective Storage Case',
        description: 'Supplied with a zippered travel case for secure mobile clinic transport.',
        icon: 'check',
      },
    ],
    specifications: [
      { label: 'Equipment Classification', value: 'Manual Aneroid Sphygmomanometer (EN ISO 81060-1)' },
      { label: 'Pressure Scale', value: '0 to 300 mmHg with 2 mmHg interval markings' },
      { label: 'Air Valve', value: 'Spring-loaded precision thumb valve for controlled deflation' },
      { label: 'Arm Circumference', value: 'Standard adult cuff 22–32 cm (additional sizes optional)' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  // Suction Machine
  'portable-suction-machine': {
    productType: 'Portable Clinical Electric Suction Machine',
    application: 'Emergency Airway Clearance, Surgical Aspiration & Secretion Removal',
    clinicalUse: 'Operating Theatres, Emergency/ICU, Ambulance Field Units, Minor Surgery Suites',
    manufacturer: 'Clinical Suction Systems Partner (FAB Verified Supply)',
    overview: 'The Portable Suction Machine is a compact, high-efficiency medical aspiration unit weighing only 7.6kg with a space-saving hidden suction bottle architecture. Engineered for emergency and outdoor hospital use, it delivers a powerful air flow rate greater than 15L/min with advanced overflow protection to prevent pus and mucus leakage. Certified by CE, FDA, and ISO13485, every unit undergoes 100% inspection and is backed by a 1-year warranty.',
    howItWorks: 'Driven by an oil-free clinical vacuum pump generating airflow exceeding 15L/min through a collection jar with a hidden bottle mount. Air and biological liquids are drawn under negative pressure through patient suction tubing, while an advanced multi-stage overflow protection valve automatically blocks liquid ingress, preventing pus, mucus, or fluids from entering the internal mechanism.',
    howSteps: [
      {
        num: '01',
        title: 'Compact Emergency Deployment',
        desc: 'Lightweight at 7.6kg with a recessed hidden suction bottle architecture, the unit deploys instantly in emergency rooms, surgical theatres, or outdoor field scenarios.',
      },
      {
        num: '02',
        title: 'High Airflow Vacuum Aspiration',
        desc: 'Delivers an airflow rate greater than 15L/min with collection jar, rapidly generating controlled negative pressure to evacuate blood, pus, and secretions.',
      },
      {
        num: '03',
        title: 'Advanced Overflow Protection & Containment',
        desc: 'Integrated overflow mechanism stops fluid ingress into internal pump components, safeguarding motor hygiene under CE, FDA, and ISO13485 compliance.',
      },
    ],
    whatItIsUsedFor: [
      'Emergency & Outdoor Field Care: Immediate airway clearance and patient resuscitation in mobile triage, ambulances, and remote field medical response.',
      'Operating Theatre & Surgical Aspiration: Rapid continuous suctioning of blood, irrigation fluids, and tissue debris with >15L/min airflow rate.',
      'Inpatient Ward & Secretion Clearance: Relieving respiratory obstruction by evacuating thick mucus, pus, and fluids with advanced overflow safety.',
      'Custom Clinical Outfitting (OEM/ODM): Versatile medical suction systems customizable for hospital departments with 100% pre-shipment inspection.',
    ],
    highlights: [
      { title: 'Compact and Portable Design', description: 'Lightweight at 7.6kg with hidden suction bottle, ideal for emergency and outdoor use.' },
      { title: 'Advanced Overflow Protection', description: 'Prevents pus and mucus from leaking into the machine, ensuring safety and hygiene.' },
      { title: 'High Air Flow Rate', description: 'Delivers air flow rate greater than 15L/min with jar for efficient suction.' },
      { title: 'Comprehensive Certifications', description: 'Certified by CE, FDA, and ISO13485 for medical safety and compliance.' },
      { title: '1-Year Warranty Coverage', description: 'Includes 1-year warranty for peace of mind and product reliability.' },
      { title: 'OEM and ODM Services', description: 'Offers full customization, minor customization, and flexible customization options.' },
      { title: '100% Product Inspection', description: 'Every unit undergoes visual and functional inspection before shipping.' },
    ],
    features: [
      {
        title: 'Compact and Portable Design',
        description: 'Lightweight at 7.6kg with hidden suction bottle, ideal for emergency and outdoor use.',
        icon: 'maximize',
      },
      {
        title: 'Advanced Overflow Protection',
        description: 'Prevents pus and mucus from leaking into the machine, ensuring safety and hygiene.',
        icon: 'shield',
      },
      {
        title: 'High Air Flow Rate',
        description: 'Delivers air flow rate greater than 15L/min with jar for efficient suction.',
        icon: 'sliders',
      },
      {
        title: 'Comprehensive Certifications',
        description: 'Certified by CE, FDA, and ISO13485 for medical safety and compliance.',
        icon: 'award',
      },
      {
        title: '1-Year Warranty Coverage',
        description: 'Includes 1-year warranty for peace of mind and product reliability.',
        icon: 'check',
      },
      {
        title: 'OEM and ODM Services',
        description: 'Offers full customization, minor customization, and flexible customization options.',
        icon: 'refresh',
      },
      {
        title: '100% Product Inspection',
        description: 'Every unit undergoes visual and functional inspection before shipping.',
        icon: 'tool',
      },
    ],
    specifications: [
      { label: 'Weight & Portability', value: 'Lightweight at 7.6kg with hidden suction bottle (emergency and outdoor ready)' },
      { label: 'Air Flow Rate', value: 'Greater than 15L/min with jar for efficient suction' },
      { label: 'Overflow Protection', value: 'Advanced overflow protection preventing pus & mucus from leaking into machine' },
      { label: 'Certifications', value: 'CE, FDA, and ISO13485 certified for medical safety and compliance' },
      { label: 'Warranty Coverage', value: '1-Year warranty for peace of mind and product reliability' },
      { label: 'OEM & ODM Customization', value: 'Full customization, minor customization, and flexible options' },
      { label: 'Inspection Standard', value: '100% visual and functional inspection before shipping' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },
  'suction-machine-theatre': {
    productType: 'Portable Clinical Electric Suction Machine',
    application: 'Surgical Aspiration, Airway Clearance & Fluid Removal',
    clinicalUse: 'Operating Theatres, Emergency/ICU, Minor Surgery Suites',
    manufacturer: 'Clinical Suction Systems Partner (FAB Verified Supply)',
    overview: 'The Portable Suction Machine is a high-vacuum, high-flow medical aspiration unit engineered for rapid clearance of blood, secretions, and fluids during surgical interventions and emergency airway procedures.',
    howItWorks: 'Driven by an oil-free piston vacuum pump that draws air rapidly from a sealed polycarbonate collection jar.',
    whatItIsUsedFor: [
      'Intraoperative Surgical Aspiration: Evacuating blood and bodily fluids to preserve a clear operating field.',
      'Emergency Airway Clearance: Removing mucus, vomitus, and secretions in trauma and resuscitation.',
    ],
    features: [
      {
        title: 'Oil-Free Piston Pump',
        description: 'Lubrication-free pump design ensures clean exhaust with minimal routine maintenance requirements.',
        icon: 'tool',
      },
    ],
    specifications: [
      { label: 'Equipment Classification', value: 'High-Vacuum / High-Flow Medical Suction Apparatus' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  // Theatre Ceiling Lights
  'theatre-ceiling-lights': {
    productType: '200,000 Lux Shadow-Free Ceiling LED Operating Theatre Light (3500K–5000K)',
    application: 'Shadowless Surgical Cavity Illumination & True-Color Tissue Visualization',
    clinicalUse: 'General Surgery, Orthopedics, Neurosurgery, Cardiovascular, Gynecology & Trauma Theatres',
    manufacturer: 'Surgical Lighting Partner (FAB Verified Supply)',
    overview: 'The Theatre Ceiling Lights system delivers up to 200,000 Lux of uniform, shadow-free surgical illumination engineered for unobstructed visibility across complex operative procedures. Featuring accurate tissue color reproduction to support surgical precision and safety, flexible 3500K–5000K color temperature tuning, an ultra-long LED lifespan up to 80,000 hours, and a responsive multi-joint arm for stable, exact beam positioning, it offers dependable energy-efficient performance across diverse operating theatre scenarios.',
    howItWorks: 'High-efficiency LED clusters rated up to 80,000 hours focus up to 200,000 Lux of overlapping, shadow-free light across the surgical field while accurately reproducing natural tissue tones. Mounted on a balanced multi-joint articulated arm for drift-free stability, clinicians adjust color temperature smoothly from 3500K to 5000K to optimize vascular and tissue contrast for each procedure.',
    howSteps: [
      {
        num: '01',
        title: 'Multi-Joint Arm Positioning',
        desc: 'Move the multi-joint articulated ceiling arm effortlessly into the exact operative angle needed, achieving stable, drift-free light suspension.',
      },
      {
        num: '02',
        title: '200,000 Lux & 3500K–5000K Calibration',
        desc: 'Dial illumination intensity up to 200,000 Lux and adjust color temperature across 3500K–5000K to suit surgical tissue depth and surgeon preference.',
      },
      {
        num: '03',
        title: 'True-Color Shadowless Visualization',
        desc: 'Operate with uniform, shadow-free clarity and accurate tissue color reproduction backed by stable, energy-efficient 80,000-hour LED performance.',
      },
    ],
    whatItIsUsedFor: [
      'Deep-Cavity & Complex General Surgery: Delivering up to 200,000 Lux of uniform, shadow-free light into abdominal, pelvic, and thoracic surgical sites.',
      'Vascular, Plastic & Micro-Surgical Precision: Accurately reproducing tissue colors across arteries, nerves, and organs to support precise clinical judgment and operation safety.',
      'Multi-Specialty Operating Theatre Customization: Adapting instantly between warm and cool daylight hues with flexible 3500K–5000K adjustment for diverse specialties.',
      'High-Uptime Hospital Theatre Infrastructure: Minimizing maintenance downtime and power draw with long-lasting 80,000-hour energy-efficient LED modules and stable multi-joint positioning.',
    ],
    highlights: [
      { title: '200,000 Lux Shadow-Free Lighting', description: 'Delivers up to 200,000 Lux with uniform, shadow-free lighting, ensuring clear visibility throughout surgical procedures.' },
      { title: 'Accurate Tissue Color Reproduction', description: 'Accurately reproduces tissue colors, helping surgeons make precise judgments and improving operation safety.' },
      { title: '3500K–5000K Color Temperature', description: 'Flexible 3500K–5000K adjustment to meet different surgical environments and doctor preferences.' },
      { title: '80,000-Hour LED Lifespan', description: 'LED lifespan up to 80,000 hours, reducing maintenance costs while ensuring stable and energy-efficient performance.' },
      { title: 'Multi-Joint Articulated Arm', description: 'Multi-joint arm design allows precise positioning and stable operation, suitable for various surgical scenarios.' },
    ],
    features: [
      {
        title: '200,000 Lux Shadow-Free Lighting',
        description: 'Uniform, shadow-free lighting up to 200,000 Lux ensuring clear visibility throughout surgical procedures.',
        icon: 'sun',
      },
      {
        title: 'Accurate Tissue Color Reproduction',
        description: 'Accurately reproduces tissue colors to assist surgeon judgment and enhance operation safety.',
        icon: 'eye',
      },
      {
        title: '3500K–5000K Color Temperature',
        description: 'Flexible 3500K–5000K adjustment tailored to surgical environments and clinician preference.',
        icon: 'sliders',
      },
      {
        title: '80,000-Hour LED Lifespan',
        description: 'Up to 80,000 hours LED service life reducing maintenance costs with energy-efficient stability.',
        icon: 'clock',
      },
      {
        title: 'Multi-Joint Articulated Arm',
        description: 'Multi-joint arm structure enables precise positioning and stable operation across surgical setups.',
        icon: 'refresh',
      },
    ],
    specifications: [
      { label: 'Illuminance Output', value: 'Up to 200,000 Lux uniform, shadow-free surgical illumination' },
      { label: 'Tissue Color Rendering', value: 'Accurate tissue color reproduction for precise judgment and safety' },
      { label: 'Color Temperature Range', value: 'Flexible 3500K–5000K adjustable spectrum' },
      { label: 'LED Lifespan', value: 'Up to 80,000 hours energy-efficient service life' },
      { label: 'Suspension & Positioning', value: 'Multi-joint articulated arm for precise, stable positioning' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },
  'led-theatre-lights': {
    productType: 'Ceiling-Mounted Surgical LED Theatre Lighting System',
    application: 'Shadowless Operating Theatre Cavity Illumination',
    clinicalUse: 'General Surgery, Orthopedics, Neurosurgery, Laparoscopy Suites',
    manufacturer: 'Surgical Lighting Partner (FAB Verified Supply)',
    overview: 'The Theatre Ceiling Lights system is a high-performance surgical illumination console delivering pure white, shadow-free illumination across operating cavities.',
    howItWorks: 'An array of high-efficiency surgical LED diodes arranged in multi-lens optical domes focuses light beams onto the surgical field.',
    whatItIsUsedFor: [
      'Deep Cavity Surgery: Penetrating illumination into abdominal, thoracic, and pelvic operative sites.',
    ],
    features: [
      {
        title: 'Shadowless Optical Matrix',
        description: 'Multi-cluster LED arrangement delivers homogeneous illumination even during obstruction.',
        icon: 'sun',
      },
    ],
    specifications: [
      { label: 'Equipment Classification', value: 'Surgical Operating Light System (IEC 60601-2-41)' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  // Clinical Vein Finders
  'vein-finders': {
    productType: 'Handheld 6-LED Red Transillumination Vein Finder',
    application: 'Subcutaneous Vein Visualization & Venipuncture / IV Access Guidance',
    clinicalUse: 'Phlebotomy, Pediatrics, Geriatrics, Emergency Triage, OPD & Difficult-Access IV Starts',
    manufacturer: 'Diagnostic Innovations Partner (FAB Verified Supply)',
    overview:
      'A pocket-sized handheld vascular transilluminator built with a durable gold anodized aluminum body (approx. 11 cm long) and a linear 6-LED red/near-infrared array (~625 nm wavelength). Powered by a built-in USB rechargeable battery with a tip rotary/push intensity switch and supplied in a padded metal tin case, it helps clinicians clearly visualize superficial veins on hands, wrists, and arms prior to blood draws or IV cannulation.',
    howItWorks:
      'Six independent high-intensity red/near-infrared LEDs (~625 nm) penetrate shallow subcutaneous tissue when held gently against or angled over the skin. Deoxygenated hemoglobin absorbs these wavelengths more strongly than surrounding fat and tissue, projecting superficial veins as distinct dark lines against a bright glowing red backdrop.',
    howSteps: [
      {
        num: '01',
        title: 'Power On & Intensity Tuning',
        desc: 'Remove the 11 cm gold anodized unit from its padded metal tin case, turn it on via the rotary/push switch at the tip, and adjust brightness to suit ambient room lighting and skin depth.',
      },
      {
        num: '02',
        title: '6-LED Subcutaneous Transillumination',
        desc: 'Position the linear 6-LED strip gently over the hand, wrist, or forearm so ~625 nm red/near-infrared light illuminates the tissue and outlines superficial veins as clear dark paths.',
      },
      {
        num: '03',
        title: 'Targeted Venipuncture & Wipe-Down',
        desc: 'Proceed with first-attempt blood collection or IV insertion along the mapped vessel path, then wipe clean the smooth aluminum body and return it to the padded case or recharge via USB.',
      },
    ],
    whatItIsUsedFor: [
      'Pediatric & Geriatric Venipuncture: Visualizing small, fragile, or deep-seated superficial veins on pediatric and elderly patients to reduce painful repeat needle sticks.',
      'Difficult-Access IV Cannulation: Guiding catheter placement in dehydrated, edematous, or difficult vascular access patients on hands, wrists, and arms.',
      'Routine Outpatient Phlebotomy: Speeding up diagnostic venipuncture workflows in outpatient labs, blood collection bays, and hospital wards.',
      'Portable Ward & Triage Vascular Rounds: Providing rapid pocket-carry vein mapping during ward rounds and emergency triage with USB rechargeability and protective metal tin storage.',
    ],
    highlights: [
      {
        title: '6-LED Red Transillumination Array',
        description:
          'Uses six independent high-intensity red/near-infrared LEDs (typically around 625 nm wavelength) arranged in a linear strip to penetrate subcutaneous tissue, making superficial veins appear as dark lines against a glowing red backdrop.',
      },
      {
        title: 'Durable Gold Anodized Aluminum Body',
        description:
          'Built from lightweight, heat-dissipating aluminum alloy (approx. 11 cm long) that resists wear and is easy to wipe clean between patients.',
      },
      {
        title: 'USB Rechargeable Battery',
        description:
          'Features a built-in rechargeable battery with an included USB charging cable and a rotary/push switch at the tip for adjustable light intensity.',
      },
      {
        title: 'Clinical Applications',
        description:
          'Assists nurses, phlebotomists, and clinicians in locating veins on the hands, wrists, and arms—particularly helpful for pediatric, geriatric, or difficult-access patients during blood draws and IV starts.',
      },
      {
        title: 'Protective Storage Case',
        description:
          'Supplied in a padded metal tin case to protect the LED lens and housing during transport or ward rounds.',
      },
    ],
    features: [
      {
        title: '6-LED Red Transillumination Array',
        description: 'Six ~625 nm linear LEDs reveal superficial veins as dark lines over a glowing red field.',
        icon: 'search',
      },
      {
        title: 'Gold Anodized Aluminum Body',
        description: 'Lightweight ~11 cm heat-dissipating alloy body resists wear and wipes clean easily.',
        icon: 'shield',
      },
      {
        title: 'USB Rechargeable & Adjustable',
        description: 'Built-in rechargeable battery, USB cable, and tip rotary/push brightness switch.',
        icon: 'battery',
      },
      {
        title: 'Hand, Wrist & Arm Vein Mapping',
        description: 'Ideal for pediatric, geriatric, and difficult-access venipuncture and IV starts.',
        icon: 'activity',
      },
      {
        title: 'Padded Metal Tin Storage Case',
        description: 'Protects the LED lens array and anodized body between ward rounds and transport.',
        icon: 'check',
      },
    ],
    specifications: [
      { label: 'Light Source & Wavelength', value: '6 independent high-intensity red/near-infrared LEDs (~625 nm linear strip)' },
      { label: 'Body Material & Size', value: 'Lightweight, heat-dissipating gold anodized aluminum alloy (approx. 11 cm long)' },
      { label: 'Power & Control', value: 'Built-in USB rechargeable battery (USB cable included) with tip rotary/push dimming switch' },
      { label: 'Clinical Target Sites', value: 'Hands, wrists, and arms for pediatric, geriatric, and difficult-access blood draws & IV starts' },
      { label: 'Packaging & Protection', value: 'Supplied in a padded metal tin storage case' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },
  'vein-finder-clinical': {
    productType: 'Handheld Clinical Vein Illumination Device',
    application: 'Subcutaneous Vein Visualization & Vascular Mapping',
    clinicalUse: 'Phlebotomy, Pediatrics, Emergency Triage, Oncology Infusions',
    overview: 'Vein Finders are portable transillumination devices that assist healthcare workers in locating veins quickly.',
    howItWorks: 'The unit emits targeted optical wavelengths that are preferentially absorbed by blood vessels.',
    whatItIsUsedFor: ['Pediatric & Neonatal Venipuncture: Locating fragile veins.'],
    features: [{ title: 'Optical LED Matrix', description: 'Focused multi-LED emitters.', icon: 'search' }],
    specifications: [{ label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' }],
  },

  // Waste Bins
  'waste-bins': {
    productType: 'FDA-Approved PP Hands-Free Pedal Clinical Waste Bins (15L–60L)',
    application: 'Infection Control, Hands-Free Waste Containment & Clinical Hygiene Management',
    clinicalUse: 'Hospital Wards, Operating Theatres, Diagnostic Laboratories, OPD Clinics, Isolation Rooms',
    manufacturer: 'Certified Hospital Sanitation Partner (FAB Verified Supply)',
    overview: 'The Waste Bins range is constructed from FDA-approved PP plastic via seamless one-time injection molding for superior toughness, anti-aging durability, and clinical hygiene. Holding ISO13485, CE, and FDA certifications, each receptacle features hands-free foot-pedal actuation paired with a tightly sealed closed anti-odor system across versatile 15L, 20L, 30L, 40L, 50L, and 60L capacities, with full OEM/ODM customization available.',
    howItWorks: 'Engineered with one-time injection molded FDA-approved PP plastic walls that resist impact, chemical cleaning, and material aging. Stepping gently on the mechanical foot pedal opens the lid hands-free to eliminate touch contamination, while releasing the pedal engages the tightly sealed closed anti-odor barrier to isolate clinical waste safely across 15L–60L capacity configurations.',
    howSteps: [
      {
        num: '01',
        title: 'Capacity Selection & Bag Lining',
        desc: 'Deploy the required bin volume (15L, 20L, 30L, 40L, 50L, or 60L) constructed from one-time injection molded FDA-approved PP plastic and insert a clinical waste liner.',
      },
      {
        num: '02',
        title: 'Hands-Free Pedal Actuation',
        desc: 'Depress the foot pedal to lift the hinged lid cleanly without hand contact, preventing cross-contamination during clinical waste disposal.',
      },
      {
        num: '03',
        title: 'Tight-Seal Anti-Odor Closure',
        desc: 'Release the foot pedal so the precision-molded lid snaps closed into its tight anti-odor seal under ISO13485, CE, and FDA hygiene compliance.',
      },
    ],
    whatItIsUsedFor: [
      'Infection-Free Hospital Ward Disposal: Hands-free pedal actuation preventing hand-touch pathogen transfer in inpatient rooms, nursing stations, and isolation units.',
      'Operating Theatre & Lab Waste Containment: High-toughness, one-time injection molded FDA-approved PP bins available in 15L to 60L sizes for soiled dressings and lab disposables.',
      'Odor-Controlled OPD & Outpatient Clinics: Tightly sealed closed anti-odor lid system keeping consultation rooms, waiting bays, and treatment suites hygienic and fresh.',
      'Custom Hospital & Institutional Outfitting (OEM/ODM): Flexible customization from client samples or facility designs under full ISO13485, CE, and FDA quality certification.',
    ],
    highlights: [
      { title: 'FDA Approved Material', description: 'Constructed from FDA approved PP plastic ensuring safety and hygiene.' },
      { title: 'Multiple Capacity Options', description: 'Available in 15L, 20L, 30L, 40L, 50L, and 60L sizes to fit various needs.' },
      { title: 'Customization Support', description: 'OEM/ODM welcome with full customization options from samples or designs.' },
      { title: 'Hygienic Design', description: 'Hands-free pedal operation and closed anti-odor system with tight seal.' },
      { title: 'Durable Construction', description: 'One-time injection molding provides high toughness, anti-aging, and long life.' },
      { title: 'Certified Quality', description: 'Holds ISO13485, CE, and FDA certificates for reliable performance.' },
    ],
    features: [
      {
        title: 'FDA Approved Material',
        description: 'Constructed from FDA approved PP plastic ensuring safety and hygiene.',
        icon: 'check',
      },
      {
        title: 'Multiple Capacity Options',
        description: 'Available in 15L, 20L, 30L, 40L, 50L, and 60L sizes to fit various needs.',
        icon: 'maximize',
      },
      {
        title: 'Customization Support',
        description: 'OEM/ODM welcome with full customization options from samples or designs.',
        icon: 'sliders',
      },
      {
        title: 'Hygienic Design',
        description: 'Hands-free pedal operation and closed anti-odor system with tight seal.',
        icon: 'lock',
      },
      {
        title: 'Durable Construction',
        description: 'One-time injection molding provides high toughness, anti-aging, and long life.',
        icon: 'shield',
      },
      {
        title: 'Certified Quality',
        description: 'Holds ISO13485, CE, and FDA certificates for reliable performance.',
        icon: 'award',
      },
    ],
    specifications: [
      { label: 'FDA Approved Material', value: 'Constructed from FDA approved PP plastic ensuring safety and hygiene' },
      { label: 'Multiple Capacity Options', value: 'Available in 15L, 20L, 30L, 40L, 50L, and 60L sizes' },
      { label: 'Customization Support', value: 'OEM/ODM welcome with full customization options from samples or designs' },
      { label: 'Hygienic Design', value: 'Hands-free pedal operation and closed anti-odor system with tight seal' },
      { label: 'Durable Construction', value: 'One-time injection molding for high toughness, anti-aging, and long life' },
      { label: 'Certified Quality', value: 'Holds ISO13485, CE, and FDA certificates' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },
  'medical-waste-bins': {
    productType: 'Color-Coded Clinical Biohazard Waste Separation Bins',
    application: 'Infection Control, Sharps & Medical Waste Segregation',
    clinicalUse: 'Hospital Wards, Theatres, Laboratories, OPD & Disposal Stations',
    overview: 'Set of hands-free foot-pedal clinical waste bins manufactured with bold universal biohazard warnings.',
    howItWorks: 'A durable mechanical foot pedal actuates the hermetically closing lid without hand contact.',
    whatItIsUsedFor: ['Hospital Infection Control: Eliminating hand-touch contamination.'],
    features: [{ title: 'Hands-Free Pedal', description: 'Heavy-duty foot pedal.', icon: 'tool' }],
    specifications: [{ label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' }],
  },

  // Matrix Wheelchair
  'matrix-wheelchair': {
    productType: 'Matrix Foldable Manual Wheelchair',
    application: 'Patient Mobility, Inpatient Transit & Home Care Rehabilitation',
    clinicalUse: 'General Hospital Wards, Emergency Recovery, Assisted Living, Home Care',
    manufacturer: 'Mobility Equipment Partner (FAB Verified Supply)',
    overview: 'The Matrix Wheelchair is a durable, lightweight manual wheelchair engineered for hospital wards, clinic transit, and home recovery. Constructed with aluminum alloy or steel, it features 24-inch solid rear tires, comfortable leather cushioning, and compact folding portability supporting up to 100KG (220LB).',
    howItWorks: 'Engineered for effortless manual transit and patient comfort. Constructed with an aluminum alloy or steel folding frame, the wheelchair operates via 24-inch solid rear drive tires and 8-inch front PVC castors, paired with adjustable footrests and an ergonomic leather cushion to support up to 100KG (220LB) safely under ISO and CE standards.',
    howSteps: [
      {
        num: '01',
        title: 'Quick-Fold Frame Deployment',
        desc: 'The lightweight aluminum alloy or steel frame smoothly unfolds and locks into a stable, rigid configuration ideal for immediate hospital ward or home use.',
      },
      {
        num: '02',
        title: 'Ergonomic Seating & Footrest Adjustment',
        desc: 'Patients are seated comfortably on the durable leather cushion, with customizable aluminum or plastic fold-plate footrests adjusted for proper leg support.',
      },
      {
        num: '03',
        title: 'Dual-Drive Navigation & Certified Load Support',
        desc: 'Caregivers or patients propel effortlessly using 24-inch puncture-proof solid rear wheels and 8-inch PVC front castors, safely supporting up to 100KG under ISO and CE international standards.',
      },
    ],
    whatItIsUsedFor: [
      'Hospital & Ward Patient Transit: Rapid and comfortable transfer of admitted patients between triage, consultation rooms, diagnostic suites, and recovery wards with 100KG (220LB) certified load capacity.',
      'Post-Operative & Rehabilitation Care: Dedicated mobility support for post-surgical, orthopedic, and physical therapy patients benefiting from the fatigue-reducing leather cushion and adjustable footrest plates.',
      'Outpatient Consultation & Emergency Mobility: Immediate mobility assistance for arriving elderly or injured patients navigating clinic corridors and ramps with durable 8-inch front castors and 24-inch solid rear wheels.',
      'Home Healthcare & Portable Transport: Compact folding structure easily collapses for vehicle trunk storage, tight domestic spaces, and assisted home living.',
    ],
    highlights: [
      { title: 'Lightweight Design', description: 'Constructed with aluminum alloy or steel for easy portability.' },
      { title: 'Foldable Structure', description: 'Compact folding design ideal for hospital and home use.' },
      { title: 'High Weight Capacity', description: 'Supports up to 100KG or 220LB safely.' },
      { title: 'Durable Tires', description: 'Equipped with 8-inch PVC front castors and 24-inch solid rear tires.' },
      { title: 'Comfortable Cushion', description: 'Features a leather cushion for enhanced user comfort.' },
      { title: 'Adjustable Footrest', description: 'Includes adjustable footrest with aluminum or plastic fold plate.' },
      { title: 'ISO and CE Certified', description: 'Meets international safety standards with ISO and CE certifications.' },
    ],
    features: [
      {
        title: 'Lightweight Design',
        description: 'Constructed with aluminum alloy or steel for easy portability.',
        icon: 'shield',
      },
      {
        title: 'Foldable Structure',
        description: 'Compact folding design ideal for hospital and home use.',
        icon: 'refresh',
      },
      {
        title: 'High Weight Capacity',
        description: 'Supports up to 100KG or 220LB safely.',
        icon: 'check',
      },
      {
        title: 'Durable Tires',
        description: 'Equipped with 8-inch PVC front castors and 24-inch solid rear tires.',
        icon: 'tool',
      },
      {
        title: 'Comfortable Cushion',
        description: 'Features a leather cushion for enhanced user comfort.',
        icon: 'smile',
      },
      {
        title: 'Adjustable Footrest',
        description: 'Includes adjustable footrest with aluminum or plastic fold plate.',
        icon: 'sliders',
      },
      {
        title: 'ISO and CE Certified',
        description: 'Meets international safety standards with ISO and CE certifications.',
        icon: 'award',
      },
    ],
    specifications: [
      { label: 'Weight Capacity', value: 'Supports up to 100KG or 220LB safely' },
      { label: 'Frame Construction', value: 'Lightweight aluminum alloy or steel for easy portability' },
      { label: 'Folding Design', value: 'Compact foldable structure ideal for hospital and home use' },
      { label: 'Front Castors', value: '8-inch PVC front castors' },
      { label: 'Rear Tires', value: '24-inch solid rear tires' },
      { label: 'Seating Cushion', value: 'Leather cushion for enhanced user comfort' },
      { label: 'Footrest Assembly', value: 'Adjustable footrest with aluminum or plastic fold plate' },
      { label: 'Certifications', value: 'ISO and CE certified (international safety standards)' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  // 1. Otoscope
  'otoscope': {
    productType: 'Lightweight Clinical Diagnostic Optical Otoscope',
    application: 'Clinical Auditory & Ear Canal Diagnostic Examination',
    clinicalUse: 'OPD Clinics, ENT Consultations, General Practice, Emergency Triage, Mobile Care',
    manufacturer: 'Diagnostic Illumination Partner (FAB Verified Supply)',
    overview: 'The Otoscope is an ultra-lightweight 15.5g clinical diagnostic instrument engineered for clear optical examination of the auditory canal and tympanic membrane. Featuring durable ABS construction (147mm x 53mm), dual AAA battery power, and clean-room manufacturing, it is fully certified to CE, FDA, and ISO13485 standards with optional color customization, custom logo branding, and worldwide shipping.',
    howItWorks: 'Engineered with a lightweight 15.5g ABS ergonomic shell housing direct illumination optics powered by 2x AAA batteries. Clean-room manufactured and certified to CE, FDA, and ISO13485 standards, it delivers focused, uniform illumination directly into the external auditory canal for instant clinical visualization of the tympanic membrane.',
    howSteps: [
      {
        num: '01',
        title: 'Battery Insertion & Ergonomic Setup',
        desc: 'Insert 2x AAA batteries into the ultra-lightweight 15.5g ABS handle (compact 147mm x 53mm profile) and select your clinic-preferred shell color.',
      },
      {
        num: '02',
        title: 'High-Luminance Auditory Illumination',
        desc: 'Activate the focused diagnostic light beam to illuminate the auditory canal with uniform, glare-free optical clarity under strict CE, FDA, and ISO13485 safety standards.',
      },
      {
        num: '03',
        title: 'Tympanic Inspection & Clean Disinfection',
        desc: 'Gently examine the eardrum and ear canal for inflammation or obstruction, then sanitize the durable reusable ABS casing for rapid clinical reuse.',
      },
    ],
    whatItIsUsedFor: [
      'Primary Care & ENT Auditory Diagnostics: Comprehensive clinical examination of the external auditory canal and tympanic membrane to identify otitis, cerumen blockage, and infections.',
      'Ultra-Portable Ward & Field Triage: Lightweight pocket design (15.5g, 147mm x 53mm) powered by 2x AAA batteries, ideal for mobile doctors, emergency triage bags, and ward rounds.',
      'Custom Branded Clinical Outfitting: Supports custom logo printing and optional color selection, enabling hospitals, clinics, and medical distributors to deploy branded diagnostic tools.',
      'Certified Global Clinic Supply & Rapid Dispatch: Manufactured in certified clean workshops under CE, FDA, and ISO13485 compliance with worldwide shipping via DHL, TNT, FedEx, UPS, EMS, sea, and air.',
    ],
    highlights: [
      { title: 'Optional Color Design', description: 'Color is optional to meet specific requirements.' },
      { title: 'CE and FDA Certified', description: 'Approved by CE, FDA, and ISO13485 for safety and compliance.' },
      { title: 'Lightweight and Portable', description: 'Weighs only 15.5g with dimensions of 147mm x 53mm.' },
      { title: 'Reusable and Durable', description: 'Constructed with ABS shell material for long-term reuse.' },
      { title: 'Logo Printing Available', description: 'Custom logo printing service is supported for branding.' },
      { title: 'Battery Powered', description: 'Operates on 2x AAA batteries for convenient use.' },
      { title: 'Clean Manufacturing', description: 'Produced in cleaning workshops with strict quality monitoring.' },
      { title: 'Global Shipping Options', description: 'Available via DHL, TNT, FedEx, UPS, EMS, sea, and air.' },
    ],
    features: [
      {
        title: 'Optional Color Design',
        description: 'Color is optional to meet specific requirements.',
        icon: 'sliders',
      },
      {
        title: 'CE and FDA Certified',
        description: 'Approved by CE, FDA, and ISO13485 for safety and compliance.',
        icon: 'award',
      },
      {
        title: 'Lightweight and Portable',
        description: 'Weighs only 15.5g with dimensions of 147mm x 53mm.',
        icon: 'maximize',
      },
      {
        title: 'Reusable and Durable',
        description: 'Constructed with ABS shell material for long-term reuse.',
        icon: 'shield',
      },
      {
        title: 'Logo Printing Available',
        description: 'Custom logo printing service is supported for branding.',
        icon: 'check',
      },
      {
        title: 'Battery Powered',
        description: 'Operates on 2x AAA batteries for convenient use.',
        icon: 'tool',
      },
      {
        title: 'Clean Manufacturing',
        description: 'Produced in cleaning workshops with strict quality monitoring.',
        icon: 'refresh',
      },
      {
        title: 'Global Shipping Options',
        description: 'Available via DHL, TNT, FedEx, UPS, EMS, sea, and air.',
        icon: 'globe',
      },
    ],
    specifications: [
      { label: 'Color Options', value: 'Optional color design to meet specific hospital or clinic requirements' },
      { label: 'Certifications', value: 'Approved by CE, FDA, and ISO13485 for safety and compliance' },
      { label: 'Dimensions & Weight', value: '147 mm x 53 mm; Ultra-lightweight at only 15.5 g' },
      { label: 'Material & Durability', value: 'Constructed with ABS shell material for long-term reuse' },
      { label: 'Logo & Branding', value: 'Custom logo printing service is supported for branding' },
      { label: 'Power Source', value: 'Operates on 2x AAA batteries for convenient use' },
      { label: 'Manufacturing Standard', value: 'Produced in cleaning workshops with strict quality monitoring' },
      { label: 'Shipping & Logistics', value: 'Available via DHL, TNT, FedEx, UPS, EMS, sea, and air' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  // 2. Littman Classic III
  'littman-classic-iii': {
    productType: 'Dual-Sided Tunable Stainless Steel Diagnostic Stethoscope',
    application: 'Adult & Pediatric Cardiac, Pulmonary & Vascular Acoustic Auscultation',
    clinicalUse: 'OPD Clinics, General Wards, Pediatrics, Cardiology, Primary Care & Emergency Assessment',
    manufacturer: 'Diagnostic Acoustic Partner (FAB Verified Supply)',
    overview:
      'A clinical dual-sided diagnostic stethoscope featuring a precision-machined stainless steel chestpiece with a 4.3 cm adult tunable diaphragm and a 3.3 cm pediatric diaphragm that converts into a traditional open bell using the included non-chill bell sleeve. Built with single-piece crevice-free diaphragms, latex-free/phthalate-free next-generation tubing, and an anodized aluminum ergonomic headset with snap-tight soft-sealing eartips.',
    howItWorks:
      'The machined stainless steel chestpiece routes acoustic vibrations through tunable single-piece diaphragms and latex-free/phthalate-free tubing straight into the anatomically angled aerospace-alloy headset. Varying light versus firm pressure tunes between low- and high-frequency body sounds without repositioning the chestpiece, while snap-tight eartips isolate ambient ward noise.',
    howSteps: [
      {
        num: '01',
        title: 'Headset Tension & Chestpiece Indexing',
        desc: 'Seat the anatomically angled anodized aluminum headset and snap-tight soft-sealing eartips comfortably, then rotate the chestpiece stem to select the 4.3 cm adult side or 3.3 cm pediatric side (with single-piece diaphragm or non-chill open bell sleeve).',
      },
      {
        num: '02',
        title: 'Pressure-Based Frequency Tuning',
        desc: 'Apply light skin contact to hear low-frequency heart and Korotkoff sounds, then press firmly against cardiac, pulmonary, or vascular landmarks to accentuate high-frequency breath and valve sounds.',
      },
      {
        num: '03',
        title: 'Single-Piece Wipe-Down & Tubing Care',
        desc: 'Sanitize the smooth, crevice-free single-piece diaphragms and alcohol-resistant tubing effortlessly between patients to maintain hygiene and long tubing life.',
      },
    ],
    whatItIsUsedFor: [
      'Adult & Pediatric Cardiac Auscultation: Evaluating S1/S2 heart tones, murmurs, and gallops across adult and pediatric patients using the 4.3 cm and 3.3 cm tunable diaphragms.',
      'Pulmonary & Breath Sound Evaluation: Detecting crackles, wheezes, rhonchi, and airflow asymmetry in outpatient clinics, respiratory wards, and ICU recovery bays.',
      'Low-Frequency Open Bell Examinations: Converting the pediatric side with the non-chill bell sleeve for dedicated low-frequency vascular bruits and diastolic murmurs.',
      'Infection-Control OPD & Ward Rounds: Withstanding frequent alcohol disinfection, skin oils, and heavy daily shifts with latex-free, phthalate-free tubing and removable single-piece diaphragms.',
    ],
    highlights: [
      {
        title: 'Dual-Sided Tunable Chestpiece',
        description:
          'Features a two-sided machined stainless steel chestpiece—a larger 4.3 cm adult diaphragm and a smaller 3.3 cm pediatric diaphragm—allowing clinicians to hear both high- and low-frequency sounds simply by adjusting contact pressure.',
      },
      {
        title: 'Convertible Open Bell',
        description:
          'The pediatric side easily converts into a traditional open bell by removing the single-piece diaphragm and replacing it with the included non-chill bell sleeve.',
      },
      {
        title: 'Easy-to-Clean Single-Piece Diaphragms',
        description:
          'Smooth, crevice-free surfaces attach and detach effortlessly for quick disinfection between patients.',
      },
      {
        title: 'Next-Generation Durable Tubing',
        description:
          'Made without natural rubber latex or phthalate plasticizers; offers improved resistance to skin oils, alcohol, and staining for longer service life.',
      },
      {
        title: 'Ergonomic Headset & Soft-Sealing Eartips',
        description:
          'Anatomically angled aerospace-alloy/anodized aluminum headset adjusts easily for a comfortable fit, paired with snap-tight soft-sealing eartips that block ambient noise.',
      },
    ],
    features: [
      {
        title: 'Dual-Sided Tunable Chestpiece',
        description: '4.3 cm adult and 3.3 cm pediatric stainless steel chestpiece tuned by contact pressure.',
        icon: 'sliders',
      },
      {
        title: 'Convertible Open Bell',
        description: 'Pediatric diaphragm swaps out cleanly for the included non-chill open bell sleeve.',
        icon: 'refresh',
      },
      {
        title: 'Single-Piece Diaphragms',
        description: 'Crevice-free surfaces snap on and off rapidly for fast disinfection between patients.',
        icon: 'check',
      },
      {
        title: 'Next-Generation Durable Tubing',
        description: 'Latex- and phthalate-free tubing engineered to resist skin oils, alcohol, and stains.',
        icon: 'shield',
      },
      {
        title: 'Ergonomic Headset & Eartips',
        description: 'Angled anodized aluminum headset paired with ambient-noise-blocking soft-sealing eartips.',
        icon: 'smile',
      },
    ],
    specifications: [
      { label: 'Chestpiece Design', value: 'Two-sided machined stainless steel (4.3 cm adult & 3.3 cm pediatric tunable diaphragms)' },
      { label: 'Convertible Bell', value: 'Pediatric side converts to traditional open bell with included non-chill bell sleeve' },
      { label: 'Diaphragm Hygiene', value: 'Easy-to-clean, smooth crevice-free single-piece detachable diaphragms' },
      { label: 'Tubing Composition', value: 'Latex-free, phthalate-free next-generation tubing resistant to skin oils, alcohol & stains' },
      { label: 'Headset & Eartips', value: 'Anatomically angled aerospace-alloy/anodized aluminum headset with snap-tight soft-sealing eartips' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  // 3. Professional Stethoscope
  'professional-stethoscope': {
    productType: 'Professional Stainless Steel Dual-Head Diagnostic Stethoscope',
    application: 'Cardiac, Pulmonary & Vascular Clinical Auscultation',
    clinicalUse: 'OPD Clinics, General Wards, Cardiology, Emergency Triage, Nursing Units',
    manufacturer: 'Acoustic Diagnostics Partner (FAB Verified Supply)',
    overview: 'The Professional Stethoscope is an acoustic diagnostic instrument engineered with a precision-machined stainless steel dual-head chestpiece combining a high-frequency diaphragm and a low-frequency bell. Featuring 8 customizable latex-free tube colors, an adjustable ergonomic headset, non-chill rim, and high-fidelity acoustics, it provides superior diagnostic clarity and comfortable all-day ward use.',
    howItWorks: 'Crafted with a precision-machined stainless steel dual-head chestpiece combining a high-frequency diaphragm and a low-frequency open bell. High-acoustic latex-free acoustic tubing conveys crystal-clear sound directly into an ergonomically angled, adjustable headset, while non-chill contact rims ensure superior patient comfort and corrosion-resistant clinical longevity.',
    howSteps: [
      {
        num: '01',
        title: 'Ergonomic Headset Fit & Color Selection',
        desc: 'Adjust binaural spring tension for a comfortable acoustic seal, fitted with anatomically angled earpieces and customizable latex-free tubing in your clinical department color.',
      },
      {
        num: '02',
        title: 'Dual-Head Chestpiece Rotation',
        desc: 'Rotate the stainless steel chestpiece stem 180 degrees to index between the ultra-sensitive diaphragm for high-frequency murmurs and the open bell for low-frequency cardiac sounds.',
      },
      {
        num: '03',
        title: 'Non-Chill Auscultation & Diagnostic Clarity',
        desc: 'Apply the non-chill rim gently to patient skin, eliminating thermal shock while transmitting high-fidelity heart, lung, and vascular sounds with zero distortion.',
      },
    ],
    whatItIsUsedFor: [
      'Cardiac & Pulmonary Diagnostic Auscultation: Precision dual-head detection of high-frequency valve murmurs and low-frequency gallops using diaphragm and bell modes.',
      'Allergy-Safe Inpatient & Pediatric Care: 100% latex-free construction protecting sensitive healthcare workers and allergy-prone patients from adverse reactions.',
      'Extended Shift Comfort & Ergonomic Triage: Lightweight construction with adjustable tension binaurals and non-chill skin rims designed for fatigue-free hospital ward rounds.',
      'Color-Coded Departmental Hospital Outfitting: Available in 8 customizable tube colors (Black, Red, Green, Blue, Orange, Gray, Navy, Pink) for quick department or triage identification.',
    ],
    highlights: [
      { title: 'Dual Head Design', description: 'Features diaphragm for high-frequency and bell for low-frequency sounds.' },
      { title: 'Stainless Steel Material', description: 'Ensures durability, easy cleaning, and corrosion resistance.' },
      { title: 'Customizable Tube Colors', description: 'Available in Black, Red, Green, Blue, Orange, Gray, Navy, and Pink.' },
      { title: 'Ergonomic Design', description: 'Angled earpieces and lightweight construction for comfort.' },
      { title: 'Adjustable Headset', description: 'Adjustable tension allows for a secure and comfortable fit.' },
      { title: 'Latex-Free Construction', description: 'Safe for professionals and patients with latex allergies.' },
      { title: 'Non-Chill Rim', description: 'Prevents cold transfer from metal to patient skin.' },
      { title: 'High-Quality Acoustics', description: 'Clear and accurate sound transmission for diagnosis.' },
    ],
    features: [
      {
        title: 'Dual Head Design',
        description: 'Features diaphragm for high-frequency and bell for low-frequency sounds.',
        icon: 'sliders',
      },
      {
        title: 'Stainless Steel Material',
        description: 'Ensures durability, easy cleaning, and corrosion resistance.',
        icon: 'shield',
      },
      {
        title: 'Customizable Tube Colors',
        description: 'Available in Black, Red, Green, Blue, Orange, Gray, Navy, and Pink.',
        icon: 'refresh',
      },
      {
        title: 'Ergonomic Design',
        description: 'Angled earpieces and lightweight construction for comfort.',
        icon: 'check',
      },
      {
        title: 'Adjustable Headset',
        description: 'Adjustable tension allows for a secure and comfortable fit.',
        icon: 'tool',
      },
      {
        title: 'Latex-Free Construction',
        description: 'Safe for professionals and patients with latex allergies.',
        icon: 'award',
      },
      {
        title: 'Non-Chill Rim',
        description: 'Prevents cold transfer from metal to patient skin.',
        icon: 'maximize',
      },
      {
        title: 'High-Quality Acoustics',
        description: 'Clear and accurate sound transmission for diagnosis.',
        icon: 'volume',
      },
    ],
    specifications: [
      { label: 'Chestpiece Architecture', value: 'Dual-head design with diaphragm for high-frequency and bell for low-frequency sounds' },
      { label: 'Chestpiece Material', value: 'Precision stainless steel for durability, easy cleaning, and corrosion resistance' },
      { label: 'Tube Color Options', value: 'Black, Red, Green, Blue, Orange, Gray, Navy, and Pink' },
      { label: 'Ergonomics', value: 'Angled earpieces and lightweight construction for extended diagnostic comfort' },
      { label: 'Headset Adjustability', value: 'Adjustable tension headset allows for a secure, customized acoustic fit' },
      { label: 'Allergy Safety', value: '100% latex-free construction safe for professionals and patients' },
      { label: 'Patient Comfort', value: 'Integrated non-chill rim prevents cold metal transfer to patient skin' },
      { label: 'Acoustic Performance', value: 'High-fidelity acoustic conductivity for clear and accurate diagnostic auscultation' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  // 4. Pen Torch
  'pen-torch': {
    productType: 'Portable Mini Aluminum Alloy LED Pen Torch',
    application: 'Clinical Examination, Emergency Triage & Outdoor Illumination',
    clinicalUse: 'OPD Clinics, Emergency Triage, Ward Rounds, First Aid Units, Outdoor Scenarios',
    manufacturer: 'Precision Illumination Partner (FAB Verified Supply)',
    overview: 'The Pen Torch is a portable, ultra-lightweight 19g pen-shaped flashlight precision-machined from high-quality aluminum alloy. Powered by a high-efficiency 3W LED delivering powerful, focused illumination, it offers customizable multi-color finishes, digital logo printing, and flexible sample/design customization for clinical triage, emergency response, and outdoor gear applications.',
    howItWorks: 'Engineered with a lightweight 19g aluminum alloy pen barrel housing a 3W high-lumen LED emitter. Controlled via an intuitive push-button switch, it delivers consistent, concentrated illumination with thermal dissipation across the durable alloy chassis, supporting customizable exterior finishes and digital logos.',
    howSteps: [
      {
        num: '01',
        title: 'Pocket Deployment & Grip Handling',
        desc: 'Unclip the ultra-lightweight 19g aluminum alloy pen torch from pocket or gear harness, enjoying ergonomic single-handed balance.',
      },
      {
        num: '02',
        title: 'High-Power 3W LED Illumination',
        desc: 'Depress the push switch to project an immediate, powerful 3W beam for detailed inspection, triage visibility, or outdoor navigation.',
      },
      {
        num: '03',
        title: 'Custom Finish & Long-Term Reliability',
        desc: 'Benefit from corrosion-resistant aluminum alloy durability with optional multi-color anodizing and custom digital branding for clinical teams or outdoor outfitting.',
      },
    ],
    whatItIsUsedFor: [
      'Clinical OPD & Emergency Triage: Immediate portable inspection during patient intake, pupil response checks, and physical assessments with lightweight 19g mobility.',
      'Field Response & Outdoor Emergency Lighting: High-power 3W LED beam providing dependable illumination during nighttime triage, outdoor field clinics, and emergency rescue gear scenarios.',
      'Custom Branded Institutional Deployment: Flexible OEM digital logo printing and multi-color options to equip medical schools, hospital staff, or outdoor supply programs.',
      'Daily Shift & Multi-Environment Durability: High-quality aircraft-grade aluminum alloy construction designed for impact resistance, disinfectant wipe-downs, and all-weather use.',
    ],
    highlights: [
      { title: 'Portable Mini Design', description: 'Lightweight 19g aluminum alloy pen-shaped flashlight for easy carrying.' },
      { title: 'Strong Outdoor Lighting', description: '3W LED power provides strong illumination for outdoor activities.' },
      { title: 'Customizable Appearance', description: 'Offers multicolor options and customizable digital print patterns or logos.' },
      { title: 'Durable Material', description: 'Constructed from high-quality aluminum alloy for durability.' },
      { title: 'Flexible Customization', description: 'Supports full customization, minor customization, and customization from samples or designs.' },
      { title: 'Wide Application', description: 'Suitable for adults and various outdoor gear scenarios.' },
    ],
    features: [
      {
        title: 'Portable Mini Design',
        description: 'Lightweight 19g aluminum alloy pen-shaped flashlight for easy carrying.',
        icon: 'maximize',
      },
      {
        title: 'Strong Outdoor Lighting',
        description: '3W LED power provides strong illumination for outdoor activities.',
        icon: 'check',
      },
      {
        title: 'Customizable Appearance',
        description: 'Offers multicolor options and customizable digital print patterns or logos.',
        icon: 'sliders',
      },
      {
        title: 'Durable Material',
        description: 'Constructed from high-quality aluminum alloy for durability.',
        icon: 'shield',
      },
      {
        title: 'Flexible Customization',
        description: 'Supports full customization, minor customization, and customization from samples or designs.',
        icon: 'tool',
      },
      {
        title: 'Wide Application',
        description: 'Suitable for adults and various outdoor gear scenarios.',
        icon: 'award',
      },
    ],
    specifications: [
      { label: 'Chassis Design', value: 'Portable mini design: Lightweight 19g aluminum alloy pen-shaped flashlight for easy carrying' },
      { label: 'Lighting Power', value: '3W LED power provides strong illumination for outdoor activities and inspection' },
      { label: 'Appearance & Finish', value: 'Multicolor options and customizable digital print patterns or logos' },
      { label: 'Chassis Material', value: 'Constructed from high-quality aluminum alloy for durability' },
      { label: 'Customization Options', value: 'Supports full customization, minor customization, and customization from samples or designs' },
      { label: 'Application Scope', value: 'Suitable for adults and various outdoor gear and clinical scenarios' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  // 5. Nurse Watch
  'nurse-watch': {
    productType: 'Stainless Steel Clinical Nurse Fob Watch with Flash Functions',
    application: 'Clinical Pulse Rate Timing, Night Shift Lighting & Infection-Free Ward Care',
    clinicalUse: 'General Wards, Emergency Departments, Maternity Suites, Night Shift Care',
    manufacturer: 'Clinical Medical Accessories Partner (FAB Verified Supply)',
    overview: 'The Nurse Watch is a specialized clinical timepiece built with a durable stainless steel case and certified under ISO9001:2000 quality systems. Engineered for hygienic hands-free hospital ward care and emergency visibility, it features customizable colors (Red, Blue, Green, Pink, RGB), selectable flash illumination modes (Fast Flash, Slow Flash, Steady), fast 15-workday lead time, versatile global payment options (LC, T/T, PayPal, Western Union), and international shipping terms (FOB, EXW, CIF, DDP).',
    howItWorks: 'Engineered with a robust stainless steel case housing an accurate clinical timing movement and integrated multi-mode lighting. Wearable on scrub tops or lanyards, it operates via an inverted dial face for instant downward pulse calculation, paired with customizable flash functions (Fast Flash, Slow Flash, Steady) to enhance nighttime triage visibility.',
    howSteps: [
      {
        num: '01',
        title: 'Uniform Pinning & Color Coordination',
        desc: 'Secure the stainless steel fob watch to scrub lapels or pockets in your selected departmental color (Red, Blue, Green, Pink, or RGB).',
      },
      {
        num: '02',
        title: 'Multi-Mode Flash Illumination Selection',
        desc: 'Activate integrated lighting functions, toggling effortlessly between Fast Flash, Slow Flash, or Steady mode for nighttime ward rounds or emergency signaling.',
      },
      {
        num: '03',
        title: 'Inverted Dial Pulse & Rate Calculation',
        desc: 'Look down onto the high-visibility inverted dial face to count 15-second radial pulses and IV drip rates under ISO9001:2000 certified timing precision.',
      },
    ],
    whatItIsUsedFor: [
      'Clinical Vital Signs Timing & Pulse Rates: Hands-free downward dial reading for radial pulse checks, respiratory cycle counting, and IV gravity drip timing without wrist jewelry contamination.',
      'Night Shift & Low-Light Ward Illumination: Integrated flash modes (Fast Flash, Slow Flash, Steady) providing gentle bedside light during night checks without disturbing resting patients.',
      'Infection Control & Bare-Below-The-Elbow Hygiene: Corrosion-resistant stainless steel casing and clip-on pin design keeping hands and wrists completely unencumbered for strict surgical hand scrubbing.',
      'Turnkey Hospital Procurement & Global Logistics: Rapid delivery within 15 workdays with flexible international payment methods (LC, T/T, PayPal, Western Union) and shipping terms (FOB, EXW, CIF, DDP).',
    ],
    highlights: [
      { title: 'Customizable Watch Colors', description: 'Available in Red, Blue, Green, Pink, and RGB options.' },
      { title: 'Customizable Flash Functions', description: 'Options include Fast Flash, Slow Flash, and Steady modes.' },
      { title: 'Stainless Steel Case', description: 'Durable stainless steel construction ensures longevity.' },
      { title: 'ISO9001 Certified Quality', description: 'Manufactured under ISO9001:2000 quality system certification.' },
      { title: 'Fast Lead Time', description: 'Peak and off-peak season lead times are within 15 workdays.' },
      { title: 'Versatile Payment Methods', description: 'Supports LC, T/T, PayPal, and Western Union.' },
      { title: 'Global Shipping Options', description: 'Flexible Incoterms including FOB, EXW, CIF, and DDP.' },
    ],
    features: [
      {
        title: 'Customizable Watch Colors',
        description: 'Available in Red, Blue, Green, Pink, and RGB options.',
        icon: 'sliders',
      },
      {
        title: 'Customizable Flash Functions',
        description: 'Options include Fast Flash, Slow Flash, and Steady modes.',
        icon: 'maximize',
      },
      {
        title: 'Stainless Steel Case',
        description: 'Durable stainless steel construction ensures longevity.',
        icon: 'shield',
      },
      {
        title: 'ISO9001 Certified Quality',
        description: 'Manufactured under ISO9001:2000 quality system certification.',
        icon: 'award',
      },
      {
        title: 'Fast Lead Time',
        description: 'Peak and off-peak season lead times are within 15 workdays.',
        icon: 'clock',
      },
      {
        title: 'Versatile Payment Methods',
        description: 'Supports LC, T/T, PayPal, and Western Union.',
        icon: 'tool',
      },
      {
        title: 'Global Shipping Options',
        description: 'Flexible Incoterms including FOB, EXW, CIF, and DDP.',
        icon: 'globe',
      },
    ],
    specifications: [
      { label: 'Color Options', value: 'Customizable watch colors available in Red, Blue, Green, Pink, and RGB options' },
      { label: 'Flash Functions', value: 'Customizable flash modes including Fast Flash, Slow Flash, and Steady' },
      { label: 'Case Material', value: 'Durable stainless steel case construction ensures longevity and hygiene' },
      { label: 'Quality Certification', value: 'Manufactured under ISO9001:2000 international quality system certification' },
      { label: 'Lead Time', value: 'Fast delivery within 15 workdays during both peak and off-peak seasons' },
      { label: 'Payment Terms', value: 'Versatile payment methods: LC, T/T, PayPal, and Western Union supported' },
      { label: 'Shipping Terms', value: 'Global shipping with flexible Incoterms including FOB, EXW, CIF, and DDP' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  // 5b. Treatment Trolley 2 Shelves
  'treatment-trolley-2-shelves': {
    productType: 'Mobile 2-Tier Stainless Steel Clinical Treatment Trolley',
    application: 'Clinical Procedure Staging, Inpatient Dressing Rounds & Emergency Instrument Transport',
    clinicalUse: 'Emergency/ICU, Operating Theatres, General Wards, Minor Procedure Rooms, Dressing Clinics',
    manufacturer: 'Clinical Ward Furniture Partner (FAB Verified Supply)',
    overview: 'The Treatment Trolley 2 Shelves is a heavy-duty, mobile clinical procedure cart engineered with a durable, corrosion-resistant build using 304-grade stainless steel or powder/epoxy-coated steel frames. Featuring a two-tier open shelf storage layout with raised safety guard rails, smooth 50mm–80mm swivel castor wheels with locking brakes, and seamless easy-to-clean hygienic surfaces, it provides dependable point-of-care utility across operating theatres, emergency wards, and treatment rooms.',
    howItWorks: 'Engineered with a rigid stainless steel dual-tier frame supporting clinical procedure instruments and medical disposables. Smooth 360-degree swivel castors enable rapid transit across clinical corridors, while three-sided raised safety guard rails prevent bottles and surgical trays from sliding during movement. Integrated wheel brakes lock the trolley firmly into a stable, vibration-free workstation during patient treatment.',
    howSteps: [
      {
        num: '01',
        title: 'Two-Tier Procedure Preparation',
        desc: 'Organize sterile dressings, procedure kits, and surgical instruments across the two open shelves, utilizing the top tier for active treatment and the lower shelf for replenishment stock.',
      },
      {
        num: '02',
        title: 'Smooth Bedside Transit & Positioning',
        desc: 'Glide the trolley effortlessly on 50mm–80mm swivel castor wheels between wards, triage, or operating suites with safety guard rails protecting liquids and tools from sliding.',
      },
      {
        num: '03',
        title: 'Brake Locking & Clinical Disinfection',
        desc: 'Engage caster foot brakes to secure a stationary treatment platform; after procedures, perform rapid sanitization across the seamless, corrosion-resistant steel surfaces.',
      },
    ],
    whatItIsUsedFor: [
      'Inpatient Ward Dressing & Treatment Procedures: Transporting wound care kits, bandages, suture sets, and topical antiseptics directly to patient bedsides with organized two-tier accessibility.',
      'Emergency Room & ICU Point-of-Care Staging: Instant staging of emergency medication vials, cannulation supplies, and airway accessories during acute patient resuscitations.',
      'Operating Theatre & Minor Surgery Support: Providing a sterile, corrosion-resistant instrument table with perimeter guardrails to keep surgical tools secure throughout operative interventions.',
      'Outpatient Consultation & Clinic Sterilization Rounds: Smooth mobile distribution of sterile clinical packs between consultation rooms, easily wiped down with medical disinfectants between patients.',
    ],
    highlights: [
      { title: 'Durable, Corrosion-Resistant Build', description: 'Most models use stainless steel (such as 304-grade stainless steel) or powder/epoxy-coated steel frames to withstand frequent clinical use and resist rust.' },
      { title: 'Two-Tier Storage Layout', description: 'Two open shelves separate sterile items, dressings, instruments, or devices for quick access during procedures.' },
      { title: 'Safety Edges and Rails', description: 'Many designs include raised rims, upturned edges, or side guard rails to keep instruments and bottles from sliding off while moving.' },
      { title: 'Smooth Mobility with Brakes', description: 'Swivel castor wheels (often around 50 mm to 80 mm) allow easy maneuvering, with locking brakes on select wheels to keep the trolley stationary during treatment.' },
      { title: 'Easy-to-Clean Surfaces', description: 'Smooth metal finishes support routine wiping and disinfection for infection control.' },
    ],
    features: [
      {
        title: 'Durable, Corrosion-Resistant Build',
        description: 'Most models use stainless steel (such as 304-grade stainless steel) or powder/epoxy-coated steel frames to withstand frequent clinical use and resist rust.',
        icon: 'shield',
      },
      {
        title: 'Two-Tier Storage Layout',
        description: 'Two open shelves separate sterile items, dressings, instruments, or devices for quick access during procedures.',
        icon: 'sliders',
      },
      {
        title: 'Safety Edges and Rails',
        description: 'Many designs include raised rims, upturned edges, or side guard rails to keep instruments and bottles from sliding off while moving.',
        icon: 'maximize',
      },
      {
        title: 'Smooth Mobility with Brakes',
        description: 'Swivel castor wheels (often around 50 mm to 80 mm) allow easy maneuvering, with locking brakes on select wheels to keep the trolley stationary during treatment.',
        icon: 'tool',
      },
      {
        title: 'Easy-to-Clean Surfaces',
        description: 'Smooth metal finishes support routine wiping and disinfection for infection control.',
        icon: 'check',
      },
    ],
    specifications: [
      { label: 'Build Material', value: '304-grade stainless steel or powder/epoxy-coated steel frames to withstand frequent clinical use and resist rust' },
      { label: 'Storage Layout', value: 'Two open shelves separate sterile items, dressings, instruments, or devices for quick access during procedures' },
      { label: 'Safety Protection', value: 'Raised rims, upturned edges, or side guard rails to keep instruments and bottles from sliding off while moving' },
      { label: 'Mobility & Casters', value: 'Swivel castor wheels (50 mm to 80 mm) allow easy maneuvering, with locking brakes on select wheels' },
      { label: 'Hygiene & Cleaning', value: 'Smooth metal finishes support routine wiping and disinfection for infection control' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  // 6. Patients Monitor
  'patients-monitor': {
    productType: '12-Inch Veterinary Multi-Parameter Modular Patient Monitor',
    application: 'Veterinary Vital Signs Telemetry, Animal Surgery & Critical Care Monitoring',
    clinicalUse: 'Pet Clinics, Veterinary Hospitals, Animal Surgical Suites, Mobile Vet Units',
    manufacturer: 'Veterinary Critical Care Partner (FAB Verified Supply)',
    overview: 'The Patients Monitor is a 12-inch high-end modular veterinary monitor engineered specifically for pet clinics and animal hospitals. Fully CE-certified, it provides multi-parameter vital signs surveillance with multi-language software support, backed by rigorous factory inspection, regular calibration, 100% finished product testing, and a 12-month comprehensive warranty.',
    howItWorks: 'Engineered with a high-end 12-inch modular architecture tailored specifically for pet clinics and veterinary hospitals. Multi-parameter clinical sensory modules acquire physiological telemetry with multi-language system processing, while strict factory inspection, routine calibration, and 100% finished product testing guarantee precise vital monitoring and instant visual and acoustic alerts.',
    howSteps: [
      {
        num: '01',
        title: 'Modular Sensor Connection & Patient Setup',
        desc: 'Connect specialized veterinary biosensor cables and select the multi-language system interface configured specifically for pet clinics and animal hospitals.',
      },
      {
        num: '02',
        title: 'Multi-Parameter Telemetry & Modular Monitoring',
        desc: 'The 12-inch high-clarity color display continuously tracks vital signs waveforms with calibrated precision, providing immediate visual and acoustic safety alerts.',
      },
      {
        num: '03',
        title: 'Calibrated Quality Testing & Safe Dispatch',
        desc: 'Engineered to CE medical standards with regular calibration and 100% finished testing, securely packaged in moisture-proof paper, foam molds, and bubble film for 15-day delivery.',
      },
    ],
    whatItIsUsedFor: [
      'Pet Clinics & Animal Hospital Wards: Continuous vital signs monitoring for admitted pets and animal patients on a 12-inch high-end modular screen.',
      'Veterinary Surgery & ICU Telemetry: Precision physiological surveillance during and after animal surgeries to track vital stabilization under CE certification standards.',
      'OEM & ODM Custom Brand Deployment: Tailored veterinary monitoring solutions with custom brand placement and multi-language support for regional distributors.',
      'Fast-Track Emergency Outfitting: Rapid delivery within 15 working days with secure moisture-proof foam packaging and 12-month free warranty protection.',
    ],
    highlights: [
      { title: '12-Inch Veterinary Monitor', description: 'High-end modular monitor designed specifically for pets clinics and vet hospitals.' },
      { title: 'CE Certification', description: 'Product meets CE safety and quality standards for medical devices.' },
      { title: 'OEM/ODM Service', description: 'Customization available including brand customization on the product.' },
      { title: '12 Months Warranty', description: 'Comprehensive 12-month free warranty coverage for the equipment.' },
      { title: 'Multi-Language Support', description: 'System supports multiple languages for diverse user needs.' },
      { title: 'Fast Lead Time', description: 'Delivery within 15 working days after payment receipt.' },
      { title: 'Strict Quality Control', description: 'Includes factory inspection, regular calibration, and 100% finished product testing.' },
      { title: 'Secure Packaging', description: 'Moisture-proof paper, foam molds, and bubble film ensure safe transport.' },
    ],
    features: [
      {
        title: '12-Inch Veterinary Monitor',
        description: 'High-end modular monitor designed specifically for pets clinics and vet hospitals.',
        icon: 'maximize',
      },
      {
        title: 'CE Certification',
        description: 'Product meets CE safety and quality standards for medical devices.',
        icon: 'award',
      },
      {
        title: 'OEM/ODM Service',
        description: 'Customization available including brand customization on the product.',
        icon: 'sliders',
      },
      {
        title: '12 Months Warranty',
        description: 'Comprehensive 12-month free warranty coverage for the equipment.',
        icon: 'shield',
      },
      {
        title: 'Multi-Language Support',
        description: 'System supports multiple languages for diverse user needs.',
        icon: 'globe',
      },
      {
        title: 'Fast Lead Time',
        description: 'Delivery within 15 working days after payment receipt.',
        icon: 'clock',
      },
      {
        title: 'Strict Quality Control',
        description: 'Includes factory inspection, regular calibration, and 100% finished product testing.',
        icon: 'check',
      },
      {
        title: 'Secure Packaging',
        description: 'Moisture-proof paper, foam molds, and bubble film ensure safe transport.',
        icon: 'tool',
      },
    ],
    specifications: [
      { label: 'Display & Design', value: '12-Inch high-end modular monitor designed specifically for pets clinics and vet hospitals' },
      { label: 'Certifications', value: 'CE certified for medical safety and quality standards' },
      { label: 'OEM & ODM Services', value: 'Customization available including brand customization on the product' },
      { label: 'Warranty Coverage', value: 'Comprehensive 12-month free warranty coverage for the equipment' },
      { label: 'Language Options', value: 'Multi-language support for diverse user needs' },
      { label: 'Lead Time', value: 'Fast delivery within 15 working days after payment receipt' },
      { label: 'Quality Control', value: 'Factory inspection, regular calibration, and 100% finished product testing' },
      { label: 'Packaging', value: 'Moisture-proof paper, foam molds, and bubble film ensure safe transport' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  // 7. Double-Flow Oxygen Concentrator
  'double-flow-oxygen-concentrator': {
    productType: 'Class II Dual-Flow Medical Oxygen Concentrator with Air Disinfection Atomizer',
    application: 'Continuous 24/7 Oxygen Therapy & Clinical Fogging Room Disinfection',
    clinicalUse: 'Emergency/ICU, Respiratory Wards, Post-Op Recovery, Clinic Disinfection, Home Healthcare',
    manufacturer: 'Respiratory Medical Technology Partner (FAB Verified Supply)',
    overview: 'The Double-Flow Oxygen Concentrator is a high-capacity Class II medical device certified to CE and ISO13485 standards. Engineered with dual functionality combining high-purity oxygen concentration with an atomizer fogging port for air disinfection, it features 24/7 continuous duty capability, an ultra-quiet 50dB(A) low-noise architecture, universal voltage adaptability (115V/60Hz and 245V/50Hz), a 36-month compressor warranty (12 months full unit), and an extensive manufacturing capacity of 10,000 units per month.',
    howItWorks: 'Utilizes an advanced oil-free clinical compressor operating at an ultra-low 50dB(A) noise level to compress filtered ambient air across twin molecular sieve beds via Pressure Swing Adsorption (PSA). The system continuously extracts medical-grade oxygen 24/7 while simultaneously driving an integrated ultrasonic atomizer fogging channel to disperse aerosolized disinfectant for clinical room air sanitization.',
    howSteps: [
      {
        num: '01',
        title: 'Power & Voltage Calibration',
        desc: 'Connect the unit to 115V/60Hz or 245V/50Hz power sources, engaging the quiet 50dB(A) compressor for instant 24/7 continuous operation.',
      },
      {
        num: '02',
        title: 'Dual-Outlet Oxygen & Atomizer Deployment',
        desc: 'Titrate dual oxygen flow rates for respiratory support or connect the integrated atomizer fogging port to aerosolize antimicrobial solutions for ambient disinfection.',
      },
      {
        num: '03',
        title: 'Continuous Safe Delivery & Certified Assurance',
        desc: 'Deliver high-purity therapeutic oxygen under CE and ISO13485 Class II certified monitoring, safeguarded by a 36-month compressor warranty.',
      },
    ],
    whatItIsUsedFor: [
      'Simultaneous Dual-Patient Oxygen Therapy: Providing independent, continuous clinical oxygen delivery 24 hours a day, 7 days a week for respiratory recovery and hypoxic stabilization.',
      'Clinical Air Disinfection & Atomizer Fogging: Utilizing the built-in atomizer port to diffuse disinfectant mist throughout hospital wards, clinics, and offices for airborne pathogen control.',
      'Low-Noise Inpatient & Home Healthcare: Quiet 50dB(A) operation allowing peaceful night-time oxygen delivery in intensive care step-down rooms, outpatient suites, and private residences.',
      'Large-Scale Emergency Health Procurement: Global voltage versatility (115V/245V) with a robust production supply capacity of 10,000 units per month and 36-month compressor protection.',
    ],
    highlights: [
      { title: 'Dual Functionality', description: 'Combines oxygen concentration with atomizer fogging for air disinfection.' },
      { title: 'Extended Compressor Warranty', description: '36 months warranty for the compressor, 12 months for the complete device.' },
      { title: 'Continuous Operation', description: 'Supports 24 hours * 7 days continuous working time for reliable use.' },
      { title: 'Low Noise Design', description: 'Operates quietly at 50dB(A), suitable for home and office environments.' },
      { title: 'Wide Voltage Support', description: 'Compatible with 115V/60HZ and 245V/50HZ for global adaptability.' },
      { title: 'Professional Certification', description: 'Class II instrument with CE and ISO13485 certificates for safety.' },
      { title: 'High Supply Capacity', description: 'Supply ability of 10000 pieces per month ensures timely delivery.' },
    ],
    features: [
      {
        title: 'Dual Functionality',
        description: 'Combines oxygen concentration with atomizer fogging for air disinfection.',
        icon: 'sliders',
      },
      {
        title: 'Extended Compressor Warranty',
        description: '36 months warranty for the compressor, 12 months for the complete device.',
        icon: 'shield',
      },
      {
        title: 'Continuous Operation',
        description: 'Supports 24 hours * 7 days continuous working time for reliable use.',
        icon: 'check',
      },
      {
        title: 'Low Noise Design',
        description: 'Operates quietly at 50dB(A), suitable for home and office environments.',
        icon: 'volume',
      },
      {
        title: 'Wide Voltage Support',
        description: 'Compatible with 115V/60HZ and 245V/50HZ for global adaptability.',
        icon: 'tool',
      },
      {
        title: 'Professional Certification',
        description: 'Class II instrument with CE and ISO13485 certificates for safety.',
        icon: 'award',
      },
      {
        title: 'High Supply Capacity',
        description: 'Supply ability of 10000 pieces per month ensures timely delivery.',
        icon: 'maximize',
      },
    ],
    specifications: [
      { label: 'Operating Functions', value: 'Dual Functionality: Combines oxygen concentration with atomizer fogging for air disinfection' },
      { label: 'Warranty Coverage', value: '36 months warranty for the compressor, 12 months for the complete device' },
      { label: 'Duty Cycle', value: 'Continuous Operation: Supports 24 hours * 7 days continuous working time for reliable use' },
      { label: 'Acoustic Noise Level', value: 'Low Noise Design: Operates quietly at 50dB(A), suitable for home and office environments' },
      { label: 'Voltage Compatibility', value: 'Wide Voltage Support: Compatible with 115V/60HZ and 245V/50HZ for global adaptability' },
      { label: 'Certification', value: 'Professional Certification: Class II instrument with CE and ISO13485 certificates for safety' },
      { label: 'Production Capacity', value: 'High Supply Capacity: Supply ability of 10000 pieces per month ensures timely delivery' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  // 8. Glossy Black Oxygen Cylinders
  'glossy-black-oxygen-cylinders': {
    productType: 'Seamless High-Pressure Oxygen Cylinder (Glossy Black Series)',
    application: 'High-Pressure Oxygen Storage, Clinical Respiratory Backup & Industrial Gas Supply',
    clinicalUse: 'Emergency Wards, Ambulance Transit, Surgical Theatres, Stationary Backup, Welding & Industrial Use',
    manufacturer: 'Medical & Technical Gas Vessel Partner (FAB Verified Supply)',
    overview: 'The Glossy Black Oxygen Cylinders are built from durable seamless alloy steel (such as 37Mn) or aluminum to safely contain compressed oxygen at working pressures of 150 to 250 bar. Coated in a smooth, protective high-gloss black paint that resists corrosion and surface wear, each tank features dual silver/metallic textured grip bands, a vented threaded metal valve protection cap, and versatile capacity options for both portable clinical care and stationary supply.',
    howItWorks: 'Stores compressed oxygen safely inside a seamless alloy steel (37Mn) or aluminum pressure vessel engineered for 150 to 250 bar working pressures. Protected externally by a corrosion-resistant high-gloss black finish, dual metallic textured grip bands for slip-free handling, and a vented threaded metal cap that shields the top valve until a compatible oxygen regulator is coupled for controlled gas release.',
    howSteps: [
      {
        num: '01',
        title: 'Safe Transport & Cap Removal',
        desc: 'Handle and mount the cylinder securely using the dual silver/metallic textured grip bands, then unscrew the vented threaded metal valve protection cap.',
      },
      {
        num: '02',
        title: 'Regulator Coupling & Valve Opening',
        desc: 'Connect a compatible clinical or industrial oxygen pressure regulator to the shielded top valve and open slowly to gauge internal pressure (150–250 bar).',
      },
      {
        num: '03',
        title: 'Controlled Oxygen Delivery',
        desc: 'Titrate output flow smoothly for continuous medical respiratory support, emergency backup, or technical gas applications across portable or stationary setups.',
      },
    ],
    whatItIsUsedFor: [
      'Emergency & Hospital Respiratory Backup: Reliable high-pressure oxygen storage (150–250 bar) ensuring uninterrupted patient ventilation during power outages or central supply surges.',
      'Ambulance Transit & Portable Field Care: Compact cylinder capacities with dual textured anti-slip grip bands and vented valve caps engineered for safe mobile transport.',
      'Stationary Ward & Theatre Oxygen Supply: Larger stationary tank options finished in wear-resistant glossy black paint for continuous manifold or bedside installation.',
      'Welding, Cutting & Industrial Applications: Versatile multi-capacity seamless steel and aluminum vessels built to withstand demanding workshop and technical gas environments.',
    ],
    highlights: [
      { title: 'Seamless High-Pressure Construction', description: 'Built from durable, seamless alloy steel (such as 37Mn) or aluminum to safely contain compressed oxygen at high working pressures (typically 150 to 250 bar).' },
      { title: 'Protective Glossy Finish', description: 'Coated in a smooth, high-gloss black paint that resists corrosion, rust, and surface wear in demanding environments.' },
      { title: 'Dual-Band Textured Grip', description: 'Features two silver/metallic knurled or mesh-textured bands around the upper and lower body to prevent slipping during transport, handling, or mounting.' },
      { title: 'Threaded Valve Protection Caps', description: 'Includes vented, screw-on metal safety caps at the top to shield the cylinder valves from impact and debris during storage and transit.' },
      { title: 'Versatile Size Options', description: 'Available in multiple capacities (such as compact portable sizes alongside larger stationary tanks) to fit medical, welding, cutting, or industrial applications.' },
    ],
    features: [
      {
        title: 'Seamless High-Pressure Construction',
        description: 'Built from durable, seamless alloy steel (such as 37Mn) or aluminum to safely contain compressed oxygen at high working pressures (typically 150 to 250 bar).',
        icon: 'shield',
      },
      {
        title: 'Protective Glossy Finish',
        description: 'Coated in a smooth, high-gloss black paint that resists corrosion, rust, and surface wear in demanding environments.',
        icon: 'check',
      },
      {
        title: 'Dual-Band Textured Grip',
        description: 'Features two silver/metallic knurled or mesh-textured bands around the upper and lower body to prevent slipping during transport, handling, or mounting.',
        icon: 'sliders',
      },
      {
        title: 'Threaded Valve Protection Caps',
        description: 'Includes vented, screw-on metal safety caps at the top to shield the cylinder valves from impact and debris during storage and transit.',
        icon: 'tool',
      },
      {
        title: 'Versatile Size Options',
        description: 'Available in multiple capacities (such as compact portable sizes alongside larger stationary tanks) to fit medical, welding, cutting, or industrial applications.',
        icon: 'maximize',
      },
    ],
    specifications: [
      { label: 'High-Pressure Construction', value: 'Seamless alloy steel (such as 37Mn) or aluminum for 150 to 250 bar working pressures' },
      { label: 'Protective Finish', value: 'Smooth, high-gloss black paint resisting corrosion, rust, and surface wear' },
      { label: 'Grip & Handling', value: 'Dual-band silver/metallic knurled or mesh-textured grip around upper and lower body' },
      { label: 'Valve Protection', value: 'Vented, screw-on threaded metal safety caps to shield valves during storage and transit' },
      { label: 'Capacity & Sizing', value: 'Compact portable sizes alongside larger stationary tanks for medical, welding, or industrial use' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  // 9. Oxygen Regulator Japan Technology
  'oxygen-regulator-japan-technology': {
    productType: 'Precision Medical Oxygen Regulator with 200ml Humidifier (Japan Technology)',
    application: 'High-Pressure Oxygen Reduction (Up to 4000psi to 0–6bar) & Humidified Inhalation Therapy',
    clinicalUse: 'Hospital Wards, Emergency Triage, ICU Resuscitation, Ambulance Transit, Custom Institutional Supply',
    manufacturer: 'Respiratory Medical Technology Partner (FAB Verified Supply)',
    overview: 'The Oxygen Regulator Japan Technology is a CE and ISO certified medical gas pressure regulator built to handle high input pressures up to 4000 psi with smooth, regulated output from 0 to 6 bar. Equipped with an integrated 200ml humidifier bottle for gentle respiratory inhalation, customizable inlet thread fittings, and dedicated OEM/ODM support backed by 110 R&D engineers, it provides dependable clinical oxygen delivery across diverse healthcare setups.',
    howItWorks: 'Accepts high-pressure compressed oxygen up to 4000 psi through a customizable cylinder inlet thread and steps it down safely via an internal precision regulating mechanism to a controlled 0–6 bar output pressure. Regulated oxygen then bubbles through the integrated 200ml humidifier bottle to deliver comfortable, moisture-conditioned gas for patient inhalation under CE and ISO safety standards.',
    howSteps: [
      {
        num: '01',
        title: 'Thread Coupling & Tank Seal',
        desc: 'Mount the regulator onto the oxygen cylinder valve using the customized connection thread and verify a leak-free seal.',
      },
      {
        num: '02',
        title: '200ml Humidifier Preparation',
        desc: 'Fill the integrated 200ml humidifier bottle with sterile distilled water to condition dry cylinder oxygen prior to patient inhalation.',
      },
      {
        num: '03',
        title: 'Pressure Reduction & Output Control',
        desc: 'Open the cylinder supply (up to 4000 psi input) and smoothly adjust output pressure between 0–6 bar for comfortable, calibrated respiratory therapy.',
      },
    ],
    whatItIsUsedFor: [
      'High-Pressure Cylinder Oxygen Therapy: Safely reducing cylinder pressures up to 4000 psi down to a stable 0–6 bar clinical delivery range for wards and emergency triage.',
      'Comfortable Humidified Patient Inhalation: Using the integrated 200ml humidifier bottle to moisten medical oxygen and prevent nasal or airway dryness during extended therapy.',
      'Multi-Standard Facility Compatibility: Adapting seamlessly to regional and international cylinder valves thanks to customizable inlet connection threads.',
      'Custom Institutional & OEM/ODM Deployment: Supporting tailored hospital branding and technical customization engineered with 110 dedicated R&D specialists under CE and ISO compliance.',
    ],
    highlights: [
      { title: 'CE and ISO Certified', description: 'Meets international safety and quality standards with CE and ISO certifications.' },
      { title: 'Customizable Connection', description: 'Connection thread can be customized according to your specific requirements.' },
      { title: 'Integrated Humidifier', description: 'Includes a 200ml humidifier bottle for comfortable oxygen inhalation therapy.' },
      { title: 'Wide Pressure Range', description: 'Supports input pressure up to 4000psi and output pressure from 0-6bar.' },
      { title: 'OEM/ODM Service', description: 'Manufacturer offers OEM and ODM services with 110 R&D engineers for customization.' },
    ],
    features: [
      {
        title: 'CE and ISO Certified',
        description: 'Meets international safety and quality standards with CE and ISO certifications.',
        icon: 'award',
      },
      {
        title: 'Customizable Connection',
        description: 'Connection thread can be customized according to your specific requirements.',
        icon: 'tool',
      },
      {
        title: 'Integrated Humidifier',
        description: 'Includes a 200ml humidifier bottle for comfortable oxygen inhalation therapy.',
        icon: 'check',
      },
      {
        title: 'Wide Pressure Range',
        description: 'Supports input pressure up to 4000psi and output pressure from 0-6bar.',
        icon: 'sliders',
      },
      {
        title: 'OEM/ODM Service',
        description: 'Manufacturer offers OEM and ODM services with 110 R&D engineers for customization.',
        icon: 'shield',
      },
    ],
    specifications: [
      { label: 'Certifications', value: 'CE and ISO Certified: Meets international safety and quality standards' },
      { label: 'Connection Thread', value: 'Customizable connection thread according to specific requirements' },
      { label: 'Integrated Humidifier', value: '200ml humidifier bottle included for comfortable oxygen inhalation therapy' },
      { label: 'Pressure Range', value: 'Input pressure up to 4000psi; regulated output pressure 0–6bar' },
      { label: 'OEM/ODM Support', value: 'OEM and ODM services supported by 110 R&D engineers' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  // 10. Compressor Nebulizer
  'compressor-nebulizer': {
    productType: 'CE/FDA Certified Aerosol Compressor Nebulizer (Direct Manufacturer Supply)',
    application: 'Aerosolized Respiratory Medication Delivery & Guided Inhalation Therapy',
    clinicalUse: 'Outpatient Clinics, Pediatric Wards, Emergency Triage, Home Care, Custom Institutional Procurement',
    manufacturer: 'Direct Certified Nebulizer Manufacturer (FAB Verified Supply)',
    overview: 'The Compressor Nebulizer is a clinical-grade aerosol inhalation device holding CE, FDA, EEC, MSDS, and GMP certifications for medical safety and regulatory compliance. Backed by direct manufacturer production and sales teams, it supports flexible OEM/ODM customization, a low 1-unit MOQ for both sample evaluation and bulk hospital procurement, fast 3-day stock shipping, comprehensive manuals and installation videos, and versatile payment options.',
    howItWorks: 'Driven by a certified medical-grade air compressor engineered under GMP quality controls, the unit generates pressurized airflow through connecting tubing into a nebulizer medication cup to atomize liquid respiratory drugs into an inhalable therapeutic mist. Guided by detailed user manuals, installation videos, and on-demand technical support, clinicians and patients achieve reliable setup and consistent aerosol therapy.',
    howSteps: [
      {
        num: '01',
        title: 'Guided Unpacking & Setup',
        desc: 'Follow the included detailed user manual and step-by-step installation video (backed by on-demand technical support) to assemble the compressor and tubing.',
      },
      {
        num: '02',
        title: 'Medication Loading & Pressurized Atomization',
        desc: 'Add prescribed liquid respiratory medication into the nebulizer chamber and power on the certified unit to generate a steady aerosol mist.',
      },
      {
        num: '03',
        title: 'Certified Clinical Inhalation & Support',
        desc: 'Administer fine-mist respiratory therapy under CE, FDA, EEC, MSDS, and GMP safety standards with direct manufacturer assurance.',
      },
    ],
    whatItIsUsedFor: [
      'Asthma, COPD & Bronchial Therapy: Delivering rapid aerosolized bronchodilators and respiratory medications across outpatient clinics, emergency rooms, and home care.',
      'Sample Trials & Small-Clinic Ordering (MOQ 1 Unit): Welcoming single-unit evaluations alongside full hospital bulk orders with fast 3-day shipping on in-stock models.',
      'OEM/ODM Branded Healthcare Distribution: Customizing product housing, packaging, and configurations directly with the manufacturer production and R&D teams.',
      'Turnkey Guided Deployment & Multi-Payment Procurement: Ensuring effortless clinical onboarding via manuals and installation videos, supported by T/T, Visa, credit card, and PayPal checkout.',
    ],
    highlights: [
      { title: 'Customized Solutions', description: 'OEM and ODM services available with tailored product customization upon request.' },
      { title: 'Low MOQ Requirement', description: 'Minimum order quantity is just 1 unit, welcoming both sample and bulk orders.' },
      { title: 'Comprehensive Certifications', description: 'Products hold CE, FDA, EEC, MSDS, and GMP certifications for safety and compliance.' },
      { title: 'Fast Delivery for Stock Items', description: 'In-stock products can be shipped within 3 days after deposit receipt.' },
      { title: 'Professional Installation Support', description: 'Includes detailed user manuals, installation videos, and on-demand technical assistance.' },
      { title: 'Flexible Payment Options', description: 'Accepts T/T, credit cards, Visa, and PayPal based on order terms.' },
      { title: 'Manufacturer Direct Sales', description: 'Professional medical equipment manufacturer with own production and sales teams.' },
    ],
    features: [
      {
        title: 'Customized Solutions',
        description: 'OEM and ODM services available with tailored product customization upon request.',
        icon: 'sliders',
      },
      {
        title: 'Low MOQ Requirement',
        description: 'Minimum order quantity is just 1 unit, welcoming both sample and bulk orders.',
        icon: 'maximize',
      },
      {
        title: 'Comprehensive Certifications',
        description: 'Products hold CE, FDA, EEC, MSDS, and GMP certifications for safety and compliance.',
        icon: 'award',
      },
      {
        title: 'Fast Delivery for Stock Items',
        description: 'In-stock products can be shipped within 3 days after deposit receipt.',
        icon: 'clock',
      },
      {
        title: 'Professional Installation Support',
        description: 'Includes detailed user manuals, installation videos, and on-demand technical assistance.',
        icon: 'tool',
      },
      {
        title: 'Flexible Payment Options',
        description: 'Accepts T/T, credit cards, Visa, and PayPal based on order terms.',
        icon: 'check',
      },
      {
        title: 'Manufacturer Direct Sales',
        description: 'Professional medical equipment manufacturer with own production and sales teams.',
        icon: 'shield',
      },
    ],
    specifications: [
      { label: 'Customized Solutions', value: 'OEM and ODM services available with tailored product customization upon request' },
      { label: 'Low MOQ Requirement', value: 'Minimum order quantity is just 1 unit, welcoming both sample and bulk orders' },
      { label: 'Certifications', value: 'Holds CE, FDA, EEC, MSDS, and GMP certifications for safety and compliance' },
      { label: 'Fast Delivery', value: 'In-stock products can be shipped within 3 days after deposit receipt' },
      { label: 'Installation Support', value: 'Includes detailed user manuals, installation videos, and on-demand technical assistance' },
      { label: 'Payment Options', value: 'Accepts T/T, credit cards, Visa, and PayPal based on order terms' },
      { label: 'Manufacturer Supply', value: 'Professional medical equipment manufacturer with own production and sales teams' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  // 11. Oxygen Masks
  'oxygen-masks': {
    productType: 'CE/FDA Certified Ergonomic Non-Toxic PVC Oxygen Therapy Masks',
    application: 'Non-Invasive Oxygen Inhalation Therapy & Allergy-Safe Respiratory Support',
    clinicalUse: 'Emergency Triage, Post-Op Recovery, Inpatient Wards, Ambulance Transit, Custom Institutional Supply',
    manufacturer: 'Certified Respiratory Consumables Partner (FAB Verified Supply)',
    overview: 'The Oxygen Masks are CE and FDA certified medical respiratory masks molded from non-toxic, latex- and DEFP-free PVC for allergy-safe patient therapy. Designed with an ergonomic anatomical contour and an adjustable nose clip for a leak-free seal, each unit includes durable 7 ft anti-crush tubing (with customizable length options), backed by a five-year quality guarantee and flexible OEM/ODM branding services.',
    howItWorks: 'Pressurized supplemental oxygen travels from a flowmeter or concentrator through durable 7 ft anti-crush PVC tubing that prevents occlusion under movement or kinking. Inside the ergonomically contoured latex- and DEFP-free mask shell, an adjustable nose clip forms a tailored facial seal to prevent upward air leakage while delivering steady, comfortable inhalation therapy.',
    howSteps: [
      {
        num: '01',
        title: 'Anti-Crush Tubing Connection',
        desc: 'Connect the 7 ft anti-crush oxygen supply line (or custom-length tubing) securely to the oxygen concentrator, cylinder regulator, or wall outlet.',
      },
      {
        num: '02',
        title: 'Ergonomic Placement & Nose Clip Adjustment',
        desc: 'Position the non-toxic, latex- and DEFP-free ergonomic mask comfortably over the patient’s nose and mouth, then shape the adjustable nose clip to eliminate air leakage.',
      },
      {
        num: '03',
        title: 'Certified Oxygen Administration',
        desc: 'Deliver uninterrupted clinical oxygen flow protected against tube crushing under CE and FDA safety standards and a five-year warranty guarantee.',
      },
    ],
    whatItIsUsedFor: [
      'Allergy-Safe Clinical Oxygen Therapy: Delivering comfortable respiratory support to sensitive patients using non-toxic PVC free from latex and DEFP.',
      'Emergency & Ambulance Transit Ventilation: Maintaining reliable oxygen flow even during patient movement thanks to durable 7 ft anti-crush tubing and secure ergonomic fit.',
      'Post-Operative & Ward Respiratory Recovery: Preventing air leakage into patient eyes while ensuring continuous oxygenation via an easily contoured adjustable nose clip.',
      'Custom Hospital & OEM/ODM Supply: Tailoring tubing lengths, branding, and product packaging under CE and FDA certification with a five-year quality warranty.',
    ],
    highlights: [
      { title: 'CE and FDA Certified', description: 'Meets international safety standards for medical use.' },
      { title: 'Ergonomic Design', description: 'Ensures maximum comfort and a secure fit for users.' },
      { title: 'Anti-Crush Tubing', description: 'Features durable 7 ft tubing with anti-crush protection.' },
      { title: 'Adjustable Nose Clip', description: 'Allows for a customized fit to prevent air leakage.' },
      { title: 'Latex and DEFP Free', description: 'Safe for users with allergies, made from non-toxic PVC.' },
      { title: 'Tubing Length Customization', description: 'Available to meet specific length requirements.' },
      { title: 'Five-Year Warranty', description: 'Comprehensive quality guarantee period for the product.' },
      { title: 'OEM and ODM Services', description: 'Flexible customization options for branding and design.' },
    ],
    features: [
      {
        title: 'CE and FDA Certified',
        description: 'Meets international safety standards for medical use.',
        icon: 'award',
      },
      {
        title: 'Ergonomic Design',
        description: 'Ensures maximum comfort and a secure fit for users.',
        icon: 'smile',
      },
      {
        title: 'Anti-Crush Tubing',
        description: 'Features durable 7 ft tubing with anti-crush protection.',
        icon: 'shield',
      },
      {
        title: 'Adjustable Nose Clip',
        description: 'Allows for a customized fit to prevent air leakage.',
        icon: 'sliders',
      },
      {
        title: 'Latex and DEFP Free',
        description: 'Safe for users with allergies, made from non-toxic PVC.',
        icon: 'check',
      },
      {
        title: 'Tubing Length Customization',
        description: 'Available to meet specific length requirements.',
        icon: 'maximize',
      },
      {
        title: 'Five-Year Warranty',
        description: 'Comprehensive quality guarantee period for the product.',
        icon: 'clock',
      },
      {
        title: 'OEM and ODM Services',
        description: 'Flexible customization options for branding and design.',
        icon: 'tool',
      },
    ],
    specifications: [
      { label: 'Certifications', value: 'CE and FDA Certified: Meets international safety standards for medical use' },
      { label: 'Ergonomic Design & Fit', value: 'Ergonomic design with adjustable nose clip for maximum comfort and leak prevention' },
      { label: 'Anti-Crush Tubing', value: 'Durable 7 ft tubing with anti-crush protection (custom length available)' },
      { label: 'Material Safety', value: 'Latex and DEFP Free: Non-toxic PVC safe for allergy-sensitive users' },
      { label: 'Warranty Period', value: 'Five-Year Warranty: Comprehensive quality guarantee period' },
      { label: 'OEM & ODM Services', value: 'Flexible customization options for branding, design, and tubing length' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  // 12. Pulse Oximeter
  'pulse-oximeter': {
    productType: 'CE/ISO13485 Certified Portable Fingertip Pulse Oximeter (TFT Dual Display)',
    application: 'Non-Invasive Blood Oxygen Saturation (%SpO2) & Pulse Rate Monitoring',
    clinicalUse: 'Hospitals, Home Healthcare, Outpatient Clinics, Sports Conditioning, Alpine High-Altitude Monitoring',
    manufacturer: 'Certified Diagnostic Telemetry Partner (FAB Verified Supply)',
    overview: 'The Pulse Oximeter is a compact, lightweight fingertip diagnostic monitor certified to CE and ISO13485 quality standards. Engineered with low-power electronics delivering up to 50 hours of continuous operation and a bright TFT screen with 2-direction adjustable viewing angles, it delivers instant oxygen saturation and pulse monitoring across hospitals, home healthcare, sports, and alpine environments, with full OEM custom logo and packaging options.',
    howItWorks: 'Emits dual-wavelength optical light non-invasively through the fingertip vascular bed while consuming ultra-low power for up to 50 hours of continuous operation. Onboard digital signal processing immediately computes blood oxygen saturation (%SpO2) and pulse rate, presenting clear telemetry on a TFT screen with 2-direction adjustable viewing angles under CE and ISO13485 quality assurance.',
    howSteps: [
      {
        num: '01',
        title: 'Portable Finger Insertion',
        desc: 'Open the small, lightweight fingertip clip and insert the patient or athlete finger cleanly into the optical sensing chamber.',
      },
      {
        num: '02',
        title: 'One-Touch Low-Power Activation',
        desc: 'Activate the low-power optical sensor system capable of up to 50 hours of continuous operation for rapid, non-invasive measurement.',
      },
      {
        num: '03',
        title: '2-Direction TFT Dual-Display Readout',
        desc: 'View live %SpO2 and pulse readings clearly on the TFT display, switching between 2-direction viewing angles for effortless reading by either the user or clinician.',
      },
    ],
    whatItIsUsedFor: [
      'Hospital Triage & Ward Monitoring: Fast, non-invasive %SpO2 and pulse rate screening across clinical consultation rooms, wards, and emergency intakes under CE and ISO13485 standards.',
      'Continuous Home Healthcare Tracking: Lightweight pocket portability and 50-hour battery life allowing patients with chronic respiratory conditions to self-monitor comfortably at home.',
      'Sports Performance & Alpine Altitude Care: Reliable oxygen saturation checks during athletic training, endurance sports, and high-altitude alpine expeditions.',
      'Custom Institutional & OEM Branding: Turnkey clinical and retail distribution with custom logo printing and tailored packaging design.',
    ],
    highlights: [
      { title: 'Long Battery Life', description: 'Low power consumption allows 50 hours of continuous operation.' },
      { title: 'Portable Design', description: 'Small and lightweight, convenient for carrying and home use.' },
      { title: 'Dual Display', description: 'TFT display with 2-direction adjustable viewing angles.' },
      { title: 'OEM Service', description: 'Custom logo printing and packaging design available.' },
      { title: 'Quality Assurance', description: 'CE and ISO13485 certified with strict quality control processes.' },
      { title: 'Versatile Application', description: 'Suitable for hospitals, home healthcare, sports, and alpine areas.' },
    ],
    features: [
      {
        title: 'Long Battery Life',
        description: 'Low power consumption allows 50 hours of continuous operation.',
        icon: 'clock',
      },
      {
        title: 'Portable Design',
        description: 'Small and lightweight, convenient for carrying and home use.',
        icon: 'maximize',
      },
      {
        title: 'Dual Display',
        description: 'TFT display with 2-direction adjustable viewing angles.',
        icon: 'sliders',
      },
      {
        title: 'OEM Service',
        description: 'Custom logo printing and packaging design available.',
        icon: 'tool',
      },
      {
        title: 'Quality Assurance',
        description: 'CE and ISO13485 certified with strict quality control processes.',
        icon: 'award',
      },
      {
        title: 'Versatile Application',
        description: 'Suitable for hospitals, home healthcare, sports, and alpine areas.',
        icon: 'shield',
      },
    ],
    specifications: [
      { label: 'Battery Endurance', value: 'Low power consumption allows 50 hours of continuous operation' },
      { label: 'Portable Design', value: 'Small and lightweight, convenient for carrying and home use' },
      { label: 'Display Screen', value: 'Dual Display: TFT display with 2-direction adjustable viewing angles' },
      { label: 'OEM Customization', value: 'Custom logo printing and packaging design available' },
      { label: 'Quality Assurance', value: 'CE and ISO13485 certified with strict quality control processes' },
      { label: 'Applications', value: 'Suitable for hospitals, home healthcare, sports, and alpine areas' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  // 13. Penguin Sucker
  'penguin-sucker': {
    productType: 'BPA-Free PP & Silicone Neonatal Suction Device (Penguin Sucker)',
    application: 'Safe Newborn Airway Mucus Clearance & Neonatal Resuscitation Support',
    clinicalUse: 'Labor Wards, Neonatal ICU (NICU), Delivery Suites, Midwifery Units, Maternal Clinics',
    manufacturer: 'Maternal & Neonatal Health Partner (FAB Verified Supply)',
    overview: 'The Penguin Sucker is a gentle, non-toxic neonatal suction bulb manufactured from safe PP and Silicone with a strictly BPA-, PVC-, and Latex-free composition. Designed for safe newborn airway clearance and backed by strict pre-production sample verification and final pre-shipment inspection, it supports OEM/ODM sample and design customization, free evaluation samples, a low 1-piece MOQ, versatile global payment channels, and worldwide shipping terms.',
    howItWorks: 'Engineered with a flexible, BPA-, PVC-, and Latex-free PP and Silicone bulb chamber that generates controlled manual negative pressure when compressed and slowly released. Verified through pre-production sampling and final quality inspection, the soft tip clears infant oral and nasal secretions safely without irritating delicate newborn mucosal tissues.',
    howSteps: [
      {
        num: '01',
        title: 'Pre-Compression Outside Airway',
        desc: 'Squeeze the BPA-, PVC-, and Latex-free PP and Silicone bulb completely before placing it near the newborn airway.',
      },
      {
        num: '02',
        title: 'Gentle Oral & Nasal Placement',
        desc: 'Insert the soft, flexible silicone tip gently into the mouth first and then nostrils to clear mucus and fluid safely.',
      },
      {
        num: '03',
        title: 'Controlled Vacuum Release & Inspection',
        desc: 'Slowly release hand squeeze to draw out secretions, expel contents outside the airway, and inspect or clean after use.',
      },
    ],
    whatItIsUsedFor: [
      'Allergy-Safe Neonatal Airway Resuscitation: Gently clearing amniotic fluid and mucus immediately at birth using a non-toxic PP and Silicone build free of BPA, PVC, and Latex.',
      'Delivery Suites & Rural Midwifery Kits: Portable manual airway clearance in maternity wards and clinics with flexible trial ordering starting at an MOQ of just 1 piece.',
      'OEM/ODM Maternal Health Programs: Supporting custom branding, sample-based customization, and free evaluation samples for NGOs, ministries of health, and clinics.',
      'Guaranteed Global Procurement & Delivery: Verified with pre-production samples and final inspection before shipping worldwide under FOB, CIF, DDP, DDU, and Express terms.',
    ],
    highlights: [
      { title: 'BPA Free Material', description: 'Made from PP and Silicone, ensuring safety with BPA, PVC, and Latex free composition.' },
      { title: 'Customization Support', description: 'Offers OEM/ODM services with flexible customization from samples and designs.' },
      { title: 'Free Samples Available', description: 'Customers can request free samples to evaluate product quality before ordering.' },
      { title: 'Low MOQ', description: 'Minimum Order Quantity is only 1 piece, allowing for small trial orders.' },
      { title: 'Global Shipping Terms', description: 'Accepts FOB, CFR, CIF, EXW, DDP, DDU, and Express Delivery for worldwide shipping.' },
      { title: 'Flexible Payment Methods', description: 'Supports T/T, L/C, D/P, D/A, MoneyGram, Credit Card, PayPal, Western Union, and Escrow.' },
      { title: 'Quality Guarantee', description: 'Ensures quality with pre-production samples and final inspection before shipment.' },
    ],
    features: [
      {
        title: 'BPA Free Material',
        description: 'Made from PP and Silicone, ensuring safety with BPA, PVC, and Latex free composition.',
        icon: 'shield',
      },
      {
        title: 'Customization Support',
        description: 'Offers OEM/ODM services with flexible customization from samples and designs.',
        icon: 'sliders',
      },
      {
        title: 'Free Samples Available',
        description: 'Customers can request free samples to evaluate product quality before ordering.',
        icon: 'check',
      },
      {
        title: 'Low MOQ',
        description: 'Minimum Order Quantity is only 1 piece, allowing for small trial orders.',
        icon: 'maximize',
      },
      {
        title: 'Global Shipping Terms',
        description: 'Accepts FOB, CFR, CIF, EXW, DDP, DDU, and Express Delivery for worldwide shipping.',
        icon: 'globe',
      },
      {
        title: 'Flexible Payment Methods',
        description: 'Supports T/T, L/C, D/P, D/A, MoneyGram, Credit Card, PayPal, Western Union, and Escrow.',
        icon: 'tool',
      },
      {
        title: 'Quality Guarantee',
        description: 'Ensures quality with pre-production samples and final inspection before shipment.',
        icon: 'award',
      },
    ],
    specifications: [
      { label: 'BPA Free Material', value: 'Made from PP and Silicone (BPA, PVC, and Latex free composition)' },
      { label: 'Customization Support', value: 'OEM/ODM services with flexible customization from samples and designs' },
      { label: 'Free Samples Available', value: 'Free samples available to evaluate product quality before ordering' },
      { label: 'Low MOQ', value: 'Minimum Order Quantity is only 1 piece for trial or bulk orders' },
      { label: 'Global Shipping Terms', value: 'FOB, CFR, CIF, EXW, DDP, DDU, and Express Delivery accepted worldwide' },
      { label: 'Payment Methods', value: 'T/T, L/C, D/P, D/A, MoneyGram, Credit Card, PayPal, Western Union, and Escrow' },
      { label: 'Quality Guarantee', value: 'Pre-production samples and final inspection before shipment' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  // 14. Operating Table Hydraulic
  'operating-table-hydraulic': {
    productType: 'Electro-Hydraulic Multi-Section C-Arm Compatible Surgical Operating Table',
    application: 'General, Gynecological, Urological, Orthopedic & ENT Intraoperative Positioning',
    clinicalUse: 'Operating Theatres, Orthopedic & C-Arm Imaging Suites, Urology & Gynecology Theatres',
    manufacturer: 'Surgical Theatre Equipment Partner (FAB Verified Supply)',
    overview: 'The Operating Table Hydraulic is an electro-hydraulic surgical operating platform controlled via both a wired hand pendant and a redundant central column backup panel for smooth, quiet adjustments of height, Trendelenburg/reverse Trendelenburg, and lateral tilt. Built with corrosion-resistant medical-grade stainless steel rails and column housing, seamless anti-static antimicrobial pads, a radiolucent tabletop with an eccentric column base for C-arm fluoroscopy and intraoperative X-ray imaging, five articulated patient sections, full lithotomy/anesthesia accessories, and covered floor-locking swivel casters, it supports multi-specialty surgical teams seamlessly.',
    howItWorks: 'An integrated electro-hydraulic drive responds quietly to commands from the wired hand pendant or the backup control panel on the central column to position table height, Trendelenburg, reverse Trendelenburg, and lateral tilt. Articulated head, back, kidney elevator, seat, and split leg sections combine with an eccentric column base and radiolucent tabletop to allow unobstructed C-arm fluoroscopy while the mobile base locks firmly to the theatre floor.',
    howSteps: [
      {
        num: '01',
        title: 'Mobile Transport, Floor Lock & Accessory Setup',
        desc: 'Roll the table smoothly into position on its covered swivel casters, engage the stable floor-locking brake, and mount included side-rail clamps for stirrups, arm boards, shoulder/body supports, or the anesthesia screen.',
      },
      {
        num: '02',
        title: 'Electro-Hydraulic Pendant & Backup Positioning',
        desc: 'Use the wired hand pendant (or central column backup panel) for quiet electro-hydraulic control of height, Trendelenburg/reverse Trendelenburg, lateral tilt, and multi-section articulation.',
      },
      {
        num: '03',
        title: 'Intraoperative C-Arm Imaging & Sanitization',
        desc: 'Perform unobstructed intraoperative C-arm fluoroscopy and X-rays across the radiolucent tabletop and eccentric column base, then sanitize the seamless anti-static pads and medical-grade stainless steel housing.',
      },
    ],
    whatItIsUsedFor: [
      'General, Thoracic & ENT Surgeries: Smooth electro-hydraulic positioning across adjustable head, back, kidney elevator, and seat sections backed by anesthesia screen and lateral body supports.',
      'Orthopedic & Intraoperative C-Arm Fluoroscopy: Clear, unobstructed imaging access enabled by the radiolucent tabletop and eccentric column base design.',
      'Gynecological & Urological Lithotomy Procedures: Split leg sections paired with side-rail padded leg stirrups (crutches) for precise lithotomy positioning.',
      'Infection-Controlled High-Turnover Theatres: Rapid post-operative cleaning across corrosion-resistant stainless steel housing and seamless, anti-static cushioned pads.',
    ],
    highlights: [
      { title: 'Electro-Hydraulic Actuation', description: 'Uses a hydraulic drive controlled via a wired hand pendant and a backup control panel on the central column for smooth, quiet adjustments to table height, Trendelenburg/reverse Trendelenburg, and lateral tilt.' },
      { title: 'Multi-Section Articulated Tabletop', description: 'Divided into adjustable head, back, kidney elevator, seat, and split leg sections to support general, gynecological, urological, orthopedic, and ENT procedures.' },
      { title: 'C-Arm & X-Ray Compatibility', description: 'Features a radiolucent tabletop and an eccentric column base design to allow unobstructed C-arm fluoroscopy and intraoperative X-ray imaging.' },
      { title: 'Stainless Steel Frame & Antimicrobial Mattress', description: 'Built with corrosion-resistant medical-grade stainless steel rails and column housing, paired with seamless, easy-to-sanitize, anti-static cushioned pads.' },
      { title: 'Included Surgical Accessories', description: 'Fitted with side-rail clamps holding padded leg stirrups (crutches) for lithotomy positioning, lateral body supports, shoulder supports, arm boards, and an anesthesia screen frame.' },
      { title: 'Mobile Base with Floor Locking', description: 'Mounted on covered swivel casters for easy transport within the theater, paired with a stable braking mechanism to lock the table firmly during surgery.' },
    ],
    features: [
      {
        title: 'Electro-Hydraulic Actuation',
        description: 'Wired hand pendant plus central column backup panel for height, Trendelenburg/reverse Trendelenburg, and lateral tilt.',
        icon: 'sliders',
      },
      {
        title: 'Multi-Section Articulated Tabletop',
        description: 'Adjustable head, back, kidney elevator, seat, and split leg sections across multiple surgical specialties.',
        icon: 'maximize',
      },
      {
        title: 'C-Arm & X-Ray Compatibility',
        description: 'Radiolucent tabletop and eccentric column base design allow unobstructed intraoperative fluoroscopy and X-rays.',
        icon: 'eye',
      },
      {
        title: 'Stainless Steel Frame & Antimicrobial Mattress',
        description: 'Medical-grade stainless steel rails/column housing with seamless, anti-static cushioned pads.',
        icon: 'shield',
      },
      {
        title: 'Included Surgical Accessories',
        description: 'Side-rail clamps with padded leg stirrups, body/shoulder supports, arm boards, and anesthesia screen frame.',
        icon: 'tool',
      },
      {
        title: 'Mobile Base with Floor Locking',
        description: 'Covered swivel casters for theater mobility paired with stable floor-locking brakes during surgery.',
        icon: 'lock',
      },
    ],
    specifications: [
      { label: 'Electro-Hydraulic Actuation', value: 'Wired hand pendant & central column backup control (Height, Trendelenburg/Reverse, Lateral Tilt)' },
      { label: 'Articulated Sections', value: 'Adjustable head, back, kidney elevator, seat, and split leg sections' },
      { label: 'Imaging Compatibility', value: 'Radiolucent tabletop with eccentric column base for C-arm & intraoperative X-ray' },
      { label: 'Chassis & Pads', value: 'Corrosion-resistant medical stainless steel rails/column; seamless anti-static cushioned pads' },
      { label: 'Included Accessories', value: 'Padded leg stirrups (crutches), lateral body supports, shoulder supports, arm boards, anesthesia screen' },
      { label: 'Base & Braking', value: 'Covered swivel casters with stable intraoperative floor locking' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  // 15. Adjustable Rolling Overbed Table
  'adjustable-rolling-overbed-table': {
    productType: 'CE/FDA/IEC 60601 Certified Air-Spring Adjustable Rolling Overbed Table',
    application: 'Bedside Inpatient Dining, Medication Support & Ergonomic Patient Workstation',
    clinicalUse: 'Inpatient Hospital Wards, Recovery Suites, ICU Step-Down, Nursing Homes, Rehabilitation Centers',
    manufacturer: 'Certified Hospital Furniture Partner (FAB Verified Supply)',
    overview: 'The Adjustable Rolling Overbed Table is a globally compliant clinical bedside workstation meeting CE, FDA, ISO, and IEC 60601 medical safety standards across Europe, the US, Russia, and Brazil. Built upon a sprayed carbon steel bottom frame for a low, stable center of gravity and gliding on 4 silent revolving rubber castors, it incorporates a 1pc precision air spring for effortless height adjustment and a durable MDF board tabletop finished with protective PVC side covers, alongside full OEM/ODM customization.',
    howItWorks: 'Grounded by a sprayed carbon steel bottom frame engineered for a balanced center of gravity, the table slides smoothly beneath hospital beds on 4 silent revolving rubber castors. Actuating the single-piece internal air spring raises or lowers the durable MDF tabletop (protected by sealed PVC side covers) cleanly to any ergonomic bedside height under CE, FDA, ISO, and IEC 60601 safety compliance.',
    howSteps: [
      {
        num: '01',
        title: 'Silent Bedside Positioning',
        desc: 'Roll the sprayed carbon steel bottom frame smoothly under the bed or chair using the 4 silent revolving rubber castors without disturbing resting patients.',
      },
      {
        num: '02',
        title: '1pc Air Spring Height Adjustment',
        desc: 'Activate the integrated air spring mechanism to smoothly raise or lower the MDF tabletop (with PVC side covers) to the ideal level for dining, charting, or care.',
      },
      {
        num: '03',
        title: 'Stable Center-of-Gravity Support',
        desc: 'Rely on the weighted carbon steel base for tip-free stability during bedside clinical procedures, backed by CE, FDA, ISO, and IEC 60601 certification.',
      },
    ],
    whatItIsUsedFor: [
      'Inpatient Bedside Meals & Personal Comfort: Providing a wipeable, sturdy MDF tabletop with PVC edge protection for comfortable dining, reading, and personal items in bed.',
      'Nursing Medication & Procedure Staging: Rolling medication trays and clinical supplies quietly to the bedside on 4 revolving rubber castors without disturbing sleeping wards.',
      'Compliant International Hospital Projects: Outfitting medical facilities certified to meet regulatory standards across Europe, the US, Russia, and Brazil (CE, FDA, ISO, IEC 60601).',
      'Custom Facility & OEM/ODM Procurement: Supporting full sample- and design-based customization tailored to regional hospital specifications and ward furnishings.',
    ],
    highlights: [
      { title: 'Customizable Design', description: 'Full customization available from samples or designs.' },
      { title: 'CE and FDA Certified', description: 'Complies with CE, FDA, ISO, and IEC 60601 safety standards.' },
      { title: 'Air Spring Adjustment', description: 'Features 1pc air spring for smooth height adjustment.' },
      { title: 'Stable Carbon Steel Frame', description: 'Sprayed carbon steel bottom frame ensures stable center of gravity.' },
      { title: 'Silent Rubber Castors', description: '4 revolving rubber castors for convenient and silent sliding.' },
      { title: 'MDF Table Top', description: 'Durable MDF board top with PVC side covers.' },
      { title: 'Global Compliance', description: 'Certified for use in Europe, US, Russia, and Brazil.' },
      { title: 'OEM and ODM Services', description: 'Full customization options including samples and designs.' },
    ],
    features: [
      {
        title: 'Customizable Design',
        description: 'Full customization available from samples or designs.',
        icon: 'sliders',
      },
      {
        title: 'CE and FDA Certified',
        description: 'Complies with CE, FDA, ISO, and IEC 60601 safety standards.',
        icon: 'award',
      },
      {
        title: 'Air Spring Adjustment',
        description: 'Features 1pc air spring for smooth height adjustment.',
        icon: 'maximize',
      },
      {
        title: 'Stable Carbon Steel Frame',
        description: 'Sprayed carbon steel bottom frame ensures stable center of gravity.',
        icon: 'shield',
      },
      {
        title: 'Silent Rubber Castors',
        description: '4 revolving rubber castors for convenient and silent sliding.',
        icon: 'refresh',
      },
      {
        title: 'MDF Table Top',
        description: 'Durable MDF board top with PVC side covers.',
        icon: 'check',
      },
      {
        title: 'Global Compliance',
        description: 'Certified for use in Europe, US, Russia, and Brazil.',
        icon: 'globe',
      },
      {
        title: 'OEM and ODM Services',
        description: 'Full customization options including samples and designs.',
        icon: 'tool',
      },
    ],
    specifications: [
      { label: 'Customizable Design', value: 'Full customization available from samples or designs' },
      { label: 'Certifications', value: 'Complies with CE, FDA, ISO, and IEC 60601 safety standards' },
      { label: 'Air Spring Adjustment', value: 'Features 1pc air spring for smooth height adjustment' },
      { label: 'Frame Structure', value: 'Sprayed carbon steel bottom frame ensuring stable center of gravity' },
      { label: 'Mobility & Castors', value: '4 revolving rubber castors for convenient and silent sliding' },
      { label: 'Table Top Material', value: 'Durable MDF board top with PVC side covers' },
      { label: 'Global Compliance', value: 'Certified for use in Europe, US, Russia, and Brazil' },
      { label: 'OEM/ODM Services', value: 'Full customization options including samples and designs' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  // 16. Ordinary Bed With No Wheels
  'ordinary-bed-with-no-wheels': {
    productType: 'Manual Backrest Clinical Hospital & Home Care Bed (200kg Load, CE/ISO13485)',
    application: 'Zero-Electricity Inpatient Care, Nursing Facility Accommodation & Assisted Home Recovery',
    clinicalUse: 'General Hospital Wards, Nursing Facilities, Home Care, Rehabilitation Centers, Health Clinics',
    manufacturer: 'Hospital Ward Infrastructure Partner (FAB Verified Supply)',
    overview: 'The Ordinary Bed With No Wheels series delivers cost-effective, electricity-free patient care built upon a heavy-duty powder-coated steel frame safely rated up to 200kg. Certified to CE, ISO9001, and ISO13485 EU medical safety standards, it features a smooth manual hand crank for 0–75 degree backrest elevation, fold-down stainless steel and aluminum alloy side rails, a waterproof mattress deck with detachable ABS head/foot panels, and silent locking wheel compatibility for versatile ward or home positioning.',
    howItWorks: 'Operating completely without electricity, a mechanical hand crank actuates the backrest lifting linkage smoothly from 0 to 75 degrees for upright resting, feeding, or respiratory comfort on the 200kg-rated powder-coated steel chassis. Fold-down stainless steel and aluminum alloy side rails protect against falls while detachable ABS panels and a waterproof mattress deck enable rapid bedside sanitation.',
    howSteps: [
      {
        num: '01',
        title: 'Stable Positioning & Rail Securing',
        desc: 'Position the 200kg-rated powder-coated steel bed securely (engaging 5-inch locking silent wheel brakes where fitted) and raise the fold-down stainless steel and aluminum alloy side rails.',
      },
      {
        num: '02',
        title: '0–75° Manual Backrest Elevation',
        desc: 'Turn the manual hand crank smoothly without electricity to elevate the backrest anywhere between 0 and 75 degrees for patient sitting, dining, or breathing comfort.',
      },
      {
        num: '03',
        title: 'Waterproof Deck & ABS Panel Hygiene',
        desc: 'Wipe down the waterproof mattress deck and detach the ABS head/foot panels effortlessly for thorough disinfection between patients.',
      },
    ],
    whatItIsUsedFor: [
      'General Hospital Wards & Nursing Facilities: Reliable, electricity-free inpatient accommodation supporting up to 200kg safely under CE, ISO9001, and ISO13485 standards.',
      'Home Care & Long-Term Recovery: Cost-effective manual 0–75 degree backrest adjustment ideal for elderly, post-operative, and bedridden patients cared for at home.',
      'Fall-Protected Recovery & Assisted Care: Preventing accidental bed exits with fold-down stainless steel and aluminum alloy safety side rails.',
      'Hygienic High-Turnover Ward Operations: Simplifying deep cleaning and infection control with a waterproof mattress deck and quick-detach ABS head and foot panels.',
    ],
    highlights: [
      { title: 'Manual Backrest Adjustment', description: 'Hand crank allows 0-75 degree elevation for comfortable patient positioning.' },
      { title: 'High Load Capacity', description: 'Durable powder-coated steel frame supports up to 200kg safely.' },
      { title: 'Silent Mobility', description: 'Equipped with 5-inch locking silent single wheels for stable movement.' },
      { title: 'Safety Side Rails', description: 'Fold-down stainless steel and aluminum alloy rails prevent falls.' },
      { title: 'Easy Hygiene Maintenance', description: 'Waterproof mattress deck and detachable ABS head/foot panels.' },
      { title: 'CE Certified Quality', description: 'Meets EU safety standards with ISO9001 and ISO13485 certifications.' },
      { title: 'Cost-Effective Design', description: 'No electricity required, ideal for home care and nursing facilities.' },
    ],
    features: [
      {
        title: 'Manual Backrest Adjustment',
        description: 'Hand crank allows 0-75 degree elevation for comfortable patient positioning.',
        icon: 'sliders',
      },
      {
        title: 'High Load Capacity',
        description: 'Durable powder-coated steel frame supports up to 200kg safely.',
        icon: 'shield',
      },
      {
        title: 'Silent Mobility',
        description: 'Equipped with 5-inch locking silent single wheels for stable movement.',
        icon: 'refresh',
      },
      {
        title: 'Safety Side Rails',
        description: 'Fold-down stainless steel and aluminum alloy rails prevent falls.',
        icon: 'lock',
      },
      {
        title: 'Easy Hygiene Maintenance',
        description: 'Waterproof mattress deck and detachable ABS head/foot panels.',
        icon: 'check',
      },
      {
        title: 'CE Certified Quality',
        description: 'Meets EU safety standards with ISO9001 and ISO13485 certifications.',
        icon: 'award',
      },
      {
        title: 'Cost-Effective Design',
        description: 'No electricity required, ideal for home care and nursing facilities.',
        icon: 'tool',
      },
    ],
    specifications: [
      { label: 'Manual Backrest Adjustment', value: 'Hand crank allows 0-75 degree elevation for comfortable patient positioning' },
      { label: 'High Load Capacity', value: 'Durable powder-coated steel frame supports up to 200kg safely' },
      { label: 'Silent Mobility', value: 'Equipped with 5-inch locking silent single wheels for stable movement' },
      { label: 'Safety Side Rails', value: 'Fold-down stainless steel and aluminum alloy rails prevent falls' },
      { label: 'Hygiene Maintenance', value: 'Waterproof mattress deck and detachable ABS head/foot panels' },
      { label: 'CE Certified Quality', value: 'Meets EU safety standards with ISO9001 and ISO13485 certifications' },
      { label: 'Power Requirement', value: 'No electricity required, ideal for home care and nursing facilities' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  // 17. Olympus CX23
  'olympus-cx23': {
    productType: 'Olympus CX23 Infinity Optical System Biological Microscope (~5.9 kg, < 2 W)',
    application: 'Laboratory Teaching, Academic Research & High-Clarity Clinical Microscopy',
    clinicalUse: 'Medical Universities, Teaching Laboratories, Research Centers, Diagnostic Labs',
    manufacturer: 'Olympus Optical Partner (FAB Verified Supply)',
    overview: 'The Olympus CX23 combines an advanced infinity optical system for superior resolution and image clarity with a compact, portable rectangular prism body crafted from durable aluminum die-casting metal (~5.9 kg). Equipped with anti-fungus coated plan achromat eyepieces and optical tubes for humid laboratory longevity, it operates with ultra-low power consumption under 2 W and supports full, minor, and sample-based customization for teaching and research facilities.',
    howItWorks: 'Housed inside a rigid aluminum die-casting metal frame with a protective cover, the infinity optical system projects light efficiently at less than 2 W power consumption through specimen slides and plan achromat optics treated with anti-fungus coating. Parallel optical rays enter the infinity-corrected eyepieces and tubes to render crisp, distortion-free images across teaching and research setups.',
    howSteps: [
      {
        num: '01',
        title: 'Portable Lab Placement & Power-On (< 2 W)',
        desc: 'Carry the approx. 5.9 kg compact rectangular prism frame easily to the laboratory bench and connect its energy-efficient < 2 W illumination power.',
      },
      {
        num: '02',
        title: 'Infinity Optical Focusing & Anti-Fungus Clarity',
        desc: 'Load the specimen slide and focus via the infinity optical system through plan achromat eyepieces and tubes protected against humid fungal growth.',
      },
      {
        num: '03',
        title: 'Teaching, Research & Protective Storage',
        desc: 'Conduct sharp, flat-field laboratory research or classroom observation, then cover the durable aluminum die-casting frame with its protective cover.',
      },
    ],
    whatItIsUsedFor: [
      'University & Medical College Teaching: Portable approx. 5.9 kg rectangular prism design making classroom setup, sharing, and cabinet storage effortless.',
      'High-Clarity Laboratory Research: Infinity optical system paired with plan achromat optics delivering crisp resolution for cellular and microbiological study.',
      'Humid-Climate Clinical & Field Labs: Anti-fungus coated eyepieces and tubes preventing optical clouding and preserving long-term clarity in tropical laboratory rooms.',
      'Energy-Efficient & Custom Institutional Deployment: Consuming less than 2 W with flexible full, minor, and sample-based customization for university and hospital tenders.',
    ],
    highlights: [
      { title: 'Infinity Optical System', description: 'Features an infinity optical system for superior image clarity and resolution.' },
      { title: 'Aluminum Die-Casting Body', description: 'Constructed with a durable aluminum die-casting metal frame and protective cover.' },
      { title: 'Portable Design', description: 'Compact rectangular prism shape weighing approx. 5.9 kg for easy mobility.' },
      { title: 'Versatile Applications', description: 'Ideal for teaching and research purposes in laboratory settings.' },
      { title: 'Anti-Fungus Optics', description: 'Equipped with plan achromat eyepieces and tubes treated with anti-fungus coating.' },
      { title: 'Flexible Customization', description: 'Offers full, minor, and flexible customization options from samples or designs.' },
      { title: 'Low Power Consumption', description: 'Energy-efficient design with power consumption less than 2 W.' },
    ],
    features: [
      {
        title: 'Infinity Optical System',
        description: 'Features an infinity optical system for superior image clarity and resolution.',
        icon: 'maximize',
      },
      {
        title: 'Aluminum Die-Casting Body',
        description: 'Constructed with a durable aluminum die-casting metal frame and protective cover.',
        icon: 'shield',
      },
      {
        title: 'Portable Design',
        description: 'Compact rectangular prism shape weighing approx. 5.9 kg for easy mobility.',
        icon: 'refresh',
      },
      {
        title: 'Versatile Applications',
        description: 'Ideal for teaching and research purposes in laboratory settings.',
        icon: 'award',
      },
      {
        title: 'Anti-Fungus Optics',
        description: 'Equipped with plan achromat eyepieces and tubes treated with anti-fungus coating.',
        icon: 'check',
      },
      {
        title: 'Flexible Customization',
        description: 'Offers full, minor, and flexible customization options from samples or designs.',
        icon: 'sliders',
      },
      {
        title: 'Low Power Consumption',
        description: 'Energy-efficient design with power consumption less than 2 W.',
        icon: 'tool',
      },
    ],
    specifications: [
      { label: 'Infinity Optical System', value: 'Infinity optical system for superior image clarity and resolution' },
      { label: 'Body Construction', value: 'Durable aluminum die-casting metal frame with protective cover' },
      { label: 'Portable Design', value: 'Compact rectangular prism shape weighing approx. 5.9 kg' },
      { label: 'Applications', value: 'Ideal for teaching and research purposes in laboratory settings' },
      { label: 'Anti-Fungus Optics', value: 'Plan achromat eyepieces and tubes treated with anti-fungus coating' },
      { label: 'Customization Options', value: 'Full, minor, and flexible customization from samples or designs' },
      { label: 'Power Consumption', value: 'Energy-efficient design consuming less than 2 W' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  // 18. Plastic Pasteur Pipette 3ml 5ml
  'plastic-pasteur-pipette-3ml-5ml': {
    productType: 'CE/ISO Certified LDPE Graduated & Heat-Seal Pasteur Transfer Pipettes',
    application: 'Leak-Free Biological Fluid Transfer, Micro-Drop Dosing & Sterile Sample Carrying',
    clinicalUse: 'Clinical Pathology Labs, Blood Banks, Diagnostic Testing Centers, Molecular & Microbiology Labs',
    manufacturer: 'Certified Laboratory Consumables Partner (FAB Verified Supply)',
    overview: 'The Plastic Pasteur Pipette 3ml 5ml range is crafted from durable, chemically resistant LDPE plastic and certified to CE and ISO medical safety standards. Engineered with a high-elasticity suction bulb for rapid, repeatable leak-free transfers and heat-seal tip technology for spill-proof sample transport, these pipettes span 5uL, 0.1ml, 0.2ml, 0.3ml, 3ml, and 5ml drop volumes with E.O. or Gamma radiation sterilization, bulk or individual packaging, and full OEM/ODM customization.',
    howItWorks: 'Molded from chemically resistant LDPE with a high-elasticity upper bulb that rebounds consistently for accurate, repeatable liquid aspiration across 5UL to 5ml drop volumes. Heat-seal tip compatibility allows tips to be sealed shut for secure liquid carriage without spillage, while E.O. or Gamma sterilization protects diagnostic samples under CE and ISO standards.',
    howSteps: [
      {
        num: '01',
        title: 'Sterile Unpacking & Bulb Compression',
        desc: 'Retrieve an E.O. or Gamma sterilized LDPE pipette from its individual or bulk pack and squeeze the high-elasticity bulb to expel air.',
      },
      {
        num: '02',
        title: 'Leak-Free Aspiration & Repeatable Volume',
        desc: 'Dip the tip into reagent, serum, or biological sample and release smoothly for repeatable, leak-free aspiration (5UL, 0.1ml, 0.2ml, 0.3ml, 3ml, or 5ml).',
      },
      {
        num: '03',
        title: 'Dropwise Transfer or Heat-Seal Carriage',
        desc: 'Dispense accurately without leakage, or engage heat-seal tip technology to lock liquid securely inside the pipette for spill-free transport.',
      },
    ],
    whatItIsUsedFor: [
      'Precision Reagent & Micro-Drop Dosing: Delivering repeatable 5UL, 0.1ml, 0.2ml, 0.3ml, 3ml, and 5ml volumes for diagnostic cassettes, stains, and buffers.',
      'Spill-Free Biological Sample Transport: Utilizing heat-seal tip technology and chemically resistant LDPE to carry serum, plasma, and fluids safely between workstations.',
      'Contamination-Free Microbiology & Clinical Labs: Deploying E.O. or Gamma radiation sterile pipettes in individual or bulk packs under CE and ISO certification.',
      'OEM/ODM Laboratory Supply Programs: Tailoring custom logos, drop volumes, and pack formats for hospitals, test-kit manufacturers, and diagnostic distributors.',
    ],
    highlights: [
      { title: 'High Elasticity Design', description: 'Adapted for fast liquid transfer without leakage and good repeatability.' },
      { title: 'Heat-Seal Tip Technology', description: 'Ensures secure liquid carry and prevents spillage during transfer.' },
      { title: 'Sterilization Options', description: 'Available in E.O. or Gamma radiation sterile for lab safety.' },
      { title: 'OEM and ODM Support', description: 'Customized logo and product specifications available upon request.' },
      { title: 'Multiple Drop Volumes', description: 'Offers 5UL, 0.1ml, 0.2ml, 0.3ml, 5ml, and other specific volumes.' },
      { title: 'Flexible Packaging', description: 'Available in bulk or individual packs for various storage needs.' },
      { title: 'LDPE Material', description: 'Made from high-quality LDPE for durability and chemical resistance.' },
      { title: 'CE and ISO Certified', description: 'Meets international safety and quality standards for medical use.' },
    ],
    features: [
      {
        title: 'High Elasticity Design',
        description: 'Adapted for fast liquid transfer without leakage and good repeatability.',
        icon: 'refresh',
      },
      {
        title: 'Heat-Seal Tip Technology',
        description: 'Ensures secure liquid carry and prevents spillage during transfer.',
        icon: 'lock',
      },
      {
        title: 'Sterilization Options',
        description: 'Available in E.O. or Gamma radiation sterile for lab safety.',
        icon: 'shield',
      },
      {
        title: 'OEM and ODM Support',
        description: 'Customized logo and product specifications available upon request.',
        icon: 'sliders',
      },
      {
        title: 'Multiple Drop Volumes',
        description: 'Offers 5UL, 0.1ml, 0.2ml, 0.3ml, 5ml, and other specific volumes.',
        icon: 'maximize',
      },
      {
        title: 'Flexible Packaging',
        description: 'Available in bulk or individual packs for various storage needs.',
        icon: 'tool',
      },
      {
        title: 'LDPE Material',
        description: 'Made from high-quality LDPE for durability and chemical resistance.',
        icon: 'check',
      },
      {
        title: 'CE and ISO Certified',
        description: 'Meets international safety and quality standards for medical use.',
        icon: 'award',
      },
    ],
    specifications: [
      { label: 'High Elasticity Design', value: 'Adapted for fast liquid transfer without leakage and good repeatability' },
      { label: 'Heat-Seal Tip Technology', value: 'Ensures secure liquid carry and prevents spillage during transfer' },
      { label: 'Sterilization Options', value: 'Available in E.O. or Gamma radiation sterile for lab safety' },
      { label: 'OEM/ODM Support', value: 'Customized logo and product specifications available upon request' },
      { label: 'Multiple Drop Volumes', value: '5UL, 0.1ml, 0.2ml, 0.3ml, 5ml, and other specific volumes' },
      { label: 'Flexible Packaging', value: 'Available in bulk or individual packs for various storage needs' },
      { label: 'LDPE Material', value: 'High-quality LDPE for durability and chemical resistance' },
      { label: 'Certifications', value: 'CE and ISO certified for international medical safety and quality' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  // 19. Probe Cleanser
  'probe-cleanser': {
    productType: 'IVD Hematology Analyzer Probe Cleanser Reagent (Mindray Series Compatible)',
    application: 'Automated Hematology Analyzer Sampling Probe & Fluidic Path Cleaning',
    clinicalUse: 'Clinical Hematology Laboratories, Hospital Pathology Labs, Diagnostic Centers, Blood Banks',
    manufacturer: '20+ Year Certified IVD Reagent Manufacturer (FAB Verified Supply)',
    overview: 'The Probe Cleanser is a CE, ISO 9001, and ISO 13485 certified IVD reagent cleaning solution engineered specifically for automated hematology analyzers including Mindray BC5380, BC5300, BC1800, BC2300, and BC2800 series models. Produced by a specialist IVD reagent manufacturer with over 20 years of experience and an 80-ton daily capacity across 11 fully automatic filling lines, it delivers rapid 15-working-day lead times, OEM branding options, flexible payment support, and global export via Shanghai or Ningbo ports.',
    howItWorks: 'Formulated under strict ISO 9001 and ISO 13485 quality controls to dissolve cellular proteins, fibrin buildup, and blood residues inside sampling probes, counting chambers, and apertures of compatible Mindray BC5380, BC5300, BC1800, BC2300, and BC2800 hematology analyzers—preserving accurate blood cell counts and preventing aperture clogging.',
    howSteps: [
      {
        num: '01',
        title: 'Analyzer Maintenance Mode & Aspiration',
        desc: 'Place your compatible Mindray hematology analyzer (BC5380, BC5300, BC1800, BC2300, or BC2800) into probe clean mode and present the Probe Cleanser solution.',
      },
      {
        num: '02',
        title: 'Automated Probe & Fluidic Flushing',
        desc: 'Allow the analyzer to aspirate the CE- and ISO 13485-certified IVD cleaning reagent through internal sampling probes, tubing, and counting chambers.',
      },
      {
        num: '03',
        title: 'Blank Verification & Baseline Readiness',
        desc: 'Complete the rinse cycle and run a background check to confirm clean, accurate hematology cell-count baselines free of protein residue.',
      },
    ],
    whatItIsUsedFor: [
      'Automated Mindray Hematology Maintenance: Routine probe and aperture cleaning for Mindray BC5380, BC5300, BC1800, BC2300, and BC2800 analyzers to prevent background count drift.',
      'High-Throughput Hospital Pathology Labs: Eliminating stubborn fibrin clots and cellular debris from blood-sampling probes to minimize instrument downtime.',
      'Reliable Global Bulk IVD Supply: Backed by 20+ years of IVD manufacturing experience, 80 tons daily output, 11 automatic filling lines, and <=15-working-day lead times.',
      'Custom OEM Laboratory Reagent Distribution: Offering custom branding/packaging alongside flexible global shipping (North America, Europe, Asia, Africa) and payment terms (LC, T/T, D/P, PayPal, Western Union).',
    ],
    highlights: [
      { title: 'Wide Compatibility', description: 'Suitable for Mindray BC5380, BC5300 and other series models like BC1800, BC2300, BC2800.' },
      { title: 'Certified Quality', description: 'Products hold CE, ISO 9001, and ISO 13485 certifications for medical safety.' },
      { title: 'OEM Support', description: 'OEM service is accepted for custom branding and packaging requirements.' },
      { title: 'Professional Manufacturer', description: 'Over 20 years of experience in IVD reagents and analyzer cleaning solutions.' },
      { title: 'High Capacity Production', description: 'Daily production capacity of 80 tons with 11 fully automatic filling lines.' },
      { title: 'Fast Lead Time', description: 'Peak and off-peak season lead time is within 15 working days.' },
      { title: 'Global Shipping', description: 'Exports to North America, Europe, Asia, and Africa via Shanghai or Ningbo ports.' },
      { title: 'Flexible Payment', description: 'Accepts LC, T/T, D/P, PayPal, Western Union, and small-amount payments.' },
    ],
    features: [
      {
        title: 'Wide Compatibility',
        description: 'Suitable for Mindray BC5380, BC5300 and other series models like BC1800, BC2300, BC2800.',
        icon: 'sliders',
      },
      {
        title: 'Certified Quality',
        description: 'Products hold CE, ISO 9001, and ISO 13485 certifications for medical safety.',
        icon: 'award',
      },
      {
        title: 'OEM Support',
        description: 'OEM service is accepted for custom branding and packaging requirements.',
        icon: 'tool',
      },
      {
        title: 'Professional Manufacturer',
        description: 'Over 20 years of experience in IVD reagents and analyzer cleaning solutions.',
        icon: 'shield',
      },
      {
        title: 'High Capacity Production',
        description: 'Daily production capacity of 80 tons with 11 fully automatic filling lines.',
        icon: 'maximize',
      },
      {
        title: 'Fast Lead Time',
        description: 'Peak and off-peak season lead time is within 15 working days.',
        icon: 'clock',
      },
      {
        title: 'Global Shipping',
        description: 'Exports to North America, Europe, Asia, and Africa via Shanghai or Ningbo ports.',
        icon: 'globe',
      },
      {
        title: 'Flexible Payment',
        description: 'Accepts LC, T/T, D/P, PayPal, Western Union, and small-amount payments.',
        icon: 'check',
      },
    ],
    specifications: [
      { label: 'Wide Compatibility', value: 'Suitable for Mindray BC5380, BC5300, BC1800, BC2300, BC2800 series' },
      { label: 'Certified Quality', value: 'CE, ISO 9001, and ISO 13485 certifications for medical safety' },
      { label: 'OEM Support', value: 'OEM service accepted for custom branding and packaging requirements' },
      { label: 'Manufacturer Experience', value: 'Over 20 years in IVD reagents and analyzer cleaning solutions' },
      { label: 'Production Capacity', value: '80 tons daily capacity across 11 fully automatic filling lines' },
      { label: 'Lead Time', value: 'Peak and off-peak lead time within 15 working days' },
      { label: 'Global Shipping', value: 'Exports to North America, Europe, Asia, Africa via Shanghai or Ningbo ports' },
      { label: 'Flexible Payment', value: 'LC, T/T, D/P, PayPal, Western Union, and small-amount payments' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  // 20. Purple Top
  'purple-top': {
    productType: '4.0 mL K2 EDTA Vacuum Blood Collection Tubes with BD Hemogard™ Safety Closure',
    application: 'Whole Blood Anticoagulation, Routine Hematology (CBC, HbA1c, ESR) & Blood Typing',
    clinicalUse: 'Clinical Hematology Labs, Blood Transfusion Centers, Outpatient Phlebotomy, Hospital Wards',
    manufacturer: 'Diagnostic Laboratory Consumables Partner (FAB Verified Supply)',
    overview: 'The Purple Top tube is a 13 x 75 mm sterile, shatter-resistant plastic vacuum blood collection tube calibrated for a 4.0 mL draw and spray-coated with 7.2 mg K2 EDTA (dipotassium ethylenediaminetetraacetic acid) to bind calcium ions, halt coagulation, and preserve cellular morphology. Equipped with a lavender BD Hemogard™ safety closure to shield staff from blood splatter and direct specimen exposure, it is supplied in 100-tube shelf-pack racks or 1,000-tube cases for CBC, blood smears, HbA1c, ESR, and blood typing/crossmatching.',
    howItWorks: 'Calibrated negative vacuum pressure draws an exact 4.0 mL blood sample into the 13 x 75 mm shatter-resistant sterile plastic tube, where 7.2 mg spray-coated K2 EDTA binds calcium ions to prevent clotting while preserving red cell, white cell, and platelet morphology. The lavender BD Hemogard™ plastic shield encases the rubber stopper to eliminate splatter hazards during tube opening and processing.',
    howSteps: [
      {
        num: '01',
        title: 'Calibrated 4.0 mL Vacuum Draw',
        desc: 'Perform venipuncture into the 13 x 75 mm sterile, shatter-resistant plastic tube until vacuum draws the full 4.0 mL blood volume.',
      },
      {
        num: '02',
        title: 'Gentle 7.2 mg K2 EDTA Mixing',
        desc: 'Invert gently right after collection so the spray-coated 7.2 mg K2 EDTA chelates calcium ions to stop clotting without distorting cell morphology.',
      },
      {
        num: '03',
        title: 'BD Hemogard™ Safe Lab Analysis',
        desc: 'Process directly on hematology analyzers or handle safely beneath the lavender BD Hemogard™ safety shield to avoid blood splatter and direct specimen contact.',
      },
    ],
    whatItIsUsedFor: [
      'Complete Blood Counts (CBC) & Blood Smears: Accurate red cell, white cell, and platelet measurements alongside microscopic cellular morphology preservation.',
      'Hemoglobin A1c (HbA1c) & ESR Testing: Standardized anticoagulated whole blood specimens for chronic glycemic monitoring and erythrocyte sedimentation rate assays.',
      'Blood Typing & Crossmatching: Preserving red blood cell surface antigens reliably for pre-transfusion compatibility testing in blood banks.',
      'Splatter-Safe High-Volume Lab Procurement: Supplied in shelf-packs (racks) of 100 tubes or full cases of 1,000 tubes with BD Hemogard™ occupational safety closures.',
    ],
    highlights: [
      { title: 'Additive & Concentration', description: 'Spray-coated with 7.2 mg K2 EDTA (dipotassium ethylenediaminetetraacetic acid), which binds calcium ions to prevent blood clotting while preserving cellular morphology.' },
      { title: 'Draw Volume & Dimensions', description: 'Holds a 4.0 mL blood draw in a 13 x 75 mm sterile, shatter-resistant plastic tube.' },
      { title: 'BD Hemogard™ Safety Closure', description: 'Features a lavender plastic shield over the rubber stopper to protect laboratory and clinical staff from blood splatter and direct specimen contact.' },
      { title: 'Primary Clinical Uses', description: 'Standard tube for routine hematology determinations, including Complete Blood Counts (CBC), blood smears, Hemoglobin A1c (HbA1c), ESR, and blood typing/crossmatching.' },
      { title: 'Standard Packaging', description: 'Typically supplied in shelf-packs (racks) of 100 tubes or full cases of 1,000 tubes.' },
    ],
    features: [
      {
        title: 'Additive & Concentration',
        description: 'Spray-coated with 7.2 mg K2 EDTA binding calcium ions to prevent clotting while preserving cell morphology.',
        icon: 'sliders',
      },
      {
        title: 'Draw Volume & Dimensions',
        description: '4.0 mL blood draw in a 13 x 75 mm sterile, shatter-resistant plastic tube.',
        icon: 'maximize',
      },
      {
        title: 'BD Hemogard™ Safety Closure',
        description: 'Lavender plastic shield over the rubber stopper prevents blood splatter and direct specimen contact.',
        icon: 'shield',
      },
      {
        title: 'Primary Clinical Uses',
        description: 'Standard for CBC, blood smears, Hemoglobin A1c (HbA1c), ESR, and blood typing/crossmatching.',
        icon: 'check',
      },
      {
        title: 'Standard Packaging',
        description: 'Supplied in shelf-packs (racks) of 100 tubes or full cases of 1,000 tubes.',
        icon: 'award',
      },
    ],
    specifications: [
      { label: 'Additive & Concentration', value: 'Spray-coated with 7.2 mg K2 EDTA (dipotassium ethylenediaminetetraacetic acid)' },
      { label: 'Draw Volume & Dimensions', value: '4.0 mL draw; 13 x 75 mm sterile, shatter-resistant plastic tube' },
      { label: 'Safety Closure', value: 'BD Hemogard™ lavender plastic shield over rubber stopper' },
      { label: 'Primary Clinical Uses', value: 'CBC, blood smears, Hemoglobin A1c (HbA1c), ESR, and blood typing/crossmatching' },
      { label: 'Standard Packaging', value: 'Shelf-packs (racks) of 100 tubes or full cases of 1,000 tubes' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  // 21. Red Top
  'red-top': {
    productType: 'CE Certified PET Clot Activator Vacuum Serum Tube (Red Top)',
    application: 'Rapid Clot Activation, Clinical Chemistry Serum Determination & Safe Blood Collection',
    clinicalUse: 'Clinical Chemistry Labs, Serology Suites, Outpatient Phlebotomy, Blood Banks',
    manufacturer: 'Renji / OEM Certified Laboratory Partner (FAB Verified Supply)',
    overview: 'The Red Top tube is a CE-certified vacuum blood collection tube manufactured from durable, shatter-safe PET material in 13*75mm, 13*100mm, and 16*100mm sizes. Internally coated with clot activator additive for efficient serum separation in clinical chemistry tests and sealed with a protective red PE safety closure cap that helps prevent accidental needle sticks, it includes a two-year quality guarantee, Renji/OEM logo printing options, and free quality evaluation samples.',
    howItWorks: 'Constructed from shatter-resistant PET plastic fitted with a red PE safety closure cap designed to prevent accidental needle-stick exposure during phlebotomy and decapping. Drawn blood immediately contacts the internal clot activator coating to accelerate coagulation so clear serum separates cleanly for diagnostic chemistry tests under CE European safety standards.',
    howSteps: [
      {
        num: '01',
        title: 'Tube Size Selection & Safe Draw',
        desc: 'Select the required PET tube size (13*75mm, 13*100mm, or 16*100mm) and perform venipuncture securely through the red PE safety closure cap.',
      },
      {
        num: '02',
        title: 'Clot Activator Reaction',
        desc: 'Allow blood to mix gently with the internal clot activator coating so coagulation progresses rapidly and cleanly inside the durable PET wall.',
      },
      {
        num: '03',
        title: 'Serum Separation & Chemistry Testing',
        desc: 'Centrifuge to harvest clear serum for diagnostic chemistry determinations under CE certification and a two-year warranty period.',
      },
    ],
    whatItIsUsedFor: [
      'Clinical Chemistry Serum Determination: Efficiently yielding clean serum for liver, renal, electrolyte, and metabolic chemistry panels.',
      'Needle-Stick Safe Phlebotomy & Lab Handling: Protecting clinicians and laboratory technicians with shatter-resistant PET tubing and a red PE safety closure cap.',
      'Multi-Analyzer Rack Compatibility: Fitting diverse pediatric, standard, and high-volume laboratory workflows across 13*75mm, 13*100mm, and 16*100mm tube sizes.',
      'OEM & Renji Branded Supply with Sample Trials: Offering custom logo printing, a two-year quality guarantee, and free samples to verify quality before bulk ordering.',
    ],
    highlights: [
      { title: 'CE Certification', description: 'Product holds CE certification ensuring compliance with European safety standards.' },
      { title: 'Two-Year Warranty', description: 'Comes with a guaranteed quality period of two years for peace of mind.' },
      { title: 'Customizable Branding', description: 'Offers OEM and Renji brand options with available logo printing services.' },
      { title: 'Multiple Size Options', description: 'Available in 13*75mm, 13*100mm, and 16*100mm sizes to suit various needs.' },
      { title: 'Clot Activator Additive', description: 'Coated with clot activator for efficient serum determination in chemistry tests.' },
      { title: 'PET Tube Material', description: 'Constructed from high-quality PET material for durability and safety.' },
      { title: 'Safety Closure Design', description: 'Features a red PE cap with safety closure to prevent accidental needle sticks.' },
      { title: 'Free Samples Available', description: 'Customers can request free samples to test product quality before ordering.' },
    ],
    features: [
      {
        title: 'CE Certification',
        description: 'Product holds CE certification ensuring compliance with European safety standards.',
        icon: 'award',
      },
      {
        title: 'Two-Year Warranty',
        description: 'Comes with a guaranteed quality period of two years for peace of mind.',
        icon: 'clock',
      },
      {
        title: 'Customizable Branding',
        description: 'Offers OEM and Renji brand options with available logo printing services.',
        icon: 'sliders',
      },
      {
        title: 'Multiple Size Options',
        description: 'Available in 13*75mm, 13*100mm, and 16*100mm sizes to suit various needs.',
        icon: 'maximize',
      },
      {
        title: 'Clot Activator Additive',
        description: 'Coated with clot activator for efficient serum determination in chemistry tests.',
        icon: 'refresh',
      },
      {
        title: 'PET Tube Material',
        description: 'Constructed from high-quality PET material for durability and safety.',
        icon: 'shield',
      },
      {
        title: 'Safety Closure Design',
        description: 'Features a red PE cap with safety closure to prevent accidental needle sticks.',
        icon: 'lock',
      },
      {
        title: 'Free Samples Available',
        description: 'Customers can request free samples to test product quality before ordering.',
        icon: 'check',
      },
    ],
    specifications: [
      { label: 'CE Certification', value: 'CE certification ensuring compliance with European safety standards' },
      { label: 'Warranty Period', value: 'Guaranteed quality period of two years' },
      { label: 'Branding Options', value: 'OEM and Renji brand options with logo printing services' },
      { label: 'Available Sizes', value: '13*75mm, 13*100mm, and 16*100mm' },
      { label: 'Additive', value: 'Clot activator coating for efficient serum determination' },
      { label: 'Tube Material', value: 'High-quality shatter-resistant PET material' },
      { label: 'Closure Design', value: 'Red PE cap with safety closure preventing accidental needle sticks' },
      { label: 'Sample Availability', value: 'Free samples available to test quality before ordering' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  // 22. Scan Stand
  'scan-stand': {
    productType: 'Height-Adjustable 5-Leg Mobile Monitor & Scan Stand',
    application: 'Mobile Bedside Mounting, Sensor Storage & Ergonomic Clinical Viewing',
    clinicalUse: 'Vital Signs Monitors, Portable Ultrasound & Diagnostic Displays Across Wards, OPD & ICU',
    manufacturer: 'FAB Medical Clinical Equipment Partner (Verified Supply)',
    overview:
      'A heavy-duty 5-leg rolling stand built with a stainless steel and powder-coated telescoping column (85 cm to 135 cm height range), wide anti-tip star base, smooth 360-degree dual-wheel locking casters, a mid-pole coated wire basket for cuffs and sensors, and a quick-release top mounting plate for secure device attachment and effortless detachment.',
    howItWorks:
      'Weight from the mounted monitor and mid-pole accessory basket transfers straight through the stainless steel and powder-coated telescoping pole into the wide 5-leg star base, while 360-degree dual-wheel swivel casters allow quiet corridor transit and foot-operated brakes lock the stand beside the bed.',
    howSteps: [
      {
        num: '01',
        title: 'Quick-Release Monitor Mounting & Basket Loading',
        desc: 'Lock the monitor onto the quick-release top mounting plate for secure holding (or detach it rapidly for handheld or wall use) and place BP cuffs, SpO₂ sensors, probe covers, and power cables in the wire basket.',
      },
      {
        num: '02',
        title: 'Smooth Corridor Rolling & Foot-Brake Locking',
        desc: 'Wheel the unit smoothly across thresholds on the 5-leg anti-tip base and 360-degree dual-wheel swivel casters, then press the foot-operated brakes at the bedside for firm stability.',
      },
      {
        num: '03',
        title: 'Ergonomic Height Adjustment (85–135 cm)',
        desc: 'Loosen the manual star-knob lock on the telescoping center column to raise or lower the screen between standing and seated viewing heights, then tighten to secure.',
      },
    ],
    whatItIsUsedFor: [
      'Bedside Vital Signs & Diagnostic Rounds: Rolling vital signs monitors or compact scan units smoothly from bed to bed during outpatient triage and ward rounds.',
      'Organized Sensor & Cable Containment: Keeping blood pressure cuffs, SpO₂ sensors, thermometer probe covers, and power cables off the floor in the mid-pole coated wire basket.',
      'Seated or Standing Ergonomic Viewing: Adjusting monitor screen elevation cleanly between 85 cm and 135 cm to suit seated examinations or standing clinician workflows.',
      'Convertible Handheld & Wall Workflows: Detaching the mounted monitor quickly from the top quick-release plate whenever transport, handheld, or wall-mounted placement is required.',
    ],
    highlights: [
      {
        title: 'Height-Adjustable Telescoping Pole',
        description:
          'Features a stainless steel and powder-coated center column with a manual star-knob lock, allowing clinicians to adjust the monitor height (typically around 85 cm to 135 cm) for ergonomic viewing while standing or seated.',
      },
      {
        title: 'Wide 5-Leg Anti-Tip Base',
        description:
          'Supported by a heavy-duty 5-caster star base that distributes weight evenly to prevent tipping when rolling across thresholds or hospital corridors.',
      },
      {
        title: 'Smooth Locking Casters',
        description:
          'Fitted with five quiet, 360-degree dual-wheel swivel casters—including foot-operated brakes—for effortless bedside positioning and firm stability during readings.',
      },
      {
        title: 'Integrated Wire Storage Basket',
        description:
          'Includes a coated metal accessory basket mounted mid-pole to neatly hold blood pressure cuffs, SpO₂ sensors, thermometer probe covers, and power cables.',
      },
      {
        title: 'Quick-Release Top Mounting Plate',
        description:
          'Built with a dedicated top bracket that securely holds the monitor unit while allowing easy detachment when handheld or wall-mounted use is needed.',
      },
    ],
    features: [
      {
        title: 'Height-Adjustable Telescoping Pole',
        description: 'Stainless steel and powder-coated column with star-knob lock covering ~85 cm to 135 cm.',
        icon: 'maximize',
      },
      {
        title: 'Wide 5-Leg Anti-Tip Base',
        description: 'Heavy-duty 5-caster star base distributing weight evenly across thresholds and corridors.',
        icon: 'shield',
      },
      {
        title: 'Smooth Locking Casters',
        description: 'Five quiet 360-degree dual-wheel swivel casters with foot-operated brakes.',
        icon: 'tool',
      },
      {
        title: 'Integrated Wire Storage Basket',
        description: 'Coated metal mid-pole basket holding BP cuffs, SpO₂ sensors, probe covers, and cords.',
        icon: 'sliders',
      },
      {
        title: 'Quick-Release Top Mounting Plate',
        description: 'Dedicated top bracket for secure holding and rapid monitor detachment.',
        icon: 'check',
      },
    ],
    specifications: [
      { label: 'Height Adjustment', value: 'Telescoping stainless steel & powder-coated pole (~85 cm to 135 cm) with manual star-knob lock' },
      { label: 'Base Stability', value: 'Wide heavy-duty 5-leg anti-tip star base' },
      { label: 'Casters & Brakes', value: '5 quiet 360-degree dual-wheel swivel casters with foot-operated brakes' },
      { label: 'Accessory Storage', value: 'Mid-pole coated metal wire basket for BP cuffs, SpO₂ sensors, probe covers & cables' },
      { label: 'Top Mount', value: 'Quick-release top mounting plate for secure hold and easy detachment' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  // 23. Mesh Nebulizer
  'mesh-nebulizer': {
    productType: 'CE/FDA Certified Portable Ultrasonic Mesh Nebulizer (115g, USB Rechargeable)',
    application: 'Silent Ultrasound Aerosol Inhalation for Adult & Pediatric Respiratory Care',
    clinicalUse: 'Pediatric Wards, Emergency Triage, Outpatient Clinics, Home Care, Travel Respiratory Support',
    manufacturer: 'Certified Respiratory Medical Partner (FAB Verified Supply)',
    overview: 'The Mesh Nebulizer is a 115g ultra-lightweight handheld aerosol inhalation unit certified by CE, FDA, and ISO13485 for clinical safety and quality. Powered by silent ultrasound technology via USB charging (requiring no disposable batteries), it rapidly converts larger quantities of liquid respiratory medication into fine vapor, complete with an intuitive LCD monitoring screen and high-quality silicone masks tailored for both children and adults.',
    howItWorks: 'Utilizes silent ultrasound vibrating mesh technology powered via convenient USB charging to oscillate liquid medication at high frequency without bulky compressor noise. The built-in LCD display provides clear real-time treatment monitoring while rapidly converting liquid volumes into fine inhalable vapor delivered smoothly through the included soft silicone mask.',
    howSteps: [
      {
        num: '01',
        title: 'USB Power & Medication Filling',
        desc: 'Charge easily via the included USB cable (no disposable batteries required) and pour liquid medication into the compact 115g unit chamber.',
      },
      {
        num: '02',
        title: 'Silicone Mask Fitting (Child & Adult)',
        desc: 'Attach the high-quality comfortable silicone mask tailored for either child or adult respiratory inhalation.',
      },
      {
        num: '03',
        title: 'Silent Ultrasound Nebulization & LCD Monitoring',
        desc: 'Start silent ultrasonic vapor generation and track operation seamlessly via the integrated LCD display for fast, quiet treatment.',
      },
    ],
    whatItIsUsedFor: [
      'Quiet Pediatric & Sleeping Infant Care: Silent ultrasound technology produces far less noise than compressor nebulizers, keeping children calm and comfortable during therapy.',
      'Fast Adult & High-Volume Inhalation: Rapidly converts larger liquid medication doses into inhalable therapeutic vapor for asthma, bronchitis, and airway relief.',
      'Battery-Free Mobile & Home Healthcare: Compact 115g design with convenient USB cable charging lets patients carry and administer treatment anywhere without buying batteries.',
      'Certified Clinical & Outpatient Wards: CE, FDA, and ISO13485 certified device equipped with an LCD screen and dual child/adult silicone mask compatibility.',
    ],
    highlights: [
      { title: 'Portable & Lightweight', description: 'Net weight 115g, compact size suitable for children and adults.' },
      { title: 'Dual Size Compatibility', description: 'Designed for both child and adult usage with included mask.' },
      { title: 'Silent Ultrasound Technology', description: 'Operates with less noise than compressor models for quiet treatment.' },
      { title: 'Fast Nebulization', description: 'Converts liquid medication to vapor quickly for large quantities.' },
      { title: 'USB Powered', description: 'Includes USB cable for convenient charging, no batteries required.' },
      { title: 'Medical Grade Certification', description: 'Certified by CE, FDA, and ISO13485 for safety and quality.' },
      { title: 'LCD Display', description: 'Features an LCD screen for easy operation and monitoring.' },
      { title: 'Silicone Mask Included', description: 'Comes with a high-quality silicone mask for comfortable use.' },
    ],
    features: [
      {
        title: 'Portable & Lightweight',
        description: 'Net weight 115g, compact size suitable for children and adults.',
        icon: 'maximize',
      },
      {
        title: 'Dual Size Compatibility',
        description: 'Designed for both child and adult usage with included mask.',
        icon: 'sliders',
      },
      {
        title: 'Silent Ultrasound Technology',
        description: 'Operates with less noise than compressor models for quiet treatment.',
        icon: 'volume',
      },
      {
        title: 'Fast Nebulization',
        description: 'Converts liquid medication to vapor quickly for large quantities.',
        icon: 'clock',
      },
      {
        title: 'USB Powered',
        description: 'Includes USB cable for convenient charging, no batteries required.',
        icon: 'tool',
      },
      {
        title: 'Medical Grade Certification',
        description: 'Certified by CE, FDA, and ISO13485 for safety and quality.',
        icon: 'award',
      },
      {
        title: 'LCD Display',
        description: 'Features an LCD screen for easy operation and monitoring.',
        icon: 'check',
      },
      {
        title: 'Silicone Mask Included',
        description: 'Comes with a high-quality silicone mask for comfortable use.',
        icon: 'smile',
      },
    ],
    specifications: [
      { label: 'Weight & Dimensions', value: 'Net weight 115g, compact size suitable for children and adults' },
      { label: 'User Compatibility', value: 'Dual size compatibility for both child and adult usage with included mask' },
      { label: 'Technology', value: 'Silent ultrasound technology (less noise than compressor models)' },
      { label: 'Nebulization Speed', value: 'Fast nebulization: converts liquid medication to vapor quickly for large quantities' },
      { label: 'Power & Charging', value: 'USB powered with included cable; no disposable batteries required' },
      { label: 'Certifications', value: 'Certified by CE, FDA, and ISO13485 for medical safety and quality' },
      { label: 'Display Screen', value: 'LCD display for easy operation and monitoring' },
      { label: 'Mask Included', value: 'High-quality silicone mask included for comfortable use' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  // 24. MVA Set
  'mva-set': {
    productType: 'CE Certified EO-Sterilized Manual Vacuum Aspiration (MVA) Set',
    application: 'Safe Outpatient Uterine Evacuation, WHO-Recommended Reproductive Care & Post-Abortion Treatment',
    clinicalUse: 'Outpatient Gynecology Clinics, Maternity Suites, Family Planning Centers, Primary Health Facilities',
    manufacturer: 'Certified Reproductive Health Surgical Partner (FAB Verified Supply)',
    overview: 'The MVA Set is a CE certified, ethylene oxide sterilized Manual Vacuum Aspiration kit recommended by the WHO with 98% clinical efficacy up to 12 weeks and low complication rates. Engineered as an affordable, discreet outpatient solution requiring no operating theatre or general anesthesia, its quiet manual operation protects client privacy, shortens recovery times, and includes a one-year quality guarantee alongside flexible OEM customization.',
    howItWorks: 'Pre-sterilized via ethylene oxide (EO) for immediate sterile deployment, the manual vacuum aspirator syringe generates gentle, silent negative pressure without electric pumps or theatre equipment. Paired with flexible sterile cannulae, it enables qualified outpatient clinicians to complete safe uterine evacuation discreetly under local pain management with minimal complication risk.',
    howSteps: [
      {
        num: '01',
        title: 'EO-Sterile Kit Unpacking & Vacuum Charge',
        desc: 'Unpack the ethylene oxide pre-sterilized CE-certified MVA supplies directly in an outpatient procedure room and charge the manual syringe vacuum.',
      },
      {
        num: '02',
        title: 'Quiet Outpatient Placement (No Theatre Needed)',
        desc: 'Perform gentle cervical placement safely without general anesthesia or operating theatre setup, maintaining a quiet, private client environment.',
      },
      {
        num: '03',
        title: '98% Effective Controlled Evacuation & Fast Recovery',
        desc: 'Release the valve to achieve gentle, WHO-recommended suction evacuation up to 12 weeks, supporting rapid outpatient recovery and lower procedural costs.',
      },
    ],
    whatItIsUsedFor: [
      'WHO-Recommended Early Uterine Evacuation (Up to 12 Weeks): Providing a 98% effective clinical procedure with low complication rates under CE-certified medical device safety standards.',
      'Decentralized Outpatient & Primary Clinic Care: Eliminating operating theatre and general anesthesia dependencies so facilities can deliver timely, affordable care safely.',
      'Discreet, Client-Centered Reproductive Health: Silent manual operation safeguarding patient privacy while supporting faster post-procedure recovery times.',
      'Sterile Institutional & Custom Procurement: Pre-sterilized EO surgical readiness with a one-year quality warranty and full, minor, or sample-based customization options.',
    ],
    highlights: [
      { title: 'Safe and Effective Abortion Method', description: '98% effective for surgical abortions up to 12 weeks, recommended by WHO with low complication rates.' },
      { title: 'No Specialist or Theatre Required', description: 'Can be performed in outpatient settings without general anesthesia or operating theatre setup.' },
      { title: 'Ethylene Oxide Sterilized', description: 'Pre-sterilized surgical supplies ensuring safety and hygiene for immediate clinical use.' },
      { title: 'One Year Quality Guarantee', description: 'Comprehensive one-year warranty period covering quality assurance for adult surgical supplies.' },
      { title: 'Discreet and Client-Friendly', description: 'Quiet procedure design meets client privacy needs and enables faster recovery times.' },
      { title: 'Affordable Outpatient Solution', description: 'Reduces procedural costs by eliminating need for general anesthesia and specialized facilities.' },
      { title: 'Flexible Customization Options', description: 'Supports full customization, minor customization, and customization from samples or designs.' },
      { title: 'CE Certified Medical Device', description: 'Product holds CE certification, ensuring compliance with European medical device standards.' },
    ],
    features: [
      {
        title: 'Safe and Effective Abortion Method',
        description: '98% effective for surgical abortions up to 12 weeks, recommended by WHO with low complication rates.',
        icon: 'shield',
      },
      {
        title: 'No Specialist or Theatre Required',
        description: 'Can be performed in outpatient settings without general anesthesia or operating theatre setup.',
        icon: 'check',
      },
      {
        title: 'Ethylene Oxide Sterilized',
        description: 'Pre-sterilized surgical supplies ensuring safety and hygiene for immediate clinical use.',
        icon: 'refresh',
      },
      {
        title: 'One Year Quality Guarantee',
        description: 'Comprehensive one-year warranty period covering quality assurance for adult surgical supplies.',
        icon: 'clock',
      },
      {
        title: 'Discreet and Client-Friendly',
        description: 'Quiet procedure design meets client privacy needs and enables faster recovery times.',
        icon: 'smile',
      },
      {
        title: 'Affordable Outpatient Solution',
        description: 'Reduces procedural costs by eliminating need for general anesthesia and specialized facilities.',
        icon: 'maximize',
      },
      {
        title: 'Flexible Customization Options',
        description: 'Supports full customization, minor customization, and customization from samples or designs.',
        icon: 'sliders',
      },
      {
        title: 'CE Certified Medical Device',
        description: 'Product holds CE certification, ensuring compliance with European medical device standards.',
        icon: 'award',
      },
    ],
    specifications: [
      { label: 'Clinical Efficacy', value: '98% effective up to 12 weeks, recommended by WHO with low complication rates' },
      { label: 'Outpatient Setting', value: 'Performed without general anesthesia or operating theatre setup' },
      { label: 'Sterilization', value: 'Ethylene Oxide pre-sterilized surgical supplies for immediate clinical use' },
      { label: 'Quality Guarantee', value: 'One-year warranty period covering adult surgical supplies' },
      { label: 'Procedure Profile', value: 'Quiet, discreet design supporting privacy and faster recovery' },
      { label: 'Cost Advantage', value: 'Reduces procedural costs by eliminating anesthesia and specialized theatre fees' },
      { label: 'Customization Options', value: 'Full customization, minor customization, and customization from samples or designs' },
      { label: 'Certifications', value: 'CE Certified Medical Device complying with European medical device standards' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  // 25. Speculum
  'speculum': {
    productType: 'Reusable Stainless Steel Bivalve (Duck-Bill) Vaginal Speculum',
    application: 'Pelvic Examinations, Cervical Screening (Pap Smears), IUD Procedures & Colposcopy',
    clinicalUse: 'Gynecology Clinics, Maternity Wards, Family Planning Suites, Colposcopy & Outpatient Rooms',
    manufacturer: 'Surgical Stainless Instruments Partner (FAB Verified Supply)',
    overview: 'The Speculum is a reusable clinical bivalve (duck-bill) instrument precision-crafted from medical-grade stainless steel with smooth, rounded edges to minimize tissue discomfort. Engineered with a self-retaining hinged blade design and an adjustable thumbscrew lock that frees both of the clinician’s hands, it is offered in multiple sizes (virgin/extra-small, small, medium, and large) and withstands full autoclave sterilization between patients for routine pelvic exams, Pap smears, IUD placement, and colposcopies.',
    howItWorks: 'Available in virgin/extra-small, small, medium, and large profiles to suit individual anatomy, the smooth, rounded medical-grade stainless steel duck-bill blades are introduced gently while closed. Opening the hinged bivalve arms separates the vaginal walls cleanly, and tightening the handle’s adjustable thumbscrew lock holds the blades open at the desired width—freeing both clinician hands for examination or instrument access before autoclave sterilization between patients.',
    howSteps: [
      {
        num: '01',
        title: 'Anatomical Sizing & Gentle Insertion',
        desc: 'Select the appropriate size (virgin/extra-small, small, medium, or large) from sterile autoclavable stock and introduce the smooth, rounded stainless steel blades gently.',
      },
      {
        num: '02',
        title: 'Bivalve Expansion & Thumbscrew Lock',
        desc: 'Open the hinged duck-bill blades to gently separate the vaginal walls, then tighten the handle thumbscrew lock to hold the set width hands-free.',
      },
      {
        num: '03',
        title: 'Clinical Access & Autoclave Reprocessing',
        desc: 'Perform Pap smears, IUD insertion/removal, or colposcopies with both hands free, then thoroughly clean and autoclave sterilize the stainless steel unit between patients.',
      },
    ],
    whatItIsUsedFor: [
      'Routine Pelvic Examinations: Providing clear visual and physical access to the vaginal canal and cervix with smooth, rounded blades that minimize discomfort.',
      'Pap Smears & Cervical Cancer Screening: Maintaining steady hands-free blade separation via the thumbscrew lock so clinicians can collect cervical cytology samples accurately.',
      'IUD Insertion & Removal Procedures: Securing unobstructed two-handed access through the duck-bill opening for safe intrauterine contraceptive placement and removal.',
      'Colposcopies & Multi-Anatomy Gynecology Care: Accommodating varied patient anatomies across virgin/extra-small, small, medium, and large autoclave-reusable stainless steel sizes.',
    ],
    highlights: [
      { title: 'Primary Purpose', description: 'Used by healthcare providers to gently separate the vaginal walls, providing clear visual and physical access to the vaginal canal and cervix.' },
      { title: 'Common Procedures', description: 'Routine pelvic exams, Pap smears (cervical screening), intrauterine device (IUD) insertion or removal, and colposcopies.' },
      { title: 'Self-Retaining Mechanism', description: 'Features a hinged, duck-bill (bivalve) blade design with an adjustable thumbscrew lock on the handle. This holds the blades open at a set width, freeing both of the clinician\'s hands.' },
      { title: 'Material & Sterilization', description: 'Made from medical-grade stainless steel with smooth, rounded edges to minimize tissue discomfort. Because it is metal, it is reusable and must be thoroughly cleaned and sterilized (typically via autoclave) between each patient.' },
      { title: 'Sizing', description: 'Manufactured in multiple sizes (such as virgin/extra-small, small, medium, and large) to accommodate different patient anatomies.' },
    ],
    features: [
      {
        title: 'Primary Purpose',
        description: 'Gently separates vaginal walls to provide clear visual and physical access to the vaginal canal and cervix.',
        icon: 'maximize',
      },
      {
        title: 'Common Procedures',
        description: 'Ideal for routine pelvic exams, Pap smears, IUD insertion or removal, and colposcopies.',
        icon: 'check',
      },
      {
        title: 'Self-Retaining Mechanism',
        description: 'Hinged duck-bill blade design with adjustable thumbscrew lock frees both clinician hands.',
        icon: 'sliders',
      },
      {
        title: 'Material & Sterilization',
        description: 'Reusable medical-grade stainless steel with smooth rounded edges; autoclave sterilizable between patients.',
        icon: 'shield',
      },
      {
        title: 'Multiple Sizing Options',
        description: 'Manufactured in virgin/extra-small, small, medium, and large sizes to fit varied anatomies.',
        icon: 'tool',
      },
    ],
    specifications: [
      { label: 'Primary Purpose', value: 'Gently separates vaginal walls for clear visual and physical access to vaginal canal and cervix' },
      { label: 'Common Procedures', value: 'Routine pelvic exams, Pap smears (cervical screening), IUD insertion or removal, and colposcopies' },
      { label: 'Self-Retaining Mechanism', value: 'Hinged duck-bill (bivalve) blade design with adjustable thumbscrew lock on handle' },
      { label: 'Material & Edge Finish', value: 'Medical-grade stainless steel with smooth, rounded edges to minimize discomfort' },
      { label: 'Reusability & Sterilization', value: 'Reusable metal construction; thoroughly cleaned and sterilized via autoclave between patients' },
      { label: 'Size Range', value: 'Virgin/extra-small, small, medium, and large sizes for different patient anatomies' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  // 26. MUAC Tape
  'muac-tape': {
    productType: 'Eco-Friendly PP 1mm Precision MUAC Screening Tape (Up to 60cm)',
    application: 'Pediatric & Maternal Mid-Upper Arm Circumference Nutritional Screening',
    clinicalUse: 'Maternity & Child Health (MCH), Pediatric Wards, Antenatal Clinics, Community Health Outreach',
    manufacturer: 'Maternal & Child Health Screening Partner (FAB Verified Supply)',
    overview: 'The MUAC Tape is a RoHS and EN71 6P certified nutritional screening tape crafted from eco-friendly, foldable, and waterproof PP material. Gradated in exact 1mm precision with a wide measurement range up to 60cm (and customizable tape lengths), it delivers fast, accurate upper arm circumference measurements for both children and pregnant women across clinics and field outreach programs.',
    howItWorks: 'Constructed from durable, non-stretch eco-friendly PP polymer that resists water and folds compactly for field transport. Wrapped gently around the mid-upper arm across pediatric or adult circumferences up to 60cm, the crisp 1mm precision scale provides immediate, standardized measurements under RoHS and EN71 6P material safety compliance.',
    howSteps: [
      {
        num: '01',
        title: 'Midpoint Location & Unfolding',
        desc: 'Unfold the compact, waterproof eco-friendly PP tape and identify the midpoint along the upper arm of the child or pregnant woman.',
      },
      {
        num: '02',
        title: 'Gentle Arm Circumscription (Up to 60cm)',
        desc: 'Wrap the flexible 1mm-gradated strip snugly around the relaxed upper arm without pinching skin tissue, covering wide arm sizes up to 60cm.',
      },
      {
        num: '03',
        title: '1mm Precision Reading & Wipe-Down',
        desc: 'Read the exact upper arm circumference at 1mm precision for clinical nutrition charting, then wipe clean or rinse the waterproof PP surface for reuse.',
      },
    ],
    whatItIsUsedFor: [
      'Pediatric Malnutrition Screening: Accurate 1mm-precision upper arm circumference checks for infants and children in hospital wards and outreach clinics.',
      'Pregnant Women Nutritional Assessment: Wide-range sizing up to 60cm covering adult maternal mid-upper arm monitoring during antenatal care.',
      'All-Weather Community Field Campaigns: Waterproof, foldable eco-friendly PP material certified to RoHS and EN71 6P standards for safe mobile health use.',
      'Custom Institutional & Program Outfitting: Supports customized tape lengths and institutional specifications for NGOs, nutrition programs, and ministries of health.',
    ],
    highlights: [
      { title: 'High Precision Measurement', description: 'Gradated in 1mm precision for accurate upper arm circumference readings.' },
      { title: 'Wide Measurement Range', description: 'Suitable for measuring ranges up to 60cm, covering various sizes.' },
      { title: 'Eco-Friendly Material', description: 'Made from eco-friendly PP material, foldable and waterproof.' },
      { title: 'Certified Safety', description: 'RoHS and EN71 6P certified for safety and quality assurance.' },
      { title: 'Customizable Options', description: 'Customized product available with multiple tape length options.' },
      { title: 'Versatile Application', description: 'Used for measuring children\'s and pregnant women\'s upper arm circumference.' },
    ],
    features: [
      {
        title: 'High Precision Measurement',
        description: 'Gradated in 1mm precision for accurate upper arm circumference readings.',
        icon: 'check',
      },
      {
        title: 'Wide Measurement Range',
        description: 'Suitable for measuring ranges up to 60cm, covering various sizes.',
        icon: 'maximize',
      },
      {
        title: 'Eco-Friendly Material',
        description: 'Made from eco-friendly PP material, foldable and waterproof.',
        icon: 'refresh',
      },
      {
        title: 'Certified Safety',
        description: 'RoHS and EN71 6P certified for safety and quality assurance.',
        icon: 'award',
      },
      {
        title: 'Customizable Options',
        description: 'Customized product available with multiple tape length options.',
        icon: 'sliders',
      },
      {
        title: 'Versatile Application',
        description: 'Used for measuring children\'s and pregnant women\'s upper arm circumference.',
        icon: 'shield',
      },
    ],
    specifications: [
      { label: 'High Precision Measurement', value: 'Gradated in 1mm precision for accurate upper arm circumference readings' },
      { label: 'Wide Measurement Range', value: 'Suitable for measuring ranges up to 60cm, covering various sizes' },
      { label: 'Material & Finish', value: 'Made from eco-friendly PP material, foldable and waterproof' },
      { label: 'Safety Certifications', value: 'RoHS and EN71 6P certified for safety and quality assurance' },
      { label: 'Customization Options', value: 'Customized product available with multiple tape length options' },
      { label: 'Target Application', value: 'Used for measuring children\'s and pregnant women\'s upper arm circumference' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  // 27. IV Stand
  'iv-stand': {
    productType: 'Mobile Stainless Steel Intravenous (IV) Infusion Pole Stand',
    application: 'Intravenous Drip Infusion, Blood Transfusion & Medical Fluid Suspension',
    clinicalUse: 'General Inpatient Wards, Emergency/ICU, Operating Theatres, Day Care Clinics',
    manufacturer: 'Hospital Ward Infrastructure Partner (FAB Verified Supply)',
    overview: 'The IV Stand is a durable mobile infusion pole constructed with heavy-duty stainless steel, featuring an adjustable height locking collar, multi-hook ram-horn top hangers, and a stable 5-caster weighted star base.',
    howItWorks: 'Gravity-fed infusion bags hang securely from top hooks; clinician adjusts telescopic pole to achieve required hydrostatic pressure height for consistent fluid and medication flow rates.',
    howSteps: [
      { num: '01', title: 'Bag Suspension', desc: 'Hang IV saline bags, blood packs, or medication bottles securely onto ram-horn hooks.' },
      { num: '02', title: 'Telescopic Height Adjustment', desc: 'Loosen central twist knob, slide stainless tube to desired height, and lock firmly.' },
      { num: '03', title: 'Patient Ambulation & Transit', desc: 'Roll smoothly alongside patient during ward transfers or lock in place at bedside.' },
    ],
    whatItIsUsedFor: [
      'Intravenous Fluid Rehydration: Continuous suspension of IV normal saline and Ringers lactate drips.',
      'Blood Transfusion Support: Safe holding of blood packs during inpatient hematology infusions.',
      'Surgical Intraoperative Irrigation: Elevating sterile saline irrigation fluid bags in theatre.',
      'Mobile Patient Ambulation: Allowing recovering ward patients to walk safely while maintaining IV lines.',
    ],
    features: [
      { title: 'Stainless Steel Column', description: 'High-grade polished stainless steel resists rust, hospital disinfectants, and impact.', icon: 'shield' },
      { title: 'Multi-Hook Ram-Horn Hangers', description: 'Four curled safety hooks accommodate multiple IV bags and infusion pumps simultaneously.', icon: 'sliders' },
      { title: 'Low-Center-of-Gravity Base', description: 'Heavy weighted 5-star castor base eliminates tipping hazard during transit.', icon: 'check' },
      { title: 'Smooth-Glide Swivel Wheels', description: 'Whisper-quiet non-marking casters roll smoothly across hospital corridors and thresholds.', icon: 'tool' },
    ],
    specifications: [
      { label: 'Height Adjustment Range', value: 'Telescopic extension from 1200mm to 2100mm' },
      { label: 'Hanger Configuration', value: '4-hook stainless steel ram-horn safety assembly' },
      { label: 'Base Construction', value: 'Heavy weighted 5-leg star base with smooth swivel casters' },
      { label: 'Material', value: 'Medical-grade corrosion-resistant stainless steel' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  // 28. Microscope XSZ107BN
  'microscope-xsz107bn': {
    productType: 'Digital & Optical Biological Clinical Microscope',
    application: 'Clinical Microscopy, Digital Pathology, Specimen Micrometry & Laboratory Diagnosis',
    clinicalUse: 'Hospital Diagnostic Labs, Health Center IV Labs, Blood Banks, Pathology Suites, Medical Training',
    manufacturer: 'Precision Optical Microscopy Partner (FAB Verified Supply)',
    overview: 'The Microscope XSZ107BN is a versatile, high-precision desktop biological microscope combining traditional optical observation with modern digital imaging. Featuring a 1.3-megapixel camera (1280x1024 resolution) for real-time USB computer display, 40x to 1000x magnification levels, an accurate mechanical stage, and dedicated measurement software for specimen analysis, it delivers exceptional diagnostic clarity backed by a 1-year warranty and a compact 5.5kg footprint.',
    howItWorks: 'Combines precision multi-objective optical magnification (40x, 100x, 400x, 1000x) with dual observation pathways. Specimens positioned on the mechanical stage are illuminated and magnified through optical eyepieces or simultaneously captured by an integrated 1.3-megapixel USB sensor, transmitting 1280x1024 real-time imagery directly into measurement software for point-to-point structural analysis.',
    howSteps: [
      {
        num: '01',
        title: 'Specimen Placement & Mechanical Stage Alignment',
        desc: 'Mount the specimen slide onto the mechanical stage (compact 251x197x380mm, 5.5kg desktop chassis) and navigate precise X-Y coordinates for region-of-interest targeting.',
      },
      {
        num: '02',
        title: 'Versatile Magnification & Dual-Mode Observation',
        desc: 'Select 40x, 100x, 400x, or 1000x magnification to examine specimen morphology directly through optical eyepieces or transmit live 1280x1024 video to a computer via USB.',
      },
      {
        num: '03',
        title: 'Digital Measurement Software & Diagnostic Recording',
        desc: 'Utilize the included software to perform point-to-point distance calculations, capture high-resolution pathology images, and archive reports under 1-year warranty assurance.',
      },
    ],
    whatItIsUsedFor: [
      'Clinical Hematology & Pathology Diagnosis: Detailed examination of blood smears, cell morphology, and infectious pathogens at up to 1000x magnification.',
      'Digital Telepathology & Computer Display: Real-time 1280x1024 imaging via 1.3MP USB connection for collaborative diagnosis, teaching, and digital laboratory archiving.',
      'Specimen Micrometry & Point-to-Point Measurement: Accurate structural measurement such as cellular dimensions and inter-point distances using dedicated software.',
      'Flexible Clinic Outfitting & Desktop Laboratory Care: Compact 5.5kg footprint with versatile OEM customization (full, minor, or sample-based) and 1-year warranty reliability.',
    ],
    highlights: [
      { title: 'High-Resolution Imaging', description: '1.3-megapixel camera with 1280x1024 resolution for clear real-time display.' },
      { title: 'Versatile Magnification', description: 'Offers 40x, 100x, 400x, and 1000x magnification levels for detailed observation.' },
      { title: 'Dual Observation Modes', description: 'Allows viewing through eyepieces or displaying images on a computer via USB.' },
      { title: 'Precise Positioning', description: 'Equipped with a mechanical stage for accurate specimen placement and movement.' },
      { title: 'Measurement Software', description: 'Includes software for basic measurements such as distance between two points.' },
      { title: 'Flexible Customization', description: 'Supports full customization, minor customization, and customization from samples or designs.' },
      { title: 'Reliable Warranty', description: 'Comes with a 1-year warranty for peace of mind and quality assurance.' },
      { title: 'Compact Desktop Design', description: 'Dimensions of 251x197x380mm and weight of 5.5kg for easy desktop placement.' },
    ],
    features: [
      {
        title: 'High-Resolution Imaging',
        description: '1.3-megapixel camera with 1280x1024 resolution for clear real-time display.',
        icon: 'maximize',
      },
      {
        title: 'Versatile Magnification',
        description: 'Offers 40x, 100x, 400x, and 1000x magnification levels for detailed observation.',
        icon: 'sliders',
      },
      {
        title: 'Dual Observation Modes',
        description: 'Allows viewing through eyepieces or displaying images on a computer via USB.',
        icon: 'refresh',
      },
      {
        title: 'Precise Positioning',
        description: 'Equipped with a mechanical stage for accurate specimen placement and movement.',
        icon: 'tool',
      },
      {
        title: 'Measurement Software',
        description: 'Includes software for basic measurements such as distance between two points.',
        icon: 'check',
      },
      {
        title: 'Flexible Customization',
        description: 'Supports full customization, minor customization, and customization from samples or designs.',
        icon: 'sliders',
      },
      {
        title: 'Reliable Warranty',
        description: 'Comes with a 1-year warranty for peace of mind and quality assurance.',
        icon: 'shield',
      },
      {
        title: 'Compact Desktop Design',
        description: 'Dimensions of 251x197x380mm and weight of 5.5kg for easy desktop placement.',
        icon: 'award',
      },
    ],
    specifications: [
      { label: 'Digital Camera Resolution', value: '1.3-megapixel camera with 1280x1024 resolution for clear real-time display' },
      { label: 'Magnification Levels', value: '40x, 100x, 400x, and 1000x magnification levels for detailed observation' },
      { label: 'Observation Modes', value: 'Dual viewing through eyepieces or displaying images on a computer via USB' },
      { label: 'Specimen Stage', value: 'Equipped with a mechanical stage for accurate specimen placement and movement' },
      { label: 'Measurement Software', value: 'Includes software for basic measurements such as distance between two points' },
      { label: 'Customization Options', value: 'Supports full customization, minor customization, and customization from samples or designs' },
      { label: 'Warranty Coverage', value: 'Comes with a 1-year warranty for peace of mind and quality assurance' },
      { label: 'Dimensions & Weight', value: 'Dimensions of 251x197x380mm and weight of 5.5kg for easy desktop placement' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  // 29. Lab Stool
  'lab-stool': {
    productType: 'Modern Ergonomic Medical & Laboratory Stool (150kg Load, 2-Year Warranty)',
    application: 'Ergonomic Laboratory Seating, Clinical Ward Care & Long-Shift Staff Comfort',
    clinicalUse: 'Clinical Laboratories, Hospital Wards, Consultation Rooms, Diagnostic Stations',
    manufacturer: '16-Year Medical Furniture Manufacturer (13,000 sqm Workshop — FAB Verified Supply)',
    overview: 'The Lab Stool features a contemporary modern design engineered for hospital wards, clinical laboratories, and medical consultation rooms. Built on a high-strength powder-coated steel frame supporting up to 150kg (330.69lb) with high-quality leather seating, an adjustable pedal for customizable foot support, and a smooth metal pulley mechanism for reclining movement, it is produced by a 16-year manufacturer operating a 13,000 sqm workshop and 30+ product lines, backed by a 2-year mechanical warranty and online technical support.',
    howItWorks: 'Anchored by a powder-coated steel frame rated up to 150kg (330.69lb), the seating mechanism integrates a smooth metal pulley assembly for responsive posture reclining alongside an adjustable foot support pedal. High-quality leather cushioning distributes seated pressure evenly across extended shifts while resisting clinical wear.',
    howSteps: [
      {
        num: '01',
        title: 'Adjustable Foot Pedal Customization',
        desc: 'Set the customizable foot support pedal to match leg length and workstation elevation for reduced fatigue during long laboratory or ward hours.',
      },
      {
        num: '02',
        title: 'Smooth Metal Pulley Posture Control',
        desc: 'Engage the precision metal pulley mechanism for smooth, effortless reclining adjustments tailored to seated diagnostic tasks.',
      },
      {
        num: '03',
        title: '150kg Steel Stability & Supported Maintenance',
        desc: 'Work comfortably atop durable high-quality leather rated for 150kg (330.69lb), backed by a 2-year mechanical warranty and online technical setup/maintenance support.',
      },
    ],
    whatItIsUsedFor: [
      'Microscopy & Diagnostic Laboratory Shifts: Supporting laboratory staff during long hours with customizable pedal foot support and durable, comfortable high-quality leather seating.',
      'Hospital Wards & Clinical Care Bays: Blending seamlessly into modern hospital wards and medical settings with contemporary styling and 150kg (330.69lb) steel structural reliability.',
      'Ergonomic Reclining Clinical Workstations: Utilizing the smooth metal pulley mechanism to shift effortlessly between upright bench focus and relaxed posture.',
      'Long-Term Institutional Furniture Supply: Sourced from a 16-year manufacturer (13,000 sqm workshop, 30+ product lines) with a 2-year mechanical warranty and online technical support.',
    ],
    highlights: [
      { title: 'Customizable Foot Support', description: 'Adjustable pedal customizes foot support for comfort during long hours.' },
      { title: 'Smooth Metal Pulley', description: 'Metal pulley ensures smooth and efficient movement for reclining.' },
      { title: '2 Years Warranty', description: 'Extended coverage provides peace of mind for all mechanical defects.' },
      { title: 'Online Technical Support', description: 'Assistance available for setup and maintenance via online platform.' },
      { title: 'High-Quality Leather', description: 'Durable and comfortable seating material for long-term use.' },
      { title: '150kg Load Capacity', description: 'Supports up to 150kg (330.69lb) with power-coated steel structure.' },
      { title: 'Modern Style Design', description: 'Contemporary aesthetic suitable for hospital wards and medical settings.' },
      { title: '16-Year Manufacturer', description: 'Experienced manufacturer with 13,000 sqm workshop and 30+ product lines.' },
    ],
    features: [
      {
        title: 'Customizable Foot Support',
        description: 'Adjustable pedal customizes foot support for comfort during long hours.',
        icon: 'sliders',
      },
      {
        title: 'Smooth Metal Pulley',
        description: 'Metal pulley ensures smooth and efficient movement for reclining.',
        icon: 'refresh',
      },
      {
        title: '2 Years Warranty',
        description: 'Extended coverage provides peace of mind for all mechanical defects.',
        icon: 'clock',
      },
      {
        title: 'Online Technical Support',
        description: 'Assistance available for setup and maintenance via online platform.',
        icon: 'globe',
      },
      {
        title: 'High-Quality Leather',
        description: 'Durable and comfortable seating material for long-term use.',
        icon: 'smile',
      },
      {
        title: '150kg Load Capacity',
        description: 'Supports up to 150kg (330.69lb) with power-coated steel structure.',
        icon: 'shield',
      },
      {
        title: 'Modern Style Design',
        description: 'Contemporary aesthetic suitable for hospital wards and medical settings.',
        icon: 'maximize',
      },
      {
        title: '16-Year Manufacturer',
        description: 'Experienced manufacturer with 13,000 sqm workshop and 30+ product lines.',
        icon: 'award',
      },
    ],
    specifications: [
      { label: 'Customizable Foot Support', value: 'Adjustable pedal customizes foot support for comfort during long hours' },
      { label: 'Smooth Metal Pulley', value: 'Metal pulley ensures smooth and efficient movement for reclining' },
      { label: 'Warranty Coverage', value: '2 Years Warranty for all mechanical defects' },
      { label: 'Technical Support', value: 'Online assistance for setup and maintenance' },
      { label: 'Seating Material', value: 'Durable and comfortable high-quality leather' },
      { label: 'Load Capacity', value: '150kg (330.69lb) with powder-coated steel structure' },
      { label: 'Design Style', value: 'Modern contemporary aesthetic suitable for hospital wards and medical settings' },
      { label: 'Manufacturer Experience', value: '16-year manufacturer with 13,000 sqm workshop and 30+ product lines' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  // 30. First Aid Box - Safety Box
  'first-aid-box-safety-box': {
    productType: 'CE/FDA/ISO13485 Certified Hard Metal Complete First Aid Box & Kit',
    application: 'Emergency First Aid Response, CPR Resuscitation & Protected Medical Supply Storage',
    clinicalUse: 'Hospitals, Clinics, Schools, Offices, Factories, Fleet Vehicles & Emergency Stations',
    manufacturer: 'Clinical Safety & Emergency Partner (FAB Verified Supply)',
    overview: 'The First Aid Box - Safety Box is built from durable hard metal material to protect essential emergency medical contents—including bandages, scissors, gloves, a CPR shield, and clinical supplies—under CE, FDA, and ISO13485 medical safety standards. Offering customizable dimensions to any client specification, OEM/ODM design customization, custom logo printing, fast ~7-working-day dispatch, and free sample offers (excluding freight), it delivers turnkey readiness for clinical and workplace emergency stations.',
    howItWorks: 'Engineered from impact-resistant hard metal material manufactured to customizable dimensions, shielding the organized internal first aid inventory—bandages, scissors, medical gloves, CPR shield, and essentials—from moisture, dust, and physical damage. Certified to CE, FDA, and ISO13485 standards, responders simply open the enclosure at the emergency point to retrieve hygienic supplies immediately.',
    howSteps: [
      {
        num: '01',
        title: 'Durable Metal Cabinet Mounting & Placement',
        desc: 'Install the hard metal first aid box (tailored to your required dimensions and custom logo) in an accessible clinic, office, or facility corridor.',
      },
      {
        num: '02',
        title: 'Rapid Kit Retrieval (Bandages, Gloves & CPR Shield)',
        desc: 'Open the protective hard metal housing to immediately access gloves, trauma scissors, bandages, CPR shield, and sterile first aid essentials.',
      },
      {
        num: '03',
        title: 'Certified Emergency Treatment & Replenishment',
        desc: 'Deliver CE, FDA, and ISO13485 compliant emergency care on the spot, then restock depleted items rapidly with ~7-working-day supply turnaround.',
      },
    ],
    whatItIsUsedFor: [
      'Clinic, School & Workplace Trauma Response: Immediate access to bandages, scissors, gloves, CPR shield, and essential supplies for cuts, wounds, and acute emergencies.',
      'Heavy-Duty Content Protection: Hard metal construction safeguarding sensitive sterile medical items from crushing, impact, and environmental wear.',
      'Custom Institutional Branding & Sizing (OEM/ODM): Customizing box dimensions and printing organizational logos for corporate safety programs, NGOs, and health ministries.',
      'Rapid Bulk & Sample Procurement: Fast ~7-working-day delivery backed by CE, FDA, and ISO13485 certification and free product samples (excluding freight) for evaluation.',
    ],
    highlights: [
      { title: 'Customizable Dimensions', description: 'Size can be specified to any dimension as per customer requirements.' },
      { title: 'Comprehensive Certification', description: 'Certified with CE, FDA, and ISO13485 for medical safety standards.' },
      { title: 'OEM/ODM Service', description: 'We accept various OEM and ODM orders for custom design and branding.' },
      { title: 'Complete First Aid Kit', description: 'Includes bandages, scissors, gloves, CPR shield, and other essential medical supplies.' },
      { title: 'Durable Metal Construction', description: 'Made of hard metal material ensuring longevity and protection of contents.' },
      { title: 'Logo Printing Available', description: 'Custom logo printing service is available for brand personalization.' },
      { title: 'Fast Delivery Time', description: 'Usually takes about 7 working days, depending on the order quantity.' },
      { title: 'Free Sample Offer', description: 'Free samples available for most products, excluding freight costs.' },
    ],
    features: [
      {
        title: 'Customizable Dimensions',
        description: 'Size can be specified to any dimension as per customer requirements.',
        icon: 'maximize',
      },
      {
        title: 'Comprehensive Certification',
        description: 'Certified with CE, FDA, and ISO13485 for medical safety standards.',
        icon: 'award',
      },
      {
        title: 'OEM/ODM Service',
        description: 'We accept various OEM and ODM orders for custom design and branding.',
        icon: 'sliders',
      },
      {
        title: 'Complete First Aid Kit',
        description: 'Includes bandages, scissors, gloves, CPR shield, and other essential medical supplies.',
        icon: 'check',
      },
      {
        title: 'Durable Metal Construction',
        description: 'Made of hard metal material ensuring longevity and protection of contents.',
        icon: 'shield',
      },
      {
        title: 'Logo Printing Available',
        description: 'Custom logo printing service is available for brand personalization.',
        icon: 'tool',
      },
      {
        title: 'Fast Delivery Time',
        description: 'Usually takes about 7 working days, depending on the order quantity.',
        icon: 'clock',
      },
      {
        title: 'Free Sample Offer',
        description: 'Free samples available for most products, excluding freight costs.',
        icon: 'refresh',
      },
    ],
    specifications: [
      { label: 'Customizable Dimensions', value: 'Size can be specified to any dimension as per customer requirements' },
      { label: 'Comprehensive Certification', value: 'Certified with CE, FDA, and ISO13485 for medical safety standards' },
      { label: 'OEM/ODM Service', value: 'Accepts OEM and ODM orders for custom design and branding' },
      { label: 'Complete First Aid Kit', value: 'Includes bandages, scissors, gloves, CPR shield, and essential medical supplies' },
      { label: 'Durable Metal Construction', value: 'Made of hard metal material ensuring longevity and content protection' },
      { label: 'Logo Printing Available', value: 'Custom logo printing service available for brand personalization' },
      { label: 'Fast Delivery Time', value: 'Usually about 7 working days depending on order quantity' },
      { label: 'Free Sample Offer', value: 'Free samples available for most products, excluding freight costs' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  // 31. Safety Pins
  'safety-pins': {
    productType: 'Assorted 12-Pack Corrosion-Resistant Medical Bandage Safety Pins',
    application: 'Triangular Arm Sling Fastening, Compression Bandage Securement & First Aid Kit Compliance',
    clinicalUse: 'Emergency Wards, Orthopedics, First Aid Stations, Workplace Safety, Home & Travel Kits',
    manufacturer: 'Clinical Consumables Partner (FAB Verified Supply)',
    overview: 'The Safety Pins set provides an assorted 12-pack of small (2.5 cm), medium (3 cm), and large (3.5 cm) corrosion-resistant stainless or nickel-plated steel pins strung neatly on a master pin for quick selection. Engineered to fasten triangular arm slings, elastic compression wraps, and wound dressings where tape may slip, each pin features a protective guarded clasp that locks the sharp tip securely to prevent accidental needle-stick injuries and ensure standard workplace, home, and travel first aid kit compliance.',
    howItWorks: 'Forged from rust- and bend-resistant stainless or nickel-plated steel in 2.5 cm, 3 cm, and 3.5 cm lengths stored together on a master ring pin. Passed cleanly through thick sling fabric, compression wraps, or wound dressings, the rigid shaft springs smoothly into the shielded metal clasp head, locking the sharp tip completely inside the guard against tension.',
    howSteps: [
      {
        num: '01',
        title: 'Master-Pin Size Selection',
        desc: 'Unfasten the required size—small (2.5 cm), medium (3 cm), or large (3.5 cm)—from the 12-pack master pin based on bandage or sling thickness.',
      },
      {
        num: '02',
        title: 'Tensioned Fabric Threading',
        desc: 'Thread the corrosion-resistant stainless or nickel-plated steel shaft securely through overlapping triangular bandage tails, elastic wraps, or gauze dressings.',
      },
      {
        num: '03',
        title: 'Guarded Clasp Locking',
        desc: 'Press the sharp pin point fully into the shielded metal clasp head until locked, preventing accidental unfastening or needle-stick injuries to patient or caregiver.',
      },
    ],
    whatItIsUsedFor: [
      'Triangular Bandage & Arm Sling Securement: Holding orthopedic arm slings firmly under weight-bearing tension where adhesive medical tape may peel.',
      'Elastic Compression Wraps & Wound Dressings: Anchoring heavy multi-layer bandages cleanly across sprains, strains, and emergency trauma wounds.',
      'Workplace, Home & Travel First Aid Compliance: Meeting standard essential content requirements for institutional, vehicle, domestic, and travel first aid kits.',
      'Safe Emergency Care Handling: Shielded guarded clasps protecting clinicians, first-aiders, and patients from accidental needle-stick injuries in urgent situations.',
    ],
    highlights: [
      { title: 'Assorted Sizes (12-Pack)', description: 'Typically includes a mix of small (2.5 cm), medium (3 cm), and large (3.5 cm) pins strung together on a master pin to handle different bandage thicknesses.' },
      { title: 'Securing Bandages & Slings', description: 'Essential for fastening triangular bandages (for arm slings), elastic compression wraps, and wound dressings where medical tape may not hold.' },
      { title: 'Corrosion-Resistant Metal', description: 'Made from durable stainless or nickel-plated steel to resist rust and bending under tension during emergency care.' },
      { title: 'Protective Guarded Clasp', description: 'Features a shielded metal head that locks the sharp point safely in place, preventing accidental needle-stick injuries to the patient or caregiver.' },
      { title: 'First Aid Kit Compliance', description: 'Standard requirement for workplace, home, and travel first aid kits.' },
    ],
    features: [
      {
        title: 'Assorted Sizes (12-Pack)',
        description: 'Mix of small (2.5 cm), medium (3 cm), and large (3.5 cm) pins strung together on a master pin.',
        icon: 'maximize',
      },
      {
        title: 'Securing Bandages & Slings',
        description: 'Fastens triangular bandages for arm slings, elastic compression wraps, and wound dressings.',
        icon: 'sliders',
      },
      {
        title: 'Corrosion-Resistant Metal',
        description: 'Durable stainless or nickel-plated steel resists rust and bending under tension.',
        icon: 'shield',
      },
      {
        title: 'Protective Guarded Clasp',
        description: 'Shielded metal head locks the sharp point safely to prevent accidental needle-stick injuries.',
        icon: 'lock',
      },
      {
        title: 'First Aid Kit Compliance',
        description: 'Standard requirement for workplace, home, and travel first aid kits.',
        icon: 'check',
      },
    ],
    specifications: [
      { label: 'Assorted Sizes (12-Pack)', value: 'Small (2.5 cm), medium (3 cm), and large (3.5 cm) pins on a master pin' },
      { label: 'Clinical Application', value: 'Fastening triangular bandages (arm slings), elastic compression wraps, and wound dressings' },
      { label: 'Material', value: 'Durable corrosion-resistant stainless or nickel-plated steel' },
      { label: 'Safety Clasp', value: 'Protective guarded shielded metal head preventing needle-stick injuries' },
      { label: 'Compliance Standard', value: 'Standard requirement for workplace, home, and travel first aid kits' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  // 34. Walkers
  'walkers': {
    productType: 'Lightweight Anodized 6063T5 Aluminum Alloy Folding Mobility Walker',
    application: 'Assisted Ambulation, Rehabilitation Therapy & Elderly/Disabled Indoor-Outdoor Mobility',
    clinicalUse: 'Orthopedic Rehabilitation, Physiotherapy Wards, Elderly Care, Outpatient Recovery, Home Mobility',
    manufacturer: 'Clinical Mobility Partner (FAB Verified Supply)',
    overview: 'The Walkers unit is an ultra-lightweight 2.1 kg clinical mobility aid constructed from high-strength 1.1mm thick 6063T5 aluminum alloy with an anodized finish. Certified to ISO, RoHS, and CE standards, it combines 8-level height adjustment, one-click spring-button folding, fatigue-reducing TPU soft-grip armrests, and 45-degree non-slip inclined footrests with built-in steel sheets for safe indoor and outdoor ambulation.',
    howItWorks: 'Engineered around a lightweight 2.1 kg anodized 6063T5 aluminum alloy frame with 1.1mm wall thickness. The user unfolds the frame smoothly and locks the spring-button release, selects one of 8 height levels for ergonomic posture, grips the fatigue-free TPU armrests, and steps with confidence onto 45-degree non-slip inclined bases reinforced with internal steel sheets.',
    howSteps: [
      {
        num: '01',
        title: 'One-Click Unfolding & 8-Level Height Setup',
        desc: 'Release or snap the one-click spring button mechanism to deploy the 2.1 kg anodized frame and adjust across 8 height levels to match the user\'s stature.',
      },
      {
        num: '02',
        title: 'Ergonomic TPU Grip & Weight-Bearing Ambulation',
        desc: 'Grip the soft TPU ergonomic armrests comfortably without palm fatigue while stepping forward safely across indoor corridors or outdoor walkways.',
      },
      {
        num: '03',
        title: '45-Degree Non-Slip Stability & Compact Folding',
        desc: 'Rely on 45-degree non-slip inclined bases with built-in steel sheets for grounded stability, then press the spring button to fold flat for easy carrying and storage.',
      },
    ],
    whatItIsUsedFor: [
      'Post-Operative Orthopedic & Fracture Rehabilitation: Supporting controlled gait retraining and progressive weight-bearing across hospital physiotherapy wards.',
      'Elderly Daily Indoor & Outdoor Mobility: Helping senior users move independently around homes, care facilities, and outdoor paths with a lightweight 2.1 kg frame.',
      'Disabled & Long-Term Assisted Living Support: Minimizing hand fatigue during extended daily use with TPU soft-grip ergonomic armrests and 8-level height tuning.',
      'Portable Travel & Caregiver Transport: Folding instantly with a one-click spring button for compact car trunk storage and ISO, RoHS, and CE certified peace of mind.',
    ],
    highlights: [
      { title: 'High-Strength Material', description: 'Main frame constructed from 6063T5 aluminum alloy with 1.1mm thickness and anodized finish.' },
      { title: 'Ergonomic Armrests', description: 'TPU soft grip design ensures comfort during long periods of use without fatigue.' },
      { title: '8-Level Height Adjustment', description: 'Adjustable design accommodates users of different heights for diverse usage needs.' },
      { title: 'One-Click Folding', description: 'Features a spring button mechanism for quick folding, easy storage, and outdoor carrying.' },
      { title: 'Stable Footrests', description: '45-degree non-slip inclined footrests with built-in steel sheets for enhanced stability.' },
      { title: 'Versatile Usage', description: 'Suitable for both indoor and outdoor environments for elderly and disabled individuals.' },
      { title: 'Lightweight Design', description: 'Net weight is only 2.1 kg, making it easy to carry and maneuver.' },
      { title: 'Multiple Certifications', description: 'Product certified with ISO, RoHS, and CE standards for quality and safety assurance.' },
    ],
    features: [
      {
        title: 'High-Strength Material',
        description: 'Main frame constructed from 6063T5 aluminum alloy with 1.1mm thickness and anodized finish.',
        icon: 'shield',
      },
      {
        title: 'Ergonomic Armrests',
        description: 'TPU soft grip design ensures comfort during long periods of use without fatigue.',
        icon: 'smile',
      },
      {
        title: '8-Level Height Adjustment',
        description: 'Adjustable design accommodates users of different heights for diverse usage needs.',
        icon: 'sliders',
      },
      {
        title: 'One-Click Folding',
        description: 'Features a spring button mechanism for quick folding, easy storage, and outdoor carrying.',
        icon: 'refresh',
      },
      {
        title: 'Stable Footrests',
        description: '45-degree non-slip inclined footrests with built-in steel sheets for enhanced stability.',
        icon: 'tool',
      },
      {
        title: 'Versatile Usage',
        description: 'Suitable for both indoor and outdoor environments for elderly and disabled individuals.',
        icon: 'maximize',
      },
      {
        title: 'Lightweight Design',
        description: 'Net weight is only 2.1 kg, making it easy to carry and maneuver.',
        icon: 'check',
      },
      {
        title: 'Multiple Certifications',
        description: 'Product certified with ISO, RoHS, and CE standards for quality and safety assurance.',
        icon: 'award',
      },
    ],
    specifications: [
      { label: 'High-Strength Material', value: '6063T5 aluminum alloy frame with 1.1mm thickness and anodized finish' },
      { label: 'Ergonomic Armrests', value: 'TPU soft grip design for fatigue-free long-duration comfort' },
      { label: 'Height Adjustment', value: '8-level height adjustment accommodating users of different heights' },
      { label: 'Folding Mechanism', value: 'One-click spring button mechanism for quick folding, storage, and travel' },
      { label: 'Footrest Stability', value: '45-degree non-slip inclined footrests with built-in steel sheets' },
      { label: 'Usage Environment', value: 'Indoor and outdoor environments for elderly and disabled individuals' },
      { label: 'Net Weight', value: '2.1 kg ultra-lightweight frame for easy carrying and maneuvering' },
      { label: 'Certifications', value: 'Certified with ISO, RoHS, and CE standards for quality and safety' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  // 35. Stainless Steel Steam Sterilizer
  'stainless-steel-steam-sterilizer': {
    productType: 'Dual-Heat (Electric / LPG) Full Stainless Steel Steam Sterilizer',
    application: 'Pressurized Saturated Steam Sterilization of Surgical Instruments, Dressings & Laboratory Apparatus',
    clinicalUse: 'Operating Theatres, Rural & Off-Grid Clinics, CSSD Units, Dental Practices, Diagnostic Laboratories',
    manufacturer: 'Certified Autoclave Manufacturing Partner (FAB Verified Supply)',
    overview: 'The Stainless Steel Steam Sterilizer is a heavy-duty autoclave featuring a full stainless steel construction built for clinical hygiene and long-term durability. Certified by CE, FDA, ISO13485, TUV, and SGS, it supports versatile dual heating modes (Electric or LPG) to ensure dependable sterilization even in off-grid locations, paired with a clear double-scale pressure gauge, OEM/ODM panel and voltage customization, and worldwide freight logistics.',
    howItWorks: 'Sealed within a corrosion-resistant full stainless steel pressure vessel, water is heated into high-pressure saturated steam using either clean electrical immersion heating or an LPG flame source. Clinicians monitor chamber pressure and temperature continuously on the user-friendly double-scale pressure gauge to achieve complete microbial sterilization across diverse facility power conditions.',
    howSteps: [
      {
        num: '01',
        title: 'Load Preparation & Water Fill',
        desc: 'Fill the full stainless steel vessel to the indicated water level, arrange surgical instruments or dressings in the inner drum, and seal the lid tightly.',
      },
      {
        num: '02',
        title: 'Electric or LPG Heating Activation',
        desc: 'Select either Electric power or LPG gas heating depending on facility power availability to bring water rapidly to pressurized steam generation.',
      },
      {
        num: '03',
        title: 'Double-Scale Gauge Monitoring & Release',
        desc: 'Monitor pressure and temperature clearly on the double-scale pressure gauge throughout the sterilization cycle under CE, FDA, ISO13485, TUV, and SGS safety assurance.',
      },
    ],
    whatItIsUsedFor: [
      'Surgical Instrument & Theatre Sterilization: Decontaminating stainless steel forceps, specula, scalpels, and minor surgical trays to hospital hygiene standards.',
      'Off-Grid & Rural Health Center Autoclaving: Dual Electric and LPG heating capability guarantees continuous instrument sterilization even during grid outages or in remote clinics.',
      'Laboratory Glassware & Clinical Media Prep: Safe pressurized steam sterilization of flasks, culture media, and heat-resistant laboratory tools.',
      'Custom Facility Outfitting & Global Dispatch: Supports OEM/ODM customized control panels and regional voltage configurations with fast express, air, or sea freight delivery.',
    ],
    highlights: [
      { title: 'Dual Heating Options', description: 'Available with Electric or LPG heating modes for versatile use in various environments.' },
      { title: 'Stainless Steel Construction', description: 'Fully stainless steel structure ensures exceptional durability and hygiene standards.' },
      { title: 'OEM/ODM Customization', description: 'Offers customized options for panels and voltage to meet specific client needs.' },
      { title: 'Global Shipping Network', description: 'Fast delivery via express, air, or sea freight with agents in major global ports.' },
      { title: 'Multiple Certifications', description: 'Certified by CE, FDA, ISO13485, TUV, and SGS for international safety compliance.' },
      { title: 'User-Friendly Design', description: 'Equipped with double scale pressure gauge and intuitive operation for safety.' },
    ],
    features: [
      {
        title: 'Dual Heating Options',
        description: 'Available with Electric or LPG heating modes for versatile use in various environments.',
        icon: 'refresh',
      },
      {
        title: 'Stainless Steel Construction',
        description: 'Fully stainless steel structure ensures exceptional durability and hygiene standards.',
        icon: 'shield',
      },
      {
        title: 'OEM/ODM Customization',
        description: 'Offers customized options for panels and voltage to meet specific client needs.',
        icon: 'sliders',
      },
      {
        title: 'Global Shipping Network',
        description: 'Fast delivery via express, air, or sea freight with agents in major global ports.',
        icon: 'globe',
      },
      {
        title: 'Multiple Certifications',
        description: 'Certified by CE, FDA, ISO13485, TUV, and SGS for international safety compliance.',
        icon: 'award',
      },
      {
        title: 'User-Friendly Design',
        description: 'Equipped with double scale pressure gauge and intuitive operation for safety.',
        icon: 'check',
      },
    ],
    specifications: [
      { label: 'Dual Heating Options', value: 'Electric or LPG heating modes for versatile environments' },
      { label: 'Construction Material', value: 'Fully stainless steel structure for durability and clinical hygiene' },
      { label: 'OEM/ODM Customization', value: 'Customized options available for panels and voltage requirements' },
      { label: 'Global Shipping Network', value: 'Fast delivery via express, air, or sea freight through major port agents' },
      { label: 'Certifications', value: 'Certified by CE, FDA, ISO13485, TUV, and SGS' },
      { label: 'Gauge & Operation', value: 'Double scale pressure gauge with intuitive safe controls' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  // 36. Treatment Trolley 3 Shelves
  'treatment-trolley-3-shelves': {
    productType: '3-Tier Hygienic Stainless Steel Clinical Treatment & Procedure Trolley',
    application: 'Multi-Tier Instrument Organization, Bedside Treatment Rounds & Sterile Supply Transport',
    clinicalUse: 'Hospital Wards, Operating Theatres, Emergency/ICU, Outpatient Dressing Clinics, Nursing Stations',
    manufacturer: 'Clinical Ward Furniture Partner (FAB Verified Supply)',
    overview: 'The Treatment Trolley 3 Shelves is a high-capacity, hygienic mobile workstation constructed from corrosion-resistant, non-porous stainless steel engineered for rapid disinfection between procedures. Featuring three spacious flat shelves fitted with three-sided dual tubular protective guardrails (leaving the front edge open for immediate access), dual ergonomic curved push handles at both ends, and four quiet 360-degree lockable swivel casters, it streamlines multi-tier clinical workflows at the bedside.',
    howItWorks: 'Built around a rigid non-porous stainless steel three-tier frame designed for rapid wiping with medical sanitizers. Staff load sterile packs, surgical instruments, and medication trays onto three flat shelves guarded on three sides by raised dual tubular rails while keeping the front unobstructed. Healthcare workers steer smoothly from either end using dual curved handles on quiet 360-degree swivel casters, then step on the foot-operated brakes to lock the cart firmly in place.',
    howSteps: [
      {
        num: '01',
        title: 'Three-Tier Clinical Organization',
        desc: 'Arrange sterile instruments, wound dressing kits, diagnostic tools, and medications across the three spacious flat shelves, backed by three-sided dual tubular rails and an open front edge.',
      },
      {
        num: '02',
        title: 'Two-Way Ergonomic Steering',
        desc: 'Guide the loaded trolley comfortably from either end using the dual curved ergonomic push handles and four quiet 360-degree swivel casters.',
      },
      {
        num: '03',
        title: 'Foot-Brake Locking & Sanitization',
        desc: 'Engage the foot-operated locking brakes at bedside to keep the workstation stationary during treatment, then wipe down the non-porous stainless steel surfaces between patients.',
      },
    ],
    whatItIsUsedFor: [
      'High-Volume Wound Dressing & Ward Rounds: Separating sterile dressings, antiseptics, and instrument trays across three spacious levels without clutter.',
      'Operating Theatre & Surgical Instrument Staging: Keeping delicate tools and solution bottles secure behind raised dual tubular three-sided guardrails while leaving front access open.',
      'Bedside Medication & Diagnostic Tool Delivery: Maneuvering easily through crowded inpatient bays from either end with dual curved handles and quiet 360-degree casters.',
      'Infection-Controlled Outpatient Treatment Rooms: Maintaining strict clinical hygiene with non-porous, corrosion-resistant stainless steel built for frequent sanitizer wipe-downs.',
    ],
    highlights: [
      { title: 'Hygienic Stainless Steel Construction', description: 'Built with corrosion-resistant, non-porous stainless steel that is easy to wipe down and disinfect with medical-grade sanitizers between procedures.' },
      { title: 'Three-Tier Storage Layout', description: 'Provides three spacious flat shelves for organizing surgical instruments, wound dressing kits, medications, diagnostic tools, and sterile supplies.' },
      { title: 'Three-Sided Protective Guardrails', description: 'Each shelf features raised dual tubular rails on three sides to prevent bottles, trays, and delicate instruments from sliding off while moving, leaving the front edge open for easy access.' },
      { title: 'Dual Ergonomic Push Handles', description: 'Integrated curved top rails on both ends allow healthcare staff to steer and maneuver the cart comfortably from either side.' },
      { title: 'Lockable Swivel Casters', description: 'Equipped with four smooth-rolling, quiet 360-degree swivel wheels—including foot-operated locking brakes—to keep the trolley stationary during bedside treatments.' },
    ],
    features: [
      {
        title: 'Hygienic Stainless Steel Construction',
        description: 'Corrosion-resistant, non-porous stainless steel easy to wipe down and disinfect with medical sanitizers.',
        icon: 'shield',
      },
      {
        title: 'Three-Tier Storage Layout',
        description: 'Three spacious flat shelves for surgical instruments, dressing kits, medications, and sterile supplies.',
        icon: 'sliders',
      },
      {
        title: 'Three-Sided Protective Guardrails',
        description: 'Raised dual tubular rails on three sides prevent slipping while keeping the front edge open.',
        icon: 'maximize',
      },
      {
        title: 'Dual Ergonomic Push Handles',
        description: 'Integrated curved top rails on both ends for comfortable steering from either side.',
        icon: 'refresh',
      },
      {
        title: 'Lockable Swivel Casters',
        description: 'Four quiet 360-degree swivel wheels with foot-operated locking brakes keep the cart stationary.',
        icon: 'tool',
      },
    ],
    specifications: [
      { label: 'Construction Material', value: 'Corrosion-resistant, non-porous stainless steel' },
      { label: 'Storage Layout', value: 'Three spacious flat shelves for clinical instruments, kits, and supplies' },
      { label: 'Protective Guardrails', value: 'Raised dual tubular rails on three sides; open front access edge' },
      { label: 'Push Handles', value: 'Dual integrated ergonomic curved top rails on both ends' },
      { label: 'Mobility & Brakes', value: 'Four quiet 360-degree swivel wheels with foot-operated locking brakes' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  // 37. Ward Screens
  'ward-screens': {
    productType: 'Mobile Stainless Steel Multi-Fold Hospital Ward Privacy Screen (3–6 Folds)',
    application: 'Patient Bedside Privacy Screening, Clinical Ward Partitioning & Infection-Safe Separation',
    clinicalUse: 'Hospital Inpatient Wards, Emergency Triage, OPD Consultation Rooms, Maternity & Recovery Bays',
    manufacturer: 'Huakang Medical (Tianjin Factory Direct — FAB Verified Supply)',
    overview: 'The Ward Screens system is a mobile, foldable medical privacy partition crafted with a durable 201 or SUS304 stainless steel frame (0.6–1.0 mm pipe thickness) sourced directly from Huakang Medical in Tianjin. Available in 3, 4, 5, and 6 fold configurations (150cm to 300cm length) riding on 6 silent wheels with castor brakes, it features antibacterial, flame-retardant, lightproof, and waterproof PVC or Cotton curtains in Blue, White, or Pink, backed by a 1-year warranty and after-sale service.',
    howItWorks: 'Engineered with articulated 201 or SUS304 stainless steel tubular panels (0.6–1.0 mm wall thickness) mounted atop 6 silent swivel wheels with locking brakes. Clinicians effortlessly roll the screen to any patient bedside, unfold 3 to 6 hinged panels (spanning 150cm to 300cm) to establish immediate visual privacy behind antibacterial, flame-retardant, waterproof PVC or Cotton curtains, and engage the castor brakes to stabilize the partition.',
    howSteps: [
      {
        num: '01',
        title: 'Silent Mobile Positioning',
        desc: 'Glide the lightweight foldable 201/SUS304 stainless steel frame smoothly to the bedside using its 6 silent swivel wheels.',
      },
      {
        num: '02',
        title: 'Multi-Fold Expansion & Castor Braking',
        desc: 'Unfold the 3, 4, 5, or 6 articulated panels (150cm to 300cm span) around the treatment zone and lock the castor brake system for stationary stability.',
      },
      {
        num: '03',
        title: 'Hygienic Privacy & Compact Folding',
        desc: 'Provide complete lightproof privacy behind antibacterial, flame-retardant waterproof PVC or Cotton curtains (Blue, White, or Pink), then fold flat for compact ward storage.',
      },
    ],
    whatItIsUsedFor: [
      'Inpatient Bedside Privacy & Examinations: Partitioning shared hospital wards instantaneously across 150cm–300cm widths with lightproof PVC or Cotton curtains.',
      'Infection Control & Fire-Safe Clinical Bays: Enhancing facility compliance with antibacterial and flame-retardant curtain materials and washable stainless steel frames.',
      'Dynamic OPD, Emergency & Maternity Triage: Rapidly creating temporary examination enclosures on 6 silent wheels with castor brakes without permanent walls.',
      'Color-Matched Hospital Interior Outfitting: Available in Blue, White, and Pink with 3–6 fold options, backed by a 1-year after-sale warranty direct from Huakang Medical in Tianjin.',
    ],
    highlights: [
      { title: 'Customizable Dimensions', description: 'Available in 3, 4, 5, and 6 folds with sizes ranging from 150cm to 300cm in length.' },
      { title: 'Durable Stainless Steel Frame', description: 'Constructed with 201 or SUS304 stainless steel, pipe thickness 0.6-1.0 mm for longevity.' },
      { title: 'Multi-Functional Design', description: 'Foldable and mobile structure with 6 silent wheels and castor brake system for easy movement.' },
      { title: 'Antibacterial & Flame Retardant', description: 'Fabric features antibacterial treatment and flame retardant properties for hospital safety.' },
      { title: 'Versatile Color Options', description: 'Available in Blue, White, and Pink colors to match various interior designs.' },
      { title: 'High-Quality Curtain Material', description: 'Lightproof and waterproof cloth made of PVC or Cotton for privacy and durability.' },
      { title: '1-Year After-Sale Service', description: 'Comprehensive after-sales support including 1 year warranty coverage for peace of mind.' },
      { title: 'Source Factory Direct', description: 'Direct from Huakang Medical factory in Tianjin, ensuring quality control and competitive pricing.' },
    ],
    features: [
      {
        title: 'Customizable Dimensions',
        description: 'Available in 3, 4, 5, and 6 folds with sizes ranging from 150cm to 300cm in length.',
        icon: 'maximize',
      },
      {
        title: 'Durable Stainless Steel Frame',
        description: 'Constructed with 201 or SUS304 stainless steel, pipe thickness 0.6-1.0 mm for longevity.',
        icon: 'shield',
      },
      {
        title: 'Multi-Functional Design',
        description: 'Foldable and mobile structure with 6 silent wheels and castor brake system for easy movement.',
        icon: 'refresh',
      },
      {
        title: 'Antibacterial & Flame Retardant',
        description: 'Fabric features antibacterial treatment and flame retardant properties for hospital safety.',
        icon: 'award',
      },
      {
        title: 'Versatile Color Options',
        description: 'Available in Blue, White, and Pink colors to match various interior designs.',
        icon: 'sliders',
      },
      {
        title: 'High-Quality Curtain Material',
        description: 'Lightproof and waterproof cloth made of PVC or Cotton for privacy and durability.',
        icon: 'lock',
      },
      {
        title: '1-Year After-Sale Service',
        description: 'Comprehensive after-sales support including 1 year warranty coverage for peace of mind.',
        icon: 'clock',
      },
      {
        title: 'Source Factory Direct',
        description: 'Direct from Huakang Medical factory in Tianjin, ensuring quality control and competitive pricing.',
        icon: 'check',
      },
    ],
    specifications: [
      { label: 'Customizable Dimensions', value: '3, 4, 5, and 6 folds with sizes from 150cm to 300cm in length' },
      { label: 'Stainless Steel Frame', value: '201 or SUS304 stainless steel, pipe thickness 0.6–1.0 mm' },
      { label: 'Mobility & Brakes', value: 'Foldable frame with 6 silent wheels and castor brake system' },
      { label: 'Safety Properties', value: 'Antibacterial treatment and flame retardant properties' },
      { label: 'Color Options', value: 'Blue, White, and Pink curtain colors' },
      { label: 'Curtain Material', value: 'Lightproof and waterproof cloth (PVC or Cotton)' },
      { label: 'After-Sale Service', value: '1 year warranty coverage and comprehensive after-sales support' },
      { label: 'Manufacturer Source', value: 'Direct from Huakang Medical factory in Tianjin' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  // 38. Theatre Light Single Head Ceiling
  'theatre-light-single-head': {
    productType: 'CE/ISO13485 Certified 48-LED Single-Head Surgical Light (40,000–160,000 Lux)',
    application: 'Human Surgical Illumination, Veterinary Operations & Precision Tissue Differentiation',
    clinicalUse: 'Human Operating Theatres, Minor Surgery Suites, Outpatient Clinics, Pet Hospitals & Vet Clinics',
    manufacturer: 'Certified Surgical Lighting Partner (FAB Verified Supply)',
    overview: 'The Theatre Light Single Head Ceiling system is a CE, ISO13485, and ISO9001 certified surgical illumination unit equipped with 48 energy-efficient LED bulbs. Delivering a wide 40,000 to 160,000 Lux illuminance range controlled via a smooth continuous dimming system and featuring 3000K to 6700K adjustable color temperature for crisp tissue differentiation, it delivers reliable, long-lasting performance for both human surgical operations and veterinary hospital examinations.',
    howItWorks: 'Arranges 48 energy-efficient LED bulbs across a focused single optical dome certified to CE, ISO13485, and ISO9001 standards. Clinicians regulate intensity smoothly across 40,000 to 160,000 Lux via a continuous dimming control and tune color temperature between 3000K and 6700K to isolate subtle anatomical tissue contrasts.',
    howSteps: [
      {
        num: '01',
        title: 'Overhead Dome Alignment',
        desc: 'Position the ceiling-mounted single-head dome cleanly over the surgical or examination field for unobstructed access.',
      },
      {
        num: '02',
        title: 'Continuous Dimming Calibration (40,000–160,000 Lux)',
        desc: 'Use the continuous dimming system to scale output seamlessly across 40,000 to 160,000 Lux powered by 48 energy-efficient LED bulbs.',
      },
      {
        num: '03',
        title: '3000K–6700K Tissue Differentiation',
        desc: 'Adjust the color temperature spectrum anywhere between 3000K and 6700K for razor-sharp tissue differentiation across human surgery or veterinary exams.',
      },
    ],
    whatItIsUsedFor: [
      'Human Surgical Operations: Delivering up to 160,000 Lux with continuous dimming for general surgery, obstetrics, and minor theatre procedures under CE, ISO13485, and ISO9001 compliance.',
      'Pet Hospital & Veterinary Examinations: Providing cool, energy-efficient 48-LED illumination ideal for animal surgeries, dental procedures, and clinical pet diagnostics.',
      'Precision Vascular & Tissue Contrast: Fine-tuning color temperature across 3000K to 6700K to distinguish clearly between adjacent tissues, blood vessels, and organs.',
      'Low-Energy Clinical Outfitting: Operating long-lasting 48-LED arrays with flexible continuous dimming to suit outpatient procedure bays and compact theatres.',
    ],
    highlights: [
      { title: 'High Illuminance Range', description: 'Provides 40,000-160,000 Lux for optimal surgical visibility.' },
      { title: 'Adjustable Color Temperature', description: 'Adjustable range from 3000K to 6700K for precise tissue differentiation.' },
      { title: 'Continuous Dimming', description: 'Features a continuous dimming system for flexible light intensity control.' },
      { title: 'Professional Certification', description: 'Certified with CE, ISO13485, and ISO9001 standards.' },
      { title: 'LED Technology', description: 'Equipped with 48 LED bulbs for energy-efficient and long-lasting performance.' },
      { title: 'Versatile Application', description: 'Suitable for human surgical operations and pet hospital examinations.' },
    ],
    features: [
      {
        title: 'High Illuminance Range',
        description: 'Provides 40,000-160,000 Lux for optimal surgical visibility.',
        icon: 'sun',
      },
      {
        title: 'Adjustable Color Temperature',
        description: 'Adjustable range from 3000K to 6700K for precise tissue differentiation.',
        icon: 'eye',
      },
      {
        title: 'Continuous Dimming',
        description: 'Features a continuous dimming system for flexible light intensity control.',
        icon: 'sliders',
      },
      {
        title: 'Professional Certification',
        description: 'Certified with CE, ISO13485, and ISO9001 standards.',
        icon: 'award',
      },
      {
        title: 'LED Technology',
        description: 'Equipped with 48 LED bulbs for energy-efficient and long-lasting performance.',
        icon: 'clock',
      },
      {
        title: 'Versatile Application',
        description: 'Suitable for human surgical operations and pet hospital examinations.',
        icon: 'shield',
      },
    ],
    specifications: [
      { label: 'Illuminance Range', value: '40,000–160,000 Lux optimal surgical visibility' },
      { label: 'Color Temperature', value: 'Adjustable from 3000K to 6700K for tissue differentiation' },
      { label: 'Dimming Control', value: 'Continuous dimming system for flexible light intensity' },
      { label: 'Certifications', value: 'Certified with CE, ISO13485, and ISO9001 standards' },
      { label: 'LED Array', value: 'Equipped with 48 energy-efficient, long-lasting LED bulbs' },
      { label: 'Applications', value: 'Suitable for human surgical operations and pet hospital examinations' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  // 39. Theatre Light Rechargeable Battery
  'theatre-light-rechargeable-battery': {
    productType: 'Mobile Rechargeable Battery LED Examination & Minor Surgical Light (Up to 160,000 Lux)',
    application: 'Shadowless Clinical Examinations, Minor Surgical Procedures & Power-Outage Backup Illumination',
    clinicalUse: 'Emergency Rooms, Minor Procedure Suites, Gynecology/Maternity, Outpatient Clinics, Surgical Theatres',
    manufacturer: 'Mobile Surgical Lighting Partner (FAB Verified Supply)',
    overview: 'The Theatre Light Rechargeable Battery unit is a mobile, cordless-capable clinical procedure light engineered with a long-lifespan LED array delivering up to 160,000 Lux of clear, shadowless illumination. Featuring adjustable 3500K/5000K color temperatures to suit varied clinical environments, deep light penetration, and a uniform wide light spot for unobstructed field visibility, it minimizes maintenance and bulb replacement costs across outpatient exams and minor surgical procedures.',
    howItWorks: 'Draws clean power from AC mains or its integrated rechargeable battery pack to energize a long-lifespan multi-LED optical dome generating up to 160,000 Lux. Precision lenses converge overlapping beams into a uniform, wide light spot with deep cavity penetration and shadowless brightness, while clinicians switch effortlessly between 3500K and 5000K color temperatures for accurate tissue inspection.',
    howSteps: [
      {
        num: '01',
        title: 'Mobile Rolling & Battery Deployment',
        desc: 'Wheel the lockable stand directly beside the procedure bed and operate either plugged in or autonomously on its rechargeable battery during power fluctuations.',
      },
      {
        num: '02',
        title: '3500K/5000K & 160,000 Lux Adjustment',
        desc: 'Select the optimal 3500K or 5000K color temperature and direct up to 160,000 Lux of shadowless, high-brightness light onto the treatment field.',
      },
      {
        num: '03',
        title: 'Deep-Penetration Wide-Spot Illumination',
        desc: 'Perform accurate examinations and minor surgeries aided by deep light penetration and a uniform, wide coverage light spot with low-maintenance LED longevity.',
      },
    ],
    whatItIsUsedFor: [
      'Minor Surgical Procedures & Suturing: Delivering up to 160,000 Lux with deep light penetration and shadowless clarity for laceration repairs and minor outpatient surgeries.',
      'Gynecological, Maternity & OPD Examinations: Providing high-brightness, wide uniform light coverage with 3500K/5000K color temperature selection for accurate clinical assessment.',
      'Uninterrupted Emergency & Power-Outage Lighting: Ensuring continuous high-intensity clinical lighting via rechargeable battery backup across emergency triage and delivery wards.',
      'Cost-Effective Multi-Room Clinic Utility: Moving smoothly between examination bays while reducing bulb maintenance and replacement expenses with a long-lifespan LED source.',
    ],
    highlights: [
      { title: 'High Illumination (Up to 160,000 Lux)', description: 'High illumination up to 160,000 Lux, providing clear and shadowless lighting for precise examination.' },
      { title: 'Adjustable Color Temperature', description: 'Adjustable color temperature (3500K/5000K), suitable for various clinical environments.' },
      { title: 'High Brightness & Shadowless Beam', description: 'High brightness illumination providing clear and shadowless lighting for accurate examination.' },
      { title: 'Long-Lifespan LED Source', description: 'Long lifespan LED light source reducing maintenance and replacement cost.' },
      { title: 'Deep Light Penetration', description: 'Deep light penetration suitable for various examination and minor surgical needs.' },
      { title: 'Uniform Wide Light Spot', description: 'Uniform light spot with wide coverage for better visibility.' },
    ],
    features: [
      {
        title: 'High Illumination (Up to 160,000 Lux)',
        description: 'Up to 160,000 Lux clear and shadowless lighting for precise surgical and clinical examination.',
        icon: 'sun',
      },
      {
        title: 'Adjustable Color Temperature',
        description: 'Adjustable 3500K/5000K color temperature suitable for diverse clinical environments.',
        icon: 'sliders',
      },
      {
        title: 'High Brightness & Shadowless Beam',
        description: 'High brightness output eliminating obstructing shadows for accurate visualization.',
        icon: 'eye',
      },
      {
        title: 'Long-Lifespan LED Source',
        description: 'Long-lasting LED light engine lowering ongoing maintenance and bulb replacement cost.',
        icon: 'clock',
      },
      {
        title: 'Deep Light Penetration',
        description: 'Deep optical penetration tailored for examinations and minor surgical procedures.',
        icon: 'maximize',
      },
      {
        title: 'Uniform Wide Light Spot',
        description: 'Uniform light spot delivering wide coverage and consistent field visibility.',
        icon: 'check',
      },
    ],
    specifications: [
      { label: 'Maximum Illumination', value: 'Up to 160,000 Lux clear, shadowless surgical lighting' },
      { label: 'Color Temperature', value: 'Adjustable 3500K / 5000K spectrum' },
      { label: 'Brightness & Uniformity', value: 'Uniform wide-coverage light spot with shadowless brightness' },
      { label: 'Light Penetration', value: 'Deep light penetration for examinations and minor surgeries' },
      { label: 'LED Lifespan', value: 'Long-lifespan LED light source reducing maintenance cost' },
      { label: 'Power Configuration', value: 'Mobile rolling base with rechargeable battery backup' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  'vital-signs-monitor': {
    productType: 'Widescreen Touchscreen Vital Signs Monitor',
    application: 'Theatre, Recovery, Ward Spot-Checks & Transport Monitoring',
    clinicalUse: 'Real-Time Bedside Tracking of NIBP, SpO₂, PR & Temperature Across Patient Groups',
    manufacturer: 'FAB Medical Partner OEMs',
    overview:
      'A portable widescreen touchscreen vital signs monitor engineered for rapid bedside assessment, operating-room recovery, and intra-hospital transport. Combines high-contrast numeric parameters and real-time plethysmograph or ECG waveforms with dedicated bezel quick-action membrane buttons, a left-side visual alarm light bar, built-in rechargeable lithium battery backup, and selectable adult, pediatric, and neonatal modes.',
    howItWorks:
      'The monitor continuously acquires physiological signals from noninvasive patient sensors—an oscillometric blood pressure cuff, optical pulse oximetry finger or wrap sensor, and clinical temperature probe (plus ECG leads on select configurations)—digitizing waveforms and numeric values onto the flat-panel color touchscreen while dedicated bezel controls and audio-visual alarms alert clinicians immediately to status changes.',
    howSteps: [
      {
        num: '01',
        title: 'Sensor Connection & Mode Selection',
        desc: 'Select adult, pediatric, or neonatal monitoring mode on the touchscreen, adjust alarm thresholds, and apply the NIBP cuff, SpO₂ sensor, and temperature probe to the patient.',
      },
      {
        num: '02',
        title: 'Touchscreen Readout & Bezel Control',
        desc: 'View high-contrast NIBP, SpO₂, PR, and TEMP numerics alongside live plethysmograph or ECG waveforms, using right-bezel buttons for instant NIBP start/stop, yellow alarm silence, blue screen freeze, or standby.',
      },
      {
        num: '03',
        title: 'Continuous Alarming & Battery Continuity',
        desc: 'Monitor patient trends in internal memory while relying on the left-side visual alarm light bar and built-in rechargeable lithium battery for uninterrupted care during transport or power outages.',
      },
    ],
    whatItIsUsedFor: [
      'Pre-Op, Intra-Op & PACU Recovery: Tracking NIBP, SpO₂, pulse rate, and temperature continuously during perioperative induction, minor procedures, and post-anesthesia recovery.',
      'Inpatient Ward & Emergency Triage: Conducting rapid bedside vital-signs spot checks or continuous ward surveillance across adult, pediatric, and neonatal beds.',
      'Intra-Hospital Patient Transport: Maintaining uninterrupted waveform and numeric monitoring with lightweight battery-backed portability between theatre, ICU, imaging, and wards.',
      'Power-Resilient Clinic & Maternity Care: Ensuring continuous patient observation during mains outages via built-in lithium battery backup and AC/battery status indicators.',
    ],
    highlights: [
      {
        title: 'Core Monitored Parameters',
        description:
          'Typically tracks NIBP (non-invasive blood pressure), SpO₂ (blood oxygen saturation), PR (pulse rate), and TEMP (body temperature), with select configurations adding ECG and respiration rate.',
      },
      {
        title: 'Widescreen Touchscreen Display',
        description:
          'Features a large, flat-panel color screen that displays high-contrast numerical readings alongside real-time plethysmograph or ECG waveforms for quick bedside assessment.',
      },
      {
        title: 'Dedicated Quick-Action Controls',
        description:
          'Includes tactile membrane buttons along the right bezel—such as NIBP start/stop (top), alarm silence/pause (yellow), screen freeze/mode (blue), and power/standby (bottom)—paired with battery/AC status indicators and a left-side visual alarm light bar.',
      },
      {
        title: 'Portable & Battery-Backed',
        description:
          'Lightweight housing with a built-in rechargeable lithium battery ensures uninterrupted monitoring during patient transport or power outages.',
      },
      {
        title: 'Patient Versatility',
        description:
          'Supports adult, pediatric, and neonatal monitoring modes with adjustable audio-visual alarm limits and internal memory for reviewing patient trend data.',
      },
    ],
    features: [
      {
        title: 'Core Monitored Parameters',
        description: 'Tracks NIBP, SpO₂, PR, and TEMP with select configurations adding ECG and respiration rate.',
        icon: 'activity',
      },
      {
        title: 'Widescreen Touchscreen Display',
        description: 'Flat-panel color display pairing high-contrast numerics with real-time plethysmograph or ECG waveforms.',
        icon: 'monitor',
      },
      {
        title: 'Dedicated Quick-Action Controls',
        description: 'Right-bezel NIBP, yellow alarm pause, blue screen freeze, and power buttons with visual alarm light bar.',
        icon: 'sliders',
      },
      {
        title: 'Portable & Battery-Backed',
        description: 'Lightweight enclosure with built-in rechargeable lithium battery for transport and outage continuity.',
        icon: 'battery',
      },
      {
        title: 'Patient Versatility',
        description: 'Adult, pediatric, and neonatal modes with configurable audio-visual alarm limits and internal trend memory.',
        icon: 'users',
      },
    ],
    specifications: [
      { label: 'Core Parameters', value: 'NIBP, SpO₂, PR, and TEMP (select configurations add ECG and respiration rate)' },
      { label: 'Display Interface', value: 'Widescreen flat-panel color touchscreen with waveforms and numerics' },
      { label: 'Quick-Action Bezel', value: 'NIBP start/stop, yellow alarm silence, blue screen freeze/mode, power/standby' },
      { label: 'Status & Alarms', value: 'Battery/AC status indicators, left-side visual alarm light bar, adjustable audio-visual limits' },
      { label: 'Power & Portability', value: 'Lightweight housing with built-in rechargeable lithium battery backup' },
      { label: 'Patient Modes & Memory', value: 'Adult, pediatric, and neonatal modes with internal patient trend memory' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  'lead-aprons': {
    productType: 'CE/ISO Certified Multi-Layer Rubber & Yellow Lead Radiation Apron',
    application: 'Nuclear Radiation Protection, CT Scan Rooms, X-Ray & Dental Shielding',
    clinicalUse: 'CT Suites, X-Ray Rooms, Nuclear Medicine, Dental Clinics & C-Arm Theatre',
    manufacturer: 'CE & ISO Certified Radiation Protection Partners (FAB Verified Supply)',
    overview:
      'A certified medical radiation protection apron crafted from high-quality natural rubber and multi-layer yellow lead achieving 98.5% shielding effectiveness with uniform lead distribution. Offered in 0.25mmPb, 0.35mmPb, 0.5mmPb, 0.75mmPb, or custom lead equivalents and sizes from S (900*600mm) to L (1100*600mm) for staff heights of 150–190 cm, backed by CE, ISO, and mill test certification plus full OEM/ODM customization and 3–5 day standard dispatch.',
    howItWorks:
      'Multi-layer protective cores of natural rubber compounded with uniformly distributed yellow lead attenuate 98.5% of ionizing scatter photons across the torso, while crisscross shoulder straps and side waist flaps balance garment weight comfortably across sizes tailored to 150–190 cm clinician heights.',
    howSteps: [
      {
        num: '01',
        title: 'Lead Equivalent & Size Selection',
        desc: 'Choose your required attenuation rating (0.25mmPb, 0.35mmPb, 0.5mmPb, 0.75mmPb, or custom) and garment size from S (900*600mm) to L (1100*600mm) matching staff heights between 150 and 190 cm.',
      },
      {
        num: '02',
        title: 'Uniform Shielding Donning & Fit',
        desc: 'Slip on the crisscross shoulder harness and fasten the side waist flaps so the uniform multi-layer natural rubber and yellow lead core covers vital organs across X-ray, CT, nuclear, or dental rooms.',
      },
      {
        num: '03',
        title: 'Certified Care & Flat/Hanger Storage',
        desc: 'Wipe clean between cases and hang properly to preserve the multi-layer natural rubber and yellow lead structure without creasing.',
      },
    ],
    whatItIsUsedFor: [
      'X-Ray & CT Scan Suite Shielding: Providing 98.5% uniform attenuation for radiographers and staff operating CT scan rooms and general X-ray bays.',
      'Nuclear Radiation Protection: Supporting high-attenuation protocols up to 0.75mmPb for specialized nuclear medicine and radioactive handling environments.',
      'Dental & Fluoroscopy Imaging: Delivering comfortable, lightweight 0.25mmPb–0.35mmPb protection during dental X-rays and bedside imaging.',
      'Custom Hospital & OEM Procurement: Fulfilling sample-based OEM/ODM sizing and design adjustments with CE, ISO, and mill test certification within 3–5 days.',
    ],
    highlights: [
      {
        title: 'High Shield Effectiveness',
        description:
          '98.5% shielding effectiveness with uniform lead distribution for maximum protection.',
      },
      {
        title: 'Durable Material Composition',
        description:
          'Made of high-quality natural rubber and yellow lead with multi-layer protective material.',
      },
      {
        title: 'Customizable Lead Equivalent',
        description:
          'Available in 0.25mmPb, 0.35mmPb, 0.5mmPb, 0.75mmPb, or custom requests.',
      },
      {
        title: 'Versatile Size Options',
        description:
          'Sizes available from S (900*600mm) to L (1100*600mm) suitable for heights 150-190cm.',
      },
      {
        title: 'Comprehensive Certifications',
        description:
          'Certified by CE and ISO standards with mill test certification supplied.',
      },
      {
        title: 'OEM and ODM Services',
        description:
          'Full customization available from samples, designs, or minor adjustments.',
      },
      {
        title: 'Fast Delivery Time',
        description:
          'Standard delivery within 3-5 days after payment confirmation.',
      },
      {
        title: 'Multi-Application Usage',
        description:
          'Ideal for nuclear radiation protection, CT scan rooms, X-ray, and dental applications.',
      },
    ],
    features: [
      {
        title: '98.5% Uniform Shielding',
        description: 'Evenly distributed multi-layer natural rubber and yellow lead attenuation.',
        icon: 'shield',
      },
      {
        title: '0.25–0.75mmPb Lead Options',
        description: 'Available in 0.25mmPb, 0.35mmPb, 0.5mmPb, 0.75mmPb, or custom equivalents.',
        icon: 'sliders',
      },
      {
        title: 'S–L Ergonomic Sizing',
        description: '900*600mm (S) to 1100*600mm (L) tailored for 150–190 cm operator heights.',
        icon: 'maximize',
      },
      {
        title: 'CE, ISO & Mill Certified',
        description: 'Backed by CE and ISO compliance alongside supplied mill test certification.',
        icon: 'check',
      },
      {
        title: 'OEM/ODM & 3–5 Day Dispatch',
        description: 'Sample/design customization with standard 3–5 day delivery after confirmation.',
        icon: 'clock',
      },
    ],
    specifications: [
      { label: 'Shielding Effectiveness', value: '98.5% shielding effectiveness with uniform lead distribution' },
      { label: 'Material Composition', value: 'High-quality natural rubber and yellow lead with multi-layer protective core' },
      { label: 'Lead Equivalent Options', value: '0.25mmPb, 0.35mmPb, 0.5mmPb, 0.75mmPb, or custom requests' },
      { label: 'Size Range & Fit', value: 'S (900*600mm) to L (1100*600mm) for heights 150–190 cm' },
      { label: 'Certifications', value: 'CE and ISO certified with mill test certification supplied' },
      { label: 'OEM / ODM & Delivery', value: 'Sample/design/minor customization; standard delivery 3–5 days after payment' },
      { label: 'Applications', value: 'Nuclear radiation protection, CT scan rooms, X-ray, and dental radiography' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  'height-and-weight-scale': {
    productType: 'Mechanical Column Scale with Rotating BMI Disc & Stadiometer',
    application: 'Single-Step Weight (160 kg), Height (60–200 cm) & Battery-Free BMI Screening',
    clinicalUse: 'Outpatient Triage, Nutrition Clinics, Maternity Antenatal, Pediatrics & Wards',
    manufacturer: 'FAB Medical Clinical Diagnostics Partners',
    overview:
      'A heavy-duty mechanical column patient scale rated up to 160 kg (350 lbs) in 500 g (1 lb) graduations with a tilted circular dial and manual zero reset. Unlike ordinary analog scales, it incorporates an internal rotating BMI disc beneath the dial face that pairs weight and height against color-coded nutritional zones, alongside a side-mounted fold-down aluminum stadiometer (60–200 cm), ribbed non-slip low-step steel platform, leveling feet, and integrated rear transport castors.',
    howItWorks:
      'Step-on mechanical levers transfer patient load through the upright column to rotate the tilted 160 kg circular dial pointer, while clinicians align patient height from the 60–200 cm telescopic aluminum stadiometer against the internal rotating BMI disc beneath the dial to read color-coded underweight, normal, overweight, and obese classifications with zero batteries.',
    howSteps: [
      {
        num: '01',
        title: 'Leveling, Zero Reset & Safe Step-On',
        desc: 'Confirm stable floor footing with the adjustable leveling feet, verify the manual reset-to-zero dial pointer, and step the patient onto the low-profile ribbed black rubber steel platform.',
      },
      {
        num: '02',
        title: 'Single-Step Weight & 60–200 cm Height',
        desc: 'Read body weight (up to 160 kg / 350 lbs at 500 g / 1 lb graduation) on the tilted dial while raising the fold-down aluminum stadiometer rod (60–200 cm) to measure standing height.',
      },
      {
        num: '03',
        title: 'Mechanical BMI Disc Alignment & Transport',
        desc: 'Rotate the internal BMI disc beneath the dial to align measured weight and height for instant color-coded BMI status, then tilt onto the rear transport castors when moving between rooms.',
      },
    ],
    whatItIsUsedFor: [
      'Outpatient Triage & Vitals Intake: Capturing weight, height, and color-coded BMI category in one fast standing check.',
      'Nutritional & Obesity Clinics: Tracking underweight, normal, overweight, and obese classifications reliably without calculators or batteries.',
      'Maternity & Pediatric Growth Care: Measuring patients from 60 cm to 200 cm on a stable, low-step non-slip steel platform.',
      'Multi-Room Ward & Clinic Mobility: Rolling smoothly between consultation bays and wards on built-in rear transport castors.',
    ],
    highlights: [
      {
        title: 'Mechanical BMI Calculation',
        description:
          'Unlike standard analog dial scales, the seca 755 includes an internal rotating BMI disc beneath the dial that aligns weight and height to show color-coded nutritional categories (underweight, normal, overweight, and obese) without power or batteries.',
      },
      {
        title: 'Weight Capacity & Precision',
        description:
          'Supports up to 160 kg (350 lbs) with 500 g (1 lb) graduation on a tilted, easy-to-read circular dial and a manual reset-to-zero adjustment.',
      },
      {
        title: 'Integrated Telescopic Stadiometer',
        description:
          'Equipped with a side-mounted, fold-down aluminum height rod (typically measuring 60 to 200 cm) so clinicians can record height and weight in a single step.',
      },
      {
        title: 'Low-Profile Non-Slip Platform',
        description:
          'Features a wide, low-step steel base covered with a durable, ribbed black rubber mat for safe and stable patient positioning.',
      },
      {
        title: 'Built-In Transport Castors',
        description:
          'Fitted with integrated rear wheels and adjustable leveling feet, allowing staff to tilt and roll the unit smoothly between consultation rooms or wards.',
      },
    ],
    features: [
      {
        title: 'Internal Rotating BMI Disc',
        description: 'Color-coded nutritional status disc aligns weight and height without batteries.',
        icon: 'activity',
      },
      {
        title: '160 kg / 500 g Tilted Dial',
        description: 'Clear 500 g (1 lb) graduation circular dial with manual reset-to-zero control.',
        icon: 'eye',
      },
      {
        title: '60–200 cm Aluminum Stadiometer',
        description: 'Side-mounted fold-down rod combines weight and height measurement in one step.',
        icon: 'maximize',
      },
      {
        title: 'Low-Step Ribbed Steel Base',
        description: 'Wide non-slip black rubber mat provides confident footing on a steel platform.',
        icon: 'shield',
      },
      {
        title: 'Rear Transport Castors',
        description: 'Built-in wheels and adjustable leveling feet move effortlessly between wards.',
        icon: 'tool',
      },
    ],
    specifications: [
      { label: 'BMI Calculation', value: 'Internal rotating mechanical BMI disc with color-coded nutritional zones (no batteries)' },
      { label: 'Weight Capacity & Graduation', value: '160 kg (350 lbs) with 500 g (1 lb) graduation on tilted circular dial + zero reset' },
      { label: 'Integrated Stadiometer', value: 'Side-mounted fold-down aluminum height rod (60 to 200 cm)' },
      { label: 'Platform Construction', value: 'Wide low-profile steel base with durable ribbed black rubber non-slip mat' },
      { label: 'Mobility & Leveling', value: 'Integrated rear transport castors and adjustable leveling feet' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  'mechanical-scale-dt01': {
    productType: 'Stainless Steel Mechanical Weighing Scale DT01 (30–300 kg)',
    application: 'High-Precision Clinic, Commercial & Household Mechanical Weighing',
    clinicalUse: 'Outpatient Consultation, Hospital Wards, Pharmacies, Supply Rooms & Home Care',
    manufacturer: 'Global Export Scale Manufacturer Since 2001 (FAB Verified Supply)',
    overview:
      'A heavy-duty mechanical weighing scale built with stainless steel and precision mechanical structure supporting a 30–300 kg range with 1 g accuracy for reliable clinic, commercial, and household weighing. Backed by a 1-year warranty with free spare parts and repair, OEM/ODM logo/color/dimension customization (MOQ 3 pcs), sample trial support, 1–15 day lead time, and 2-working-day technical support.',
    howItWorks:
      'Precision stainless steel and calibrated mechanical linkages translate applied platform load smoothly across the high-contrast circular dial face across a 30–300 kg weighing range without batteries or mains electricity, maintaining long-term structural stability and mechanical repeatability.',
    howSteps: [
      {
        num: '01',
        title: 'Flat Placement & Custom Zero Setup',
        desc: 'Set the stainless-steel mechanical platform on a firm, level surface and verify zero pointer alignment before stepping onto the textured anti-slip deck.',
      },
      {
        num: '02',
        title: 'Balanced Weigh-In (30–300 kg Range)',
        desc: 'Place the patient or load squarely onto the platform so the durable mechanical structure registers steady, accurate dial readings across the 30–300 kg range with 1 g accuracy.',
      },
      {
        num: '03',
        title: 'Long-Term Care & Warranty Backing',
        desc: 'Operate indefinitely without battery replacements, supported by a 1-year mechanical warranty with free spare parts and 2-working-day technical assistance.',
      },
    ],
    whatItIsUsedFor: [
      'Outpatient Clinics & Hospital Wards: Reliable battery-free patient weigh-ins during routine vital signs checks and triage.',
      'Commercial, Pharmacy & Home Use: Versatile heavy-duty weighing across 30–300 kg for household, dispensary, and institutional supply.',
      'Branded Clinic & Distributor Procurement: Custom logo printing, color choices, and dimension adjustments starting from an MOQ of 3 pcs with sample support.',
      'Rapid Institutional Deployment: Fast 1–15 day fulfillment backed by over two decades of global export experience to 120+ countries.',
    ],
    highlights: [
      {
        title: 'OEM/ODM Customization',
        description:
          'Supports custom logo printing, color options, and dimension adjustments with MOQ of 3 pcs.',
      },
      {
        title: '1-Year Warranty',
        description:
          "Covers mechanical defects with free spare parts and repair services for the machine's first year.",
      },
      {
        title: 'High Precision',
        description:
          'Features 1g accuracy with a weighing range of 30-300kg for reliable household and commercial use.',
      },
      {
        title: 'Durable Material',
        description:
          'Constructed with stainless steel and mechanical structure for long-lasting performance.',
      },
      {
        title: 'Fast Delivery',
        description:
          'Lead time is approximately 1-15 days depending on order quantity and specific requirements.',
      },
      {
        title: 'Global Export Experience',
        description:
          'Exported to over 120 countries since 2001 with exclusive distributors in Africa and other regions.',
      },
      {
        title: 'Free Sample Support',
        description:
          'Samples available for free or at a discount price, with customer bearing the freight cost.',
      },
      {
        title: 'Professional Technical Support',
        description:
          '2-person service team provides technical assistance and solutions within 2 working days.',
      },
    ],
    features: [
      {
        title: '30–300 kg High Precision',
        description: 'Features 1g accuracy across a 30–300 kg weighing range for home and commercial use.',
        icon: 'activity',
      },
      {
        title: 'Stainless Steel Durability',
        description: 'Built with stainless steel and robust mechanical internals for long-term service.',
        icon: 'shield',
      },
      {
        title: 'OEM/ODM From 3 Pcs',
        description: 'Custom logo printing, colors, and dimensions supported with an MOQ of 3 pcs.',
        icon: 'sliders',
      },
      {
        title: '1-Year Warranty & Support',
        description: 'Free spare parts/repairs in year 1 plus 2-working-day technical support team.',
        icon: 'tool',
      },
      {
        title: '1–15 Day Global Supply',
        description: 'Fast 1–15 day lead time backed by exports to 120+ countries since 2001.',
        icon: 'clock',
      },
    ],
    specifications: [
      { label: 'Precision & Range', value: '1g accuracy across 30–300kg weighing range (household & commercial)' },
      { label: 'Construction Material', value: 'Stainless steel with durable mechanical weighing structure' },
      { label: 'OEM / ODM Options', value: 'Custom logo printing, color options, and dimensions (MOQ 3 pcs)' },
      { label: 'Warranty Coverage', value: '1-year warranty with free spare parts and repair for mechanical defects' },
      { label: 'Sample & Lead Time', value: 'Free or discounted sample support (freight by buyer); 1–15 days lead time' },
      { label: 'Technical Support & Track Record', value: '2-person service team (2 working days response); 120+ countries since 2001' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  'littman-classic-ii': {
    productType: 'Ultra-Lightweight 118 g Teardrop-Chestpiece Stethoscope',
    application: 'Blood Pressure, Nursing Ward Rounds & Everyday Adult Auscultation',
    clinicalUse: 'Nursing Shifts, Outpatient Consultation, Blood Pressure Checks & Wards',
    manufacturer: 'Diagnostic Acoustic Partner (FAB Verified Supply)',
    overview:
      'An ultra-lightweight 118 g (4.2 oz) adult stethoscope built with an ovoid, teardrop-shaped dual-sided metal/resin composite chestpiece shaped to glide cleanly underneath blood pressure cuffs and around surgical dressings. Pairs a tunable diaphragm (light vs. firm contact pressure) and traditional reverse open bell with 28-inch (71 cm) latex-free, phthalate-free next-generation black tubing and snap-tight soft-sealing eartips.',
    howItWorks:
      'Acoustic pressure from the teardrop metal/resin composite chestpiece routes through a tunable diaphragm—switching between low frequencies under light touch and high frequencies under firm pressure—or the opposite open bell, traveling along 28-inch (71 cm) latex-free black tubing to snap-tight soft-sealing eartips that seal out ambient ward noise.',
    howSteps: [
      {
        num: '01',
        title: 'Comfort Headset & 118 g Carry Fit',
        desc: 'Seat the snap-tight soft-sealing eartips comfortably to block room noise while enjoying an ultra-lightweight 118 g build suited for long nursing or ward shifts.',
      },
      {
        num: '02',
        title: 'Teardrop Cuff & Bandage Access',
        desc: 'Slide the ovoid teardrop chestpiece smoothly underneath blood pressure cuffs or around post-op bandages and index between the tunable diaphragm or reverse open bell.',
      },
      {
        num: '03',
        title: 'Pressure Tuning & Wipe Maintenance',
        desc: 'Vary contact pressure on the tunable diaphragm to hear low- or high-frequency sounds, and wipe the 28-inch (71 cm) latex-free tubing clean between patients.',
      },
    ],
    whatItIsUsedFor: [
      'Manual Blood Pressure Auscultation: Sliding the slim teardrop chestpiece comfortably under sphygmomanometer cuffs for clear Korotkoff detection.',
      'All-Day Nursing & Ward Shifts: Reducing neck and pocket fatigue with the ultra-lightweight 118 g (4.2 oz) design.',
      'Bandaged & Post-Surgical Patients: Reaching around surgical dressings to assess lung fields, bowel sounds, and cardiac rhythms.',
      'Allergy-Safe OPD & Primary Care: Protecting sensitive staff and patients with 28-inch (71 cm) next-generation latex-free and phthalate-free tubing.',
    ],
    highlights: [
      {
        title: 'Teardrop-Shaped Chestpiece',
        description:
          'The ovoid, dual-sided metal/resin composite chestpiece slides easily under blood pressure cuffs and around surgical bandages.',
      },
      {
        title: 'Ultra-Lightweight Build',
        description:
          'Weighs just 118 grams (4.2 oz), making it the lightest of all Littmann adult stethoscopes for all-day comfort during nursing shifts or ward rounds.',
      },
      {
        title: 'Tunable Diaphragm & Open Bell',
        description:
          'Adjusts between low-frequency (light pressure) and high-frequency (firm pressure) sounds on the diaphragm side, paired with a traditional open bell on the reverse.',
      },
      {
        title: 'Durable Latex-Free Tubing',
        description:
          'Features 28-inch (71 cm) next-generation black tubing made without natural rubber latex or phthalate plasticizers.',
      },
      {
        title: 'Soft-Sealing Eartips',
        description:
          'Snap-tight eartips conform to the ear canal for an acoustic seal while blocking ambient noise.',
      },
    ],
    features: [
      {
        title: 'Teardrop Composite Chestpiece',
        description: 'Ovoid dual-sided metal/resin chestpiece glides smoothly under BP cuffs and bandages.',
        icon: 'maximize',
      },
      {
        title: '118 g (4.2 oz) Ultra-Lightweight',
        description: 'Lightest Littmann adult stethoscope build for effortless all-day nursing shifts.',
        icon: 'smile',
      },
      {
        title: 'Tunable Diaphragm & Open Bell',
        description: 'Light vs. firm pressure tunes frequencies on the diaphragm, plus reverse open bell.',
        icon: 'sliders',
      },
      {
        title: '28-Inch (71 cm) Latex-Free Tubing',
        description: 'Durable black next-generation tubing free of natural rubber latex and phthalates.',
        icon: 'shield',
      },
      {
        title: 'Snap-Tight Soft-Sealing Eartips',
        description: 'Conforms closely to ear canals for an acoustic seal blocking ambient noise.',
        icon: 'activity',
      },
    ],
    specifications: [
      { label: 'Chestpiece Design', value: 'Ovoid teardrop-shaped dual-sided metal/resin composite chestpiece' },
      { label: 'Total Weight', value: '118 grams (4.2 oz) ultra-lightweight adult build' },
      { label: 'Acoustics', value: 'Tunable diaphragm (light/firm contact pressure) + traditional reverse open bell' },
      { label: 'Tubing Length & Material', value: '28-inch (71 cm) next-generation black tubing (latex-free & phthalate-free)' },
      { label: 'Eartips', value: 'Snap-tight soft-sealing noise-isolating eartips' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  'infrared-thermometer': {
    productType: 'Non-Contact Dual-Mode Infrared Forehead Thermometer',
    application: 'Sub-Second Non-Contact Fever Triage & Surface Temperature Checks',
    clinicalUse: 'OPD Intake, Pediatrics, Maternity, Emergency Triage & Home Care',
    manufacturer: 'FAB Medical Clinical Diagnostics Partners',
    overview:
      'A touch-free infrared forehead thermometer measuring emitted thermal energy from 5 to 8 cm in under 1 second to prevent skin contact and cross-contamination. Equipped with a large 3-color backlit fever-alert LCD (green, orange/yellow, and red with audible alarm), Dual Human Body (34.0°C–43.0°C) and Object/Surface (0°C–93°C) modes, 10-reading MEM recall, one-press °C/°F unit toggle, and 2 × AAA battery power with automatic 30-second shutoff.',
    howItWorks:
      'A precision infrared optical sensor inside the front tip captures radiant heat emitted from the center of the forehead across a 5–8 cm gap in under 1 second without touching skin. Built-in calibration logic computes human body temperature (34.0°C–43.0°C) or object/surface temperature (0°C–93°C), illuminates the LCD green, orange/yellow, or red with a high-fever beep, logs up to 10 readings in memory, and powers off automatically after 30 seconds idle.',
    howSteps: [
      {
        num: '01',
        title: 'Mode Selection & °C/°F Unit Setup',
        desc: 'Press Mode to choose Human Body (34.0°C–43.0°C) or Object/Surface (0°C–93°C) mode and press C/F to select Celsius or Fahrenheit.',
      },
      {
        num: '02',
        title: '5–8 cm Sub-Second Aim & Trigger',
        desc: 'Point the infrared sensor squarely at the center of the clean forehead (or target bottle/bathwater) from 5 to 8 cm away without touching, then press the trigger for an instant under-1-second reading.',
      },
      {
        num: '03',
        title: '3-Color Alert, Memory & Auto Power-Off',
        desc: 'Check green (normal), orange/yellow (mild elevation), or red + audible beep (high fever), press MEM to review up to 10 stored readings, and allow 30-second auto-shutoff to preserve the 2 × AAA batteries.',
      },
    ],
    whatItIsUsedFor: [
      'Infection-Safe OPD & Triage Screening: Taking under-1-second forehead readings at 5–8 cm with zero skin contact to minimize cross-contamination.',
      'Visual & Audible Fever Grading: Identifying normal, mild elevation, and high-fever patients instantly via green, orange/yellow, and red LCD backlights.',
      'Maternity, Infant Milk & Bath Checks: Switching to Object/Surface mode (0°C–93°C) to verify baby bottles, bathwater, or clinic surfaces safely.',
      'Serial Fever Trend Tracking: Recalling up to 10 recent MEM readings across pediatric and ward rounds on long-lasting 2 × AAA power.',
    ],
    highlights: [
      {
        title: 'Hygienic Non-Contact Measurement',
        description:
          'Measures infrared heat emitted from the center of the forehead at a distance of 5 to 8 cm in under 1 second, preventing skin contact and reducing cross-contamination risks.',
      },
      {
        title: '3-Color Backlit Fever Alert',
        description:
          'Features a large LCD screen that changes backlight color based on the temperature reading—green for normal, orange/yellow for mild elevation, and red with an audible warning beep for high fever.',
      },
      {
        title: 'Dual Measurement Modes',
        description:
          'Toggles easily between Human Body mode (typically 34.0°C – 43.0°C / 93.2°F – 109.4°F) and Object/Surface mode (0°C – 93°C / 32°F – 199.4°F) for checking baby milk bottles, bathwater, or room surfaces.',
      },
      {
        title: 'Memory Recall & Unit Switching',
        description:
          'Stores up to 10 previous readings (MEM button) for tracking fever trends and switches between °C and °F (C/F button) with one press.',
      },
      {
        title: 'Battery-Powered Portability',
        description:
          'Operates on 2 × AAA batteries with an automatic 30-second power-off feature to conserve battery life.',
      },
    ],
    features: [
      {
        title: '5–8 cm Sub-Second Sensing',
        description: 'Measures forehead infrared heat in under 1 second without skin contact.',
        icon: 'zap',
      },
      {
        title: '3-Color Fever Backlight + Beep',
        description: 'Green (normal), orange/yellow (mild elevation), and red + beep (high fever).',
        icon: 'eye',
      },
      {
        title: 'Body & Object/Surface Modes',
        description: 'Covers Human Body (34.0°C–43.0°C) and Object/Surface (0°C–93°C) measurements.',
        icon: 'sliders',
      },
      {
        title: '10-Reading Memory & °C/°F',
        description: 'MEM recalls up to 10 readings; C/F switches Celsius and Fahrenheit in one press.',
        icon: 'clock',
      },
      {
        title: '2 × AAA Auto-Shutoff Power',
        description: 'Portable 2 × AAA battery power with automatic 30-second power-off conservation.',
        icon: 'battery',
      },
    ],
    specifications: [
      { label: 'Measurement Distance & Speed', value: 'Non-contact 5 to 8 cm forehead distance in under 1 second' },
      { label: 'Human Body Range', value: '34.0°C – 43.0°C (93.2°F – 109.4°F)' },
      { label: 'Object / Surface Range', value: '0°C – 93°C (32°F – 199.4°F) for baby milk bottles, bathwater & surfaces' },
      { label: 'Fever Alert Display', value: '3-color backlit LCD (green normal, orange/yellow mild elevation, red + beep high fever)' },
      { label: 'Memory & Units', value: '10-reading MEM recall and one-press °C / °F toggle' },
      { label: 'Power Source', value: '2 × AAA batteries with automatic 30-second power-off' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  'knee-brace': {
    productType: 'Elastic Open-Patella Orthopedic & Sports Compression Knee Brace',
    application: 'Pain Relief, Tendonitis & Arthritis Recovery, and Active Gym Compression',
    clinicalUse: 'Orthopedics, Physiotherapy, Sports Medicine, Arthritis Management & Fitness Rehab',
    manufacturer: 'FAB Medical Orthopedic & Rehab Partners',
    overview:
      'An elastic orthopedic knee brace engineered to aid pain relief and recovery across runners knee, jumpers knee, arthritis, and tendonitis without restricting natural joint mobility. Built with anti-slip silicone stabilization, an open-patella support ring, and dual hook-and-loop wrap straps to keep firm, steady compression locked in place during gym workouts, squats, weightlifting, yoga, and daily physiotherapy.',
    howItWorks:
      'Elastic compression fabric delivers uniform circumferential support across inflamed tendons and sore joint capsules while allowing full natural flexion and extension; integrated anti-slip silicone gripping zones prevent rolling or sliding down the thigh during squats, weightlifting, and active rehabilitation.',
    howSteps: [
      {
        num: '01',
        title: 'Center Open-Patella & Silicone Grip',
        desc: 'Wrap the brace around the knee with the open-patella ring centered over the kneecap so the anti-slip silicone interior contacts cleanly without bunching.',
      },
      {
        num: '02',
        title: 'Adjust Elastic Strap Compression',
        desc: 'Fasten the upper and lower straps to your target support tension—comfortably snug for arthritis or tendonitis relief while letting your knee bend freely.',
      },
      {
        num: '03',
        title: 'Move Through Rehab or Active Training',
        desc: 'Walk, stretch, squat, lift weights, or practice yoga with stable, slip-free joint support that maintains recovery compression without hindering movement.',
      },
    ],
    whatItIsUsedFor: [
      'Runners & Jumpers Knee Recovery: Reducing patellar tendon strain and joint soreness after running, jumping, or overuse.',
      'Arthritis & Tendonitis Pain Relief: Providing soothing therapeutic compression and stability for aching or inflamed knees.',
      'Squats, Weightlifting & Gym Workouts: Locking stable compression in place with anti-slip silicone during heavy lifts and fitness training.',
      'Yoga, Physiotherapy & Active Mobility: Supporting controlled flexion and balance with an elastic design that never restricts movement.',
    ],
    highlights: [
      {
        title: 'Pain Relief',
        description:
          'Aid in recovery, runners & jumpers knee, arthritis, tendonitis.',
      },
      {
        title: 'Anti-Slip Silicone',
        description:
          'Stable compression during gym time, squats, weightlifting, yoga, fitness.',
      },
      {
        title: 'Unrestricted Elastic Design',
        description:
          "Elastic design won't affect your movement.",
      },
    ],
    features: [
      {
        title: 'Targeted Recovery & Pain Relief',
        description: 'Aids recovery from runners & jumpers knee, arthritis, and tendonitis.',
        icon: 'shield',
      },
      {
        title: 'Anti-Slip Silicone Hold',
        description: 'Maintains stable compression during gym sessions, squats, weightlifting, yoga, and fitness.',
        icon: 'check',
      },
      {
        title: 'Freedom-of-Movement Elasticity',
        description: 'Flexible elastic knit supports the joint without restricting natural knee motion.',
        icon: 'activity',
      },
      {
        title: 'Open-Patella & Dual Straps',
        description: 'Customizable hook-and-loop wrap straps paired with kneecap relief opening.',
        icon: 'sliders',
      },
    ],
    specifications: [
      { label: 'Pain Relief Indications', value: 'Recovery support, runners & jumpers knee, arthritis, tendonitis' },
      { label: 'Anti-Slip Stability', value: 'Anti-slip silicone for stable compression during gym, squats, weightlifting, yoga, fitness' },
      { label: 'Mobility & Fit', value: 'Elastic design that won\'t affect movement; dual wrap straps with open-patella cutout' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  'hospital-mattress-with-mackintosh': {
    productType: '100% Waterproof PVC/Rexin Mackintosh Hospital Mattress',
    application: 'Infection-Safe Inpatient Bedding for Crank & Electric Hospital Bed Frames',
    clinicalUse: 'Inpatient Wards, Maternity Delivery Rooms, ICU, Emergency & Home Nursing',
    manufacturer: 'FAB Medical Hospital Furniture Partners',
    overview:
      'A heavy-duty hospital bed mattress built around a firm high-density polyurethane foam core that resists sagging and pairs smoothly with standard crank or electric hospital bed frames. Fully enclosed in a 100% waterproof PVC/Rexin (faux leather) mackintosh cover with a concealed edge zipper, it seals out blood, urine, sweat, and spills while wiping dry rapidly between patients without machine washing.',
    howItWorks:
      'Supportive high-density polyurethane foam contours evenly beneath the patient on flat, manual crank, or electric hospital bed decks without sagging, while the 100% fluid-impervious PVC/Rexin mackintosh shell and concealed full-enclosure zipper prevent liquid absorption so wards disinfect directly with medical-grade wipes.',
    howSteps: [
      {
        num: '01',
        title: 'Zipped Cover & Frame Fitting',
        desc: 'Confirm the concealed edge zipper encloses the high-density polyurethane foam core snugly, then seat the mattress onto a standard crank or electric hospital bed frame.',
      },
      {
        num: '02',
        title: '100% Fluid-Impervious Patient Care',
        desc: 'Deliver even weight distribution during ward, maternity, or recovery care while the heavy-duty PVC/Rexin mackintosh shell blocks blood, urine, sweat, and spills from penetrating.',
      },
      {
        num: '03',
        title: 'Rapid Wipe-Down & Cover Inspection',
        desc: 'Disinfect and dry the smooth non-porous surface in minutes using medical-grade wipes (no machine washing required), and unzip the concealed edge track whenever periodic core inspection or cover replacement is needed.',
      },
    ],
    whatItIsUsedFor: [
      'Crank & Electric Hospital Ward Beds: Delivering firm, sag-resistant polyurethane foam support that flexes smoothly with articulated bed decks.',
      'Maternity & Delivery Rooms: Blocking blood and bodily fluids completely from reaching the inner foam mattress core.',
      'Fast Emergency & Recovery Turnaround: Enabling quick spray/wipe sanitization and drying between patients without laundry downtime.',
      'Home Care & Incontinence Nursing: Simplifying daily caregiver hygiene with a durable zipped, wipe-clean PVC/Rexin cover.',
    ],
    highlights: [
      {
        title: '100% Waterproof Mackintosh Cover',
        description:
          'Encased in heavy-duty, fluid-impervious PVC/Rexin (faux leather) material that blocks blood, urine, sweat, and spills from reaching the inner foam core.',
      },
      {
        title: 'Easy Wipe-Down Sanitization',
        description:
          'Smooth, non-porous surface allows hospital staff to quickly disinfect and dry the mattress between patients using standard medical-grade wipes or disinfectants—no machine washing required.',
      },
      {
        title: 'High-Density Foam Core',
        description:
          'Filled with firm, supportive polyurethane foam that resists sagging, distributes body weight evenly, and pairs well with standard crank or electric hospital bed frames.',
      },
      {
        title: 'Zipped Full-Enclosure Design',
        description:
          'Features a concealed zipper along the edge for a snug fit and easy cover inspection or replacement when needed.',
      },
    ],
    features: [
      {
        title: '100% Waterproof PVC/Rexin Shell',
        description: 'Blocks blood, urine, sweat, and spills from soaking into the inner foam core.',
        icon: 'shield',
      },
      {
        title: 'No-Wash Wipe-Down Hygiene',
        description: 'Smooth non-porous surface disinfects and dries quickly using standard medical wipes.',
        icon: 'refresh',
      },
      {
        title: 'High-Density Polyurethane Core',
        description: 'Resists sagging and distributes patient weight on crank or electric bed frames.',
        icon: 'activity',
      },
      {
        title: 'Concealed Edge Zipper Enclosure',
        description: 'Snug full enclosure allowing simple internal inspection or cover replacement.',
        icon: 'check',
      },
    ],
    specifications: [
      { label: 'Outer Cover Material', value: '100% waterproof heavy-duty PVC / Rexin (faux leather) mackintosh cover' },
      { label: 'Inner Core', value: 'Firm, sag-resistant high-density polyurethane foam' },
      { label: 'Bed Compatibility', value: 'Fits standard manual crank and electric hospital bed frames' },
      { label: 'Closure & Maintenance', value: 'Concealed edge zipper for snug fit, cover inspection, and easy replacement' },
      { label: 'Sanitization', value: 'Smooth non-porous surface for medical wipes/disinfectants (no machine washing)' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  'electric-centrifuge': {
    productType: 'CE Certified Compact Desktop Electric Centrifuge (80-1 Series)',
    application: 'Hospital, Laboratory, School & Industrial Sample Centrifugation',
    clinicalUse: 'Hospital Labs, Academic Science Labs, Diagnostic Clinics & Industrial Testing',
    manufacturer: 'CE Certified Laboratory Equipment Partners (FAB Verified Supply)',
    overview:
      'A CE-certified compact desktop electric centrifuge built in a durable space-saving plastic housing powered by an energy-efficient 25W motor on AC 220V 50Hz. Engineered for versatile industry, school, hospital, and laboratory sample separation with adjustable 500–4,000 RPM speed control, 1–60 minute or normally open timing, high-speed capability exceeding 80,000 r/min, and customizable product specifications.',
    howItWorks:
      'A low-power 25W electric drive operating on standard AC 220V 50Hz rotates balanced specimen tubes smoothly across an adjustable 500 to 4,000 RPM turn-speed range, separating suspended particles, serum, and cellular sediment under either a 1–60 minute timer or continuous normally open operation inside a compact desktop chassis.',
    howSteps: [
      {
        num: '01',
        title: 'Bench Placement & Tube Balancing',
        desc: 'Set the compact plastic desktop unit on a level benchtop near an AC 220V 50Hz outlet, load matched sample tubes symmetrically opposite each other, and close the lid.',
      },
      {
        num: '02',
        title: '500–4,000 RPM & Timer Setup',
        desc: 'Switch on the illuminated green power control, dial in your 1–60 minute run duration (or select normally open continuous mode), and adjust the turn speed between 500 and 4,000 RPM.',
      },
      {
        num: '03',
        title: 'Efficient 25W Separation & Harvest',
        desc: 'Allow the quiet 25W motor to complete separation until timer auto-stop and rotor deceleration before opening the lid to retrieve clear supernatant or serum.',
      },
    ],
    whatItIsUsedFor: [
      'Hospital & Clinical Diagnostics: Routine blood serum, plasma, and urine sediment separation on space-saving laboratory benches.',
      'School & University Laboratories: Reliable CE-certified centrifugation for teaching chemistry, biology, and medical lab coursework.',
      'Industrial & Quality Testing Labs: Compact low-energy (25W) separation for suspensions, emulsions, and routine bench assays.',
      'Custom Institutional Supply: Customizable product naming and specifications tailored to clinic, educational, or institutional orders.',
    ],
    highlights: [
      {
        title: 'High Speed Performance',
        description:
          'Max speed exceeds 80,000 r/min for efficient separation.',
      },
      {
        title: 'Versatile Applications',
        description:
          'Suitable for industry, school, hospital, and lab settings.',
      },
      {
        title: 'CE Certified Quality',
        description:
          'Meets CE certification standards for safety and reliability.',
      },
      {
        title: 'Customizable Options',
        description:
          'Product name and specifications can be customized.',
      },
      {
        title: 'Compact Desktop Design',
        description:
          'Space-saving structure made of durable plastic material.',
      },
      {
        title: 'Precise Control Range',
        description:
          'Turn speed adjustable from 500 to 4,000 RPM.',
      },
      {
        title: 'Flexible Timing',
        description:
          'Timing range of 1-60 minutes or normally open mode.',
      },
      {
        title: 'Low Power Consumption',
        description:
          'Motor power is only 25W, operating on AC 220V 50Hz.',
      },
    ],
    features: [
      {
        title: '500–4,000 RPM Adjustable Speed',
        description: 'Precise rotary turn-speed control range from 500 up to 4,000 RPM (max speed >80,000 r/min).',
        icon: 'sliders',
      },
      {
        title: '1–60 Min or Continuous Timing',
        description: 'Flexible mechanical timing from 1 to 60 minutes plus normally open mode.',
        icon: 'clock',
      },
      {
        title: 'Energy-Saving 25W AC Drive',
        description: 'Low 25W motor power running smoothly on standard AC 220V 50Hz mains.',
        icon: 'zap',
      },
      {
        title: 'CE Certified & Customizable',
        description: 'CE-certified reliability with customizable product name and specifications.',
        icon: 'shield',
      },
      {
        title: 'Space-Saving Plastic Chassis',
        description: 'Compact desktop footprint crafted from durable plastic for schools, labs, and hospitals.',
        icon: 'maximize',
      },
    ],
    specifications: [
      { label: 'Max Speed & Turn Range', value: 'Max speed exceeds 80,000 r/min; turn speed adjustable 500–4,000 RPM' },
      { label: 'Timing Control', value: '1–60 minutes or normally open continuous mode' },
      { label: 'Power & Electrical', value: '25W motor power, AC 220V 50Hz' },
      { label: 'Structure & Material', value: 'Compact space-saving desktop housing made of durable plastic' },
      { label: 'Certification & Customization', value: 'CE certified; customizable product name and specifications' },
      { label: 'Applications', value: 'Suitable for industry, school, hospital, and laboratory settings' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  'electric-lab-centrifuge-80-2': {
    productType: 'CE/ISO Certified Compact Vertical Low-Speed Centrifuge (80-2, 12-Tube)',
    application: 'Layered Solution Separation for Hospital, School, Industry & Lab Samples',
    clinicalUse: 'Hospital Central Labs, Hematology, Schools, Blood Banks & Industrial Labs',
    manufacturer: 'CE & ISO Certified OEM/ODM Lab Equipment Partners (FAB Verified Supply)',
    overview:
      'A CE and ISO certified Model 80-2 12-tube electric laboratory centrifuge housed in a space-saving vertical desktop cabinet measuring 33*28*27cm. Engineered as a dependable low-speed centrifuge up to 4000 R/Min for clean layered separation across industry, school, hospital, and laboratory settings, supported by a 1-year warranty, online technical support, and full OEM/ODM customization (weight, layout forms, and dimensions).',
    howItWorks:
      'Seated inside its compact 33*28*27cm vertical desktop housing, the 12-tube rotor accelerates smoothly up to 4000 R/Min under slanted front TIME and SPEED control dials, applying controlled low-speed centrifugal force that settles denser components cleanly by layers without disrupting delicate sample fractions.',
    howSteps: [
      {
        num: '01',
        title: 'Compact Bench & Balanced Tube Setup',
        desc: 'Position the space-saving 33*28*27cm unit on a level laboratory benchtop, balance paired sample tubes across the 12-place rotor, and close the hinged protective lid.',
      },
      {
        num: '02',
        title: 'Low-Speed & Timer Selection (Up to 4000 R/Min)',
        desc: 'Switch on the illuminated green power rocker and set run time and separation speed up to 4000 R/Min on the slanted front panel to separate solutions by layers.',
      },
      {
        num: '03',
        title: 'Clean Layer Harvest & Technical Support',
        desc: 'Allow the rotor to decelerate completely before lifting out separated tubes, backed by a 12-month warranty and online technical support.',
      },
    ],
    whatItIsUsedFor: [
      'Hospital Serum & Plasma Layering: Clean low-speed (up to 4000 R/Min) layered separation of blood tubes across 12-tube hospital batches.',
      'School & Academic Science Labs: Space-saving 33*28*27cm vertical desktop unit ideal for biology, chemistry, and medical training.',
      'Industrial & Quality Control Solutions: Separating suspended solids and immiscible layers cleanly across industrial laboratory protocols.',
      'OEM/ODM & Tailored Lab Supply: Custom weight, layout forms, and dimensional builds backed by CE/ISO compliance and 1-year warranty.',
    ],
    highlights: [
      {
        title: 'Customized Options',
        description:
          'Supports customized weight, layout forms, and dimensions to meet specific needs.',
      },
      {
        title: 'CE and ISO Certified',
        description:
          'Meets international safety and quality standards with CE and ISO certifications.',
      },
      {
        title: 'Online Technical Support',
        description:
          'Provides professional online technical support for troubleshooting and assistance.',
      },
      {
        title: '1-Year Warranty',
        description:
          'Comes with a 12-month warranty covering product quality and performance.',
      },
      {
        title: 'Versatile Applications',
        description:
          'Suitable for industry, school, hospital, and lab environments for various substances.',
      },
      {
        title: 'Compact Desktop Design',
        description:
          'Space-saving vertical type structure with dimensions of 33*28*27cm.',
      },
      {
        title: 'Low Speed Centrifuge',
        description:
          'Max speed of 4000 R/Min ideal for separating substances in solution by layers.',
      },
      {
        title: 'OEM and ODM Accepted',
        description:
          'Manufacturer accepts OEM and ODM orders for tailored production solutions.',
      },
    ],
    features: [
      {
        title: 'Up to 4000 R/Min Low-Speed Control',
        description: 'Ideal for gentle, clean separation of substances in solution by layers (12 tubes).',
        icon: 'sliders',
      },
      {
        title: 'Compact 33*28*27cm Vertical Build',
        description: 'Space-saving vertical desktop design suited to hospitals, schools, and labs.',
        icon: 'maximize',
      },
      {
        title: 'CE & ISO Certified Quality',
        description: 'Certified to international CE and ISO safety and performance benchmarks.',
        icon: 'shield',
      },
      {
        title: '1-Year Warranty & Online Support',
        description: '12-month warranty backed by professional online technical troubleshooting.',
        icon: 'tool',
      },
      {
        title: 'Custom Weight, Layout & OEM/ODM',
        description: 'Tailored weight, layout forms, dimensions, and full OEM/ODM order support.',
        icon: 'check',
      },
    ],
    specifications: [
      { label: 'Model & Capacity', value: '80-2 Low Speed Centrifuge (12-tube rotor, up to 4000 R/Min)' },
      { label: 'Dimensions & Structure', value: 'Compact vertical desktop structure: 33*28*27cm' },
      { label: 'Certifications', value: 'CE and ISO certified' },
      { label: 'Customization & OEM/ODM', value: 'Custom weight, layout forms, and dimensions; OEM and ODM accepted' },
      { label: 'Warranty & Technical Support', value: '1-year (12-month) warranty with professional online technical support' },
      { label: 'Applications', value: 'Industry, school, hospital, and lab separation of substances in solution by layers' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  'hb-meter': {
    productType: '15-Second Micro-Volume Portable Hemoglobin Meter (10 µL)',
    application: 'Rapid 15-Second Point-of-Care Hemoglobin (g/dL) & Hematocrit (HCT %) Screening',
    clinicalUse: 'Antenatal Clinics, Blood Banks, Pediatrics, OPD Anemia Triage & Outreach Labs',
    manufacturer: 'ACON / Mission® OEM-Capable Partner (FAB Verified Supply)',
    overview:
      'A portable handheld hemoglobin testing meter delivering quantitative hemoglobin (g/dL) and calculated hematocrit (HCT %) results in just 15 seconds from a minimal 10 µL blood drop. Supported by OEM/ODM custom logo and brand options alongside overseas engineer service availability for institutional and clinic deployments.',
    howItWorks:
      'A 10 µL whole-blood micro-sample transfers cleanly onto the optical Mission® Hb strip holder, where dry chemistry reaction and reflectance photometry quantify hemoglobin (g/dL) and hematocrit (HCT %) onto the high-contrast LCD in just 15 seconds.',
    howSteps: [
      {
        num: '01',
        title: 'Strip Insertion & Code Check',
        desc: 'Confirm the lot code chip and slide a fresh hemoglobin test strip smoothly into the blue front strip channel.',
      },
      {
        num: '02',
        title: 'Low-Volume 10 µL Blood Application',
        desc: 'Apply a tiny 10 µL (10UL) drop of whole blood onto the test zone using a capillary transfer tube for comfortable fingerstick sampling.',
      },
      {
        num: '03',
        title: '15-Second Digital Readout & Recall',
        desc: 'View accurate hemoglobin (g/dL) and hematocrit (HCT %) numbers within 15 seconds and browse stored records via the MEM buttons.',
      },
    ],
    whatItIsUsedFor: [
      'Antenatal & Maternity Anemia Screening: Checking maternal hemoglobin in 15 seconds using only 10 µL of fingerstick blood.',
      'Blood Bank Pre-Donation Checks: Screening donor hemoglobin levels rapidly before blood collection drives.',
      'Pediatric & Malnourished Child Triage: Minimizing patient discomfort in infants and children via ultra-low 10 µL sample volume.',
      'OEM Clinics & Supported Deployments: Custom logo/brand OEM/ODM supply backed by overseas engineer servicing support.',
    ],
    highlights: [
      {
        title: '15s Quick Test',
        description:
          'Fast hemoglobin testing with a test time of only 15 seconds.',
      },
      {
        title: 'Low Sample Volume',
        description:
          'Requires only 10UL of sample volume for accurate results.',
      },
      {
        title: 'OEM/ODM Service',
        description:
          'Most products support OEM or ODM with your logo and brand.',
      },
      {
        title: 'Overseas Engineer Support',
        description:
          'Engineers available to service machinery overseas.',
      },
    ],
    features: [
      {
        title: '15-Second Rapid Result',
        description: 'Fast hemoglobin testing completing in only 15 seconds at the bedside.',
        icon: 'clock',
      },
      {
        title: '10 µL Micro Sample Volume',
        description: 'Requires only 10UL of blood for comfortable, accurate fingerstick readings.',
        icon: 'activity',
      },
      {
        title: 'OEM / ODM Brand Support',
        description: 'Supports OEM or ODM customization with your institutional logo and branding.',
        icon: 'sliders',
      },
      {
        title: 'Overseas Engineer Servicing',
        description: 'Engineers available to service and support equipment overseas.',
        icon: 'tool',
      },
    ],
    specifications: [
      { label: 'Test Speed', value: '15 seconds quick hemoglobin test time' },
      { label: 'Required Sample Volume', value: 'Only 10UL (10 µL) whole blood sample for accurate results' },
      { label: 'Measured Display', value: 'Digital LCD reporting Hb (g/dL) & HCT (%) with MEM recall' },
      { label: 'OEM / ODM Service', value: 'Supports OEM or ODM customization with your logo and brand' },
      { label: 'After-Sales Engineering', value: 'Engineers available to service machinery overseas' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  'hb-meter-strips': {
    productType: 'Mission Hb / Mission Plus Hb Dry-Chemistry Test Strips (50 Tests)',
    application: 'Whole-Blood Hemoglobin (4.0–25.6 g/dL) & Hematocrit (13%–75%) Consumables',
    clinicalUse: 'Antenatal Clinics, Blood Banks, OPD Anemia Triage & Mission Hb Analyzers',
    manufacturer: 'ACON Laboratories / Mission® (FAB Verified Supply)',
    overview:
      'Complete 50-test kit of Mission® Hb Hemoglobin Test Strips (2 canisters of 25 strips) bundled with 50 capillary transfer tubes (10 µL), 1 batch-specific code chip, and 1 package insert. Engineered for Mission Hb and Mission Plus Hb analyzers using reflectance photometry to quantify 4.0–25.6 g/dL hemoglobin (4.5–25.6 g/dL per firmware) and 13%–75% hematocrit in under 15 seconds from 10 µL capillary or venous whole blood, with 2-year unopened / 3-month opened shelf stability at 2°C–30°C.',
    howItWorks:
      'Inserting the batch-specific code chip calibrates Mission Hb or Mission Plus Hb analyzers to the optical reagent lot before testing; applying a 10 µL capillary or venous whole-blood drop via the included transfer tube initiates a rapid dry-reagent color change read via reflectance photometry in under 15 seconds across 4.0–25.6 g/dL Hb and 13%–75% Hct.',
    howSteps: [
      {
        num: '01',
        title: 'Batch Code Chip Calibration',
        desc: 'Insert the included batch-specific code chip into your Mission Hb or Mission Plus Hb meter to calibrate automatically to the new strip lot.',
      },
      {
        num: '02',
        title: '10 µL Capillary or Venous Application',
        desc: 'Collect a single 10 µL drop of fingerstick capillary or venous whole blood with an included capillary transfer tube and apply it onto a fresh strip, then recap the 25-strip canister tightly.',
      },
      {
        num: '03',
        title: 'Under-15s Readout & 2°C–30°C Storage',
        desc: 'Read quantitative Hb (4.0–25.6 g/dL) and Hct (13%–75%) within 15 seconds, storing remaining sealed strips at 2°C–30°C (never refrigerated or frozen; use opened canisters within 3 months).',
      },
    ],
    whatItIsUsedFor: [
      'Mission Hb & Mission Plus Hb Testing: Direct factory-calibrated strip and code-chip consumables matched to Mission Hb meters.',
      'Rapid Anemia & Severe Low-Hb Screening: Quantifying hemoglobin across 4.0–25.6 g/dL and hematocrit 13%–75% in under 15 seconds.',
      'Antenatal, Pediatric & Venous Phlebotomy: Accepting either 10 µL fingerstick capillary blood or venous whole blood with included transfer tubes.',
      'Ambient 2°C–30°C Clinic Supply: Carrying a 2-year unopened shelf life and 3-month post-opening window without cold-chain refrigeration.',
    ],
    highlights: [
      {
        title: 'Box Contents',
        description:
          'Includes 50 test strips (typically sealed in 2 canisters of 25), 50 capillary transfer tubes (10 µL), 1 code chip, and 1 package insert.',
      },
      {
        title: 'Rapid Results & Small Sample Volume',
        description:
          'Delivers quantitative hemoglobin (Hb) and calculated hematocrit (Hct) readings in under 15 seconds from a single 10 µL drop of capillary (fingerstick) or venous whole blood.',
      },
      {
        title: 'Wide Measuring Range',
        description:
          'Measures hemoglobin from 4.0 to 25.6 g/dL (or 4.5 to 25.6 g/dL depending on meter firmware) and calculates hematocrit from 13% to 75% using reflectance photometry.',
      },
      {
        title: 'Meter Compatibility & Calibration',
        description:
          'Compatible with Mission Hb and Mission Plus Hb hemoglobin meters; includes a batch-specific code chip that automatically calibrates the meter when inserted.',
      },
      {
        title: 'Storage & Shelf Life',
        description:
          'Store tightly capped at 2°C – 30°C (do not refrigerate or freeze); unopened canisters carry a 2-year shelf life, while opened canisters must be used within 3 months.',
      },
    ],
    features: [
      {
        title: '50 Strips + 50 × 10 µL Tubes',
        description: 'Complete 2×25 canister pack with 50 capillary transfer tubes, 1 code chip, and insert.',
        icon: 'check',
      },
      {
        title: 'Under 15s Hb & Hct Output',
        description: 'Reflectance photometry reports Hb (g/dL) and Hct (%) from 10 µL whole blood.',
        icon: 'clock',
      },
      {
        title: 'Wide 4.0–25.6 g/dL Range',
        description: 'Measures Hb 4.0–25.6 g/dL (4.5–25.6 g/dL per firmware) and Hct 13%–75%.',
        icon: 'activity',
      },
      {
        title: 'Auto Batch Code Calibration',
        description: 'Fits Mission Hb and Mission Plus Hb meters using the included batch code chip.',
        icon: 'sliders',
      },
      {
        title: '2-Year Sealed / 3-Month Open Life',
        description: 'Stores tightly capped at 2°C–30°C without refrigeration or freezing.',
        icon: 'shield',
      },
    ],
    specifications: [
      { label: 'Box Contents', value: '50 test strips (2 canisters of 25), 50 × 10 µL capillary transfer tubes, 1 code chip, 1 insert' },
      { label: 'Sample & Test Time', value: '10 µL capillary (fingerstick) or venous whole blood; results in under 15 seconds' },
      { label: 'Measuring Range', value: 'Hb: 4.0–25.6 g/dL (4.5–25.6 g/dL per firmware); Hct: 13%–75% (reflectance photometry)' },
      { label: 'Compatible Analyzers', value: 'Mission Hb & Mission Plus Hb meters (auto calibration via batch code chip)' },
      { label: 'Storage & Shelf Life', value: '2°C–30°C tightly capped (no freeze/fridge); 2-year unopened, 3 months once opened' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  'lab-coat': {
    productType: 'Anti-Static, Breathable Extreme-Stretch Medical & Laboratory Coat',
    application: 'Hospital, Laboratory, Pharmacy & Institutional Apparel (XS–5XL, OEM/Pantone)',
    clinicalUse: 'Diagnostic Laboratories, Hospital Wards, Pharmacies, Research & Universities',
    manufacturer: '15+ Year Global Export Medical Apparel Partner (FAB Verified Supply)',
    overview:
      'A comfortable, high-mobility clinical and laboratory coat crafted from 100% polyester or custom fabric engineered with extreme stretch, anti-pilling, breathable, sustainable, and anti-static properties. Available across sizes XS to 5XL with Pantone color and print customization from a low 100-set custom MOQ, 5–7 working-day sample turnaround, and flexible polybag/60pcs carton export packaging.',
    howItWorks:
      'Breathable, anti-pilling, anti-static extreme-stretch polyester fabric drapes cleanly with notched lapel collar, 4-button front closure, and multi-pocket storage over clinical attire—flexing freely during lab bench work and ward rounds while shielding clothing and minimizing static buildup near sensitive analyzers.',
    howSteps: [
      {
        num: '01',
        title: 'Size Selection & Pantone Specification',
        desc: 'Choose fitted multi-size runs from XS to 5XL (or custom tailoring) and verify Pantone colors, custom prints, or institutional branding via 5–7 workday sample delivery.',
      },
      {
        num: '02',
        title: 'Breathable, Anti-Static Shift Wear',
        desc: 'Button the 4-button front over scrubs or uniform; extreme-stretch breathable weave moves naturally during lab bench work while anti-static finish suits instrument rooms.',
      },
      {
        num: '03',
        title: 'Anti-Pilling Durability & Bulk Supply',
        desc: 'Launder repeatedly with anti-pilling resilience, supported by flexible 1pc/polybag or 60pcs/carton packaging from an MOQ of 100 customized sets.',
      },
    ],
    whatItIsUsedFor: [
      'Clinical & Diagnostic Laboratories: Anti-static, breathable protection for laboratory technicians operating near hematology and chemistry analyzers.',
      'Doctor, Nurse & Ward Rounds: Comfortable extreme-stretch mobility from XS to 5XL with deep chest and hip pockets.',
      'Branded Hospital & College Uniforms: Custom Pantone colors, prints, and institutional logos starting from an MOQ of only 100 sets.',
      'Wholesale & NGO Uniform Procurement: Proven 15+ year export quality supplied in 1pc/polybag or 60pcs/carton bulk configurations.',
    ],
    highlights: [
      {
        title: 'Extreme Stretch Fabric',
        description:
          'Made with 100% polyester or custom fabric offering extreme stretch and comfort.',
      },
      {
        title: 'Customizable Size',
        description:
          'Available in multi-size options from XS to 5XL or fully customized to fit.',
      },
      {
        title: 'Custom Color & Print',
        description:
          'Various colors and prints available, customizable to specific Pantone shades.',
      },
      {
        title: 'Quick Sample Delivery',
        description:
          'Sample orders supported with a lead time of 5-7 working days.',
      },
      {
        title: 'Low MOQ for Custom',
        description:
          'Minimum order quantity is only 100 sets for customized lab coats.',
      },
      {
        title: 'Functional Features',
        description:
          'Features include anti-pilling, breathable, sustainable, and anti-static properties.',
      },
      {
        title: 'Flexible Packaging',
        description:
          'Packed as 1pc/polybag or 60pcs/carton, or customized per client requirements.',
      },
      {
        title: 'Global Export Experience',
        description:
          'Over 15 years of experience exporting to America, Europe, and Oceania.',
      },
    ],
    features: [
      {
        title: 'Extreme Stretch & Comfort',
        description: '100% polyester or custom fabric providing flexible movement across shifts.',
        icon: 'activity',
      },
      {
        title: 'Anti-Pilling, Breathable & Anti-Static',
        description: 'Functional sustainable textile resisting pilling and static in instrument labs.',
        icon: 'shield',
      },
      {
        title: 'XS–5XL & Custom Pantone Colors',
        description: 'Full XS–5XL sizing with Pantone shade and custom print options (MOQ 100 sets).',
        icon: 'sliders',
      },
      {
        title: '5–7 Workday Sample Turnaround',
        description: 'Rapid sample evaluation supported before bulk uniform production.',
        icon: 'clock',
      },
      {
        title: 'Flexible Export Packaging',
        description: '1pc/polybag or 60pcs/carton packaging backed by 15+ years global export experience.',
        icon: 'check',
      },
    ],
    specifications: [
      { label: 'Fabric & Stretch', value: '100% polyester or custom fabric with extreme stretch and comfort' },
      { label: 'Performance Properties', value: 'Anti-pilling, breathable, sustainable, and anti-static' },
      { label: 'Size Range', value: 'XS to 5XL multi-size options or fully customized fit' },
      { label: 'Colors, Prints & MOQ', value: 'Custom prints and Pantone shades; custom MOQ only 100 sets' },
      { label: 'Samples & Packaging', value: 'Samples in 5–7 working days; 1pc/polybag, 60pcs/carton, or custom packaging' },
      { label: 'Export Track Record', value: 'Over 15 years exporting to America, Europe, and Oceania' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  'kidney-dishes': {
    productType: 'CE/FDA/ISO13485 Deep Stainless Steel 304 Kidney Dishes',
    application: 'Sterile Surgical Dressings, Irrigation Catching & Medical Waste Containment',
    clinicalUse: 'Operating Theatres, Surgical Dressing Trolleys, OPD, Maternity & Wards',
    manufacturer: 'CE, FDA & ISO13485 Certified Surgical Ware Partner (FAB Verified Supply)',
    overview:
      'A certified deep-model kidney basin crafted from high-quality Stainless Steel 304 with a smooth mirror-polished finish for effortless cleaning and clinical durability. Complying with CE, FDA, and ISO13485 medical device standards and fully autoclavable for safe sterile reuse, it is offered across L (22.5cm), M (21cm), and S (19.5cm) sizes to contain dressings, swabs, irrigating fluids, and clinical waste cleanly.',
    howItWorks:
      'The deep crescent kidney contour fits flush against a limb, cheek, or sterile dressing field to hold soiled swabs, irrigating saline, or sterile instruments without spilling, while corrosion-resistant Stainless Steel 304 and its mirror-polished surface withstand repeated steam autoclave cycles cleanly.',
    howSteps: [
      {
        num: '01',
        title: 'Size Selection & Autoclave Cycle',
        desc: 'Select S (19.5cm), M (21cm), or L (22.5cm) matching your procedure kit and sterilize in a steam autoclave ahead of sterile theatre or ward dressing tasks.',
      },
      {
        num: '02',
        title: 'Contoured Deep-Basin Containment',
        desc: 'Position the curved kidney rim comfortably beside the treatment site so the deep Stainless Steel 304 cavity captures soiled dressings, swabs, and irrigation fluids safely.',
      },
      {
        num: '03',
        title: 'Mirror-Finish Wash & Reuse',
        desc: 'Discard medical waste, rinse clean effortlessly thanks to the smooth mirror finish, and return the Stainless Steel 304 basin through standard CE/ISO13485 autoclave reprocessing.',
      },
    ],
    whatItIsUsedFor: [
      'Surgical & Ward Wound Dressing: Holding sterile swabs and securely containing soiled dressings inside the deep Stainless Steel 304 basin.',
      'Ear, Dental & Wound Irrigation: Nestling flush against body contours in S (19.5cm), M (21cm), or L (22.5cm) sizes to catch rinsing solutions cleanly.',
      'Operating Theatre & Delivery Trays: Receiving small sterile instruments, sutures, sponges, and specimens during sterile procedures.',
      'Sterile Autoclave Reuse Programs: Meeting CE, FDA, and ISO13485 device reliability across high-turnover hospital sterilization departments.',
    ],
    highlights: [
      {
        title: 'Medical Grade Material',
        description:
          'Made of high-quality Stainless Steel 304, ensuring durability and clinical safety.',
      },
      {
        title: 'Autoclavable Design',
        description:
          'Fully autoclavable for effective sterilization and safe reuse in medical settings.',
      },
      {
        title: 'Certified Quality',
        description:
          'Complies with CE, FDA, and ISO13485 standards for medical device reliability.',
      },
      {
        title: 'Deep Model Structure',
        description:
          'Deep kidney-shaped design effectively contains soiled dressings and medical waste.',
      },
      {
        title: 'Mirror Finish',
        description:
          'Polished mirror finish surface for easy cleaning and professional appearance.',
      },
      {
        title: 'Multi-Size Options',
        description:
          'Available in L (22.5cm), M (21cm), and S (19.5cm) sizes to fit various needs.',
      },
    ],
    features: [
      {
        title: 'Stainless Steel 304 Build',
        description: 'Medical-grade Stainless Steel 304 ensures corrosion resistance and longevity.',
        icon: 'shield',
      },
      {
        title: 'Autoclavable & Mirror Polished',
        description: 'Mirror finish rinses clean easily and endures repeated steam autoclaving.',
        icon: 'refresh',
      },
      {
        title: 'Deep Kidney Containment',
        description: 'Deep basin shape holds soiled dressings, fluids, and waste without spilling.',
        icon: 'maximize',
      },
      {
        title: 'S (19.5cm), M (21cm) & L (22.5cm)',
        description: 'Three graduated lengths suit outpatient dressings through major theatre trays.',
        icon: 'sliders',
      },
      {
        title: 'CE, FDA & ISO13485 Compliant',
        description: 'Certified medical device reliability across surgical and clinical wards.',
        icon: 'check',
      },
    ],
    specifications: [
      { label: 'Material Grade', value: 'Medical-grade Stainless Steel 304 with polished mirror finish' },
      { label: 'Available Sizes', value: 'S (19.5cm), M (21cm), and L (22.5cm) deep kidney-shaped models' },
      { label: 'Sterilization', value: 'Fully autoclavable for effective sterilization and safe reuse' },
      { label: 'Certifications', value: 'CE, FDA, and ISO13485 compliant' },
      { label: 'Design Function', value: 'Deep basin geometry containing soiled dressings, fluids, and medical waste' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  'medical-crocs': {
    productType: 'Premium EVA Shock-Absorbing Anti-Slip Clogs (Sizes 36–45)',
    application: 'Hospital, Theatre, Indoor/Bathroom, Poolside & All-Day Comfort Footwear',
    clinicalUse: 'Operating Theatres, Nursing Shifts, Patient Care, Bathroom & Leisure Wear',
    manufacturer: 'OEM-Capable EVA Footwear Factory (FAB Verified Supply)',
    overview:
      'Versatile waterproof EVA clogs molded with a chunky comfort sole and ergonomic shock-absorbing footbed engineered to cushion the plantar fascia and prevent foot fatigue during all-day standing. Built from durable, odor-resistant, quick-drying EVA that resists cracking and peeling over a textured anti-slip outsole across EUR/US/UK sizes 36–45, with full OEM customization for logos (imprint, embroidery, label), colors, and materials.',
    howItWorks:
      'Thick closed-cell EVA compresses gently beneath heel and forefoot strike to dampen joint impact and relieve plantar fascia strain, while multi-directional outsole treading channels moisture away for wet-and-dry traction and waterproof EVA rinses and dries rapidly after exposure.',
    howSteps: [
      {
        num: '01',
        title: 'Size Selection & Strap Setup (36–45)',
        desc: 'Select the right fit across sizes 36–45 (covering EUR, US, and UK standards) and position the heel strap behind the ankle for active theatre shifts or forward for quick slip-on wear.',
      },
      {
        num: '02',
        title: 'Shock-Absorbing Cushioned Support',
        desc: 'Walk comfortably through hospital wards, bathrooms, wet decks, or indoor suites on the chunky EVA sole and ergonomic footbed designed to ease plantar fascia stress.',
      },
      {
        num: '03',
        title: 'Quick-Dry Waterproof Rinse & Care',
        desc: 'Wash dirt or spills right off the waterproof, odor-resistant EVA surface—built to withstand cracking and peeling—and wipe dry in moments.',
      },
    ],
    whatItIsUsedFor: [
      'Theatre, Ward & Standing Shifts: Preventing plantar fascia stress and foot fatigue with a chunky cushioned EVA sole.',
      'Wet-Floor, Shower & Poolside Traction: Gripping wet tiles, bathrooms, and pool decks safely via the textured anti-slip outsole.',
      'Indoor Recovery & Patient Comfort: Quick-drying, odor-resistant slip-on footwear for indoor rooms, patient suites, and leisure wear.',
      'OEM Uniform & Branded Footwear: Custom factory runs in sizes 36–45 supporting custom imprints, embroidery, labels, colors, and materials.',
    ],
    highlights: [
      {
        title: 'Chunky Comfort Sole',
        description:
          'Thick EVA sole provides exceptional cushioning and shock absorption for all-day wear.',
      },
      {
        title: 'Anti-Slip Design',
        description:
          'Textured outsole delivers superior traction on wet and dry surfaces like pool decks.',
      },
      {
        title: 'Premium EVA Material',
        description:
          'Waterproof, quick-drying, odor-resistant, and durable against cracking and peeling.',
      },
      {
        title: 'Customizable Logo',
        description:
          'Supports imprint, embroidery, or label customization per customer request.',
      },
      {
        title: 'Versatile Usage',
        description:
          'Ideal for indoor slippers, bathroom slides, poolside wear, and outdoor leisure.',
      },
      {
        title: 'Shock-Absorbing Footbed',
        description:
          'Ergonomic design reduces stress on plantar fascia and prevents foot fatigue.',
      },
      {
        title: 'OEM Order Accepted',
        description:
          'Factory offers full OEM customization for logo, color, and material options.',
      },
      {
        title: 'Wide Size Range',
        description:
          'Available in sizes 36-45 covering EUR, US, and UK standard measurements.',
      },
    ],
    features: [
      {
        title: 'Chunky Cushion & Plantar Support',
        description: 'Thick EVA sole and ergonomic footbed cushion impact and reduce foot fatigue.',
        icon: 'smile',
      },
      {
        title: 'Wet & Dry Anti-Slip Outsole',
        description: 'Textured outsole delivers dependable grip on wet hospital tiles and pool decks.',
        icon: 'shield',
      },
      {
        title: 'Waterproof, Odor-Resistant EVA',
        description: 'Quick-drying EVA body resists cracking, peeling, and odor retention.',
        icon: 'refresh',
      },
      {
        title: 'Wide Size Run (36–45)',
        description: 'Covers sizes 36–45 across EUR, US, and UK standard footwear measurements.',
        icon: 'maximize',
      },
      {
        title: 'Full OEM Logo, Color & Material',
        description: 'Supports imprint, embroidery, or label branding plus custom color and material runs.',
        icon: 'sliders',
      },
    ],
    specifications: [
      { label: 'Material', value: 'Premium waterproof, quick-drying, odor-resistant EVA (crack & peel resistant)' },
      { label: 'Sole & Footbed', value: 'Chunky shock-absorbing EVA sole + ergonomic plantar-relief footbed + anti-slip outsole' },
      { label: 'Size Range', value: 'Sizes 36–45 covering EUR, US, and UK standard measurements' },
      { label: 'OEM & Logo Options', value: 'Imprint, embroidery, or label logo; custom colors and material OEM orders accepted' },
      { label: 'Versatile Applications', value: 'Hospital/theatre duty, indoor slippers, bathroom slides, poolside, and leisure wear' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  'dialysis-chair': {
    productType: 'Multi-Position Electric/Gas-Spring Dialysis & Infusion Chair',
    application: 'Hemodialysis, Blood Donation, Chemotherapy & Prolonged IV Therapy',
    clinicalUse: 'Renal Dialysis Units, Blood Banks, Oncology Infusion Suites & Outpatient Clinics',
    manufacturer: 'FAB Medical Clinical Furniture & Renal Care Partners',
    overview:
      'A multi-position clinical dialysis and treatment chair engineered around a powder-coated steel frame rated for 200 kg to 240 kg (440–530 lbs) on four heavy-duty locking medical casters. Powered by electric actuators (often 2 to 3 motors) or gas springs for independent backrest, leg rest, and Trendelenburg shock positioning, it pairs wide swing-out/adjustable padded armrests, an integrated dual-hook stainless steel IV pole, removable headrest pillow, and padded footrest wrapped in waterproof seamless medical PVC/PU leather.',
    howItWorks:
      'Smooth electric motors (2–3 actuators) or gas-spring struts articulate the backrest, leg rest, and full chair pitch independently—including rapid Trendelenburg shock tilt during hypotensive episodes—while wide swing-out armrests stabilize vascular access lines and the frame-mounted dual-hook stainless steel IV pole travels smoothly with the chair on four locking casters.',
    howSteps: [
      {
        num: '01',
        title: 'Locking Caster Base & Easy Patient Entry',
        desc: 'Roll the 200–240 kg rated powder-coated steel frame into position, engage all four caster brakes, and swing outward or fold flat the padded ergonomic armrest for safe seating.',
      },
      {
        num: '02',
        title: 'Armrest, Headrest & IV Pole Positioning',
        desc: 'Adjust armrest height/angle for stable fistula, blood draw, or IV cannula access, position the removable headrest pillow and padded footrest, and hang infusion bags on the dual-hook stainless steel IV pole.',
      },
      {
        num: '03',
        title: 'Multi-Position Recline & Wipe Sanitization',
        desc: 'Use electric actuator or gas-spring controls for smooth backrest, leg rest, or Trendelenburg positioning during therapy, then disinfect the seamless waterproof PVC/PU leather cushions cleanly between patients.',
      },
    ],
    whatItIsUsedFor: [
      'Renal Hemodialysis Sessions: Supporting patients comfortably across 3–4 hour dialysis cycles with smooth backrest, leg rest, and Trendelenburg shock positioning.',
      'Blood Bank & Phlebotomy Drives: Stabilizing donor arms on wide padded armrests during extended whole-blood or apheresis collections.',
      'Oncology & Outpatient IV Infusions: Pairing an integrated dual-hook stainless steel IV pole with multi-hour pressure-relieving polyurethane foam.',
      'Infection-Controlled Clinic Turnaround: Wiping down waterproof, seamless PVC/PU medical-grade leather cushions rapidly across high-volume bays.',
    ],
    highlights: [
      {
        title: 'Multi-Position Adjustability',
        description:
          'Powered by electric actuators (often 2 to 3 motors) or gas springs, allowing smooth, independent adjustments of the backrest, leg rest, and Trendelenburg (shock) positioning for patient safety and comfort.',
      },
      {
        title: 'Ergonomic Armrests',
        description:
          'Wide, padded armrests provide stable support during extended blood draws or IV therapy; they typically swing outward, adjust in height/angle, or fold flat to ease patient entry and exit.',
      },
      {
        title: 'Integrated Stainless Steel IV Pole',
        description:
          'Includes a height-adjustable, dual-hook stainless steel infusion stand mounted directly to the frame for convenient fluid delivery.',
      },
      {
        title: 'Hygienic, High-Density Cushioning',
        description:
          'Built with high-density polyurethane foam wrapped in waterproof, seamless, easy-to-disinfect PVC or PU medical-grade leather, complete with an adjustable/removable headrest pillow and padded footrest.',
      },
      {
        title: 'Mobile & Lockable Base',
        description:
          'Mounted on four heavy-duty medical casters (with locking brakes) over a powder-coated steel frame, typically supporting a safe working load of 200 kg to 240 kg (440–530 lbs).',
      },
    ],
    features: [
      {
        title: 'Backrest, Leg Rest & Trendelenburg',
        description: '2–3 motor electric actuators or gas springs deliver smooth shock and comfort positioning.',
        icon: 'sliders',
      },
      {
        title: 'Swing-Out Adjustable Armrests',
        description: 'Wide padded armrests adjust in height/angle or fold flat for blood draws and easy exit.',
        icon: 'activity',
      },
      {
        title: 'Dual-Hook Stainless Steel IV Pole',
        description: 'Height-adjustable infusion stand mounted directly to the chair frame.',
        icon: 'maximize',
      },
      {
        title: 'Seamless Waterproof PVC/PU Leather',
        description: 'High-density foam with removable headrest pillow and padded footrest that wipes clean.',
        icon: 'shield',
      },
      {
        title: '200–240 kg Lockable Caster Frame',
        description: 'Powder-coated steel chassis on 4 heavy-duty medical casters with locking brakes.',
        icon: 'check',
      },
    ],
    specifications: [
      { label: 'Actuation & Positions', value: 'Electric actuators (2–3 motors) or gas springs; independent backrest, leg rest & Trendelenburg' },
      { label: 'Armrest Design', value: 'Wide padded ergonomic armrests (swing-out, height/angle adjustable, or fold-flat)' },
      { label: 'IV Infusion Stand', value: 'Frame-mounted, height-adjustable dual-hook stainless steel IV pole' },
      { label: 'Upholstery & Accessories', value: 'High-density PU foam, waterproof seamless PVC/PU medical leather, headrest pillow, padded footrest' },
      { label: 'Base & Load Capacity', value: 'Powder-coated steel frame, 4 locking medical casters; 200 kg–240 kg (440–530 lbs) load' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  'dental-units': {
    productType: 'Self-Contained Portable Aluminum Flight-Case Dental Unit',
    application: 'Mobile Outreach Camps, Home Dental Visits & Compact Clinical Operatories',
    clinicalUse: 'Restorative Dentistry, Scaling, Extractions, Endodontics & Field Missions',
    manufacturer: 'FAB Medical Dental & Operatory Partners',
    overview:
      'A complete portable dental delivery unit housed in a rugged reinforced aluminum-alloy suitcase (typically 16–20 kg) with latches and top carry handle. Built around an internal quiet oil-free air compressor (550W–600W, 40–50 dB) and stainless steel tank, it powers 4-hole (or 2-hole) high-speed and low-speed handpieces, a 3-way air/water syringe, weak/strong saliva ejector suction, dual pressure gauges, independent air/water/scaler valves, and 600 ml clean water plus suction bottles with hands-free foot pedal control.',
    howItWorks:
      'An integrated silent oil-free compressor (550W–600W, ~40–50 dB) pressurizes an internal stainless steel air tank, distributing regulated pneumatic power across the top control manifold via dual gauges, independent air/water/scaler valves, a 600 ml pressurized clean water supply bottle, and the foot pedal to drive high- and low-speed handpieces, 3-way syringe spray, and saliva suction anywhere with standard power.',
    howSteps: [
      {
        num: '01',
        title: 'Unlatch Flight Case & Fill Water Bottle',
        desc: 'Release the heavy-duty latches on the 16–20 kg aluminum-alloy flight case, fill the integrated ~600 ml clean water bottle, connect the foot pedal, and attach desired 4-hole or 2-hole handpieces.',
      },
      {
        num: '02',
        title: 'Compressor Startup & Panel Regulation',
        desc: 'Power on the silent 550W–600W oil-free compressor (~40–50 dB) to charge the stainless steel air tank, then dial working air pressure via the regulator knob and dual gauges alongside air, water, and scaler valves.',
      },
      {
        num: '03',
        title: 'Foot-Pedal Operation & Bottle Drainage',
        desc: 'Operate the high-speed turbine, low-speed air motor, 3-way syringe, and saliva ejector hands-free via the foot pedal while fluids drain into the lower suction bottle for tidy camp or clinic cleanup.',
      },
    ],
    whatItIsUsedFor: [
      'Outreach Dental Camps & Rural Missions: Transporting a full 16–20 kg aluminum flight-case operatory to schools, community camps, and off-site screenings.',
      'Bedside & Homebound Dental Care: Delivering silent (40–50 dB), clean oil-free treatment for elderly or immobile patients without plumbed clinic air lines.',
      'Compact Clinics & Starter Operatories: Saving floor space and plumbing installation costs with self-contained water supply and suction collection bottles.',
      'Restorative, Scaling & Extractions: Running high/low-speed handpieces, 3-way syringe, saliva ejector, and optional ultrasonic scaler from one portable console.',
    ],
    highlights: [
      {
        title: 'All-in-One Portable Suitcase Design',
        description:
          'Housed in a durable, reinforced aluminum-alloy flight case (typically weighing 16–20 kg) with heavy-duty latches and a top carry handle, making it easy to transport for outreach camps, home visits, or compact clinics.',
      },
      {
        title: 'Built-In Oil-Free Air Compressor',
        description:
          'Features an internal silent, oil-less air compressor (typically 550W–600W, operating around 40–50 dB) with a stainless steel air tank that powers the dental instruments without requiring external clinic air lines.',
      },
      {
        title: 'Complete Handpiece & Delivery System',
        description:
          'Equipped with a 4-hole (or 2-hole) delivery console that supports a high-speed air turbine handpiece, a low-speed air motor handpiece, a 3-way air/water syringe, and a weak/strong saliva ejector suction system.',
      },
      {
        title: 'Independent Air, Water & Scaler Controls',
        description:
          'The top control panel includes dual pressure gauges, a main pressure regulator knob, and dedicated quick-connect ports and flow-adjustment valves for air, water, and an optional ultrasonic scaler.',
      },
      {
        title: 'Self-Contained Water & Drainage Bottles',
        description:
          'Includes an integrated clean water supply bottle (typically 600 ml) and a suction collection bottle inside the lower compartment, controlled hands-free via an included foot pedal.',
      },
    ],
    features: [
      {
        title: '16–20 kg Aluminum Flight Case',
        description: 'Reinforced portable suitcase with heavy-duty latches and top handle.',
        icon: 'maximize',
      },
      {
        title: 'Silent 550–600W Oil-Free Compressor',
        description: 'Operates at ~40–50 dB with stainless steel tank—no external air lines needed.',
        icon: 'shield',
      },
      {
        title: '4-Hole / 2-Hole Handpiece Console',
        description: 'Supports high-speed turbine, low-speed motor, 3-way syringe, and saliva ejector.',
        icon: 'tool',
      },
      {
        title: 'Dual Gauges & Air/Water/Scaler Valves',
        description: 'Main pressure regulator paired with dedicated quick-connect ports and flow valves.',
        icon: 'sliders',
      },
      {
        title: '600 ml Supply & Foot-Pedal Control',
        description: 'Self-contained water supply and drainage bottles operated via hands-free pedal.',
        icon: 'check',
      },
    ],
    specifications: [
      { label: 'Portable Case & Weight', value: 'Reinforced aluminum-alloy flight case (~16–20 kg) with heavy-duty latches & handle' },
      { label: 'Internal Compressor', value: 'Oil-free silent air compressor (550W–600W, ~40–50 dB) with stainless steel air tank' },
      { label: 'Delivery Console', value: '4-hole (or 2-hole) high-speed turbine, low-speed air motor, 3-way syringe, saliva ejector' },
      { label: 'Panel Controls', value: 'Dual pressure gauges, main regulator knob, independent air, water & scaler valves/ports' },
      { label: 'Bottles & Pedal', value: 'Self-contained clean water bottle (~600 ml), lower suction bottle, included foot pedal' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  'hospital-blankets': {
    productType: 'Commercial-Grade Cellular Waffle-Weave Thermal Hospital Blankets',
    application: 'Patient Thermal Comfort, Ward Linen Color Coding & Wheelchair/Cape Draping',
    clinicalUse: 'ICU, Maternity Wards, Pediatrics, Operating Recovery, Dialysis & General Wards',
    manufacturer: 'FAB Medical Clinical Textiles & Ward Linen Partners',
    overview:
      'Breathable cellular waffle-weave hospital blankets crafted from 100% ring-spun cotton or commercial-grade 80/20 cotton-polyester blends to withstand repeated high-temperature laundering without shrinking or unraveling. Engineered with snag-free tightly woven borders, low-lint clinical construction, model-dependent side snap fasteners (allowing shoulder cape or wheelchair securing), and color-coded finishes including navy blue, cream/white, and sage/olive green.',
    howItWorks:
      'Hundreds of recessed honeycomb waffle pockets trap a gentle insulating cushion of warmed body air while promoting steady breathability so recovering patients stay warm without overheating. Reinforced borders resist snagging on bed rails and IV tubing, while snap-equipped versions button securely around shoulders, armrests, or adjacent blankets during high-turnover laundering workflows.',
    howSteps: [
      {
        num: '01',
        title: 'Color-Coded Department Assignment',
        desc: 'Assign navy blue, cream/white, or sage/olive green cellular blankets cleanly to ICU, maternity, pediatric, or general wards for simple infection-control linen sorting.',
      },
      {
        num: '02',
        title: 'Breathable Draping & Optional Snap Securing',
        desc: 'Spread the cellular waffle blanket across hospital beds without snagging IV lines or bed rails, or fasten the side snap buttons on cream/olive models as a shoulder cape or wheelchair wrap.',
      },
      {
        num: '03',
        title: 'High-Temperature Commercial Laundering',
        desc: 'Cycle repeatedly through commercial hospital washers and industrial sanitization temperatures with low-lint stability and minimal shrinkage or unraveling.',
      },
    ],
    whatItIsUsedFor: [
      'Inpatient, ICU & Recovery Bed Warming: Regulating patient warmth gently through breathable honeycomb air pockets without moisture buildup or overheating.',
      'Wheelchair & Shoulder Cape Fastening: Using side snap buttons on cream and olive models to wear as a cape, lock onto armrests, or join multiple blankets.',
      'Maternity, Pediatric & Ward Color Coding: Separating ward linens effortlessly across departments with navy blue, cream/white, and sage/olive green colorways.',
      'High-Temp Industrial Hospital Laundry: Surviving repeated heavy institutional wash and thermal sanitization cycles in clean low-lint ring-spun cotton or 80/20 poly-cotton.',
    ],
    highlights: [
      {
        title: 'Breathable Cellular Waffle Weave',
        description:
          'The recessed honeycomb/waffle knit traps warm body air inside small pockets while allowing airflow, keeping patients warm without overheating.',
      },
      {
        title: 'Commercial-Grade Cotton or Poly-Cotton Fabric',
        description:
          'Typically made from 100% ring-spun cotton or an 80/20 cotton-polyester blend engineered to withstand repeated high-temperature commercial laundering and industrial sanitization without shrinking or unraveling.',
      },
      {
        title: 'Snag-Free & Low-Lint Construction',
        description:
          'Tightly woven borders and snag-resistant loops prevent catching on hospital bed rails, IV lines, or medical monitoring equipment while minimizing airborne lint in clinical areas.',
      },
      {
        title: 'Adaptive Snap Fasteners (Model-Dependent)',
        description:
          "Versions equipped with side snap buttons (as seen on the cream and olive blankets in the product photo) allow the blanket to be fastened around a patient's shoulders like a cape, secured around wheelchair armrests, or joined together for extra coverage.",
      },
      {
        title: 'Color-Coded Ward Management',
        description:
          'Available in distinct colors (such as navy blue, cream/white, and sage/olive green) so facilities can easily separate linens by department (e.g., ICU, maternity, general ward, or pediatrics).',
      },
    ],
    features: [
      {
        title: 'Cellular Honeycomb Waffle Weave',
        description: 'Insulates warm air inside breathable pockets while preventing overheating.',
        icon: 'activity',
      },
      {
        title: '100% Cotton / 80/20 Poly-Cotton',
        description: 'Resists shrinking and unraveling across commercial high-temp hospital washing.',
        icon: 'refresh',
      },
      {
        title: 'Snag-Free & Low-Lint Borders',
        description: 'Protects IV lines, monitors, and bed rails while minimizing airborne clinical lint.',
        icon: 'shield',
      },
      {
        title: 'Side Snap Cape & Wheelchair Fit',
        description: 'Snap buttons on equipped models secure over shoulders, wheelchairs, or twin joins.',
        icon: 'sliders',
      },
      {
        title: 'Department Color Separation',
        description: 'Navy blue, cream/white, and sage/olive green organize ICU, maternity, and pediatric wards.',
        icon: 'check',
      },
    ],
    specifications: [
      { label: 'Weave Structure', value: 'Breathable cellular honeycomb / waffle knit thermal weave' },
      { label: 'Fabric Options', value: 'Commercial-grade 100% ring-spun cotton or 80/20 cotton-polyester blend' },
      { label: 'Finish & Safety', value: 'Snag-free tightly woven borders and low-lint construction for IV lines & bed rails' },
      { label: 'Snap Fasteners', value: 'Model-dependent side snap buttons (cream & olive styles) for cape or wheelchair wrap' },
      { label: 'Colors & Laundering', value: 'Navy blue, cream/white, sage/olive green; high-temperature commercial wash durable' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  'portable-double-bottle-suction-machine': {
    productType: 'Dual-Jar Oil-Free Electric Medical Suction Machine',
    application: 'Surgical Aspiration, Airway Mucus Clearance & Continuous Fluid Collection',
    clinicalUse: 'Operating Theatres, Emergency Bays, Maternity Delivery, ICU & General Wards',
    manufacturer: 'FAB Medical Theatre & Critical Care Partners',
    overview:
      'A double-bottle electric surgical suction aspirator housed in an easy-clean molded ABS plastic shell with top carry handle and rear pull bar. Powered by a quiet, maintenance-free oil-free piston or diaphragm pump without oil mist pollution, it pairs two transparent graduated glass collection jars (1,000 mL markings visible; larger 2,500 mL configurations supported) with front-facing jar brackets, an analog MPa negative-pressure gauge, central rotary Vacuum Regulator knob, built-in stopper overflow valves, and an inline disc bacterial filter.',
    howItWorks:
      'The internal oil-free piston or diaphragm pump creates controlled negative pressure monitored on the analog MPa vacuum gauge and tuned via the rotary Vacuum Regulator knob. Aspirated clinical fluids enter the primary graduated glass jar before cascading smoothly to the second jar while stopper overflow floats and the central white inline bacterial filter block fluids and aerosols from entering the pump.',
    howSteps: [
      {
        num: '01',
        title: 'Jar Seating, Overflow & Filter Check',
        desc: 'Seat both transparent graduated glass jars squarely in the front-facing brackets, verify stopper overflow valves move freely, and confirm the inline circular bacterial filter disc is cleanly connected.',
      },
      {
        num: '02',
        title: 'MPa Vacuum Gauge & Regulator Tuning',
        desc: 'Switch on power for the quiet oil-free pump and turn the central rotary Vacuum Regulator knob while reading the analog MPa negative-pressure gauge to match adult, pediatric, or surgical suction levels.',
      },
      {
        num: '03',
        title: 'Fluid Monitoring & Easy-Clean Care',
        desc: 'Track aspirate volumes continuously through the graduated glass markings (1,000 mL), empty and sanitize jars cleanly, and wipe down the molded ABS housing before moving via the top carry handle or rear pull bar.',
      },
    ],
    whatItIsUsedFor: [
      'Operating Theatre Surgical Aspiration: Clearing blood, irrigation saline, and secretions steadily into dual glass jars during theatre procedures.',
      'Ward Tracheostomy & Airway Clearance: Delivering low-noise, oil-mist-free mucus suctioning safely beside ICU and inpatient beds.',
      'Maternity & Obstetric Fluid Evacuation: Tracking high fluid volumes visibly across dual graduated transparent glass jars protected by overflow shutoff valves.',
      'Emergency & Outpatient Minor Procedures: Transporting dependable vacuum suction quickly between treatment bays via the top handle and rear pull bar.',
    ],
    highlights: [
      {
        title: 'Dual Collection System',
        description:
          'Features two transparent, graduated glass collection jars (1,000 mL markings visible on this unit; larger 2,500 mL versions exist in the same chassis) held securely by front-facing brackets for continuous fluid monitoring.',
      },
      {
        title: 'Adjustable Vacuum Control',
        description:
          'Includes an analog negative-pressure gauge (measured in MPa) paired with a central rotary Vacuum Regulator knob for precise suction adjustment.',
      },
      {
        title: 'Overflow & Contamination Protection',
        description:
          'Built-in overflow valves inside the bottle stoppers and an inline bacterial filter (the white circular disc between the jars) prevent fluids or aerosols from entering and damaging the internal pump.',
      },
      {
        title: 'Oil-Free Pump Design',
        description:
          'Utilizes a maintenance-free, oil-free piston or diaphragm pump engineered for low-noise operation and long service life without oil mist pollution.',
      },
      {
        title: 'Portable & Easy-Clean Housing',
        description:
          'Constructed with a molded ABS plastic shell, a top molded carry handle, and a rear pull bar for moving between hospital wards, operating rooms, or clinics.',
      },
    ],
    features: [
      {
        title: 'Dual Graduated Glass Jars',
        description: 'Two transparent collection jars (1,000 mL markings; 2,500 mL options) in front brackets.',
        icon: 'maximize',
      },
      {
        title: 'MPa Gauge & Rotary Regulator',
        description: 'Analog MPa negative-pressure dial paired with central Vacuum Regulator knob.',
        icon: 'sliders',
      },
      {
        title: 'Overflow Valves & Bacterial Filter',
        description: 'Stopper overflow protection plus inline disc bacterial filter safeguard the pump.',
        icon: 'shield',
      },
      {
        title: 'Quiet Oil-Free Piston/Diaphragm Pump',
        description: 'Maintenance-free, low-noise aspiration with zero oil-mist contamination.',
        icon: 'activity',
      },
      {
        title: 'Molded ABS Carry & Pull Shell',
        description: 'Easy-clean ABS body with top handle and rear pull bar for ward and OR mobility.',
        icon: 'check',
      },
    ],
    specifications: [
      { label: 'Collection System', value: 'Dual transparent graduated glass jars (1,000 mL markings; 2,500 mL chassis options) in front brackets' },
      { label: 'Vacuum Control', value: 'Analog MPa negative-pressure gauge + central rotary Vacuum Regulator knob' },
      { label: 'Pump Protection', value: 'Built-in stopper overflow valves and inline disc bacterial filter between jars' },
      { label: 'Pump Mechanism', value: 'Maintenance-free, low-noise oil-free piston or diaphragm pump (no oil mist)' },
      { label: 'Housing & Portability', value: 'Easy-clean molded ABS shell with top molded carry handle and rear pull bar' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  'mindray-bc10-auto-hematology-analyzer': {
    productType: 'Mindray BC-10 3-Part Differential Auto Hematology Analyzer',
    application: '20-Parameter CBC Testing, 3 Histograms & Bi-Directional HL7 LIS Workflow',
    clinicalUse: 'Primary Care Clinics, Pediatric Labs, Outpatient Laboratories & Small Hospitals',
    manufacturer: 'Mindray Bio-Medical Electronics (FAB Verified Supply)',
    overview:
      'A compact Mindray BC-10 3-part automated hematology analyzer engineered to measure 20 clinical CBC parameters and display 3 synchronized histograms (WBC, RBC, PLT) on a crisp 8.4-inch color TFT touchscreen. Processing up to 30 samples per hour from just ≤9 µL whole blood (or ≤20 µL prediluted), it runs economically on three cyanide-free reagents (diluent, lyse, and probe cleanser), stores up to 50,000 results onboard with an integrated thermal printer, and links cleanly via 4 USB ports and an HL7 bi-directional LAN LIS port.',
    howItWorks:
      'The analyzer aspirates ≤9 µL of whole blood (or ≤20 µL prediluted micro-sample) through the front probe and mixes it cleanly with cyanide-free diluent and lyse reagents inside counting chambers. Electrical impedance and colorimetric hemoglobin sensors quantify 20 parameters—including a 3-part WBC differential—and plot live WBC, RBC, and PLT histograms onto the 8.4-inch TFT touchscreen before printing or transmitting results via HL7 LIS.',
    howSteps: [
      {
        num: '01',
        title: 'Three-Reagent Setup & 8.4" TFT Mode Selection',
        desc: 'Connect the three cyanide-free reagents (diluent, lyse, and probe cleanser), confirm QC readiness on the 8.4-inch color TFT touchscreen, and choose Whole Blood (≤9 µL) or Prediluted (≤20 µL) mode.',
      },
      {
        num: '02',
        title: 'Precision Probe Aspiration & Counting',
        desc: 'Present an open EDTA sample tube or prediluted micro-vial beneath the sampling probe to initiate automated 20-parameter analysis at up to 30 samples per hour.',
      },
      {
        num: '03',
        title: 'Synchronized Histograms, Storage & HL7 Export',
        desc: 'Inspect the 3 synchronized WBC/RBC/PLT histograms alongside numeric counts on one screen, archive automatically in the 50,000-result memory, print thermally, or push via USB/LAN HL7 LIS.',
      },
    ],
    whatItIsUsedFor: [
      'Primary Care & Clinic Routine CBCs: Running up to 30 complete 20-parameter 3-part differential blood counts every hour smoothly.',
      'Pediatric & Capillary Micro-Sampling: Minimizing draw volume discomfort in infants and elderly patients using ≤9 µL whole blood or ≤20 µL prediluted blood.',
      'Hospital Labs with LIS Connectivity: Syncing records directly to hospital LIS systems over bi-directional HL7 LAN and 4 USB ports alongside 50,000-result internal backup.',
      'Cost-Controlled Reagent Operations: Simplifying inventory and cutting per-test cost using only three cyanide-free reagents (diluent, lyse, probe cleanser).',
    ],
    highlights: [
      {
        title: 'Comprehensive CBC Testing',
        description:
          'Measures 20 clinical parameters (including a 3-part WBC differential) and displays 3 synchronized histograms for WBC, RBC, and PLT on a single screen.',
      },
      {
        title: 'Steady Throughput',
        description:
          'Processes up to 30 samples per hour, making it ideal for daily routine complete blood counts in primary care clinics.',
      },
      {
        title: 'Minimal Sample Volume',
        description:
          'Requires only ≤9 µL of whole blood (or ≤20 µL in prediluted mode), which is especially helpful for pediatric or capillary draws.',
      },
      {
        title: 'Low Operating Cost',
        description:
          'Operates with just three cyanide-free reagents (diluent, lyse, and probe cleanser), reducing consumable expenses and maintenance.',
      },
      {
        title: 'Intuitive Touchscreen & Large Storage',
        description:
          'Features an 8.4-inch color TFT touchscreen, a built-in thermal printer, and onboard memory for up to 50,000 patient results.',
      },
      {
        title: 'Flexible Connectivity',
        description:
          'Equipped with 4 USB ports and a LAN port supporting HL7 bi-directional LIS integration for seamless lab data management.',
      },
    ],
    features: [
      {
        title: '20 Parameters + 3-Part Diff + Histograms',
        description: 'Displays 20 CBC metrics with synchronized WBC, RBC, and PLT histograms on one screen.',
        icon: 'activity',
      },
      {
        title: '30 Samples/Hr & ≤9 µL Micro-Volume',
        description: 'Steady clinic throughput using ≤9 µL whole blood or ≤20 µL in prediluted mode.',
        icon: 'zap',
      },
      {
        title: '3 Cyanide-Free Economical Reagents',
        description: 'Diluent, lyse, and probe cleanser minimize consumable cost and routine maintenance.',
        icon: 'shield',
      },
      {
        title: '8.4" TFT Touchscreen & 50,000 Memory',
        description: 'Color TFT interface paired with built-in thermal printer and 50,000-result storage.',
        icon: 'monitor',
      },
      {
        title: '4 × USB & HL7 Bi-Directional LAN LIS',
        description: 'Seamless external device support and automated lab information system integration.',
        icon: 'sliders',
      },
    ],
    specifications: [
      { label: 'Parameters & Histograms', value: '20 parameters (3-part WBC differential) + 3 synchronized histograms (WBC, RBC, PLT)' },
      { label: 'Throughput & Sample Volume', value: 'Up to 30 samples/hour; ≤9 µL whole blood or ≤20 µL prediluted mode' },
      { label: 'Reagent System', value: '3 cyanide-free reagents only: diluent, lyse, and probe cleanser' },
      { label: 'Display & Printout', value: '8.4-inch color TFT touchscreen with built-in thermal printer' },
      { label: 'Data Storage & Interfaces', value: 'Onboard memory for 50,000 results; 4 USB ports + LAN port (HL7 bi-directional LIS)' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  'abs-medical-emergency-crash-cart-trolley': {
    productType: '5-Drawer Reinforced ABS Emergency Resuscitation Crash Cart',
    application: 'Code Blue Cardiac Resuscitation, Locked Emergency Medications & Airway Staging',
    clinicalUse: 'Emergency Rooms, ICU, Operating Theatres, Recovery Bays & General Wards',
    manufacturer: 'FAB Medical Critical Care & Emergency Partners',
    overview:
      'A high-impact, easy-to-sanitize ABS emergency crash cart trolley reinforced with sturdy corner columns and four heavy-duty silent swivel casters with front foot brakes. Built for rapid clinical organization with 5 smooth-gliding central-locking drawers (two small upper, two medium middle, and one deep bottom drawer with adjustable dividers and exterior labels), a recessed blue ABS top tray with three-sided stainless steel guardrails, a retractable stainless steel left work shelf, height-adjustable IV pole, sharps container basket, and color-coded side waste bins.',
    howItWorks:
      'When an emergency occurs, clinicians release the front caster brakes and roll the reinforced ABS cart directly to the bedside with defibrillators or patient monitors secured inside the recessed guardrail top tray. Unlocking the keyed central lock gives instant access to labeled, subdivided emergency medications and airway kits while the left pull-out stainless shelf expands sterile prep workspace alongside integrated IV infusion and sharps/waste disposal.',
    howSteps: [
      {
        num: '01',
        title: 'Divider Organization & Keyed Central Lock',
        desc: 'Arrange emergency drugs, syringes, intubation blades, and resuscitation kits inside the 5 divided drawers, insert exterior drawer labels, and engage the keyed central lock until deployment.',
      },
      {
        num: '02',
        title: 'Rapid Transit & Front Brake Locking',
        desc: 'Roll swiftly across corridors with monitors and defibrillators held safely inside the raised blue ABS top guardrail tray, then press the front caster foot brakes beside the patient.',
      },
      {
        num: '03',
        title: 'Slide-Out Workspace & Clinical Waste Sorting',
        desc: 'Unlock all drawers, pull out the left stainless-steel work shelf for emergency drug preparation, adjust the telescopic IV pole, and dispose needles and waste safely into the sharps basket and color-coded bins.',
      },
    ],
    whatItIsUsedFor: [
      'Cardiac Arrest & Code Blue Response: Carrying defibrillators, CPR boards, airway tubes, and resuscitation medications to inpatient emergencies in seconds.',
      'ICU & High-Dependency Airway Care: Organizing vascular access, suction consumables, and ACLS medications across 5 clearly labeled divider drawers.',
      'Operating Theatre Anesthesia Staging: Expanding preparation space cleanly using the retractable stainless-steel left side shelf and telescopic IV pole.',
      'Emergency Triage & Ward Medications: Sorting biohazard sharps (yellow/red holders) and general clinical refuse right at the point of emergency care.',
    ],
    highlights: [
      {
        title: 'Tiered Storage & Central Locking',
        description:
          'Features 5 smooth-gliding drawers (two small upper drawers, two medium middle drawers, and one deep bottom drawer) equipped with internal adjustable dividers, exterior label slots, and a keyed central lock to secure emergency medications.',
      },
      {
        title: 'Slide-Out Side Work Shelf',
        description:
          'Includes a retractable stainless-steel side tray (visible on the left) that pulls out to expand workspace during urgent procedures.',
      },
      {
        title: 'Recessed Top Tray with Guardrails',
        description:
          'Built with a raised-edge blue ABS countertop and three-sided stainless-steel guardrails to keep monitors, defibrillators, or drug trays from sliding off during transport.',
      },
      {
        title: 'Integrated Clinical Accessories',
        description:
          'Comes outfitted with a height-adjustable telescopic IV pole, a side utility basket holding sharps/needle disposal containers (yellow/red), and color-coded waste bins for clinical waste sorting.',
      },
      {
        title: 'Durable & Maneuverable Frame',
        description:
          'Constructed from high-impact, easy-to-sanitize ABS plastic reinforced with corner columns, rolling on four heavy-duty silent swivel casters with front foot brakes.',
      },
    ],
    features: [
      {
        title: '5-Drawer Divider & Keyed Central Lock',
        description: '2 small upper, 2 medium middle, and 1 deep bottom drawer with labels and central key lock.',
        icon: 'shield',
      },
      {
        title: 'Slide-Out Stainless Side Work Shelf',
        description: 'Retractable left-side stainless-steel tray expands urgent procedure workspace instantly.',
        icon: 'maximize',
      },
      {
        title: 'Recessed Top & 3-Sided Guardrails',
        description: 'Raised blue ABS deck with stainless rails secures monitors and defibrillators in transit.',
        icon: 'sliders',
      },
      {
        title: 'IV Pole, Sharps Basket & Waste Bins',
        description: 'Telescopic IV pole paired with needle sharps containers and color-coded waste bins.',
        icon: 'activity',
      },
      {
        title: 'ABS Corner-Reinforced Swivel Frame',
        description: 'High-impact easy-clean ABS body on 4 heavy-duty silent casters with front foot brakes.',
        icon: 'check',
      },
    ],
    specifications: [
      { label: 'Drawer Configuration', value: '5 smooth-gliding drawers (2 small upper, 2 medium middle, 1 deep bottom) + dividers & labels' },
      { label: 'Security & Work Surface', value: 'Keyed central drawer lock; recessed blue ABS top with 3-sided stainless guardrails; slide-out left shelf' },
      { label: 'Integrated Accessories', value: 'Telescopic height-adjustable IV pole, side sharps basket (yellow/red containers), color-coded waste bins' },
      { label: 'Body & Mobility', value: 'High-impact easy-clean ABS plastic with corner columns; 4 silent swivel casters with front foot brakes' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  '80-1-electric-benchtop-centrifuge': {
    productType: '6-Tube Fixed-Angle 80-1 Electric Benchtop Centrifuge',
    application: 'Routine Blood Serum/Plasma Separation, Urine Sedimentation & PRP Prep',
    clinicalUse: 'Hospital Labs, Primary Care Clinics, Aesthetics/PRP & Academic Laboratories',
    manufacturer: 'FAB Medical Laboratory Equipment Partners',
    overview:
      'A classic 80-1 electric benchtop laboratory centrifuge housed in a compact painted steel/iron chassis with a hinged blue top dust cover and anti-vibration rubber suction feet. Accommodates 6 × 20 mL tubes inside a 45-degree fixed-angle rotor driven smoothly up to 3,000–4,000 RPM (~1,790 × g RCF) via an illuminated green rocker power switch, right-hand stepless rotary speed dial, and front mechanical timer (0–30 minutes; 0–60 minute variants also common).',
    howItWorks:
      'A balanced 45-degree 6 × 20 mL fixed-angle rotor spins smoothly inside the heavy painted steel/iron chamber anchored by countertop rubber suction feet. Clinicians toggle the illuminated green rocker switch, set spin time on the mechanical timer dial for auto-shutoff, and ramp RPM cleanly with the stepless right-hand dial up to 3,000–4,000 RPM (~1,790 × g RCF) to pellet cells and sediments cleanly.',
    howSteps: [
      {
        num: '01',
        title: 'Balanced 6 × 20 mL 45° Rotor Loading',
        desc: 'Ensure the rubber suction feet grip a flat countertop cleanly, load matched pairs of 20 mL tubes evenly opposite each other in the 6-tube 45-degree fixed-angle rotor, and lower the hinged top dust cover.',
      },
      {
        num: '02',
        title: 'Timer Setting & Stepless Speed Dialing',
        desc: 'Press the illuminated green rocker power switch, turn the left mechanical timer dial (0–30 minutes) to the required duration, and gradually turn the right rotary speed dial up to 3,000–4,000 RPM (~1,790 × g).',
      },
      {
        num: '03',
        title: 'Automatic Shutoff & Clean Harvesting',
        desc: 'Let the built-in mechanical timer stop power automatically and allow the rotor to spin down gently before raising the hinged cover to aspirate serum, plasma, or PRP.',
      },
    ],
    whatItIsUsedFor: [
      'Blood Serum & Plasma Separation: Pelleting red cells cleanly from 6 × 20 mL blood tubes for chemistry, serology, and diagnostics.',
      'Urine Sedimentation & Microscopy: Concentrating urinary casts, crystals, and cells at controlled low-to-medium speeds.',
      'PRP (Platelet-Rich Plasma) Prep: Separating autologous platelet-rich plasma smoothly in outpatient clinics and minor regenerative workflows.',
      'Routine Clinic & Teaching Lab Duty: Running simple, low-maintenance analog spins daily on quiet vibration-damped countertops.',
    ],
    highlights: [
      {
        title: '6-Tube Fixed-Angle Rotor',
        description:
          'Holds 6 × 20 mL centrifuge tubes in a 45-degree fixed-angle rotor, making it ideal for routine blood serum/plasma separation, urine sedimentation, and PRP preparation.',
      },
      {
        title: 'Stepless Speed Regulation',
        description:
          'Adjusts smoothly up to 3,000–4,000 RPM (generating up to ~1,790 × g relative centrifugal force) via the right-hand rotary speed dial.',
      },
      {
        title: 'Built-In Mechanical Timer',
        description:
          'Features a front timer dial (0–30 minutes on this specific panel, with 0–60 minute versions also common) for automatic shutoff once a spin cycle finishes.',
      },
      {
        title: 'Compact & Stable Metal Housing',
        description:
          'Built with a durable painted steel/iron chassis, hinged top dust cover, and rubber suction feet to minimize vibration and noise on lab countertops.',
      },
      {
        title: 'Simple Analog Controls',
        description:
          'Uses an illuminated green rocker power switch alongside two large mechanical dials for straightforward, low-maintenance daily operation.',
      },
    ],
    features: [
      {
        title: '6 × 20 mL 45° Fixed-Angle Rotor',
        description: 'Sized cleanly for routine serum/plasma tubes, urine sedimentation, and PRP.',
        icon: 'activity',
      },
      {
        title: 'Stepless 3,000–4,000 RPM (~1,790 × g)',
        description: 'Right-hand rotary dial delivers smooth stepless speed control up to ~1,790 × g.',
        icon: 'sliders',
      },
      {
        title: '0–30 Min Auto-Shutoff Timer',
        description: 'Front mechanical timer dial (0–30 min / 0–60 min versions) ends runs automatically.',
        icon: 'clock',
      },
      {
        title: 'Painted Steel/Iron + Suction Feet',
        description: 'Heavy metal housing, hinged dust lid, and suction feet keep noise and vibration low.',
        icon: 'shield',
      },
      {
        title: 'Illuminated Rocker & Dual Dials',
        description: 'Green illuminated power rocker and twin analog dials for low-maintenance daily use.',
        icon: 'check',
      },
    ],
    specifications: [
      { label: 'Model & Rotor', value: '80-1 Electric Benchtop Centrifuge; 6 × 20 mL tubes in 45-degree fixed-angle rotor' },
      { label: 'Speed & RCF', value: 'Stepless rotary speed regulation up to 3,000–4,000 RPM (~1,790 × g RCF)' },
      { label: 'Timer Range', value: 'Built-in front mechanical timer (0–30 minutes on this panel; 0–60 min versions available)' },
      { label: 'Housing & Stability', value: 'Painted steel/iron chassis, hinged top dust cover, and vibration-damping rubber suction feet' },
      { label: 'Controls & Uses', value: 'Illuminated green power switch + dual mechanical dials; serum/plasma, urine, PRP' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },

  'modern-neonatal-care-station': {
    productType: 'Dual Infant Radiant Warmer & Enclosed Neonatal Incubator Care Station',
    application: 'Open Delivery-Room Resuscitation & Closed NICU Intensive Thermal Care',
    clinicalUse: 'Maternity Delivery Suites, NICU, Special Care Baby Units (SCBU) & Pediatrics',
    manufacturer: 'FAB Medical Maternal & Neonatal Partners',
    overview:
      'An integrated open-to-closed neonatal thermal care workstation combining an Infant Radiant Warmer (15 kg capacity waterproof mattress, four fold-down acrylic guardrails, manual Trendelenburg tilt crank, overhead exam light, APGAR timer, stainless-steel IV pole, swivel monitor tray, and under-bed X-ray cassette tray) with an enclosed Neonatal Incubator (clear acrylic canopy, two elbow-operated front hand ports, and tubing grommets). Both units incorporate microprocessor servo LED controllers supporting Air, Manual, and Baby (skin-sensor) modes, comprehensive audible/visual alarms, lower storage shelves, and four lockable casters.',
    howItWorks:
      'Microprocessor LED servo controllers on both units continuously read skin-probe and chamber sensors across Air, Manual, and Baby modes to regulate radiant heater output on the open warmer bed and warm convected air inside the enclosed acrylic incubator canopy—triggering immediate audible and visual alarms for over-temperature, sensor faults, airflow changes, or power failure while elbow hand ports and tilt/X-ray trays allow intervention without thermal loss.',
    howSteps: [
      {
        num: '01',
        title: 'Pre-Warming, APGAR & Open Resuscitation',
        desc: 'Pre-warm the 15 kg waterproof radiant warmer mattress, engage overhead examination lighting and the built-in APGAR timer at birth, drop the fold-down acrylic guardrails for unobstructed team access, and tilt smoothly via the Trendelenburg hand crank.',
      },
      {
        num: '02',
        title: 'Servo Temperature Regulation & Procedures',
        desc: 'Select Baby (skin-sensor), Air, or Manual mode on the digital LED controller, stage monitors and infusions on the swivel side tray and stainless IV pole, and slide imaging cassettes under the bed X-ray tray without disturbing the newborn.',
      },
      {
        num: '03',
        title: 'Closed Incubator Thermal Continuity',
        desc: 'Transfer stabilized or preterm neonates into the enclosed acrylic incubator hood, accessing the infant cleanly through the two elbow-operated front hand ports and tubing grommets while audible/visual safety alarms guard temperature, sensors, airflow, and power.',
      },
    ],
    whatItIsUsedFor: [
      'Delivery Room Newborn Resuscitation: Providing immediate open radiant heat, overhead exam lighting, APGAR timing, and 15 kg tilt-bed access right at birth.',
      'NICU Intensive Thermal Isolation: Maintaining steady warmth and humidity inside the clear acrylic incubator canopy using Air or Baby skin-servo control.',
      'Bedside Phototherapy, IV & X-Ray Care: Supporting lines via the stainless IV pole, swivel monitor tray, tubing grommets, and under-bed X-ray cassette tray without moving the baby.',
      'Maternity-to-NICU Seamless Transfers: Rolling stably across wards on powder-coated steel carts with spacious storage shelves and four lockable swivel casters.',
    ],
    highlights: [
      {
        title: 'Complete Open-to-Closed Neonatal Workflow',
        description:
          'Combines an overhead Infant Radiant Warmer for immediate delivery-room resuscitation with an enclosed Neonatal Incubator for sustained intensive thermal care.',
      },
      {
        title: 'Microprocessor Servo Temperature Control',
        description:
          'Both units feature intuitive digital LED controllers offering Air, Manual, and Baby (skin-sensor) modes to maintain precise, stable warmth.',
      },
      {
        title: 'Comprehensive Safety Alarm System',
        description:
          'Built-in audible and visual alerts immediately notify staff of over-temperature conditions, sensor disconnections, airflow deviations, or power failures.',
      },
      {
        title: 'Unobstructed Resuscitation & Tilt Bed',
        description:
          'The warmer features a 15 kg capacity waterproof mattress, four fold-down acrylic guardrails, and a manual hand-crank wheel for effortless Trendelenburg/anti-Trendelenburg bed tilting.',
      },
      {
        title: 'Heat-Retaining Incubator Hood & Access Ports',
        description:
          'The incubator uses a clear acrylic canopy with two elbow-operated front hand ports and tubing grommets so clinicians can handle the infant without losing internal heat or humidity.',
      },
      {
        title: 'Built-In APGAR Timer & Examination Light',
        description:
          'Integrated overhead examination lighting and a dedicated APGAR timer on the warmer streamline critical newborn assessments right after birth.',
      },
      {
        title: 'Clinical Mounting & Diagnostic Convenience',
        description:
          'Equipped with a stainless-steel IV pole, a swivel side monitor tray, and an under-bed X-ray cassette tray to perform procedures and imaging without moving the baby.',
      },
      {
        title: 'Heavy-Duty Mobile Ward Design',
        description:
          'Both units sit on powder-coated steel carts with spacious lower storage shelves and four lockable swivel casters for smooth, stable movement across maternity and NICU wards.',
      },
    ],
    features: [
      {
        title: 'Open Warmer + Closed Incubator',
        description: 'Complete neonatal workflow spanning delivery-room resuscitation to intensive NICU care.',
        icon: 'activity',
      },
      {
        title: 'Microprocessor Air / Manual / Baby Servo',
        description: 'Dual digital LED controllers with audible/visual temp, sensor, airflow, and power alarms.',
        icon: 'sliders',
      },
      {
        title: '15 kg Tilt Bed, Exam Light & APGAR Timer',
        description: 'Waterproof bed with 4 fold-down rails, Trendelenburg hand crank, exam light, and APGAR timer.',
        icon: 'clock',
      },
      {
        title: 'Acrylic Canopy & Elbow Hand Ports',
        description: 'Dual elbow-operated front ports and tubing grommets preserve internal heat and humidity.',
        icon: 'shield',
      },
      {
        title: 'IV Pole, Monitor & X-Ray Cassette Trays',
        description: 'Stainless IV stand, swivel monitor tray, under-bed X-ray tray, and lockable mobile carts.',
        icon: 'maximize',
      },
    ],
    specifications: [
      { label: 'Integrated System', value: 'Open Infant Radiant Warmer + Enclosed Neonatal Incubator dual station' },
      { label: 'Temperature Control', value: 'Microprocessor digital LED servo controllers (Air, Manual, and Baby skin-sensor modes)' },
      { label: 'Safety Alarms', value: 'Audible/visual alerts for over-temperature, sensor disconnect, airflow deviation, and power failure' },
      { label: 'Warmer Bed & Imaging', value: '15 kg waterproof mattress, 4 fold-down guardrails, Trendelenburg crank, APGAR timer, exam light, X-ray tray' },
      { label: 'Incubator Canopy', value: 'Clear acrylic hood with 2 elbow-operated front hand ports and tubing grommets' },
      { label: 'Mobility & Mounting', value: 'Powder-coated steel carts, lower storage shelves, 4 lockable casters, stainless IV pole & monitor tray' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },
  'stainless-steel-medical-examination-couch': {
    productType: 'Clinical OPD & Consultation Room Examination Table',
    application: 'Patient Physical Examinations, Consultations & Minor Outpatient Procedures',
    clinicalUse: 'Outpatient Departments (OPD), General Clinics, Maternity Checkups & Triage Bays',
    manufacturer: 'FAB Medical Clinical Furniture Partners',
    overview: 'Heavy-duty Stainless Steel Medical Examination Couch built from Grade 201 or 304 square tubing with welded H-frame crossbars (150–200 kg load rating), a multi-angle manual ratchet backrest (0° to 60°–70°), waterproof PU/PVC high-density foam padding, and non-slip rubber feet.',
    howItWorks: 'The examination couch combines a rigid knock-down H-frame stainless steel chassis with a hinged two-piece padded deck supported beneath the head section by a multi-notch mechanical ratchet bar for rapid, power-free posture positioning.',
    howSteps: [
      {
        num: '01',
        title: 'Knock-Down Assembly & Non-Slip Footing',
        desc: 'Assemble the welded square stainless steel side frames and H-frame crossbars on-site, ensuring the four heavy-duty black rubber end caps rest evenly on the clinic floor to prevent slipping and floor damage.',
      },
      {
        num: '02',
        title: 'Multi-Angle Ratchet Backrest Adjustment',
        desc: 'Lift the head cushion section smoothly from flat (0°) up to 60°–70° so the manual mechanical ratchet support bar locks into the desired examination or consultation angle.',
      },
      {
        num: '03',
        title: 'Disinfectant Wipe-Down & 150–200 kg Stability',
        desc: 'Position patients safely up to 150–200 kg across the two-piece high-density foam mattress, and wipe the waterproof black PU/PVC synthetic leather clean with clinical disinfectants between appointments.',
      },
    ],
    whatItIsUsedFor: [
      'Outpatient Consultations & Diagnostics: Provides a stable, hygienic examination platform for general practitioners, OPD rooms, and specialist clinics.',
      'Vital Signs & Physical Exams: Supports flat (0°) or elevated (up to 60°–70°) patient positioning for abdominal, respiratory, ECG, and blood pressure checks.',
      'Clinic & Minor Procedures: Accommodates wound dressing changes, suturing, injections, and routine point-of-care patient assessments.',
      'Maternity & General Ward Checkups: Offers corrosion-resistant, wipe-clean clinical seating and examination support across triage, antenatal, and ward treatment bays.',
    ],
    highlights: [
      {
        title: 'Rust-Resistant Stainless Steel Frame',
        description: 'Built from heavy-duty square stainless steel tubing (typically Grade 201 or 304) with welded H-frame crossbars for long-term corrosion resistance and high load stability (rated up to 150–200 kg).',
      },
      {
        title: 'Multi-Angle Ratchet Backrest',
        description: 'Features a manual mechanical ratchet support bar beneath the head section that adjusts smoothly from flat (0°) up to 60°–70° to accommodate different consultation and examination postures.',
      },
      {
        title: 'Waterproof & Easy-Clean Padded Mattress',
        description: 'Topped with a two-piece high-density foam cushion upholstered in black waterproof PU/PVC synthetic leather that resists tears and wipes clean easily with clinical disinfectants.',
      },
      {
        title: 'Non-Slip Protective Rubber Feet',
        description: 'Equipped with heavy-duty black rubber end caps on all four legs to prevent floor scratching and keep the table firmly planted during patient transfers.',
      },
      {
        title: 'Standard Clinical Dimensions & Knock-Down Design',
        description: 'Typically measures around 180–190 cm (L) × 60–65 cm (W) × 65–75 cm (H) and disassembles easily for compact shipping and quick clinic setup.',
      },
    ],
    features: [
      {
        title: 'Rust-Resistant H-Frame Steel (150–200 kg)',
        description: 'Grade 201 or 304 square stainless steel tubing with welded H-frame crossbars.',
        icon: 'shield',
      },
      {
        title: 'Multi-Angle Ratchet Backrest (0°–70°)',
        description: 'Manual mechanical ratchet bar adjusts smoothly from flat up to 60°–70°.',
        icon: 'sliders',
      },
      {
        title: 'Waterproof PU/PVC Foam Cushion',
        description: 'Two-piece high-density foam mattress wipes clean fast with clinical disinfectants.',
        icon: 'activity',
      },
      {
        title: 'Non-Slip Feet & Knock-Down Frame',
        description: 'Heavy-duty rubber end caps protect floors; 180–190 × 60–65 × 65–75 cm knock-down frame.',
        icon: 'maximize',
      },
    ],
    specifications: [
      { label: 'Frame Construction', value: 'Heavy-duty square stainless steel tubing (Grade 201 or 304) with welded H-frame crossbars' },
      { label: 'Load Stability Rating', value: '150–200 kg' },
      { label: 'Backrest Adjustment', value: 'Manual mechanical ratchet support bar, flat (0°) up to 60°–70°' },
      { label: 'Mattress & Upholstery', value: 'Two-piece high-density foam cushion with waterproof black PU/PVC synthetic leather' },
      { label: 'Base Feet', value: 'Heavy-duty non-slip black rubber end caps on all four legs' },
      { label: 'Dimensions & Assembly', value: '180–190 cm (L) × 60–65 cm (W) × 65–75 cm (H); knock-down design for compact shipping' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },
  'rollator-walker': {
    productType: '4-Wheel Folding Aluminum Rollator Walker with Seat & Brakes',
    application: 'Assisted Walking Mobility, Rest Seating & Rehabilitation Support',
    clinicalUse: 'Physiotherapy, Post-Op Ward Ambulation, Geriatric Care & Home Mobility',
    manufacturer: 'FAB Medical Rehabilitation & Mobility Partners',
    overview: 'A lightweight anodized red aluminum 4-wheel rollator walker engineered with a hinged X-brace folding frame, star-knob height-adjustable handles, dual-function loop handbrakes (squeeze to slow, push down to park-lock rear wheels), a thick water-resistant black vinyl padded flip-up seat with curved foam backrest bar, and a removable under-seat coated steel wire storage basket.',
    howItWorks: 'Swivel front solid castors steer smoothly around indoor corridors and outdoor walkways while cable-actuated loop handbrakes engage rear wheel brake shoes—squeezing upward modulates walking speed, and pushing downward locks both rear wheels securely before the user sits onto the padded vinyl seat and curved backrest.',
    howSteps: [
      {
        num: '01',
        title: 'Unfold Frame & Customize Handle Height',
        desc: 'Open the anodized red aluminum X-brace frame until it locks flat, hang the coated steel wire basket under the flip-up seat frame, and loosen/tighten the star-shaped locking knobs to match ergonomic wrist height.',
      },
      {
        num: '02',
        title: 'Guided Walking & Squeeze Braking',
        desc: 'Walk upright behind the ergonomic grips as the front swivel castors steer smoothly and fixed rear castors track straight, pulling the dual-function loop levers upward whenever you need controlled deceleration.',
      },
      {
        num: '03',
        title: 'Park-Lock Rear Wheels & Rest Seated',
        desc: 'Before sitting, push both loop handbrakes firmly downward until they click to lock the rear wheels in place, then rest safely on the water-resistant black vinyl cushion against the curved foam-padded backrest.',
      },
    ],
    whatItIsUsedFor: [
      'Hospital Ward & Rehab Ambulation: Supports supervised post-operative walking recovery, balance training, and physiotherapy gait practice.',
      'Built-In Rest Stops Anywhere: Lets elderly or fatigued users lock the rear brakes downward and sit comfortably on the padded vinyl seat and curved backrest.',
      'Personal & Clinic Transport: Carries groceries, oxygen accessories, medical charts, or personal bags in the removable coated wire basket under the flip-up seat.',
      'Travel & Compact Home Storage: Collapses flat via the hinged X-brace frame for effortless placement into car trunks, hospital closets, or bedside corners.',
    ],
    highlights: [
      {
        title: 'Dual-Function Loop Handbrakes',
        description: 'Equipped with ergonomic handles and dual-action loop brake levers—pull upward to slow down while walking, or push downward to lock the rear wheels securely in place before sitting.',
      },
      {
        title: 'Padded Seat & Curved Backrest',
        description: 'Features a thick, water-resistant black vinyl seat cushion paired with a curved foam-padded backrest bar so the user can stop and rest comfortably at any time.',
      },
      {
        title: 'Under-Seat Wire Storage Basket',
        description: 'Includes a removable coated steel wire basket tucked beneath the flip-up seat for carrying groceries, personal bags, or medical essentials.',
      },
      {
        title: 'Height-Adjustable Handles',
        description: 'Allows easy handle height customization via star-shaped locking knobs on the frame to fit different user heights and maintain proper posture.',
      },
      {
        title: 'Lightweight Folding Aluminum Frame',
        description: 'Built from anodized red aluminum tubing with a hinged X-brace folding mechanism that collapses flat for car trunks or closet storage, rolling on four smooth-gliding solid castor wheels (swivel front wheels, fixed rear wheels).',
      },
    ],
    features: [
      {
        title: 'Dual-Action Loop Handbrakes',
        description: 'Pull upward to slow while walking; push downward to park-lock rear wheels before sitting.',
        icon: 'shield',
      },
      {
        title: 'Padded Vinyl Seat & Curved Backrest',
        description: 'Thick water-resistant black vinyl flip-up cushion with curved foam backrest bar.',
        icon: 'activity',
      },
      {
        title: 'Removable Under-Seat Wire Basket',
        description: 'Coated steel wire basket neatly carries bags, groceries, and clinical essentials.',
        icon: 'package',
      },
      {
        title: 'Star-Knob Fit & X-Brace Fold',
        description: 'Tool-free star locking knobs adjust handle height; red aluminum X-frame folds flat.',
        icon: 'sliders',
      },
    ],
    specifications: [
      { label: 'Brake System', value: 'Dual-function loop handbrakes (pull up to slow; push down to lock rear wheels)' },
      { label: 'Seat & Backrest', value: 'Thick water-resistant black vinyl flip-up padded seat with curved foam-padded backrest bar' },
      { label: 'Storage Basket', value: 'Removable coated steel wire basket under the flip-up seat' },
      { label: 'Handle Adjustment', value: 'Ergonomic handles height-adjustable via star-shaped frame locking knobs' },
      { label: 'Frame & Wheels', value: 'Anodized red aluminum X-brace folding frame; 4 solid castor wheels (swivel front, fixed rear)' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },
  'ez-cleanser': {
    productType: 'IVD Enzymatic Hematology Analyzer Cleaning Reagent (Mindray 3-Part Series)',
    application: 'Enzymatic Counting Bath, Tubing & Aperture Preventive Cleaning',
    clinicalUse: 'Hematology Laboratories, Hospital Diagnostic Labs & Primary Care Clinics',
    manufacturer: 'FAB Medical IVD Reagent Partners',
    overview: 'E-Z Cleanser is a ready-to-use enzymatic IVD liquid reagent formulated with proteolytic enzymes and surfactants to break down protein buildup, fibrin, and residual hemoglobin inside counting baths and fluidic tubing of Mindray 3-part differential hematology analyzers (BC-10, BC-20, BC-30/BC-30s, BC-2800, BC-3000/BC-3000Plus, BC-3200, and BC-3600 series). Supplied pre-mixed in sealed 50 mL or 100 mL HDPE bottles, it offers a 2-year unopened shelf life at room temperature (2°C–30°C) and up to 60 days of open-bottle stability.',
    howItWorks: 'Proteolytic enzymes digest denatured blood proteins and fibrin deposits while surfactants lift lipid and hemoglobin residues off internal fluidic lines, sampling probes, and ruby apertures—clearing flow paths without corroding analyzer seals or sensors.',
    howSteps: [
      {
        num: '01',
        title: 'Inspect Stability & Initiate Maintenance Cycle',
        desc: 'Verify room-temperature storage (2°C–30°C; valid 24 months unopened or up to 60 days once opened) and place the compatible Mindray analyzer (such as BC-10 through BC-3600) into scheduled maintenance or shutdown soak mode.',
      },
      {
        num: '02',
        title: 'Direct Aspiration or Bath Soaking',
        desc: 'Present the ready-to-use 50 mL or 100 mL HDPE bottle for direct sample-probe aspiration or dispense into counting baths so proteolytic enzymes and surfactants break down protein buildup, fibrin, and hemoglobin.',
      },
      {
        num: '03',
        title: 'Flush Clear & Verify Background Counts',
        desc: 'Allow the analyzer rinse cycle to flush digested residues through the tubing and verify a clean blank background check with crisp histograms before resuming CBC testing.',
      },
    ],
    whatItIsUsedFor: [
      'Periodic Analyzer Maintenance: Supports scheduled preventive cleaning on Mindray BC-10, BC-20, BC-30/BC-30s, BC-2800, BC-3000/BC-3000Plus, BC-3200, and BC-3600 hematology systems.',
      'Counting Bath & Aperture Protection: Dissolves stubborn protein films, fibrin strands, and residual hemoglobin inside counting chambers and fluid lines.',
      'Carryover & Drift Prevention: Eliminates micro-clogs and between-sample blood carryover to safeguard clean WBC, RBC, and PLT histograms and cell count repeatability.',
      'Routine Clinical Lab Shutdowns: Provides fast, pre-mixed end-of-day soaking or aspiration with zero dilution prep from sealed 50 mL or 100 mL HDPE bottles.',
    ],
    highlights: [
      {
        title: 'Enzymatic Protein & Residue Removal',
        description: 'Formulated with proteolytic enzymes and surfactants to break down and dissolve stubborn protein buildup, fibrin, and residual hemoglobin inside counting baths and tubing.',
      },
      {
        title: 'Broad Mindray Analyzer Compatibility',
        description: 'Designed for periodic preventive cleaning across Mindray 3-part differential hematology analyzers, including the BC-10, BC-20, BC-30/BC-30s, BC-2800, BC-3000/BC-3000Plus, BC-3200, and BC-3600 series.',
      },
      {
        title: 'Protects Measurement Accuracy',
        description: 'Prevents aperture clogging and background carryover between blood samples, helping preserve clean histograms and reliable cell counts over time.',
      },
      {
        title: 'Ready-to-Use Liquid Formula',
        description: 'Supplied pre-mixed in sealed HDPE bottles (typically 50 mL or 100 mL pack sizes) for direct aspiration or bath soaking during scheduled analyzer shutdown and maintenance cycles.',
      },
      {
        title: '2-Year Unopened Shelf Life',
        description: 'Offers a 24-month validity when stored at room temperature (2°C–30°C), with up to 60 days of open-bottle stability.',
      },
    ],
    features: [
      {
        title: 'Proteolytic Enzymatic Action',
        description: 'Breaks down fibrin, protein buildup, and hemoglobin inside counting baths and tubing.',
        icon: 'zap',
      },
      {
        title: 'Mindray BC-10 to BC-3600 Fit',
        description: 'Compatible across Mindray 3-part analyzers including BC-20, BC-30/30s, BC-2800, and BC-3000/3200/3600.',
        icon: 'check',
      },
      {
        title: 'Aperture & Histogram Protection',
        description: 'Stops clogging and sample carryover to preserve clean histograms and accurate cell counts.',
        icon: 'shield',
      },
      {
        title: '24-Month Room-Temp Stability',
        description: 'Ready-to-use 50 mL / 100 mL HDPE bottles; 24 months unopened at 2°C–30°C (60 days open).',
        icon: 'clock',
      },
    ],
    specifications: [
      { label: 'Active Formulation', value: 'Ready-to-use liquid with proteolytic enzymes and surfactants (IVD)' },
      { label: 'Compatible Analyzers', value: 'Mindray BC-10, BC-20, BC-30/BC-30s, BC-2800, BC-3000/BC-3000Plus, BC-3200, BC-3600' },
      { label: 'Packaging Format', value: 'Sealed HDPE bottles (50 mL or 100 mL pack sizes)' },
      { label: 'Storage Conditions', value: 'Room temperature (2°C–30°C)' },
      { label: 'Shelf Life & Stability', value: '24 months unopened validity; up to 60 days open-bottle stability' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },
  'oxygen-regulator-and-humidifier-kit': {
    productType: 'Dual-Gauge Chrome-Plated Brass Oxygen Regulator & Bubble Humidifier Kit',
    application: 'High-Pressure Medical Oxygen Cylinder Regulation & Humidified Gas Delivery',
    clinicalUse: 'Emergency & ICU, Hospital Wards, Ambulances & Home Oxygen Therapy',
    manufacturer: 'FAB Medical Critical Care & Respiratory Partners',
    overview: 'A clinical Oxygen Regulator and Humidifier Kit machined from corrosion-resistant chrome-plated brass with dual analog pressure gauges (0–2,000 PSI cylinder inlet with red low-supply warning zone and 0–15 kg/cm² delivery pressure gauge), a large white OPEN/CLOSE rotary pressure control wheel, an integrated automatic overpressure safety relief valve, and a transparent polycarbonate bubble humidifier bottle with MIN/MAX markings and an internal white porous diffuser stone.',
    howItWorks: 'High-pressure compressed oxygen enters via the left-hand cylinder inlet nut through a diaphragm-and-spring reducer governed by the rotary control wheel—safeguarded by an automatic overpressure relief valve—before bubbling through distilled water inside the polycarbonate humidifier jar via its porous diffuser stone to deliver moist, breathable oxygen through the green barbed outlet.',
    howSteps: [
      {
        num: '01',
        title: 'Fill Humidifier & Mount Regulator to Cylinder',
        desc: 'Fill the transparent polycarbonate humidifier bottle between the MIN and MAX marks with sterile or distilled water, tighten the heavy-duty left-hand inlet nut onto the oxygen cylinder valve, and thread the humidifier metal inlet onto the regulator outlet.',
      },
      {
        num: '02',
        title: 'Monitor Cylinder Pressure & Tune Output Wheel',
        desc: 'Open the cylinder valve to verify reserve pressure on the 0–2,000 PSI inlet gauge (watching the red low-supply zone), then rotate the ergonomic white OPEN / CLOSE control knob smoothly to set delivery pressure on the 0–15 kg/cm² gauge.',
      },
      {
        num: '03',
        title: 'Deliver Diffused Humidified Oxygen Safely',
        desc: 'Attach nasal cannula or mask tubing to the green barbed humidifier outlet so oxygen micro-bubbles pass through the internal white porous diffuser stone while the automatic overpressure safety valve guards downstream respiratory lines.',
      },
    ],
    whatItIsUsedFor: [
      'High-Pressure Cylinder Regulation: Steps down stored cylinder oxygen safely while displaying reserve volume up to 2,000 PSI and delivery output from 0–15 kg/cm².',
      'Humidified Nasal & Mask Oxygen: Passes gas through an internal porous diffuser stone submerged in distilled or sterile water to prevent mucosal and airway dryness.',
      'Ward, Ambulance & ICU Oxygen Supply: Connects rapidly via a threaded chrome-plated brass inlet nut and green barbed tubing port across emergency carts and bedsides.',
      'Airway Moisture & Safety Protection: Combines clear MIN/MAX water-level monitoring with an automatic overpressure relief valve protecting patients and tubing.',
    ],
    highlights: [
      {
        title: 'Dual Analog Pressure Gauges',
        description: 'Includes a high-pressure inlet gauge (measuring up to 2,000 PSI with a red low-supply warning zone) to monitor remaining cylinder oxygen, paired with a low-pressure delivery gauge (0–15 kg/cm²) to track output pressure.',
      },
      {
        title: 'Ergonomic Pressure Control Wheel',
        description: 'Features a large white rotary adjustment knob with green OPEN / CLOSE directional indicators for smooth, precise pressure tuning.',
      },
      {
        title: 'Chrome-Plated Brass Construction',
        description: 'Forged from corrosion-resistant chrome-plated brass with a heavy-duty cylinder inlet nut (left) and threaded outlet port (right) built for clinical reliability.',
      },
      {
        title: 'Bubble Humidifier Jar with Diffuser',
        description: 'Comes with a transparent polycarbonate bottle featuring clear MIN / MAX water-level markings, a threaded metal inlet connector, a green barbed tubing outlet, and an internal white porous diffuser stone that bubbles oxygen through distilled or sterile water to prevent airway dryness.',
      },
      {
        title: 'Integrated Overpressure Safety Valve',
        description: 'Built with an automatic pressure-relief mechanism on the regulator body to safely vent excess pressure and protect downstream respiratory tubing.',
      },
    ],
    features: [
      {
        title: 'Dual 2,000 PSI & 0–15 kg/cm² Gauges',
        description: 'Simultaneously tracks cylinder oxygen reserve (red warning zone) and regulated delivery pressure.',
        icon: 'activity',
      },
      {
        title: 'Ergonomic OPEN / CLOSE Control Wheel',
        description: 'Large white rotary adjustment knob with clear green directional markers for smooth tuning.',
        icon: 'sliders',
      },
      {
        title: 'Diffuser Stone Bubble Humidifier',
        description: 'Polycarbonate MIN/MAX jar with metal inlet, barbed green port, and white porous diffuser.',
        icon: 'check',
      },
      {
        title: 'Brass Body & Overpressure Relief Valve',
        description: 'Chrome-plated brass housing with automatic pressure-relief valve protecting tubing.',
        icon: 'shield',
      },
    ],
    specifications: [
      { label: 'Inlet & Output Gauges', value: 'High-pressure inlet gauge (0–2,000 PSI w/ red warning zone) & low-pressure output gauge (0–15 kg/cm²)' },
      { label: 'Flow / Pressure Control', value: 'Ergonomic white rotary adjustment wheel with green OPEN / CLOSE directional indicators' },
      { label: 'Regulator Material & Ports', value: 'Chrome-plated brass body; heavy-duty cylinder inlet nut (left) and threaded outlet port (right)' },
      { label: 'Humidifier Bottle', value: 'Transparent polycarbonate jar with MIN/MAX markings, metal inlet, green barbed outlet, white porous diffuser' },
      { label: 'Safety Mechanism', value: 'Integrated automatic overpressure safety relief valve on regulator body' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },
  'dental-x-ray': {
    productType: 'Mobile Stand Intraoral Dental X-Ray System with Integrated Patient Seat',
    application: 'Chairside Intraoral Dental Radiography (Film & Digital RVG)',
    clinicalUse: 'Dental Clinics, Outpatient Dental Departments, Endodontics & Oral Surgery',
    manufacturer: 'FAB Medical Dental Imaging Partners',
    overview: 'An all-in-one mobile intraoral Dental X-Ray unit built on a 5-star caster stand with an integrated padded backrest and a gas-lift swivel patient stool adjusted via a red-tipped lever. It pairs a counterbalanced scissor arm and 60–70 kVp / 8 mA X-ray tube head (with long collimating cone) with a side-mounted 0.2–4.0s microprocessor LED timer, coiled handheld exposure switch, and full compatibility with both conventional film and digital RVG sensors.',
    howItWorks: 'Microprocessor timing electronics regulate a 60–70 kVp / 8 mA sealed X-ray tube head for precise 0.2–4.0 second exposures through a long collimating cone while a counterbalanced articulating scissor arm holds exact intraoral alignment and a tethered coiled hand switch lets the clinician trigger exposure from a safe distance.',
    howSteps: [
      {
        num: '01',
        title: 'Seat Patient & Position Tube Head',
        desc: 'Roll the 5-star stand beside the clinic chair or seat the patient directly on the integrated gas-lift stool (adjusted with the red-tipped lever) against the padded backrest, then glide the counterbalanced scissor arm and long collimating cone smoothly onto the target tooth angle.',
      },
      {
        num: '02',
        title: 'Select Digital Timer Presets (0.2–4.0s)',
        desc: 'Use the side-mounted microprocessor LED control panel to choose Adult or Child mode and select the tooth preset (anterior, premolar, or molar) for calibrated 0.2–4.0 second exposure timing with film or RVG.',
      },
      {
        num: '03',
        title: 'Step Back & Trigger Coiled Remote Switch',
        desc: 'Extend the tethered coiled exposure switch to stand clear at a safe radiation distance before pressing and holding the trigger to capture crisp intraoral images with ultra-low leakage radiation.',
      },
    ],
    whatItIsUsedFor: [
      'Periapical & Bitewing Imaging: Captures high-contrast root, crown, and alveolar bone views using standard intraoral film or digital RVG sensors.',
      'Chairside Endodontic Verification: Enables rapid working-length, obturation, and post-treatment root-canal checks without transferring the patient to an imaging room.',
      'Pediatric & Adult Dental Diagnostics: Adjusts exposure presets cleanly across adult/child modes and anterior, premolar, or molar dentition (0.2–4.0s).',
      'Multi-Room Clinical Dental Workflows: Rolls smoothly on a 5-star mobile base between operatories complete with integrated padded patient seating.',
    ],
    highlights: [
      {
        title: 'All-in-One Mobile Stand with Pneumatic Seat',
        description: 'Features an integrated padded backrest and a gas-lift swivel patient stool (adjusted via the red-tipped lever) mounted on a 5-star rolling base, eliminating the need to move patients to a separate X-ray room.',
      },
      {
        title: 'Articulating Scissor Arm & Tube Head',
        description: 'Uses a counterbalanced, multi-jointed cantilever arm and a 60–70 kVp / 8 mA X-ray tube head with a long collimating cone for smooth, drift-free positioning around any tooth angle.',
      },
      {
        title: 'Microprocessor Digital Timer Control',
        description: 'Equipped with a side-mounted LED control panel offering quick preset exposure times (0.2–4.0 seconds) tailored for adult/child modes and anterior, premolar, or molar teeth.',
      },
      {
        title: 'Remote Coiled Exposure Switch',
        description: 'Includes a tethered handheld exposure trigger with a coiled cord so the clinician can step back to a safe distance before activating the X-ray beam.',
      },
      {
        title: 'Film & Digital RVG Sensor Compatible',
        description: 'Works seamlessly with both conventional intraoral dental film and modern digital RVG sensors while maintaining ultra-low leakage radiation.',
      },
    ],
    features: [
      {
        title: '5-Star Mobile Stand & Gas-Lift Seat',
        description: 'Integrated padded backrest and red-lever pneumatic patient stool eliminate room transfers.',
        icon: 'maximize',
      },
      {
        title: '60–70 kVp / 8 mA Scissor-Arm Tube',
        description: 'Counterbalanced cantilever arm with long collimating cone holds any tooth angle drift-free.',
        icon: 'activity',
      },
      {
        title: '0.2–4.0s Microprocessor LED Timer',
        description: 'Adult/child and tooth-type presets plus tethered coiled remote switch for safe distancing.',
        icon: 'sliders',
      },
      {
        title: 'Film & Digital RVG Compatible',
        description: 'Captures sharp images on conventional film or digital RVG sensors with ultra-low leakage.',
        icon: 'shield',
      },
    ],
    specifications: [
      { label: 'Tube Voltage & Current', value: '60–70 kVp / 8 mA X-ray tube head with long collimating cone' },
      { label: 'Arm & Stand Structure', value: 'Counterbalanced multi-jointed scissor arm on 5-star mobile caster base' },
      { label: 'Integrated Patient Seat', value: 'Gas-lift pneumatic swivel stool (red-tipped lever) with padded backrest' },
      { label: 'Timer & Controls', value: 'Side-mounted microprocessor LED panel (0.2–4.0s presets; adult/child & tooth modes)' },
      { label: 'Trigger & Safety', value: 'Tethered coiled handheld exposure switch; ultra-low leakage radiation' },
      { label: 'Receiver Compatibility', value: 'Conventional intraoral dental film and modern digital RVG sensors' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },
  'integrated-hospital-anesthesia': {
    productType: 'Integrated Operating Theatre Anesthesia Workstation & Ventilator Cart',
    application: 'General Inhalation Anesthesia, Mechanical Ventilation & Perioperative Monitoring',
    clinicalUse: 'Main Operating Theatres, Day-Surgery Suites, Emergency OR & Recovery Induction',
    manufacturer: 'FAB Medical Surgical & Anesthesia Partners',
    overview: 'An Integrated Hospital Anesthesia Workstation uniting dual Selectatec-interlocked Isoflurane (purple) and Sevoflurane (yellow) vaporizers, a 10.4-inch color TFT LCD physiological and ventilator monitor, a visible 300–1,500 mL graduated ascending bellows with quick-release autoclavable CO₂ absorber, a multi-tube glass flowmeter bank with hypoxic guard and dual analog supply gauges, and a 3-drawer lockable mobile theater cart.',
    howItWorks: 'Pipeline or cylinder medical gases enter through front analog supply gauges into a multi-tube hypoxic-guarded glass flowmeter bank before passing through the single active interlocked vaporizer into the closed breathing circuit, where an autoclavable CO₂ absorber strips exhaled carbon dioxide and the 300–1,500 mL ascending bellows delivers tidal volumes monitored live on the 10.4-inch TFT display.',
    howSteps: [
      {
        num: '01',
        title: 'Lock Trolley & Mount Vaporizers / Circuit',
        desc: 'Engage the front foot brakes on the 4-caster mobile trolley, verify Selectatec seating of the Isoflurane (purple) and Sevoflurane (yellow) interlocked vaporizers, confirm sodalime inside the quick-release CO₂ absorber, and check pre-use leak tightness on the 300–1,500 mL bellows.',
      },
      {
        num: '02',
        title: 'Set Carrier Gas & Single-Agent Delivery',
        desc: 'Confirm supply line pressures on the dual front analog gauges, dial oxygen/carrier gas mixtures smoothly via the hypoxic-guarded glass flowmeter tubes, and open the selected vaporizer—its mechanical interlock automatically prevents dual-agent delivery.',
      },
      {
        num: '03',
        title: 'Monitor Waveforms & Switch Bag/Ventilator',
        desc: 'Use the tactile soft-keys and central rotary selector beneath the 10.4-inch TFT screen to tune adult or pediatric ventilator modes, switching cleanly between manual reservoir-bag induction and ascending-bellows mechanical ventilation while watching live ECG, SpO₂, respiration, and pressure-volume loops.',
      },
    ],
    whatItIsUsedFor: [
      'General Surgical Anesthesia: Delivers precise controlled inhalation anesthesia and mechanical ventilation throughout minor and major operating room procedures.',
      'Balanced Volatile Agent Delivery: Supports rapid switching between Isoflurane and Sevoflurane via mechanically interlocked Selectatec vaporizer stations.',
      'Adult & Pediatric Ventilation: Adapts tidal delivery visually via the transparent 300–1,500 mL ascending bellows, manual reservoir bag, and corrugated circuit.',
      'Live Perioperative Gas Monitoring: Combines multi-tube hypoxic-guarded flowmetering, front pipeline pressure gauges, and 10.4-inch waveform tracking alongside lockable airway drawer storage.',
    ],
    highlights: [
      {
        title: 'Dual Interlocked Anesthetic Vaporizers',
        description: 'Features two Selectatec-compatible mounting stations outfitted with Isoflurane (purple) and Sevoflurane (yellow) temperature- and flow-compensated vaporizers, engineered with an automatic mechanical interlock to prevent simultaneous dual-agent delivery.',
      },
      {
        title: 'Integrated Color Monitor & Ventilator Control',
        description: 'Equipped with a 10.4-inch color TFT LCD screen displaying real-time physiological and respiratory waveforms (ECG, SpO₂, respiration, and pressure-volume loops) alongside tactile soft-key controls and a central rotary selector.',
      },
      {
        title: 'Visible Ascending Bellows & Closed Breathing Circuit',
        description: 'Uses a transparent 300–1,500 mL graduated bellows (left) paired with a quick-release, autoclavable CO₂ absorber assembly, manual reservoir bag, and corrugated patient tubing supporting adult and pediatric procedures.',
      },
      {
        title: 'Precision Gas Flowmeters & Pipeline Gauges',
        description: 'Includes a multi-tube mechanical glass flowmeter bank for accurate oxygen/carrier gas mixing (with hypoxic guard protection) and dual front-mounted analog pressure gauges for real-time supply line monitoring.',
      },
      {
        title: 'Mobile Operating Theater Trolley',
        description: 'Built with a spacious top work shelf, three deep lockable storage drawers for airway tools and medications, and four heavy-duty swivel casters with front foot brakes for stable positioning in surgical suites.',
      },
    ],
    features: [
      {
        title: 'Selectatec Isoflurane & Sevoflurane Pair',
        description: 'Temp/flow-compensated vaporizers with mechanical interlock stopping dual-agent delivery.',
        icon: 'shield',
      },
      {
        title: '10.4-Inch Color Waveform & Vent Screen',
        description: 'Live ECG, SpO₂, respiration, and pressure-volume loops via soft-keys and rotary knob.',
        icon: 'activity',
      },
      {
        title: '300–1,500 mL Bellows & CO₂ Absorber',
        description: 'Transparent ascending bellows, quick-release autoclavable canister, and manual bag.',
        icon: 'sliders',
      },
      {
        title: 'Hypoxic Flowmeters & 3-Drawer Cart',
        description: 'Multi-tube glass flowmeter bank, dual line gauges, top shelf, and lockable casters.',
        icon: 'maximize',
      },
    ],
    specifications: [
      { label: 'Anesthetic Vaporizers', value: 'Dual Selectatec stations w/ Isoflurane (purple) & Sevoflurane (yellow), mechanical interlock' },
      { label: 'Monitor & Interface', value: '10.4-inch color TFT LCD (ECG, SpO₂, respiration, P-V loops), tactile soft-keys & rotary dial' },
      { label: 'Breathing System & Bellows', value: 'Transparent 300–1,500 mL ascending bellows, quick-release autoclavable CO₂ absorber, manual bag' },
      { label: 'Gas Delivery & Gauges', value: 'Multi-tube glass flowmeter bank with hypoxic guard protection; dual front analog gauges' },
      { label: 'Workstation Chassis', value: 'Top work shelf, 3 deep lockable storage drawers, 4 swivel casters with front foot brakes' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },
  'electric-icu-hospital-bed': {
    productType: '5-Function Motorized Electric ICU Hospital Bed (White & Blue ABS)',
    application: 'Intensive Care Patient Positioning, Ventilated Nursing & Emergency CPR Access',
    clinicalUse: 'Adult ICU, High-Dependency Units (HDU), Surgical Recovery & Acute Inpatient Wards',
    manufacturer: 'FAB Medical Critical Care Furniture Partners',
    overview: 'A 5-function Electric ICU Hospital Bed constructed on a powder-coated cold-rolled steel chassis (200–250 kg safe working load) with silent swivel casters and individual foot brakes. It pairs quiet electric actuators (backrest, knee/leg rest, Hi-Lo height, Trendelenburg, and Reverse Trendelenburg) with 4-section gas-spring tuck-away ABS side rails housing integrated one-touch controls, a perforated molded ABS 4-section mattress deck, and quick-release detachable head/foot boards with blue protective corner bumpers.',
    howItWorks: 'Smooth electric linear actuators beneath the cold-rolled steel undercarriage articulate the 4-section perforated ABS deck across backrest, knee-gatch, Hi-Lo elevation, Trendelenburg, and Reverse Trendelenburg angles via membrane control panels built right into the split gas-spring ABS side rails.',
    howSteps: [
      {
        num: '01',
        title: 'Lock Casters & Configure Split Guardrails',
        desc: 'Engage the individual foot brakes on all four silent swivel casters, fold up any of the 4 gas-spring-assisted ABS side rails smoothly into place, and ensure a fitted ICU mattress sits securely across the perforated ABS platform.',
      },
      {
        num: '02',
        title: 'Execute 5-Function Motorized Adjustments',
        desc: 'Press the integrated patient/nurse control panels embedded in the head-side ABS rails to activate quiet electric actuators for backrest elevation, knee/leg flexion, low-to-high bed transfer height, Trendelenburg, or Reverse Trendelenburg.',
      },
      {
        num: '03',
        title: 'Rapid Emergency Access & Sanitization',
        desc: 'In cardiac or airway emergencies, detach the quick-release ABS head board instantly while blue corner bumpers shield walls during bed movement, and wipe down the ventilated ABS platform and rails cleanly with disinfectants.',
      },
    ],
    whatItIsUsedFor: [
      'Critical Care & ICU Monitoring: Supports semi-Fowler, Trendelenburg, and Reverse Trendelenburg clinical postures cleanly during ventilated and hemodynamic care.',
      'Post-Operative Recovery Positioning: Lowers smoothly via Hi-Lo electric actuation for safe patient transfers and raises to ergonomic nursing height.',
      'Rapid CPR & Airway Intervention: Allows clinicians to drop the gas-spring tuck-away side rails and detach the quick-release head panel in seconds.',
      'Breathable Pressure-Injury Care: Ventilates mattress undersides through the 4-section perforated molded ABS deck to minimize trapped heat and moisture.',
    ],
    highlights: [
      {
        title: '5-Function Motorized Positioning',
        description: 'Uses quiet electric actuators to adjust the backrest, knee/leg rest, overall bed height (Hi-Lo), Trendelenburg, and Reverse Trendelenburg angles smoothly for critical care and recovery.',
      },
      {
        title: '4-Section Tuck-Away ABS Side Rails with Integrated Controls',
        description: 'Features four split, gas-spring-assisted ABS guardrails with built-in patient/nurse control panels embedded directly into the head-side rails for effortless one-touch positioning.',
      },
      {
        title: 'Perforated Molded ABS Mattress Platform',
        description: 'Constructed with a breathable, ventilated 4-section sleeping deck that prevents moisture buildup, extends mattress hygiene, and wipes down easily with hospital disinfectants.',
      },
      {
        title: 'Detachable Head & Foot Boards with Corner Bumpers',
        description: 'Equipped with quick-release molded ABS head and foot panels—allowing instant access during emergency airway or CPR procedures—plus blue heavy-duty corner bumpers to protect walls and doorways.',
      },
      {
        title: 'Heavy-Duty Steel Frame & Locking Casters',
        description: 'Built on a powder-coated cold-rolled steel chassis (typically rated for a 200–250 kg safe working load) rolling on four silent swivel casters with individual foot brakes.',
      },
    ],
    features: [
      {
        title: '5-Function Quiet Electric Actuators',
        description: 'Motorized backrest, knee/leg rest, Hi-Lo height, Trendelenburg & Reverse Trendelenburg.',
        icon: 'sliders',
      },
      {
        title: '4 Split Rails w/ Embedded Controls',
        description: 'Gas-spring tuck-away ABS side rails with one-touch head-rail patient and nurse panels.',
        icon: 'activity',
      },
      {
        title: 'Ventilated ABS Deck & Detachable Ends',
        description: 'Perforated 4-section deck plus quick-release CPR head/foot boards and blue corner bumpers.',
        icon: 'shield',
      },
      {
        title: '200–250 kg Steel Chassis & Brakes',
        description: 'Powder-coated cold-rolled steel frame rolling on 4 silent casters with foot brakes.',
        icon: 'maximize',
      },
    ],
    specifications: [
      { label: 'Motorized Functions', value: '5-function electric: backrest, knee/leg rest, Hi-Lo height, Trendelenburg, Reverse Trendelenburg' },
      { label: 'Side Rails & Controls', value: '4-section gas-spring tuck-away ABS guardrails with embedded patient/nurse control panels' },
      { label: 'Mattress Deck', value: 'Perforated molded ABS 4-section breathable sleeping platform' },
      { label: 'Head/Foot Boards & Bumpers', value: 'Quick-release detachable ABS panels with blue heavy-duty corner bumpers' },
      { label: 'Chassis & Safe Load', value: 'Powder-coated cold-rolled steel frame (200–250 kg safe working load); 4 locking silent casters' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },
  'faithful-laboratory-incubator': {
    productType: 'Benchtop Microcomputer PID Constant-Temperature Laboratory Incubator',
    application: 'Controlled Thermal Incubation for Microbiology, Clinical Diagnostics & Culture Growth',
    clinicalUse: 'Clinical Microbiology Labs, Hospital Pathology, Agricultural Research & Teaching Labs',
    manufacturer: 'FAITHFUL Laboratory Instrument Partners',
    overview: 'A compact Faithful Desktop Constant-Temperature Laboratory Incubator built with an electrostatically sprayed cold-rolled steel body on non-slip rubber feet and a rounded corrosion-resistant stainless steel chamber with top circulation fan and adjustable wire grid shelves. Controlled via a dual-row red LED microcomputer PID panel (PV/SV, 0.1°C resolution across RT+5°C to 65°C), it features an insulated double-seal tempered-glass viewing window, ergonomic teal anti-scalding handle, sensor deviation correction, and independent over-temperature protection.',
    howItWorks: 'Microcomputer PID auto-tuning reads internal chamber sensors at 0.1°C resolution to modulate heating elements smoothly while an integrated top circulation fan evens temperature across the stainless steel wire shelves and an independent thermal safety circuit guards against over-temperature excursions.',
    howSteps: [
      {
        num: '01',
        title: 'Arrange Wire Shelves & Load Cultures',
        desc: 'Place the incubator cleanly on a stable bench supported by its non-slip rubber feet, adjust the wire grid shelves inside the rounded stainless steel chamber, load bacterial plates or culture vessels, and latch the door via the teal anti-scalding handle.',
      },
      {
        num: '02',
        title: 'Program PID Set Value (e.g. 37.0°C)',
        desc: 'Use the SET and arrow keys below the dual-row red LED screen to dial your target Set Value (SV) across RT+5°C to 65°C; microcomputer PID auto-tuning stabilizes chamber warmth smoothly while showing live Process Value (PV).',
      },
      {
        num: '03',
        title: 'Inspect Through Glass & Guard Safety',
        desc: 'Monitor colony or cell growth visually through the insulated double-seal tempered-glass window without opening the door or losing internal heat, while independent over-temperature cutoff and sensor deviation correction safeguard every run.',
      },
    ],
    whatItIsUsedFor: [
      'Microbiology & Culture Growth: Maintains stable 37.0°C (or RT+5°C to 65°C) thermal environments for bacterial agar plates, sensitivity testing, and broth incubation.',
      'Clinical Diagnostics & Assays: Supports specimen incubation, enzyme reactions, and serology tests with even top-fan circulation and minimal thermal drift.',
      'Agricultural & Seed Testing: Delivers reliable constant-temperature incubation for germination assays, soil microbiology, and plant pathology research.',
      'Academic & Teaching Labs: Fits neatly onto standard benchtops with clear PV/SV LED readouts, tempered-glass inspection window, and front safety notices.',
    ],
    highlights: [
      {
        title: 'Microcomputer PID Temperature Control',
        description: 'Features a dual-row red LED digital display showing both Process Value (PV) and Set Value (SV) (set to 37.0°C here) with 0.1°C resolution and auto-tuning stability across a typical RT+5°C to 65°C range.',
      },
      {
        title: 'Double-Seal Viewing Window & Anti-Hot Handle',
        description: 'Built with an insulated tempered-glass observation window in the door so technicians can inspect bacterial or cell cultures without opening the chamber and disrupting internal heat, paired with an ergonomic teal anti-scalding handle.',
      },
      {
        title: 'Corrosion-Resistant Stainless Steel Chamber',
        description: 'Houses a smooth, easy-to-sanitize stainless steel interior with rounded corners, an integrated top circulation fan/vent, and adjustable wire grid shelves.',
      },
      {
        title: 'Built-In Safety & Over-Temperature Protection',
        description: 'Equipped with an independent over-temperature alarm/cutoff system, sensor deviation correction, and clear front-panel safety warning labels.',
      },
      {
        title: 'Compact Benchtop Footprint',
        description: 'Constructed with an electrostatically sprayed cold-rolled steel exterior and non-slip rubber feet, ideal for microbiology, clinical diagnostics, agriculture, and educational laboratories.',
      },
    ],
    features: [
      {
        title: 'Microcomputer PID (PV/SV 0.1°C)',
        description: 'Dual red LED display with auto-tuning stability across RT+5°C to 65°C.',
        icon: 'sliders',
      },
      {
        title: 'Double-Seal Glass & Anti-Hot Handle',
        description: 'Tempered viewing window prevents heat loss during checks; teal anti-scalding door handle.',
        icon: 'activity',
      },
      {
        title: 'Rounded Stainless Steel Interior',
        description: 'Top circulation fan/vent, adjustable wire shelves, and wipe-clean rounded corners.',
        icon: 'maximize',
      },
      {
        title: 'Over-Temp Cutoff & Benchtop Steel',
        description: 'Independent over-temp alarm/cutoff, deviation correction, and sprayed steel chassis.',
        icon: 'shield',
      },
    ],
    specifications: [
      { label: 'Temperature Control', value: 'Microcomputer PID with dual red LED PV/SV readout, 0.1°C resolution, auto-tuning (RT+5°C to 65°C)' },
      { label: 'Observation & Door Handle', value: 'Insulated double-seal tempered-glass window with ergonomic teal anti-scalding handle' },
      { label: 'Chamber & Shelving', value: 'Corrosion-resistant rounded stainless steel interior, top circulation fan/vent, wire grid shelves' },
      { label: 'Safety Features', value: 'Independent over-temperature alarm/cutoff, sensor deviation correction, warning labels' },
      { label: 'Exterior Construction', value: 'Electrostatically sprayed cold-rolled steel housing with non-slip rubber feet' },
      { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
    ],
  },
};

/**
 * Fallback clinical knowledge generator based on category and product metadata
 */
function getGenericKnowledge(product) {
  const cat = product.categoryId;
  const name = product.name;

  if (cat === 'laboratory') {
    return {
      productType: `${name} (Clinical Laboratory Standard)`,
      application: 'Diagnostic Laboratory Sample Preparation & Analysis',
      clinicalUse: 'Clinical Pathology, Microbiology, Hematology, Biochemistry',
      overview: `The ${name} is a high-precision medical laboratory instrument engineered for routine and specialized diagnostic clinical workflows in pathology and testing laboratories across healthcare facilities.`,
      howItWorks: `Engineered using laboratory-grade optical, thermal, or mechanical drive systems to deliver consistent, reproducible diagnostic testing and analytical sample processing in accordance with national clinical laboratory standards.`,
      whatItIsUsedFor: [
        'Diagnostic Specimen Analysis: Routine evaluation and pathology sample processing in hospital laboratories.',
        'Clinical Referral Testing: Standardized microbiological, hematological, and biochemical assays.',
        'Sample Preparation & Control: Precision separation, magnification, or sterile containment of specimens.',
        'Disease Screening Protocols: Laboratory support for infection control and chronic condition monitoring.',
      ],
      features: [
        {
          title: 'High-Accuracy Calibration',
          description: 'Factory calibrated to maintain high repeatability and reproducible diagnostic outcomes.',
          icon: 'check',
        },
        {
          title: 'Corrosion-Resistant Chassis',
          description: 'Constructed with chemical-resistant materials suitable for hospital laboratory disinfectant wipe-down.',
          icon: 'shield',
        },
        {
          title: 'Low Acoustic Emission',
          description: 'Engineered for smooth, quiet operational runs within busy clinical testing environments.',
          icon: 'volume',
        },
        {
          title: 'Ergonomic Benchtop Footprint',
          description: 'Optimized dimensional layout to conserve premium laboratory workbench surface area.',
          icon: 'maximize',
        },
      ],
      specifications: [
        { label: 'Equipment Classification', value: 'Clinical Laboratory Diagnostic Apparatus' },
        { label: 'Application Department', value: 'Pathology, Microbiology & Clinical Hematology' },
        { label: 'Structural Build', value: 'Chemical-resistant medical grade alloy and polymer casing' },
        { label: 'Operating Environment', value: '15°C to 35°C hospital laboratory ambient standard' },
        { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
      ],
    };
  }

  if (cat === 'theatre-room') {
    return {
      productType: `${name} (Surgical Operating Theatre Standard)`,
      application: 'Intraoperative Surgical Care & Clinical Intervention',
      clinicalUse: 'General Surgery, Orthopedics, Obstetrics, Emergency Theatres',
      overview: `The ${name} is an essential operating theatre system engineered to support surgical teams during sterile intraoperative procedures, prioritizing patient safety, ergonomics, and sterile boundary compliance.`,
      howItWorks: `Operates utilizing precision electro-mechanical or surgical-grade mechanical engineering designed for sterile theatre durability, intuitive intraoperative adjustment, and compatibility with hospital theatre hygiene standards.`,
      whatItIsUsedFor: [
        'Intraoperative Surgical Support: Maintaining patient stability and sterile field precision during surgery.',
        'Elective & Emergency Procedures: Supporting general, orthopedic, obstetric, and trauma operations.',
        'Operating Suite Integration: Seamless deployment within modern hospital surgical theatres.',
        'High-Volume Theatre Schedules: Dependable daily operation across demanding clinical caseloads.',
      ],
      features: [
        {
          title: 'Sterile Theatre Compliance',
          description: 'Seamless surfaces and surgical-grade stainless materials resist fluid ingress and harsh sterilants.',
          icon: 'shield',
        },
        {
          title: 'Intuitive Operational Controls',
          description: 'Ergonomic controls allow surgical teams to perform rapid intraoperative adjustments safely.',
          icon: 'sliders',
        },
        {
          title: 'Fail-Safe Mechanical Backups',
          description: 'Incorporates redundant safety systems to protect patient stability at all times.',
          icon: 'lock',
        },
        {
          title: 'Robust Castor / Base Stability',
          description: 'Heavy stable footprint prevents tilting and movement during complex clinical procedures.',
          icon: 'anchor',
        },
      ],
      specifications: [
        { label: 'Equipment Classification', value: 'Hospital Surgical Operating Suite Equipment' },
        { label: 'Application Department', value: 'Operating Theatre & Surgical Recovery' },
        { label: 'Chassis Material', value: 'Medical-grade 304 stainless steel and antimicrobial coatings' },
        { label: 'Clinical Standards', value: 'Operating theatre sterile environment compatible' },
        { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
      ],
    };
  }

  if (cat === 'opd-consultation') {
    return {
      productType: `${name} (Diagnostic & Clinical Consultation)`,
      application: 'Clinical Examination, Patient Triage & Outpatient Diagnostics',
      clinicalUse: 'Outpatient Clinics, Doctor Consultation Rooms, General Practice',
      overview: product.summary || `The ${name} is a precision diagnostic and clinical examination instrument supplied by FAB Medical Supplies Ltd. for general practitioners, outpatient consultation suites, and community health centers.`,
      howItWorks: `Engineered for clinical reliability, allowing healthcare professionals to conduct non-invasive patient assessment, diagnostic screening, or routine physical examination with high repeatability.`,
      whatItIsUsedFor: [
        'Outpatient Consultations: Routine clinical examination and baseline vital sign screenings.',
        'Physical Diagnosis & Triage: Accurate patient evaluation during primary care visits.',
        'Minor Procedural Support: Assisting clinicians during outpatient treatments and assessments.',
        'Primary Healthcare Delivery: Everyday diagnostic utility across public and private clinics.',
      ],
      features: [
        {
          title: 'Diagnostic Reliability',
          description: 'Calibrated to international medical device standards for consistent diagnostic outcomes.',
          icon: 'check',
        },
        {
          title: 'Hygienic Wipe-Down Finish',
          description: 'Manufactured with clinical-grade materials that withstand regular chemical disinfection.',
          icon: 'shield',
        },
        {
          title: 'Ergonomic Clinical Design',
          description: 'Engineered for clinician comfort and intuitive handling during patient consultation.',
          icon: 'tool',
        },
        {
          title: 'Compact Clinic Footprint',
          description: 'Space-efficient format optimized for high-volume outpatient consultation rooms.',
          icon: 'maximize',
        },
      ],
      specifications: [
        { label: 'Equipment Classification', value: 'Outpatient Diagnostic & Examination Apparatus' },
        { label: 'Application Department', value: 'Outpatient Department (OPD) & Consultation' },
        { label: 'Clinical Standards', value: 'Certified for hospital, health centre, and clinic utility' },
        { label: 'Disinfection Compatibility', value: 'Standard hospital-grade wipe-down disinfectants' },
        { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
      ],
    };
  }

  if (cat === 'hospital-furniture') {
    return {
      productType: `${name} (Hospital Ward & Clinical Furniture)`,
      application: 'Patient Positioning, Examination, Mobility & Ward Comfort',
      clinicalUse: 'Inpatient Wards, Recovery Rooms, Maternity & Patient Rooms',
      overview: `The ${name} is durable medical ward and hospital furniture manufactured to withstand heavy clinical duty cycles while ensuring optimal patient comfort and caregiver ergonomics.`,
      howItWorks: `Constructed from heavy-gauge tubular steel and medical-grade upholstery engineered to provide stable mechanical support, adjustable patient articulation, and complete resistance to medical hospital disinfectants.`,
      whatItIsUsedFor: [
        'Inpatient Ward Care: Comfortable patient accommodation, recovery, and safe bedside transfer.',
        'Clinical Positioning: Smooth adjustment to support medical procedures, feeding, and respiration.',
        'Caregiver Ergonomics: Assisting nursing staff during daily bedside care and ward mobility.',
        'Infection-Controlled Facilities: Easy-to-sanitize surfaces suited for hospital wards and clinics.',
      ],
      features: [
        {
          title: 'High-Tensile Steel Frame',
          description: 'Epoxy powder-coated tubular steel framework resists corrosion, impacts, and heavy loads.',
          icon: 'shield',
        },
        {
          title: 'Antimicrobial Medical Upholstery',
          description: 'Seamless, flame-retardant vinyl surface cleans easily with standard hospital disinfectants.',
          icon: 'droplet',
        },
        {
          title: 'Smooth Mechanical Articulation',
          description: 'Counterbalanced manual or gas-spring adjustment mechanisms enable rapid positioning.',
          icon: 'refresh',
        },
        {
          title: 'Heavy Safe Working Load',
          description: 'Engineered and load-tested to comfortably support patient weights up to 180 kg.',
          icon: 'check',
        },
      ],
      specifications: [
        { label: 'Equipment Classification', value: 'Hospital Ward & Clinic Infrastructure' },
        { label: 'Frame Construction', value: 'Heavy-gauge steel with antimicrobial epoxy coating' },
        { label: 'Surface Treatment', value: 'Disinfectant, blood, and fluid repellent upholstery' },
        { label: 'Mobility & Floor Care', value: 'Non-marking protective floor bumpers or locking castors' },
        { label: 'Supply & Verification', value: 'Procured and verified through FAB Medical Supplies Ltd.' },
      ],
    };
  }

  // Generic fallback for any other clinical equipment
  return {
    productType: `${name} (Clinical Medical Specification)`,
    application: 'Clinical Departmental Healthcare Infrastructure',
    clinicalUse: product.categoryName || 'Hospital & Clinical Care',
    overview: product.summary || `The ${name} is a verified clinical healthcare equipment system procured and supplied by FAB Medical Supplies Ltd. for hospitals, clinics, and medical facilities across Uganda.`,
    howItWorks: `Operates in accordance with standardized international clinical specifications to deliver safe, reliable diagnostic or supportive healthcare utility in modern healthcare delivery contexts.`,
    whatItIsUsedFor: [
      `Departmental Clinical Care: Primary healthcare deployment within ${product.categoryName}.`,
      'Hospital & Clinic Operations: Routine diagnostic support and direct patient care workflows.',
      'Facility Infrastructure: Reliable integration into specialized medical and clinical suites.',
      'Daily Healthcare Delivery: Dependable operation across hospitals, health centres, and clinics.',
    ],
    features: [
      {
        title: 'Clinical Grade Reliability',
        description: 'Built to international medical manufacturing standards for dependable healthcare service.',
        icon: 'check',
      },
      {
        title: 'Hospital Disinfectant Resistant',
        description: 'Treated with antimicrobial, easily sanitized surfaces suitable for infection control.',
        icon: 'shield',
      },
      {
        title: 'Safety Tested & Verified',
        description: 'Verified by FAB Medical Supplies procurement desk for Uganda healthcare deployment.',
        icon: 'lock',
      },
      {
        title: 'Technical Support Availability',
        description: 'Backed by professional installation verification and clinical technical maintenance.',
        icon: 'tool',
      },
    ],
    specifications: [
      { label: 'Equipment Type', value: name },
      { label: 'Clinical Department', value: product.categoryName },
      { label: 'Supply Partner', value: 'FAB Medical Supplies Ltd. (Kampala, Uganda)' },
      { label: 'Procurement Status', value: 'Available for hospital procurement & nationwide dispatch' },
      { label: 'Technical Documentation', value: 'Confirmed directly on technical quotation' },
    ],
  };
}

/**
 * Returns complete clinical product details for a given product
 */
export function getProductDetails(product) {
  const specific = equipmentKnowledge[product.id];
  if (specific) {
    return specific;
  }
  return getGenericKnowledge(product);
}
