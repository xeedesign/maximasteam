export type PageRoute =
  | 'home'
  | 'about'
  | 'products'
  | 'services'
  | 'industries'
  | 'news'
  | 'contact';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductItem {
  id: string;
  modelCode?: string;
  name: string;
  categoryId: string;
  summary: string;
  highlights: string[];
  specs: ProductSpec[];
}

export interface ProductCategory {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  products: ProductItem[];
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  homeTitle: string;
  shortDescription: string;
  fullDescription: string;
  deliverables: string[];
}

export interface IndustryItem {
  id: string;
  name: string;
  summary: string;
  keyApplications: string[];
  recommendedEquipment: string[];
  image?: string;
}

export interface NewsArticle {
  id: string;
  category: string;
  type: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  body: string[];
  keyTakeaways: string[];
}

export const IMAGES = {
  logo: '/images/msw-full-logo-1.png',
  heroPlant: '/src/assets/images/hero_steam_plant_1797594133642.jpg',
  productsValves: '/src/assets/images/products_steam_valves_1797594132476.jpg',
  industryPharma: '/src/assets/images/industry_pharma_plant_1797594131554.jpg',
  industryRefinery: '/src/assets/images/industry_refinery_steam_1797594132077.jpg',
  newsTextile: '/src/assets/images/news_textile_mill_1797594133889.jpg',
  newsAudit: '/src/assets/images/news_steam_audit_1797594135442.jpg',
} as const;

export const COMPANY_INFO = {
  name: 'Maxima Steam Works',
  group: 'A Maxima Group Company',
  unitTitle: 'PUNE MANUFACTURING UNIT',
  address:
    'Gat 100, Jyotiba Nagar, Talawade, Pimpri-Chinchwad, Maharashtra 411062',
  email: 'sales@maximasteamworks.com',
  copyright: 'COPYRIGHT @2025 MAXIMA STEAM WORKS',
  social: {
    linkedin: 'https://www.linkedin.com/company/maximasteamworks',
    youtube: 'https://www.youtube.com/channel/UCirI9kKn1dSx2ZWanLdkZVg',
    instagram: 'https://www.instagram.com/maximasteamworks/',
  },
};

export const CAPABILITY_PILLARS = [
  {
    id: 'boiler-house',
    title: 'Boiler House Solutions',
    targetPage: 'products' as PageRoute,
    categoryId: 'boiler-house',
  },
  {
    id: 'steam-distribution',
    title: 'Steam Distribution',
    targetPage: 'products' as PageRoute,
    categoryId: 'steam-distribution',
  },
  {
    id: 'steam-trapping',
    title: 'Steam Trapping',
    targetPage: 'products' as PageRoute,
    categoryId: 'steam-trapping',
  },
  {
    id: 'process-control',
    title: 'Process Control',
    targetPage: 'products' as PageRoute,
    categoryId: 'process-control',
  },
  {
    id: 'condensate-recovery',
    title: 'Condensate Recovery',
    targetPage: 'products' as PageRoute,
    categoryId: 'condensate-recovery',
  },
  {
    id: 'services-audits',
    title: 'Services & Audits',
    targetPage: 'services' as PageRoute,
    categoryId: 'services',
  },
];

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'boiler-house',
    title: 'Steam Generation & Boiler House Control',
    shortTitle: 'Boiler House Solutions',
    description:
      'Together with our Maxima Boilers division, we deliver high-efficiency steam generation equipment, automated blowdown, feed water management, and continuous boiler efficiency instrumentation.',
    products: [
      {
        id: 'steam-boilers',
        modelCode: 'MAXIMA BOILERS',
        name: 'Steam Boilers',
        categoryId: 'boiler-house',
        summary:
          'Industrial packaged steam boilers engineered for continuous operations in harsh industrial environments with high thermal efficiency and reliable steam dryness.',
        highlights: [
          'Multi-fuel compatibility (coal, husk, briquette, oil, and gas)',
          'Designed to withstand continuous industrial loads',
          'Integrated safety interlocks and high heat-transfer geometry',
        ],
        specs: [
          {label: 'Capacity Range', value: '500 kg/hr to 25 TPH'},
          {label: 'Working Pressure', value: '10.54 to 32 Bar(g)'},
          {label: 'Compliance', value: 'IBR Approved Construction'},
        ],
      },
      {
        id: 'boiler-efficiency-monitoring',
        modelCode: 'MBEM',
        name: 'Boiler Efficiency Monitoring Systems',
        categoryId: 'boiler-house',
        summary:
          'Real-time monitoring of direct and indirect boiler efficiency, steam-to-fuel ratio, flue gas losses, and feed water consumption.',
        highlights: [
          'Continuous tracking of steam generation vs fuel input',
          'Early detection of scaling, soot fouling, and excess air losses',
          'Supports plant energy audits and reporting',
        ],
        specs: [
          {label: 'Method', value: 'Direct & Indirect Efficiency'},
          {label: 'Output', value: '4–20 mA / RS-485 Modbus'},
          {label: 'Power Supply', value: '230V AC, 50 Hz'},
        ],
      },
      {
        id: 'automatic-blowdown',
        modelCode: 'MABD',
        name: 'Automatic Blowdown Systems',
        categoryId: 'boiler-house',
        summary:
          'Automated TDS-based surface blowdown and timer-based bottom blowdown control to prevent boiler foaming, carryover, and unnecessary energy waste.',
        highlights: [
          'Maintains optimal boiler water TDS automatically',
          'Minimizes heat loss from over-blowdown',
          'Heavy-duty motorized or pneumatic blowdown valve assembly',
        ],
        specs: [
          {label: 'Control Range', value: '500 to 5,000 ppm TDS'},
          {label: 'Max Pressure', value: '32 Bar(g)'},
          {label: 'Max Temperature', value: '240 Deg C'},
        ],
      },
      {
        id: 'feed-water-management',
        modelCode: 'MFWM',
        name: 'Feed Water Management Systems',
        categoryId: 'boiler-house',
        summary:
          'Integrated feed water tank, deaeration control, and modulating level regulation to protect boiler tubes against thermal shock and oxygen pitting.',
        highlights: [
          'Pre-heated feed water reduces boiler fuel consumption',
          'Eliminates dissolved oxygen and non-condensable gases',
          'Stable boiler drum water level under fluctuating process loads',
        ],
        specs: [
          {label: 'Feed Water Temp', value: '85 to 102 Deg C'},
          {label: 'Control Mode', value: 'Single / Three-Element'},
          {label: 'Material', value: 'Carbon Steel / SS304'},
        ],
      },
      {
        id: 'oil-flow-meters',
        modelCode: 'MOFM',
        name: 'Oil Flow Meters',
        categoryId: 'boiler-house',
        summary:
          'Precision positive-displacement and volumetric flow meters for heavy fuel oil, LDO, and diesel consumption tracking in boiler houses.',
        highlights: [
          'High accuracy across varying fuel viscosities',
          'Local totalizer with remote pulse / analog transmission',
          'Low pressure drop across meter chamber',
        ],
        specs: [
          {label: 'Size Range', value: '15 NB to 50 NB'},
          {label: 'Accuracy', value: '+/- 0.5% of Reading'},
          {label: 'Max Temperature', value: '150 Deg C'},
        ],
      },
      {
        id: 'net-heat-meters',
        modelCode: 'MNHM',
        name: 'Net Heat Meters',
        categoryId: 'boiler-house',
        summary:
          'Calibrated thermal energy measurement systems calculating net heat delivered to process units and heat exchangers.',
        highlights: [
          'Dual RTD temperature sensors with precision flow input',
          'Enables departmental steam cost allocation',
          'Compensated enthalpy calculation',
        ],
        specs: [
          {label: 'Sensors', value: 'PT-100 Class A'},
          {label: 'Display', value: 'kW / GJ / kcal/hr'},
          {label: 'Communication', value: 'Modbus RTU'},
        ],
      },
      {
        id: 'oxygen-analyzers',
        modelCode: 'MOXA',
        name: 'Oxygen Analyzers',
        categoryId: 'boiler-house',
        summary:
          'In-situ zirconia flue gas oxygen analyzers for combustion air-to-fuel trim and stack loss reduction.',
        highlights: [
          'Fast response time directly in flue gas duct',
          'Prevents excessive air dilution or incomplete combustion',
          'Rugged probe suited for high-dust biomass and coal boilers',
        ],
        specs: [
          {label: 'Measurement Range', value: '0 to 25% O2'},
          {label: 'Flue Gas Temp', value: 'Up to 600 Deg C'},
          {label: 'Sensor Type', value: 'Zirconium Oxide'},
        ],
      },
      {
        id: 'level-controls',
        modelCode: 'MLC',
        name: 'Level Controls',
        categoryId: 'boiler-house',
        summary:
          'Conductivity and capacitance level controllers for safe boiler water level indication, pump automation, and low-water burner cutoff.',
        highlights: [
          'Fail-safe first and second low-water alarm interlocks',
          'High-temperature PTFE insulated electrodes',
          'Simple panel mounting and calibration',
        ],
        specs: [
          {label: 'Max Pressure', value: '32 Bar(g)'},
          {label: 'Max Temperature', value: '240 Deg C'},
          {label: 'End Connections', value: 'Screwed / Flanged'},
        ],
      },
    ],
  },
  {
    id: 'steam-trapping',
    title: 'Steam Trapping',
    shortTitle: 'Steam Trapping',
    description:
      'Designed in-house by our engineering team with over 3 decades of experience, our steam traps feature maintainable internals, corrosion-free construction, and zero-leak performance.',
    products: [
      {
        id: 'thermodynamic-traps',
        modelCode: 'MDT48 / MDT65',
        name: 'Thermodynamic Traps',
        categoryId: 'steam-trapping',
        summary:
          'The All Weather Thermodynamic Trap Series features inbuilt steam jacketing, reducing steam losses in rainy, cold, or windy weather conditions. Corrosion-free construction with maintainable seat and disc reduces maintenance costs.',
        highlights: [
          'Inbuilt steam jacketing prevents weather-induced cycling',
          'Maintainable seat and disc reduces replacement cost',
          'Three-port design engineered for superior condensate discharge',
        ],
        specs: [
          {label: 'Model MDT48', value: '15 NB, 20 NB, 25 NB · Up to 48 Bar(g) · 550 Deg C'},
          {label: 'Model MDT65', value: '15 NB, 20 NB · Up to 65 Bar(g) · Socket Weld / Flanged #600, #900'},
          {label: 'End Connections', value: 'Socket Weld, BSP, BSPT, NPT, Flanged #150 / #300 / #600'},
          {label: 'Material of Construction', value: 'ASTM A351 Gr. CF8'},
        ],
      },
      {
        id: 'ball-float-traps',
        modelCode: 'MBFT',
        name: 'Ball Float Traps',
        categoryId: 'steam-trapping',
        summary:
          'Continuous condensate discharge traps ideal for heat exchangers, reboilers, and process vessels where condensate backing up cannot be tolerated.',
        highlights: [
          'Immediate discharge of condensate at steam temperature',
          'Integral thermostatic air vent prevents air binding',
          'Unaffected by sudden fluctuations in steam pressure or load',
        ],
        specs: [
          {label: 'Size Range', value: '15 NB to 50 NB'},
          {label: 'End Connections', value: 'Screwed / Flanged #150, #300'},
          {label: 'Max Operating Pressure', value: '32 Bar(g)'},
          {label: 'Body Material', value: 'SG Iron / Carbon Steel / SS316'},
        ],
      },
      {
        id: 'thermostatic-traps',
        modelCode: 'MTT',
        name: 'Thermostatic Traps',
        categoryId: 'steam-trapping',
        summary:
          'Balanced pressure capsule steam traps offering rapid air venting at startup and sub-cooled condensate discharge for tracing lines and unit heaters.',
        highlights: [
          'Automatically adjusts to varying steam pressures',
          'Compact, freeze-resistant stainless steel body',
          'High air-venting capacity during cold plant startup',
        ],
        specs: [
          {label: 'Size Range', value: '15 NB, 20 NB, 25 NB'},
          {label: 'Max Operating Pressure', value: '21 Bar(g)'},
          {label: 'Max Operating Temp', value: '220 Deg C'},
          {label: 'Material of Construction', value: 'ASTM A351 Gr. CF8M'},
        ],
      },
      {
        id: 'clean-steam-traps',
        modelCode: 'MCST',
        name: 'Clean Steam Traps',
        categoryId: 'steam-trapping',
        summary:
          'Sanitary crevice-free stainless steel traps engineered for pharmaceutical SIP/CIP systems, clean steam headers, and aseptic processing.',
        highlights: [
          'Self-draining vertical orientation prevents bacterial pooling',
          'Electropolished internal surfaces (Ra < 0.4 micron)',
          'Tri-clamp sanitary connections for quick validation',
        ],
        specs: [
          {label: 'Size Range', value: '15 NB, 20 NB, 25 NB'},
          {label: 'End Connections', value: 'Tri-Clamp / Butt Weld'},
          {label: 'Material', value: 'SS 316L Sanitary'},
        ],
      },
      {
        id: 'thermostatic-air-vents',
        modelCode: 'MTAV',
        name: 'Thermostatic Air Vents',
        categoryId: 'steam-trapping',
        summary:
          'Dedicated automatic air and non-condensable gas vents for steam headers, autoclaves, and jacketed kettles to accelerate heat-up times.',
        highlights: [
          'Eliminates insulating air film inside heat transfer surfaces',
          'Prevents carbonic acid corrosion in condensate lines',
          'Long-life stainless steel balanced pressure element',
        ],
        specs: [
          {label: 'Size Range', value: '15 NB, 20 NB'},
          {label: 'Max Pressure', value: '21 Bar(g)'},
          {label: 'End Connections', value: 'BSP / NPT / Flanged'},
        ],
      },
    ],
  },
  {
    id: 'steam-distribution',
    title: 'Steam Distribution',
    shortTitle: 'Steam Distribution',
    description:
      'Complete pressure reducing stations, dry-steam separation, filtration, flow metering, and glandless isolation valves engineered for zero-leak steam distribution.',
    products: [
      {
        id: 'pressure-reducing-station',
        modelCode: 'MPRS100',
        name: 'Pressure Reducing Stations',
        categoryId: 'steam-distribution',
        summary:
          'The MPRS100 Pressure Reducing Station is an integrated system comprising a Pressure Reducing Valve, stop valves at inlet, outlet and bypass, with Moisture Separators, Strainers, and Safety Valve provided as standard.',
        highlights: [
          'Integrated skid with inlet, outlet, and bypass isolation valves',
          'Moisture Separator and Strainer included as standard for PRV protection',
          'Safety relief valve ensures downstream equipment never exceeds design pressure',
        ],
        specs: [
          {label: 'Model', value: 'MPRS100 Pressure Reducing Station'},
          {label: 'Size Range', value: '15 NB to 300 NB'},
          {label: 'End Connections', value: 'Flanged #150 to #1500'},
          {label: 'Material of Construction', value: 'Carbon Steel and Various Alloy Metals'},
        ],
      },
      {
        id: 'steam-flow-meters',
        modelCode: 'MSFM',
        name: 'Steam Flow Meters',
        categoryId: 'steam-distribution',
        summary:
          'Vortex and orifice-plate steam flow meters with pressure and temperature compensation for accurate mass flow totalization.',
        highlights: [
          'Real-time mass flow calculation in kg/hr or TPH',
          'High turndown ratio for variable plant steam demand',
          'Available with digital display and SCADA output',
        ],
        specs: [
          {label: 'Size Range', value: '25 NB to 300 NB'},
          {label: 'Accuracy', value: '+/- 1.0% of Rate'},
          {label: 'Max Pressure', value: '40 Bar(g)'},
        ],
      },
      {
        id: 'piston-valves',
        modelCode: 'MPV',
        name: 'Piston Valves',
        categoryId: 'steam-distribution',
        summary:
          'Glandless seatless piston valves delivering bubble-tight shutoff on high-temperature steam lines without external gland leakage.',
        highlights: [
          'Large sealing surface area via dual graphite/PTFE valve rings',
          'Self-cleaning piston action resists wire-drawing and scale',
          'Inline serviceable without removing valve body from pipeline',
        ],
        specs: [
          {label: 'Size Range', value: '15 NB to 200 NB'},
          {label: 'Max Pressure', value: '40 Bar(g)'},
          {label: 'Max Temperature', value: '425 Deg C'},
          {label: 'End Connections', value: 'Flanged #150, #300 / Socket Weld'},
        ],
      },
      {
        id: 'strainers',
        modelCode: 'MYS',
        name: 'Strainers',
        categoryId: 'steam-distribution',
        summary:
          'Y-type and basket strainers protecting traps, control valves, and flow meters from pipeline weld slag, rust, and scale.',
        highlights: [
          'Generous open screen area minimizes line pressure drop',
          'Perforated SS304 / SS316 replaceable mesh screen',
          'Optional blowdown port for online flushing',
        ],
        specs: [
          {label: 'Size Range', value: '15 NB to 300 NB'},
          {label: 'Screen Mesh', value: '40 / 60 / 100 Mesh'},
          {label: 'Body Material', value: 'Cast Iron / Cast Steel / SS'},
        ],
      },
      {
        id: 'moisture-separators',
        modelCode: 'MMS',
        name: 'Moisture Separators',
        categoryId: 'steam-distribution',
        summary:
          'Baffle-type centrifugal moisture separators removing entrained water droplets from wet steam before pressure reduction and process equipment.',
        highlights: [
          'Separates up to 99% of suspended moisture droplets',
          'Improves dryness fraction and heat transfer efficiency',
          'Prevents water hammer and valve seat erosion',
        ],
        specs: [
          {label: 'Size Range', value: '15 NB to 300 NB'},
          {label: 'Max Pressure', value: '40 Bar(g)'},
          {label: 'Design Code', value: 'ASME / IBR'},
        ],
      },
    ],
  },
  {
    id: 'process-control',
    title: 'Process & Temperature Control',
    shortTitle: 'Process Control',
    description:
      'Precision temperature control valves, vacuum protection, non-return check valves, and process automation packages tailored for repeatable batch quality.',
    products: [
      {
        id: 'temperature-control-valves',
        modelCode: 'MTCV',
        name: 'Temperature Control Valves',
        categoryId: 'process-control',
        summary:
          'Pneumatic and self-acting modulating temperature control valves maintaining tight thermal tolerances in heat exchangers, dyeing vats, and reactors.',
        highlights: [
          'Equal percentage or linear trim for stable loop response',
          'PID controller integration with PT-100 temperature feedback',
          'Eliminates overheating and reduces steam consumption',
        ],
        specs: [
          {label: 'Size Range', value: '15 NB to 150 NB'},
          {label: 'Leakage Class', value: 'ANSI Class IV / VI'},
          {label: 'Actuation', value: 'Pneumatic / Electric / Self-Acting'},
        ],
      },
      {
        id: 'vacuum-breakers',
        modelCode: 'MVB',
        name: 'Vacuum Breakers',
        categoryId: 'process-control',
        summary:
          'Automatic stainless steel vacuum breakers protecting steam coils, jacketed vessels, and heat exchangers against collapse and condensate stall.',
        highlights: [
          'Opens immediately at minimal vacuum differential',
          'Prevents waterlogging inside process coils on shutdown',
          'Compact all-stainless construction',
        ],
        specs: [
          {label: 'Size Range', value: '15 NB, 20 NB, 25 NB'},
          {label: 'Cracking Vacuum', value: '0.02 Bar'},
          {label: 'Material', value: 'ASTM A351 Gr. CF8M'},
        ],
      },
      {
        id: 'disc-check-valves',
        modelCode: 'MDCV',
        name: 'Disc Check Valves',
        categoryId: 'process-control',
        summary:
          'Wafer-type spring-assisted non-return disc check valves preventing backflow and water hammer in steam and condensate lines.',
        highlights: [
          'Compact wafer footprint fits between standard flanges',
          'Spring-assisted closure prevents reverse flow slamming',
          'Suitable for horizontal and vertical upward flow',
        ],
        specs: [
          {label: 'Size Range', value: '15 NB to 200 NB'},
          {label: 'End Connections', value: 'Wafer between #150 / #300 Flanges'},
          {label: 'Material', value: 'SS 304 / SS 316'},
        ],
      },
      {
        id: 'dt-automation',
        modelCode: 'MDTA',
        name: 'D T Automation',
        categoryId: 'process-control',
        summary:
          'Differential temperature (Delta-T) steam automation systems optimizing batch heating and drying cylinders across textile and paper lines.',
        highlights: [
          'Automates steam valve modulation based on differential temperature',
          'Eliminates manual intervention and reduces batch cycle times',
          'Enhances product uniformity and plant safety',
        ],
        specs: [
          {label: 'Control Logic', value: 'PLC / PID Closed Loop'},
          {label: 'Sensing', value: 'Dual Matched PT-100'},
          {label: 'Interface', value: 'HMI Touch Panel'},
        ],
      },
      {
        id: 'liquor-ratio-controller',
        modelCode: 'MLRC',
        name: 'Liquor Ratio Controller',
        categoryId: 'process-control',
        summary:
          'Automated water-to-material liquor ratio control system engineered for textile dyeing machines to standardize shade repeatability and steam usage.',
        highlights: [
          'Precision water batching cuts excess heating load',
          'Consistent dye-bath ratio across every shift',
          'Direct savings on water, steam, and effluent load',
        ],
        specs: [
          {label: 'Batch Accuracy', value: '+/- 1% Volume'},
          {label: 'Integration', value: 'Jet & Soft-Flow Dyeing'},
          {label: 'Power', value: '230V AC / 24V DC'},
        ],
      },
    ],
  },
  {
    id: 'condensate-recovery',
    title: 'Condensate Recovery Systems',
    shortTitle: 'Condensate Recovery',
    description:
      'High-temperature condensate recovery pumps, flash steam vessels, deaerator heads, and metering skids that return valuable sensible heat and treated water back to the boiler house.',
    products: [
      {
        id: 'condensate-recovery-pumps',
        modelCode: 'MCRP',
        name: 'Condensate Recovery Pumps',
        categoryId: 'condensate-recovery',
        summary:
          'Steam-powered mechanical condensate recovery pumps capable of pumping hot condensate against high backpressure without electricity or cavitation.',
        highlights: [
          'Zero electrical power required — safe in hazardous zones',
          'Handles condensate up to boiling temperature without cavitation',
          'Heavy-duty internal float mechanism with hardened internals',
        ],
        specs: [
          {label: 'Size Range', value: '25 x 25 NB to 80 x 50 NB'},
          {label: 'Motive Pressure', value: 'Up to 14 Bar(g)'},
          {label: 'Capacity', value: 'Up to 12,000 kg/hr'},
        ],
      },
      {
        id: 'flash-vessels',
        modelCode: 'MFV',
        name: 'Flash Vessels',
        categoryId: 'condensate-recovery',
        summary:
          'Engineered flash steam recovery vessels separating low-pressure flash steam from high-pressure condensate for reuse in low-pressure heating processes.',
        highlights: [
          'Recovers 10–15% lost thermal energy from high-pressure condensate',
          'Reduces plume losses and makeup water demand',
          'Designed with internal vortex baffle and level sight glass',
        ],
        specs: [
          {label: 'Vessel Dia', value: '200 NB to 900 NB'},
          {label: 'Design Pressure', value: 'Up to 17 Bar(g)'},
          {label: 'Construction', value: 'ASME Sec VIII / IBR'},
        ],
      },
      {
        id: 'deaerator-heads',
        modelCode: 'MDH',
        name: 'Deaerator Heads',
        categoryId: 'condensate-recovery',
        summary:
          'Thermal deaerator spray heads mounted on feed water tanks to strip dissolved oxygen and CO2 using flash or live steam.',
        highlights: [
          'Prevents oxygen pitting and boiler tube corrosion',
          'Reduces chemical oxygen scavenger consumption',
          'Uniform counter-current steam-to-water heat exchange',
        ],
        specs: [
          {label: 'Capacity', value: '1 TPH to 30 TPH'},
          {label: 'Residual O2', value: '< 0.02 ppm'},
          {label: 'Material', value: 'SS 304 / SS 316'},
        ],
      },
      {
        id: 'pumping-traps',
        modelCode: 'MPT',
        name: 'Pumping Traps',
        categoryId: 'condensate-recovery',
        summary:
          'Combination mechanical pump and steam trap units for draining heat exchangers operating under stalling or modulating steam pressure conditions.',
        highlights: [
          'Automatically switches between trapping and pumping modes',
          'Prevents heat exchanger coil waterlogging and corrosion',
          'Requires no external electric supply or cavitation head',
        ],
        specs: [
          {label: 'Size Range', value: '25 NB, 40 NB, 50 NB'},
          {label: 'Motive Steam', value: 'Up to 14 Bar(g)'},
          {label: 'Body Material', value: 'Carbon Steel / SS'},
        ],
      },
      {
        id: 'condensate-recovery-meters',
        modelCode: 'MCRM',
        name: 'Condensate Recovery Meters',
        categoryId: 'condensate-recovery',
        summary:
          'High-temperature flow and thermal meters quantifying returned condensate volume and thermal energy saved at the boiler feed tank.',
        highlights: [
          'Measures recovered condensate recovery factor accurately',
          'Rated for hot condensate return lines',
          'Supports continuous steam audit verification',
        ],
        specs: [
          {label: 'Size Range', value: '25 NB to 100 NB'},
          {label: 'Max Temperature', value: '160 Deg C'},
          {label: 'Output', value: 'Digital Totalizer + Pulse'},
        ],
      },
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'steam-system-design',
    number: '01',
    homeTitle: 'STEAM SYSTEM DESIGN',
    title: 'Steam System Design',
    shortDescription:
      'Design, supply, installation and commissioning of entire steam systems to help you achieve highest process efficiency and significant fuel savings.',
    fullDescription:
      'Over the years, our Steam Engineering Experts have acquired process knowledge while working on steam systems for different processes and gained invaluable experience across industries. Their multi-industrial experience ensures that your steam system is designed to achieve highest process efficiency, significant fuel savings, process quality and optimized process timing, while maintaining the highest safety standards.',
    deliverables: [
      'Complete designing, drawings and BOQ of steam systems',
      'Supply of the complete steam system',
      'Installation & Commissioning of the entire system to achieve our design parameters',
    ],
  },
  {
    id: 'process-automation',
    number: '02',
    homeTitle: 'PROCESS AUTOMATION FOR STEAM SYSTEMS',
    title: 'Process Automation for Steam System',
    shortDescription:
      'Customized solutions designed as per your process requirements to help you bring more process reliability, improve product quality and enhance plant safety.',
    fullDescription:
      'Our steam specialists can help you automate your steam system as per your process requirements. We can provide customized solutions for your complex systems.',
    deliverables: [
      'Bring more reliability in the process',
      'Remove manual intervention & errors which may turn up during complex manual processes',
      'Optimize batch timings & increase productivity',
      'Improve product quality and enhance plant safety',
    ],
  },
  {
    id: 'steam-audits',
    number: '03',
    homeTitle: 'STEAM AUDITS & TRAP SURVEYS',
    title: 'Steam Audits & Trap Surveys',
    shortDescription:
      'Improve steam efficiency for boiler house, reduce distribution losses and achieve optimum steam pressure in your plant with our steam audits and trap surveys.',
    fullDescription:
      'Our Steam Specialists can help you carry out Steam Audits at your plant to find out the actual position at a particular time. They are fully trained and equipped with modern technology to help you identify potential steam system improvements.',
    deliverables: [
      'Improving steam efficiency for boiler house by calculating direct and indirect efficiency, blowdown losses, unburnt fuel, higher flue gas temperature and radiation losses',
      'Identifying distribution losses across headers and sub-headers',
      'Checking steam pipeline sizing, operational steam pressure, leakages, and type of construction',
      'Calculating the Condensate Recovery Factor for the plant',
    ],
  },
  {
    id: 'annual-maintenance',
    number: '04',
    homeTitle: 'ANNUAL MAINTENANCE FOR STEAM SYSTEMS',
    title: 'Annual Maintenance Systems',
    shortDescription:
      'Preventative and breakdown maintenance contracts offered to help you keep your steam systems and plants in good health.',
    fullDescription:
      'Maintaining steam systems is a big challenge for any industry, often ignored in favour of maintaining daily production processes. Keeping this in mind, we offer maintenance contracts for keeping your steam systems in good health.',
    deliverables: [
      'Predefined visits for preventative maintenance',
      'Urgent visits for breakdown maintenance',
      'Necessary spares inventory management',
      'Zero steam leak plant by ensuring all traps, valves and process automation are working satisfactorily',
      'Upgradation of steam systems on a periodic basis',
    ],
  },
];

export const ABOUT_PILLARS = [
  {
    title: 'Designing Steam Systems',
    description:
      'Our steam specialists and representatives network across India will ensure that your steam system is designed to ensure plant safety, maximum fuel efficiency, minimum process cycle time while maintaining the highest environmental norms.',
  },
  {
    title: 'Steam Products',
    description:
      'Our products have been designed in-house by our engineering team, having vast experience of more than 3 decades. They have been developed with unique features to ensure optimized efficiency, simple maintenance and long life.',
  },
  {
    title: 'Plant Surveys & Audits',
    description:
      'Our certified energy auditors can help you improve steam system efficiency through proactive methods based on our steam survey and steam audit findings.',
  },
  {
    title: 'Service & Maintenance',
    description:
      'We undertake maintenance contracts of the entire steam systems to ensure increased uptime for your plant. As your plant is maintained by experts, immediate corrective actions and a zero steam-leak plant is ensured.',
  },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'pharmaceuticals',
    name: 'Pharmaceuticals',
    summary:
      'Sanitary clean steam distribution, SIP/CIP sterilization trapping, and precision reactor temperature control for GMP-compliant pharmaceutical plants.',
    keyApplications: [
      'Clean steam generation & distribution manifolds',
      'Autoclave & sterilizer air venting and clean steam trapping',
      'Jacketed reactor heating & cooling automation',
    ],
    recommendedEquipment: [
      'Clean Steam Traps (SS 316L)',
      'Pressure Reducing Stations',
      'Temperature Control Valves',
    ],
    image: IMAGES.industryPharma,
  },
  {
    id: 'paper',
    name: 'Paper',
    summary:
      'High-capacity drying cylinder steam control, differential pressure cascade systems, and high-temperature condensate recovery for paper mills.',
    keyApplications: [
      'Drying cylinder differential steam control',
      'Thermocompressor & flash steam recovery loops',
      'Continuous ball float trapping for heavy condensate loads',
    ],
    recommendedEquipment: [
      'Ball Float Traps',
      'Flash Vessels',
      'Condensate Recovery Pumps',
    ],
  },
  {
    id: 'chemicals',
    name: 'Chemicals',
    summary:
      'Corrosion-resistant steam traps, glandless piston valves, and pressure reducing stations engineered for continuous chemical reactor heating.',
    keyApplications: [
      'Reactor jacket temperature control loops',
      'High-pressure distillation reboiler steam supply',
      'Zero-leak isolation on hazardous utility headers',
    ],
    recommendedEquipment: [
      'MDT48 / MDT65 Thermodynamic Traps',
      'Piston Valves',
      'MPRS100 Pressure Reducing Station',
    ],
  },
  {
    id: 'rice-mill',
    name: 'Rice Mill',
    summary:
      'Boiler efficiency systems, parboiling steam distribution headers, and dryer condensate recovery for modern automated rice mills.',
    keyApplications: [
      'Paddy parboiling vessel steam injection control',
      'Rotary and tower dryer heat exchanger trapping',
      'Husk-fired boiler blowdown and level automation',
    ],
    recommendedEquipment: [
      'Moisture Separators',
      'Automatic Blowdown Systems',
      'Ball Float Traps',
    ],
  },
  {
    id: 'beverages',
    name: 'Beverages',
    summary:
      'Hygienic pasteurizer steam control, bottle washing temperature automation, and flash recovery for breweries and beverage bottlers.',
    keyApplications: [
      'Tunnel pasteurizer & CIP heating loops',
      'Mash tun and brew kettle steam modulation',
      'Direct hot condensate return to boiler feed tank',
    ],
    recommendedEquipment: [
      'Temperature Control Valves',
      'Vacuum Breakers',
      'Pumping Traps',
    ],
  },
  {
    id: 'tyre-rubber',
    name: 'Tyre & Rubber',
    summary:
      'High-pressure curing press steam manifolds, dependable thermodynamic traps, and flash steam recovery for tyre and moulded rubber plants.',
    keyApplications: [
      'Tyre curing press & bladder steam trapping',
      'High-pressure header distribution (up to 48–65 Bar)',
      'Flash steam recovery for pre-heating utilities',
    ],
    recommendedEquipment: [
      'MDT65 Thermodynamic Traps',
      'Flash Vessels',
      'Piston Valves',
    ],
  },
  {
    id: 'food-dairy',
    name: 'Food & Dairy',
    summary:
      'Sanitary steam filtration, UHT & evaporator pressure control, and condensate recovery preserving product quality and energy efficiency.',
    keyApplications: [
      'Multi-effect evaporator steam pressure reduction',
      'Pasteurizer & spray dryer heat exchanger trapping',
      'Deaerator heads for boiler feed water conditioning',
    ],
    recommendedEquipment: [
      'MPRS100 Pressure Reducing Station',
      'Deaerator Heads',
      'Clean Steam Traps',
    ],
  },
  {
    id: 'textile',
    name: 'Textile',
    summary:
      'Liquor ratio controllers, dyeing machine temperature automation, stenter trapping, and zero-leak steam audits for textile process houses.',
    keyApplications: [
      'Jet dyeing & soft-flow machine temperature profiles',
      'Drying cylinder & stenter condensate removal',
      'Plant-wide steam trap surveys and fuel reduction',
    ],
    recommendedEquipment: [
      'Liquor Ratio Controller',
      'D T Automation',
      'Ball Float Traps',
    ],
    image: IMAGES.newsTextile,
  },
  {
    id: 'packaging',
    name: 'Packaging',
    summary:
      'Corrugation roller heating control, high-pressure trapping, and closed-loop condensate return reducing board moisture defects.',
    keyApplications: [
      'Single-facer & double-backer corrugating roll heating',
      'Glue line dry steam separation and pressure control',
      'Stall-free condensate evacuation via pumping traps',
    ],
    recommendedEquipment: [
      'Moisture Separators',
      'Thermodynamic Traps',
      'Pumping Traps',
    ],
  },
  {
    id: 'plywood',
    name: 'Plywood',
    summary:
      'Hot-press platen steam distribution, uniform surface heating control, and condensate recovery for plywood and veneer mills.',
    keyApplications: [
      'Multi-daylight hot press platen trapping',
      'Veneer dryer coil air venting & moisture separation',
      'Biomass boiler feed water and blowdown automation',
    ],
    recommendedEquipment: [
      'Thermostatic Air Vents',
      'Thermodynamic Traps',
      'Boiler Efficiency Monitoring Systems',
    ],
  },
  {
    id: 'solvent-extraction',
    name: 'Solvent Extraction',
    summary:
      'Safe steam pressure reduction, desolventizer-toaster heating control, and high-efficiency condensate return for edible oil extraction plants.',
    keyApplications: [
      'Desolventizer-toaster (DT) live & indirect steam control',
      'Distillation & stripping column pressure regulation',
      'Condensate recovery meters & steam flow monitoring',
    ],
    recommendedEquipment: [
      'Steam Flow Meters',
      'MPRS100 Pressure Reducing Station',
      'Condensate Recovery Meters',
    ],
  },
  {
    id: 'refinery',
    name: 'Refinery',
    summary:
      'High-pressure alloy steel steam traps, forged piston valves, and refinery tank-heating distribution skids built for continuous duty.',
    keyApplications: [
      'High-pressure superheated steam mains drainage',
      'Process heater & tank farm steam tracing traps',
      'Critical boiler house instrumentation & blowdown',
    ],
    recommendedEquipment: [
      'MDT65 Thermodynamic Traps',
      'Thermostatic Traps',
      'MPRS100 Pressure Reducing Station',
    ],
    image: IMAGES.industryRefinery,
  },
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'textile-manufacturer-appreciation',
    category: 'Steam Survey',
    type: 'Case Study',
    date: 'Customer Appreciation',
    title: 'Appreciation Letter from our Customer, a leading Textile Manufacturer',
    excerpt:
      'A reputed Textile Manufacturer in Mumbai contacted the Maxima Steam Works team to help them reduce their production costs and increase their plant productivity.',
    image: IMAGES.newsTextile,
    imageAlt: 'Textile manufacturing plant steam distribution and condensate recovery piping',
    body: [
      'A reputed Textile Manufacturer in Mumbai contacted the Maxima Steam Works team to help them reduce their production costs and increase their plant productivity.',
      'Our certified steam engineering team conducted a comprehensive plant-wide steam audit and trap survey across their boiler house, main distribution headers, dyeing machines, and drying ranges. The survey pinpointed steam leakage across failed traps, oversized pressure-reducing loops, wet steam carryover, and unrecovered high-temperature condensate.',
      'Following our engineering recommendations, the plant implemented targeted thermodynamic and ball float steam traps, moisture separators, temperature automation on dyeing vats, and a closed-loop condensate recovery system.',
      'Within months of commissioning, the customer recorded measurable fuel savings, faster batch heat-up times, improved shade consistency, and substantially higher boiler feed water temperature—leading to a formal appreciation letter recognizing the Maxima Steam Works engineering team.',
    ],
    keyTakeaways: [
      'Full boiler house to process-end steam trap & leakage audit',
      'Elimination of wet steam carryover with moisture separators',
      'Automated batch temperature control for dyeing & finishing',
      'Recovered hot condensate returned directly to boiler feed tank',
    ],
  },
  {
    id: 'steam-surveys-reduce-operating-costs',
    category: 'Steam Engineering',
    type: 'Technical Insight',
    date: 'Energy Conservation',
    title: 'Can Steam Surveys Help Reduce Operating Costs?',
    excerpt:
      'In process plants, fuel costs constitute almost 65% of the annual running costs of the boiler. Hence, it is extremely essential to consider steam energy conservation as an important priority.',
    image: IMAGES.newsAudit,
    imageAlt: 'Steam engineer inspecting boiler house pressure manifold with ultrasonic diagnostic tool',
    body: [
      'In process plants, fuel costs constitute almost 65% of the annual running costs of the boiler. Hence, it is extremely essential to consider steam energy conservation as an important priority for plant profitability and sustainability.',
      'Unnoticed steam leaks, blown steam traps, uninsulated headers, improper pipeline sizing, and low condensate recovery silently erode boiler efficiency every hour of operation. Even a single failed steam trap at 10 Bar(g) can waste tons of steam and thousands of rupees in fuel each month.',
      'A structured Steam Audit & Trap Survey by Maxima Steam Works evaluates direct and indirect boiler efficiency, blowdown losses, unburnt fuel, flue gas temperature, radiation losses, distribution pressure drops, and the plant condensate recovery factor.',
      'Armed with quantitative engineering findings and a clear payback roadmap, plant managers can eliminate live steam wastage, restore dry steam quality at the point of use, and significantly reduce annual boiler operating costs.',
    ],
    keyTakeaways: [
      'Fuel represents ~65% of annual boiler operating cost',
      'Direct & indirect boiler efficiency evaluation pinpoints hidden losses',
      'Ultrasonic & thermal trap surveys isolate failing traps before damage spreads',
      'Condensate recovery optimization lowers both fuel and water treatment spend',
    ],
  },
];
