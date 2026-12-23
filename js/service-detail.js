/* ==========================================================================
   Sri Varu & Co. — Individual Service Detail Content & Renderer
   ========================================================================== */

(() => {
  'use strict';

  const SERVICES = {
    concrete: {
      number: 'SERVICE 01',
      csi: 'CSI DIVISION 03 · CONCRETE',
      title: 'Concrete Estimating',
      lead: 'Accurate cast-in-place, flatwork, structural and site concrete quantity takeoffs and cost estimates built for US commercial and sitework contractors.',
      overview: 'Our concrete estimators review structural, architectural and civil sheets together—flagging footing step-downs, slab thickenings, control joints and spec conflicts in an RFI log before takeoff begins. Every quantity is organized by pour sequence, PSI strength and trade item in your template or ours.',
      units: ['CY', 'SF', 'LF', 'TON', 'EA'],
      scope: [
        'Spread footings, continuous wall footings, grade beams and pile caps',
        'Slabs-on-grade, elevated slabs, thickened edges, ramps and equipment pads',
        'Foundation walls, retaining walls, piers, columns and structural beams',
        'Sidewalks, curbs, gutters, aprons, driveways and concrete paving',
        'Formwork contact area (SFCA), vapor barriers, expansion joints and anchor bolts',
        'Concrete mix designs by PSI, curing compounds, sealers and surface finishes'
      ],
      deliverables: [
        'Itemized Excel concrete takeoff organized by pour element & PSI',
        'Marked-up structural & civil plan sheets on request',
        'Pre-takeoff RFI & clarification log for engineers/architects',
        'Local ready-mix & accessories RFQ tabulation (4+ vendors)',
        'Material pricing & labour production rate build-ups',
        'Addenda revision tracking within 1–2 days'
      ],
      defaultScopeOption: 'Division 03 — Concrete'
    },
    'rebar-detailing': {
      number: 'SERVICE 02',
      csi: 'CSI DIVISION 03 20 00 · CONCRETE REINFORCING',
      title: 'Rebar Detailing & Estimating',
      lead: 'Precision reinforcing steel takeoffs, bar bending schedules and placement detailing that prevent field shortages and costly change orders.',
      overview: 'We extract bar sizes, spacings, hooks, lap splices, dowels and welded wire reinforcement directly from structural plans, sections and general notes. Every schedule is checked through our ISO 9001:2015 three-person QA process before submission.',
      units: ['TON', 'LB', 'LF', 'SF', 'EA'],
      scope: [
        'Footing, mat slab, grade beam and foundation wall reinforcing steel',
        'Column, pier, shear wall and elevated slab rebar takeoffs',
        'Complete bar bending schedules (BBS) with bar marks, shapes and cut lengths',
        'Lap splices, standard hooks, dowels, mechanical couplers and waste allowances',
        'Welded wire fabric (WWF / WWM) sheets, mats and overlap calculations',
        'Bar supports, chairs, bolsters, tie wire and epoxy-coated bar breakouts'
      ],
      deliverables: [
        'Detailed rebar weight summary by bar size (#3 through #11+)',
        'Bar bending schedules & placement takeoff workbooks',
        'Pre-takeoff RFI register for missing structural details',
        'Fabricator & steel supplier RFQ comparison',
        'Unit-rate material & labour placement estimating',
        'Fast addenda & revision delta updates'
      ],
      defaultScopeOption: 'Division 03 — Concrete'
    },
    landscape: {
      number: 'SERVICE 03',
      csi: 'CSI DIVISION 32 · EXTERIOR IMPROVEMENTS',
      title: 'Landscape Estimating',
      lead: 'End-to-end quantity takeoffs, vendor RFQs and cost estimating for planting, irrigation, hardscape, walls, sports fields, dog parks and site amenities.',
      overview: 'We estimate the way US landscape and site contractors do. Before takeoff, we send RFIs to your team, the Civil Engineer or the Landscape Architect. For RFQs, we reach out from your company domain to 10–13 local plant nurseries and 4+ material suppliers near the project location for competitive pricing.',
      units: ['EA', 'SF', 'SY', 'LF', 'CY', 'TON'],
      scope: [
        'Trees, shrubs, perennials, groundcovers, ornamental grasses, sod and hydroseeding',
        'Mulch, topsoil, amended planting soil, bed edging, tree pits and staking',
        'Irrigation mainlines, laterals, valves, rotors, heads, drip zones and controllers',
        'Unit pavers, natural stone, retaining walls, steps, ramps and decorative gravel',
        'Sports fields (Baseball, Softball, Football), infield/outfield areas, amenities and fencing',
        'Dog park areas with fiber mulch, synthetic turf, playground amenities and slope-adjusted takeoffs'
      ],
      deliverables: [
        'Itemized Division 32 takeoff workbook in your template or ours',
        'Plant & material RFQ tabulation (10–13 plant vendors, 4+ per material)',
        'Irrigation zone & component schedules (including as-built IRR drawings)',
        'Material pricing & labour production rate cost estimate',
        'Clarification log, assumptions, exclusions and RFI register',
        'Bid-ready proposal & addenda updates in 1–2 days'
      ],
      defaultScopeOption: 'Division 32 — Exterior Improvements'
    },
    'roofing-siding': {
      number: 'SERVICE 04',
      csi: 'CSI DIVISION 07 · THERMAL & MOISTURE PROTECTION',
      title: 'Roofing & Siding Estimating',
      lead: 'Slope-adjusted roofing takeoffs and exterior cladding estimates covering residential, multi-family and commercial envelopes.',
      overview: 'Our estimators account for roof pitch factors, valleys, hips, ridges, penetrations, flashing details and wall opening deductions so your material orders and crew hours align with actual field installation.',
      units: ['SQ', 'SF', 'LF', 'EA'],
      scope: [
        'Asphalt architectural shingles, standing-seam metal, TPO, EPDM and PVC membranes',
        'Underlayment, ice & water shield, starter strips, ridge vents and cover boards',
        'Drip edge, step flashing, counterflashing, copings, fascia, soffits and gutters',
        'Fiber-cement, vinyl, wood, metal panel and architectural composite siding',
        'House wrap, weather-resistive barriers (WRB), furring strips and J-channels',
        'Waste factors, fasteners, sealants and skylight/penetration boot counts'
      ],
      deliverables: [
        'Pitch-adjusted roofing & elevation-wise siding takeoff sheets',
        'Color-coded marked-up roof & elevation plans on request',
        'Pre-takeoff RFI log for flashing & envelope discrepancies',
        'Local distributor RFQ comparison (4+ vendors per material)',
        'Material & labour production rate estimate workbook',
        'Addenda impact summary & revised bid numbers'
      ],
      defaultScopeOption: 'Full Multi-Division Package'
    },
    'painting-finishes': {
      number: 'SERVICE 05',
      csi: 'CSI DIVISION 09 · FINISHES',
      title: 'Painting & Finishes Estimating',
      lead: 'Room-by-room and elevation-based painting, coating and wall finish takeoffs aligned with finish schedules and architectural specs.',
      overview: 'We cross-check floor plans, reflected ceiling plans, interior elevations and finish schedules to capture every coat, substrate type, accent wall, ceiling height factor and exterior surface accurately.',
      units: ['SF', 'LF', 'GAL', 'EA'],
      scope: [
        'Interior wall and ceiling primer, finish coats and accent color breakouts',
        'Exterior stucco, masonry, siding, metal, trim and soffit coatings',
        'Doors, hollow-metal frames, baseboards, crown molding, railings and bollards',
        'Epoxy floor coatings, elastomeric sealers, stains and clear wood finishes',
        'Wallcoverings, acoustic wall panels and specialty architectural coatings',
        'Surface preparation, masking, caulking and high-reach lift requirements'
      ],
      deliverables: [
        'Room-by-room & elevation finish takeoff workbook',
        'Paint gallonage & coverage breakdown by coat and spec system',
        'RFI log for finish-schedule conflicts or missing paint codes',
        'Supplier RFQ quotes & competitive material pricing',
        'Labour production rate build-ups by surface & height',
        'Clean bid summary ready for margin & tender review'
      ],
      defaultScopeOption: 'Division 09 — Finishes'
    },
    insulation: {
      number: 'SERVICE 06',
      csi: 'CSI DIVISION 07 · THERMAL & ACOUSTIC INSULATION',
      title: 'Insulation Estimating',
      lead: 'Detailed thermal, acoustic and fire-safing insulation takeoffs organized by R-value, thickness, assembly type and building area.',
      overview: 'We review wall types, roof sections, foundation details and mechanical/acoustic specs so every batt, rigid board and spray-foam zone is quantified with accurate net areas and waste allowances.',
      units: ['SF', 'BF', 'LF', 'EA'],
      scope: [
        'Fiberglass and mineral wool batt insulation by R-value and stud depth',
        'Rigid polyiso, XPS and EPS continuous exterior & under-slab board insulation',
        'Open-cell and closed-cell spray polyurethane foam (SPF) board-foot takeoffs',
        'Blown-in attic and loose-fill cellulose/fiberglass insulation',
        'Sound attenuation batts (SAB) for interior acoustic partitions',
        'Fire-safing, perimeter slab-edge insulation, vapor retarders and air barriers'
      ],
      deliverables: [
        'Assembly-wise insulation takeoff grouped by R-value & thickness',
        'Board-foot & square-foot material summaries with waste factors',
        'Pre-takeoff RFI log for missing wall-section R-values',
        'Local insulation distributor RFQ tabulation',
        'Unit-rate material & crew installation pricing',
        'Fast revision tracking when energy or architectural addenda issue'
      ],
      defaultScopeOption: 'Full Multi-Division Package'
    },
    flooring: {
      number: 'SERVICE 07',
      csi: 'CSI DIVISION 09 · FLOORING',
      title: 'Flooring Estimating',
      lead: 'Room-by-room flooring takeoffs with pattern waste, wall base, transitions and substrate prep built for commercial and residential bids.',
      overview: 'We measure net and gross areas directly from floor plans and finish schedules, tracking every flooring code, border, stair tread, moisture mitigation requirement and transition strip.',
      units: ['SF', 'SY', 'LF', 'EA'],
      scope: [
        'Ceramic, porcelain, quarry and natural stone floor & wall tile',
        'Luxury vinyl tile (LVT), VCT, sheet vinyl and rubber athletic flooring',
        'Broadloom carpet, carpet tile, walk-off mats and cushion pads',
        'Solid hardwood, engineered wood, laminate and polished concrete finishes',
        'Rubber/vinyl cove base, wood baseboards, stair treads, risers and nosings',
        'Self-leveling underlayment, crack isolation membranes, adhesives and grout'
      ],
      deliverables: [
        'Room-by-room flooring takeoff grouped by finish code',
        'Net area + pattern/cut waste calculations & base linear footage',
        'Marked-up color-coded finish plans on request',
        'Vendor RFQ comparison for flooring & sundries (4+ vendors)',
        'Material pricing & installer labour production rates',
        'Clear assumptions, exclusions and addenda updates'
      ],
      defaultScopeOption: 'Division 09 — Finishes'
    },
    'doors-windows': {
      number: 'SERVICE 08',
      csi: 'CSI DIVISION 08 · OPENINGS',
      title: 'Doors & Windows Estimating',
      lead: 'Comprehensive door, frame, hardware, window and storefront glazing takeoffs verified against schedules, elevations and plan tags.',
      overview: 'Discrepancies between door schedules, floor plans and elevations are one of the biggest bid risks. We cross-verify every opening mark, fire rating, hardware set and glazing type and log RFIs before pricing.',
      units: ['EA', 'SF', 'LF'],
      scope: [
        'Hollow-metal doors & frames, architectural wood doors and fiberglass doors',
        'Finish hardware sets, closers, panic devices, access control prep and seals',
        'Aluminum storefront entrances, curtain walls, sidelites and transoms',
        'Vinyl, aluminum, fiberglass and wood windows verified by mark & size',
        'Overhead sectional doors, coiling grilles, access doors and louvers',
        'Insulated, tempered, laminated, fire-rated and specialty glass breakouts'
      ],
      deliverables: [
        'Opening-by-opening Excel schedule reconciled with plans & elevations',
        'Glazing square-footage & perimeter linear-foot summaries',
        'Pre-takeoff RFI log flagging schedule vs. plan conflicts',
        'Distributor & glazing supplier RFQ tabulation',
        'Complete material & installation labour cost estimate',
        'Bid-ready package & addenda revision tracking'
      ],
      defaultScopeOption: 'Division 08 — Openings'
    },
    electrical: {
      number: 'SERVICE 09',
      csi: 'CSI DIVISION 26 · ELECTRICAL',
      title: 'Electrical Estimating',
      lead: 'Fixture counts, distribution gear, conduit and branch-circuit takeoffs structured for commercial, site and renovation electrical bids.',
      overview: 'Our estimators review lighting, power, single-line diagrams, panel schedules and site electrical drawings to build clean, traceable counts and feeder/branch-run measurements.',
      units: ['EA', 'LF', 'LOT'],
      scope: [
        'Interior & exterior lighting fixtures, poles, bases, exit signs and controls',
        'Switchgear, main distribution panels, sub-panels, transformers and disconnects',
        'Conduit (EMT, PVC, rigid), wireways, cable trays and feeder conductors',
        'Receptacles, switches, GFCI/AFCI devices, floor boxes and occupancy sensors',
        'Branch-circuit homerun & device-to-device wiring measurements',
        'Fire alarm, data/telecom rough-in, grounding and trenching coordination'
      ],
      deliverables: [
        'Itemized electrical takeoff by fixture type, gear & circuit run',
        'Marked-up lighting & power plans on request',
        'Pre-takeoff RFI log for panel schedule & fixture conflicts',
        'Electrical supply house RFQ tabulation (4+ vendors)',
        'Material pricing & labour-unit cost estimating',
        'Fast addenda updates within 1–2 days'
      ],
      defaultScopeOption: 'Full Multi-Division Package'
    },
    masonry: {
      number: 'SERVICE 10',
      csi: 'CSI DIVISION 04 · MASONRY',
      title: 'Masonry Estimating',
      lead: 'Accurate CMU, brick, stone veneer, mortar, grout and reinforcement takeoffs organized by wall type, bond pattern and elevation.',
      overview: 'We measure gross and net masonry areas with opening deductions, lintels, bond beams, control joints and flashing details—giving your estimators dependable unit counts and mason crew hours.',
      units: ['SF', 'EA', 'CY', 'LF', 'TON'],
      scope: [
        'Standard, split-face, burnished and acoustic CMU block by width (4"–12")',
        'Face brick, thin brick, cast stone, cultured stone and natural stone veneer',
        'Bond beams, precast/steel lintels, sills, copings and masonry columns',
        'Mortar, grout fill (solid & partial), masonry rebar and horizontal joint reinforcement',
        'Wall ties, anchors, cavity insulation, weep holes and thru-wall flashing',
        'Scaffolding, masonry cleaning, sealers and cold-weather protection allowances'
      ],
      deliverables: [
        'Elevation & wall-type masonry takeoff workbook (block/brick counts)',
        'Mortar, grout & reinforcement volume summaries',
        'Pre-takeoff RFI log for structural & architectural masonry details',
        'Local masonry yard & supplier RFQ comparison',
        'Material & mason labour production rate cost estimate',
        'Bid summary & addenda delta updates'
      ],
      defaultScopeOption: 'Division 04 — Masonry'
    },
    'drywall-studwall': {
      number: 'SERVICE 11',
      csi: 'CSI DIVISION 09 · GYPSUM BOARD & METAL/WOOD FRAMING',
      title: 'Drywall & Studwall Estimating',
      lead: 'Partition-by-partition metal/wood stud framing and gypsum board takeoffs sorted by wall type, height, gauge and fire/acoustic rating.',
      overview: 'We measure every partition type to deck or ceiling height, separating regular, moisture-resistant, impact-resistant and Type X fire-rated boards along with tracks, studs, corners and finish levels (Level 1–5).',
      units: ['SF', 'LF', 'EA'],
      scope: [
        'Light-gauge metal studs & tracks by width, gauge and spacing (16"/24" OC)',
        'Wood stud framing, top/bottom plates, headers, blocking and backing',
        'Gypsum board (regular, Type X, mold/moisture resistant, abuse/impact rated)',
        'Shaft walls, fire-rated corridors, soffits, bulkheads and furring channels',
        'Corner beads, J-beads, control joints, resilient channels and acoustic sealants',
        'Taping, joint compound and Level 1 through Level 5 finish breakouts'
      ],
      deliverables: [
        'Wall-type & height-wise framing and drywall takeoff workbook',
        'Sheet counts, stud/track linear footage & fastener summaries',
        'Color-coded marked-up partition plans on request',
        'Local drywall supply house RFQ tabulation (4+ vendors)',
        'Material pricing & framer/hanger/taper labour production rates',
        'Clean bid summary & addenda revision updates'
      ],
      defaultScopeOption: 'Division 09 — Finishes'
    }
  };

  function renderServiceDetail() {
    const root = document.getElementById('service-detail-root');
    if (!root) return;

    const params = new URLSearchParams(window.location.search);
    const slug = params.get('service') || 'concrete';
    const data = SERVICES[slug] || SERVICES.concrete;

    document.title = `${data.title} — Sri Varu & Co. Preconstruction & Estimating`;

    const setText = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };

    setText('sd-breadcrumb', data.title);
    setText('sd-csi', `${data.number} · ${data.csi}`);
    setText('sd-title', data.title);
    setText('sd-lead', data.lead);
    setText('sd-overview', data.overview);

    const unitsEl = document.getElementById('sd-units');
    if (unitsEl) {
      unitsEl.innerHTML = data.units
        .map((u) => `<span class="unit-tag"><strong>${u}</strong></span>`)
        .join('');
    }

    const scopeEl = document.getElementById('sd-scope-list');
    if (scopeEl) {
      scopeEl.innerHTML = data.scope.map((item) => `<li>${item}</li>`).join('');
    }

    const delivEl = document.getElementById('sd-deliverables-list');
    if (delivEl) {
      delivEl.innerHTML = data.deliverables
        .map(
          (item) =>
            `<li class="deliverable-item">` +
            `<span class="check-circle" aria-hidden="true">` +
            `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>` +
            `</span><span>${item}</span></li>`
        )
        .join('');
    }

    const ctaBtn = document.getElementById('sd-request-btn');
    if (ctaBtn) {
      ctaBtn.addEventListener('click', () => {
        try {
          sessionStorage.setItem('srivaru_service_note', `Requested Service: ${data.title}`);
        } catch (_err) {
          // Ignore storage errors
        }
      });
    }

    const otherEl = document.getElementById('sd-other-services');
    if (otherEl) {
      otherEl.innerHTML = Object.entries(SERVICES)
        .map(([key, item]) => {
          const active = key === slug ? ' is-active' : '';
          return `<a class="filter-tab${active}" href="service-detail.html?service=${key}">${item.title.replace(' Estimating', '').replace(' & Estimating', '')}</a>`;
        })
        .join('');
    }
  }

  document.addEventListener('DOMContentLoaded', renderServiceDetail);
})();
