/* ==========================================================================
   Academic & Open-Science Dataset — Dr Adnan Ahmad Qazi
   ========================================================================== */

window.QAZI_DATA = {
  profile: {
    name: "Dr Adnan Ahmad Qazi",
    credentials: "PhD Zoology (Ecotoxicology)",
    role: "Assistant Professor of Zoology & Aquatic Ecotoxicologist (BPS-19)",
    institution: "Cholistan University of Veterinary and Animal Sciences (CUVAS), Bahawalpur, Pakistan",
    email: "qadnanahmad@gmail.com",
    orcid: "0000-0002-8446-8342",
    orcidUrl: "https://orcid.org/0000-0002-8446-8342",
    scopusId: "59158123200",
    scopusUrl: "https://www.scopus.com/authid/detail.uri?authorId=59158123200",
    linkedinUrl: "https://www.linkedin.com/in/qazi-adnan-ahmad-b6aab3a6",
    githubUrl: "https://github.com/adnanahmadqazipk",
    cvPdfPath: "assets/CV_Dr_Adnan_Ahmad_Qazi_Public.pdf",
    iucnPlainText: "Member, IUCN CEC, CAC and WCPA (2026–2029)",
    updated: "December 2026"
  },

  barrages: [
    {
      id: "head-islam",
      name: "Head Islam",
      subtitle: "Islam Headworks · Sutlej River",
      region: "Bahawalpur / Vehari Corridor, Punjab",
      coords: [29.82639, 72.54917],
      dms: "29°49′35″ N, 72°32′57″ E",
      river: "Sutlej River",
      summary:
        "Lower Sutlej monitoring node spanning seasonal water-quality shifts, sediment trace-metal enrichment, and dietary health risk assessment in carnivorous and detritivorous freshwater fishes.",
      species: [
        { name: "Sperata seenghala", guild: "Carnivore / Catfish" },
        { name: "Cirrhinus mrigala", guild: "Benthic Detritivore" },
        { name: "Wallago attu", guild: "Apex Piscivore" }
      ],
      matrices: [
        "Surface water",
        "Riverbed sediment",
        "Dorsal muscle",
        "Liver tissue"
      ],
      dois: [
        {
          doi: "10.5281/zenodo.20009805",
          repo: "Zenodo",
          label: "Heavy metals, water quality & health risk in Sperata seenghala, Head Islam (Qazi & Malik, 2026)"
        },
        {
          doi: "10.1594/PANGAEA.997450",
          repo: "PANGAEA",
          label: "Surface sediment heavy metals & contamination/geoaccumulation indices, four barrages (Sehr & Qazi, 2026)"
        },
        {
          doi: "10.1594/PANGAEA.997463",
          repo: "PANGAEA",
          label: "Heavy metals in liver & dorsal muscle of C. mrigala and W. attu, four barrages (Sehr & Qazi, 2026)"
        },
        {
          doi: "10.1594/PANGAEA.997465",
          repo: "PANGAEA",
          label: "Sediment-to-tissue BAFs & predator:detritivore ratios, four barrages (Sehr & Qazi, 2026)"
        }
      ]
    },
    {
      id: "head-sulemanki",
      name: "Head Sulemanki",
      subtitle: "Sulemanki Headworks · Sutlej River",
      region: "Okara / Bahawalnagar Corridor, Punjab",
      coords: [30.3775, 73.86667],
      dms: "30°22′39″ N, 73°52′00″ E",
      river: "Sutlej River",
      summary:
        "Upper-corridor Sutlej reference and monitoring site included in the four-barrage comparative study of sediment heavy-metal enrichment, tissue bioaccumulation, and trophic transfer ratios.",
      species: [
        { name: "Cirrhinus mrigala", guild: "Benthic Detritivore" },
        { name: "Wallago attu", guild: "Apex Piscivore" }
      ],
      matrices: [
        "Surface sediment",
        "Dorsal muscle",
        "Liver tissue"
      ],
      dois: [
        {
          doi: "10.1594/PANGAEA.997450",
          repo: "PANGAEA",
          label: "Surface sediment heavy metals & contamination/geoaccumulation indices, four barrages (Sehr & Qazi, 2026)"
        },
        {
          doi: "10.1594/PANGAEA.997463",
          repo: "PANGAEA",
          label: "Heavy metals in liver & dorsal muscle of C. mrigala and W. attu, four barrages (Sehr & Qazi, 2026)"
        },
        {
          doi: "10.1594/PANGAEA.997465",
          repo: "PANGAEA",
          label: "Sediment-to-tissue BAFs & predator:detritivore ratios, four barrages (Sehr & Qazi, 2026)"
        }
      ]
    },
    {
      id: "head-panjnad",
      name: "Head Panjnad",
      subtitle: "Panjnad Headworks · Five-River Confluence",
      region: "Bahawalpur / Muzaffargarh Corridor, South Punjab",
      coords: [29.34646, 71.01986],
      dms: "29°20′47″ N, 71°01′12″ E",
      river: "Panjnad River",
      summary:
        "Primary intensive field observatory at the confluence of Punjab's five rivers—hosting multi-season heavy-metal bioaccumulation, ATR-FTIR microplastic polymer profiling, and Q1 peer-reviewed freshwater fish studies.",
      species: [
        { name: "Labeo rohita", guild: "Column Herbivore / Carp" },
        { name: "Cirrhinus mrigala", guild: "Benthic Detritivore" },
        { name: "Wallago attu", guild: "Apex Piscivore" },
        { name: "Catla catla", guild: "Surface Planktivore / Major Carp" }
      ],
      matrices: [
        "Surface water",
        "Riverbed sediment",
        "Dorsal muscle & liver",
        "Gastrointestinal tract",
        "ATR-FTIR microplastics"
      ],
      dois: [
        {
          doi: "10.1594/PANGAEA.995293",
          repo: "PANGAEA",
          label: "Seasonal heavy-metal bioaccumulation in L. rohita & C. mrigala, Head Panjnad bundle (Majeed et al., 2026)"
        },
        {
          doi: "10.1594/PANGAEA.995243",
          repo: "PANGAEA",
          label: "Microplastics in W. attu gut, surface water & sediment, Head Panjnad bundle (Bibi & Qazi, 2026)"
        },
        {
          doi: "10.1594/PANGAEA.995257",
          repo: "PANGAEA",
          label: "ATR-FTIR polymer characterisation of microplastics, Head Panjnad (Bibi & Qazi, 2026)"
        },
        {
          doi: "10.1594/PANGAEA.997450",
          repo: "PANGAEA",
          label: "Surface sediment heavy metals & geoaccumulation indices, four barrages (Sehr & Qazi, 2026)"
        },
        {
          doi: "10.1594/PANGAEA.997463",
          repo: "PANGAEA",
          label: "Heavy metals in liver & dorsal muscle of C. mrigala and W. attu, four barrages (Sehr & Qazi, 2026)"
        },
        {
          doi: "10.1594/PANGAEA.997465",
          repo: "PANGAEA",
          label: "Sediment-to-tissue BAFs & predator:detritivore ratios, four barrages (Sehr & Qazi, 2026)"
        },
        {
          doi: "10.5281/zenodo.19999967",
          repo: "Zenodo",
          label: "Summary statistics of microplastics in water, sediment & Cirrhinus mrigala, Head Panjnad (Qazi & Qadeer, 2026)"
        },
        {
          doi: "10.3390/fishes10050198",
          repo: "Fishes (Q1)",
          label: "Peer-reviewed Q1 paper: Microplastics in freshwater fishes from Panjnad Barrage (Raheel, Qazi et al., 2025)"
        }
      ]
    },
    {
      id: "taunsa-barrage",
      name: "Taunsa Barrage",
      subtitle: "Indus River · Ramsar Wetland & Wildlife Sanctuary",
      region: "Dera Ghazi Khan / Muzaffargarh, Punjab",
      coords: [30.5128, 70.8492],
      dms: "30°30′46″ N, 70°50′57″ E",
      river: "Indus River",
      summary:
        "Internationally designated Ramsar wetland on the mainstem Indus River—studied for sediment geochemistry, heavy-metal trophic bioaccumulation, microplastic tissue distribution, and dietary consumer health risk.",
      species: [
        { name: "Cirrhinus mrigala", guild: "Benthic Detritivore" },
        { name: "Wallago attu", guild: "Apex Piscivore" },
        { name: "Labeo rohita", guild: "Column Herbivore / Carp" }
      ],
      matrices: [
        "Surface sediment",
        "Dorsal muscle",
        "Liver tissue",
        "Tissue-specific microplastics"
      ],
      dois: [
        {
          doi: "10.1594/PANGAEA.997450",
          repo: "PANGAEA",
          label: "Surface sediment heavy metals & contamination/geoaccumulation indices, four barrages (Sehr & Qazi, 2026)"
        },
        {
          doi: "10.1594/PANGAEA.997463",
          repo: "PANGAEA",
          label: "Heavy metals in liver & dorsal muscle of C. mrigala and W. attu, four barrages (Sehr & Qazi, 2026)"
        },
        {
          doi: "10.1594/PANGAEA.997465",
          repo: "PANGAEA",
          label: "Sediment-to-tissue BAFs & predator:detritivore ratios, four barrages (Sehr & Qazi, 2026)"
        },
        {
          doi: "10.5281/zenodo.23042122",
          repo: "Zenodo (Code)",
          label: "Regression code for cadmium-dominated sediment enrichment & tissue burdens at four barrages (Qazi, 2026)"
        }
      ]
    }
  ],

  openScience: [
    {
      id: "ds-01",
      category: "dataset",
      categoryLabel: "Dataset",
      title: "Heavy metals in liver and dorsal muscle of Cirrhinus mrigala and Wallago attu, four Indus Basin barrages",
      authors: "Sehr & Qazi (2026)",
      repo: "PANGAEA",
      doi: "10.1594/PANGAEA.997463",
      license: "CC BY 4.0",
      sites: ["Head Islam", "Head Sulemanki", "Head Panjnad", "Taunsa Barrage"],
      tags: ["Cirrhinus mrigala", "Wallago attu", "Liver & Muscle"]
    },
    {
      id: "ds-02",
      category: "dataset",
      categoryLabel: "Dataset",
      title: "Sediment heavy metals and contamination/geoaccumulation indices, four Indus Basin barrages",
      authors: "Sehr & Qazi (2026)",
      repo: "PANGAEA",
      doi: "10.1594/PANGAEA.997450",
      license: "CC BY 4.0",
      sites: ["Head Islam", "Head Sulemanki", "Head Panjnad", "Taunsa Barrage"],
      tags: ["Surface Sediment", "Contamination Indices", "Heavy Metals"]
    },
    {
      id: "ds-03",
      category: "dataset",
      categoryLabel: "Dataset",
      title: "Sediment-to-tissue bioaccumulation factors and predator:detritivore ratios, four barrages",
      authors: "Sehr & Qazi (2026)",
      repo: "PANGAEA",
      doi: "10.1594/PANGAEA.997465",
      license: "CC BY 4.0",
      sites: ["Head Islam", "Head Sulemanki", "Head Panjnad", "Taunsa Barrage"],
      tags: ["BAF", "Predator:Detritivore Ratios", "Cirrhinus mrigala", "Wallago attu"]
    },
    {
      id: "ds-04",
      category: "dataset",
      categoryLabel: "Dataset",
      title: "Seasonal heavy-metal bioaccumulation in Labeo rohita and Cirrhinus mrigala, Head Panjnad (bundle)",
      authors: "Majeed, Latif, Naqvi, Qazi et al. (2026)",
      repo: "PANGAEA",
      doi: "10.1594/PANGAEA.995293",
      license: "CC BY 4.0",
      sites: ["Head Panjnad"],
      tags: ["Labeo rohita", "Cirrhinus mrigala", "Seasonal Bundle"]
    },
    {
      id: "ds-05",
      category: "dataset",
      categoryLabel: "Dataset",
      title: "Seasonal heavy-metal bioaccumulation, Head Panjnad (dataset)",
      authors: "Majeed, Latif, Naqvi, Qazi et al. (2026)",
      repo: "PANGAEA",
      doi: "10.1594/PANGAEA.995398",
      license: "CC BY 4.0",
      sites: ["Head Panjnad"],
      tags: ["Labeo rohita", "Cirrhinus mrigala", "Seasonal Dataset"]
    },
    {
      id: "ds-06",
      category: "dataset",
      categoryLabel: "Dataset",
      title: "Biometric data of Labeo rohita and Cirrhinus mrigala, Head Panjnad",
      authors: "Majeed, Latif, Naqvi, Qazi et al. (2026)",
      repo: "PANGAEA",
      doi: "10.1594/PANGAEA.995396",
      license: "CC BY 4.0",
      sites: ["Head Panjnad"],
      tags: ["Labeo rohita", "Cirrhinus mrigala", "Biometrics"]
    },
    {
      id: "ds-07",
      category: "dataset",
      categoryLabel: "Dataset",
      title: "Microplastics in Wallago attu gut, surface water and sediment, Head Panjnad (bundle)",
      authors: "Bibi & Qazi (2026)",
      repo: "PANGAEA",
      doi: "10.1594/PANGAEA.995243",
      license: "CC BY 4.0",
      sites: ["Head Panjnad"],
      tags: ["Wallago attu", "Microplastics", "Multi-Matrix Bundle"]
    },
    {
      id: "ds-08",
      category: "dataset",
      categoryLabel: "Dataset",
      title: "Microplastics in the gastrointestinal tracts of Wallago attu, Head Panjnad",
      authors: "Bibi & Qazi (2026)",
      repo: "PANGAEA",
      doi: "10.1594/PANGAEA.995265",
      license: "CC BY 4.0",
      sites: ["Head Panjnad"],
      tags: ["Wallago attu", "GI Tract", "Microplastics"]
    },
    {
      id: "ds-09",
      category: "dataset",
      categoryLabel: "Dataset",
      title: "Microplastics in surface water, Head Panjnad",
      authors: "Bibi & Qazi (2026)",
      repo: "PANGAEA",
      doi: "10.1594/PANGAEA.995263",
      license: "CC BY 4.0",
      sites: ["Head Panjnad"],
      tags: ["Surface Water", "Microplastics"]
    },
    {
      id: "ds-10",
      category: "dataset",
      categoryLabel: "Dataset",
      title: "Microplastics in riverbed sediment, Head Panjnad",
      authors: "Bibi & Qazi (2026)",
      repo: "PANGAEA",
      doi: "10.1594/PANGAEA.995264",
      license: "CC BY 4.0",
      sites: ["Head Panjnad"],
      tags: ["Riverbed Sediment", "Microplastics"]
    },
    {
      id: "ds-11",
      category: "dataset",
      categoryLabel: "Dataset",
      title: "FTIR polymer characterisation of microplastics, Head Panjnad",
      authors: "Bibi & Qazi (2026)",
      repo: "PANGAEA",
      doi: "10.1594/PANGAEA.995257",
      license: "CC BY 4.0",
      sites: ["Head Panjnad"],
      tags: ["FTIR", "Polymer Characterisation", "Microplastics"]
    },
    {
      id: "ds-12",
      category: "dataset",
      categoryLabel: "Dataset",
      title: "Heavy metals, water quality and health risk in Sperata seenghala, Head Islam, Sutlej River",
      authors: "Qazi & Malik (2026)",
      repo: "Zenodo",
      doi: "10.5281/zenodo.20009805",
      license: "CC BY 4.0",
      sites: ["Head Islam"],
      tags: ["Sperata seenghala", "Sutlej River", "Health Risk"]
    },
    {
      id: "ds-13",
      category: "dataset",
      categoryLabel: "Dataset",
      title: "Summary statistics of microplastics in water, sediment and Cirrhinus mrigala, Head Panjnad",
      authors: "Qazi & Qadeer (2026)",
      repo: "Zenodo",
      doi: "10.5281/zenodo.19999967",
      license: "CC BY 4.0",
      sites: ["Head Panjnad"],
      tags: ["Cirrhinus mrigala", "Microplastics", "Water & Sediment"]
    },
    {
      id: "code-01",
      category: "code",
      categoryLabel: "Python Code",
      title: "Epigenetic Persistence Factor (EPF): supporting information and Python implementation, v1.0.0",
      authors: "Qazi, A.A. (2026)",
      repo: "Zenodo",
      doi: "10.5281/zenodo.23010157",
      license: "Open Source",
      sites: ["Computational Modelling"],
      tags: ["Python", "Ecotoxicology Model", "Population Recovery"]
    },
    {
      id: "code-02",
      category: "code",
      categoryLabel: "Python Code",
      title: "Regression code for cadmium-dominated sediment enrichment and tissue burdens at four Indus Basin barrages, v1.0.0",
      authors: "Qazi, A.A. (2026)",
      repo: "Zenodo",
      doi: "10.5281/zenodo.23042122",
      license: "Open Source",
      sites: ["Head Islam", "Head Sulemanki", "Head Panjnad", "Taunsa Barrage"],
      tags: ["Python", "Cadmium", "Reproducible Analysis"]
    },
    {
      id: "code-03",
      category: "code",
      categoryLabel: "Python Code",
      title: "Reproducible Code & Audit Release (v1.1): Two-Ceiling Screen for Metal Recovery from Dilute Water",
      authors: "Qazi, A.A. (2026) · Supporting accepted review in Journal of Water Process Engineering (JWPE-D-26-09132R2 / JWPE 111413)",
      repo: "Zenodo",
      doi: "10.5281/zenodo.25408556",
      conceptDoi: "10.5281/zenodo.22887980",
      predecessorDoi: "10.5281/zenodo.22887981",
      license: "MIT / CC BY 4.0",
      summary: "Open-source calculation and plotting package (code/two_ceiling_r1.py, code/figures_r1.py, data/two_ceiling_r1_results.json; Code MIT · Data CC BY 4.0) reproducing worked-example mass-balance ceilings, sensitivity checks, and 24-study fixed-bed audit metadata for Capacity is a ceiling, not a forecast.",
      sites: ["Water Treatment Modelling", "24-Study Fixed-Bed Audit"],
      tags: ["Python", "MIT / CC BY 4.0", "Mass-Balance Ceilings", "JWPE 111413"]
    },
    {
      id: "manual-01",
      category: "manual",
      categoryLabel: "Course Manual",
      title: "ZOOL 710 Shrimp Farming: course manual (43 pp.)",
      authors: "Qazi, A.A. (2026)",
      repo: "Zenodo",
      doi: "10.5281/zenodo.24631011",
      license: "CC BY-NC-SA 4.0",
      sites: ["Open Educational Resource"],
      tags: ["MPhil Zoology", "Aquaculture", "OER Teaching Manual"]
    },
    {
      id: "policy-01",
      category: "policy",
      categoryLabel: "Policy Paper",
      title: "What would be needed to trace aquafeed lots to fish harvests in Punjab: regulatory provisions, evidentiary gaps, and the minimum surveillance dataset (Version 1.0)",
      authors: "Qazi, A.A. (2026)",
      repo: "Zenodo",
      doi: "10.5281/zenodo.24651121",
      license: "CC BY 4.0",
      sites: ["Punjab Aquafeed Policy"],
      tags: ["Working Paper", "Food Safety Governance", "Traceability"]
    }
  ],

  selectedPublications: [
    {
      year: "2026",
      status: "published",
      title: "From exposure to effect: oxidative stress biomarkers as chemical–biological indicators of heavy metal toxicity in freshwater fish",
      authors: "Qazi, A.A.",
      journal: "Journal of Applied Toxicology (Wiley)",
      badge: "Sole author · IF 3.1 · Q2",
      doi: "10.1002/jat.70467"
    },
    {
      year: "2025",
      status: "published",
      title: "Unveiling the microplastics menace in freshwater fishes: evidence from the Panjnad Barrage, South Punjab, Pakistan",
      authors: "Raheel, S.M.M.U.D., Qazi, A.A., Latif, M., Naz, H., Waqas, Y. & Lackner, M.",
      journal: "Fishes, 10(5), 198",
      badge: "Co-corresponding · IF 2.9 · Q1",
      doi: "10.3390/fishes10050198"
    },
    {
      year: "2023",
      status: "published",
      title: "Incidence of dog bite injuries and its associated factors in Punjab province of Pakistan",
      authors: "Alfahad, M., Butt, F., Aslam, M.A., Abbas, T. & Qazi, A.A.",
      journal: "Science in One Health, 1, 100007",
      badge: "Senior author · IF 9.3 · Q1",
      doi: "10.1016/j.soh.2023.100007"
    },
    {
      year: "2023",
      status: "published",
      title: "The level and distribution of selected organochlorine pesticides in water of River Satluj, Pakistan",
      authors: "Qazi, A.A., Ali, M., Latif, M., Naqvi, S.A.A. et al.",
      journal: "Brazilian Journal of Biology, 83, e246776",
      badge: "First author · IF 1.5 · Q2",
      doi: "10.1590/1519-6984.246776"
    },
    {
      year: "2022",
      status: "published",
      title: "Presence of selected organochlorine pesticides in sediments and biota of River Satluj, Pakistan: first report",
      authors: "Qazi, A.A., Ali, M., Jabeen, F., Iqbal, R. et al.",
      journal: "Brazilian Journal of Biology, 83, e243905",
      badge: "First author · IF 1.5 · Q2",
      doi: "10.1590/1519-6984.243905"
    },
    {
      year: "2026",
      status: "accepted",
      title: "Heavy metal burden in edible tissues of Catla catla and implications for food safety: a case study from Head Panjnad, Punjab",
      authors: "Qazi, A.A. (corresponding), Altaf, M.U., Wadood, F., Munawar, S.H., Sahar, Z., Waqas, Y., Farooq, Z., Awais, M. et al.",
      journal: "Pakistan Journal of Scientific and Industrial Research, Series B: Biological Sciences (PCSIR, Karachi)",
      badge: "Corresponding · Accepted (Dec 2026)",
      note: "Ref: PJSIR-11380-BA-4386 · Expected 2027–2028",
      doi: null
    },
    {
      year: "2026",
      status: "accepted",
      title: "Capacity is a ceiling, not a forecast: a critical review of feed and equilibrium limits on biosorbent metal recovery from dilute water",
      authors: "Qazi, A.A.",
      journal: "Journal of Water Process Engineering (Elsevier)",
      badge: "Sole author · Accepted (Dec 2026)",
      note: "Ref: JWPE-D-26-09132R2 / JWPE 111413 (in press; publisher DOI pending proofs)",
      codeDoi: "10.5281/zenodo.25408556",
      doi: null
    },
    {
      year: "2026",
      status: "accepted",
      title: "Human health risk assessment from heavy-metal contamination in common carp (Cyprinus carpio) from Taunsa Barrage, Pakistan",
      authors: "Mursaleen, M., Lateef, M., Naqvi, S.A.A., Sahar, Z., Farooq, Z., Awais, M. et al. (senior author: Qazi, A.A.)",
      journal: "Pakistan Journal of Scientific and Industrial Research, Series B",
      badge: "Senior author · Accepted (Aug 2026)",
      note: "(PJSIR-11376-BA/4382; expected 2027–2028)",
      doi: null
    }
  ],

  latestNews: [
    {
      id: "news-zenodo-two-ceiling-v1-1",
      date: "19 Dec 2026",
      outlet: "Zenodo Open Code · JWPE 111413",
      tag: "Code v1.1",
      title: "Reproducible Code & Audit Release (v1.1): Two-Ceiling Screen for Metal Recovery from Dilute Water",
      excerpt: "MIT-licensed Python package (code/two_ceiling_r1.py, figures_r1.py, 24-study fixed-bed audit metadata) supporting Journal of Water Process Engineering (JWPE-D-26-09132R2 / JWPE 111413). Concept DOI: 10.5281/zenodo.22887980.",
      actionLabel: "Open Zenodo Release v1.1 ↗",
      url: "https://zenodo.org/records/25408556"
    },
    {
      id: "news-sutlej-book-2026-12-17",
      date: "17 Dec 2026",
      outlet: "The Daily Sutlej · Bahawalpur",
      tag: "Urdu Press",
      title: "Book Launch Feature: Apne Hi Wirse Ke Kirayadar (112 pp.)",
      excerpt: "Regional daily coverage (Vol. 57, No. 286) highlighting Dr Qazi's personal-capacity Urdu non-fiction book on cultural heritage and human dignity in the age of AI.",
      actionLabel: "Inspect Clipping ↗",
      pressId: "press-sutlej-book-2026-12-17"
    },
    {
      id: "news-humsub-2026-12-16",
      date: "16 Dec 2026",
      outlet: "HumSub Online · Urdu Essay",
      tag: "Published",
      title: "From Lake Valencia to the Sutlej River: When Humans Alter the Course of Water",
      urduTitle: "جھیل ویلنشیا سے دریائے ستلج تک: جب انسان پانی کا راستہ بدلتا ہے",
      excerpt: "Connects Alexander von Humboldt's 1800 Lake Valencia observations to Bahawalpur's dry Sutlej River after the Sutlej Valley Project and Indus Waters Treaty.",
      actionLabel: "Read on HumSub ↗",
      url: "https://humsub.com.pk/n/64483/2026/12/16/dr-adnan-ahmad-qazi/"
    },
    {
      id: "news-pjsir-catla-2026-12-16",
      date: "16 Dec 2026",
      outlet: "PJSIR Series B · PCSIR Karachi",
      tag: "Paper Accepted",
      title: "Catla catla Heavy-Metal Food-Safety Study Accepted (Head Panjnad)",
      excerpt: "Corresponding-author manuscript (PJSIR-11380-BA-4386) on heavy metal burden in edible tissues accepted for publication (expected issue 2027–2028).",
      actionLabel: "View Acceptance Notice ↗",
      pressId: "press-pjsir-catla-2026-12-16"
    },
    {
      id: "news-kainat-book-2026-12-16",
      date: "16 Dec 2026",
      outlet: "Daily Kainat · Bahawalpur",
      tag: "Book Review",
      title: "Critical Review of Apne Hi Wirse Ke Kirayadar (Vol. 81, No. 271)",
      excerpt: "In-depth literary review examining cultural memory, moral agency, and human dignity in the age of algorithms (personal capacity).",
      actionLabel: "Inspect Review Clipping ↗",
      pressId: "press-kainat-book-2026-12-16"
    },
    {
      id: "news-minute-mirror-2026-12-01",
      date: "1 Dec 2026",
      outlet: "Minute Mirror · National Op-Ed",
      tag: "Science Policy",
      title: "Pakistan's environmental data doesn't need more journals",
      excerpt: "National op-ed proposing three practical regulatory-review mechanisms downstream of public-sector environmental research (personal capacity).",
      actionLabel: "Read Featured Op-Ed →",
      href: "writing-media.html#featured-minute-mirror"
    },
    {
      id: "news-patent-1108-2026",
      date: "20–26 Nov 2026",
      outlet: "IPO-Pakistan & Daily The Climax",
      tag: "Patent Pending",
      title: "Provisional Patent 1108/2026: Date-Seed Carbonaceous Feed Additive",
      excerpt: "Personal-capacity provisional patent filing for reducing dietary Pb, Cd, and As bioaccessibility in farmed fish, featured in regional English & Urdu press.",
      actionLabel: "View Innovation Slides →",
      href: "service.html#press-date-seed"
    }
  ],

  pressGallery: [
    {
      id: "press-zenodo-two-ceiling-v1-1-2026-12-19",
      category: "patent",
      categoryLabel: "Announcements, IP & Credentials",
      outlet: "Zenodo · Open Code Release v1.1",
      date: "19 Dec 2026",
      title: "Open Code Release (v1.1): Two-Ceiling Screen for Metal Recovery from Dilute Water",
      caption: "Reproducible calculation and plotting package (code/two_ceiling_r1.py, code/figures_r1.py, data/two_ceiling_r1_results.json; Code MIT · Data CC BY 4.0) supporting the accepted Journal of Water Process Engineering review (JWPE-D-26-09132R2 / JWPE 111413). v1.1 DOI: 10.5281/zenodo.25408556 · Concept DOI: 10.5281/zenodo.22887980.",
      image: "assets/images/zenodo-two-ceiling-v1-1-2026-12-19.jpg",
      pdf: null,
      url: "https://zenodo.org/records/25408556",
      urlLabel: "Open Zenodo v1.1 ↗",
      badge: "Open Code v1.1 · Zenodo"
    },
    {
      id: "press-sutlej-book-2026-12-17",
      category: "urdu",
      categoryLabel: "Urdu Science, Book & Cultural Outreach",
      outlet: "The Daily Sutlej, Bahawalpur (Urdu)",
      date: "17 Dec 2026",
      title: "Book Publication Feature: Apne Hi Wirse Ke Kirayadar Published (112 pp.)",
      caption: "Press report in The Daily Sutlej (Vol. 57, No. 286; Bahawalpur, Bahawalnagar & Lodhran) announcing Dr Adnan Ahmad Qazi's Urdu non-fiction book on cultural heritage and human values in the age of AI (personal capacity).",
      image: "assets/press/sutlej-book-launch-2026-12-17.jpg",
      pdf: null,
      badge: "Urdu Book · Press Feature"
    },
    {
      id: "press-humsub-2026-12-16",
      category: "urdu",
      categoryLabel: "Urdu Science, Book & Cultural Outreach",
      outlet: "HumSub Online (Urdu)",
      date: "16 Dec 2026",
      title: "From Lake Valencia to the Sutlej River: When Humans Alter the Course of Water",
      urduTitle: "جھیل ویلنشیا سے دریائے ستلج تک: جب انسان پانی کا راستہ بدلتا ہے",
      caption: "Urdu environmental-history essay on HumSub pairing a translation and synthesis of Alexander von Humboldt's 1800 Lake Valencia observations with Bahawalpur's dry Sutlej River after the Sutlej Valley Project and 1960 Indus Waters Treaty (personal capacity).",
      image: null,
      pdf: null,
      url: "https://humsub.com.pk/n/64483/2026/12/16/dr-adnan-ahmad-qazi/",
      urlLabel: "Read on HumSub ↗",
      badge: "HumSub · Online Essay"
    },
    {
      id: "press-kainat-book-2026-12-16",
      category: "urdu",
      categoryLabel: "Urdu Science, Book & Cultural Outreach",
      outlet: "Daily Kainat, Bahawalpur (Urdu)",
      date: "16 Dec 2026",
      title: "Book Review: Apne Hi Wirse Ke Kirayadar — Algorithm ke Ahd mein Insani Waqar aur Tehzeebi Hafizay ka Noha",
      caption: "Critical book review in Daily Kainat (Vol. 81, No. 271) examining Dr Qazi's 112-page Urdu book on tradition, cultural memory, and artificial intelligence (personal capacity).",
      image: "assets/press/kainat-book-review-2026-12-16.jpg",
      pdf: null,
      badge: "Urdu Book · Critical Review"
    },
    {
      id: "press-pjsir-catla-2026-12-16",
      category: "patent",
      categoryLabel: "Announcements, IP & Credentials",
      outlet: "Pakistan Journal of Scientific & Industrial Research (Series B)",
      date: "16 Dec 2026",
      title: "Paper Accepted: Heavy Metal Burden in Edible Tissues of Catla catla — Head Panjnad, Punjab",
      caption: "Corresponding-author manuscript (PJSIR-11380-BA-4386) accepted by PJSIR Series B: Biological Sciences (PCSIR, Karachi); expected issue 2027–2028.",
      image: "assets/images/pjsir-catla-accepted-2026-12-16.jpg",
      pdf: null,
      badge: "Paper Accepted · PJSIR"
    },
    {
      id: "press-dawn-2026-03-03",
      category: "english",
      categoryLabel: "National & English Press",
      outlet: "Dawn",
      date: "3 Mar 2026",
      title: "“Hazardous level of microplastics” found in fish specimens",
      caption: "National press coverage of Indus Basin freshwater fish microplastics findings across Panjnad and Taunsa barrages.",
      image: "assets/press/dawn-2026-03-03.jpg",
      pdf: null,
      badge: "National Daily"
    },
    {
      id: "press-br-2026-03-12",
      category: "english",
      categoryLabel: "National & English Press",
      outlet: "Business Recorder (Editorial)",
      date: "12 Mar 2026",
      title: "Microplastics menace in rivers",
      caption: "Lead editorial citing Dr Qazi's CUVAS research on microplastic contamination in freshwater fish from Panjnad and Taunsa barrages.",
      /* Drop assets/press/business-recorder-2026-03-12.jpg here if a preview scan is added later */
      image: null,
      credentialHeader: true,
      headerKicker: "Editorial · PDF",
      pdf: "assets/press/business-recorder-2026-03-12.pdf",
      badge: "Editorial · PDF"
    },
    {
      id: "press-climax-2026-11-09",
      category: "english",
      categoryLabel: "National & English Press",
      outlet: "Daily The Climax, Bahawalpur",
      date: "9 Nov 2026",
      title: "The Silent Poison in Our Rivers",
      caption: "Plain-language feature translating the 2026 Journal of Applied Toxicology review on oxidative-stress biomarkers and heavy-metal toxicity.",
      image: "assets/press/climax-silent-poison-2026-11-09.jpg",
      pdf: null,
      badge: "Science Feature"
    },
    {
      id: "press-climax-2026-09-19",
      category: "english",
      categoryLabel: "National & English Press",
      outlet: "Daily The Climax, Bahawalpur",
      date: "19 Sep 2026",
      title: "CUVAS Places Three New Indus Basin Datasets on PANGAEA",
      caption: "Coverage of the four-barrage Indus Basin heavy-metal sediment, tissue, and bioaccumulation datasets published on PANGAEA.",
      image: "assets/press/climax-pangaea-2026-09-19.jpg",
      pdf: null,
      badge: "Open Data"
    },
    {
      id: "press-climax-2026-08-28",
      category: "english",
      categoryLabel: "National & English Press",
      outlet: "Daily The Climax, Bahawalpur",
      date: "28 Aug 2026",
      title: "International Research Visibility & Open Science Milestone",
      caption: "Report on DOI-registered open datasets deposited on PANGAEA and Zenodo from Indus Basin postgraduate research.",
      image: "assets/press/climax-open-science-2026-08-28.jpg",
      pdf: null,
      badge: "Open Science"
    },
    {
      id: "press-climax-2026-03-05",
      category: "english",
      categoryLabel: "National & English Press",
      outlet: "Daily The Climax, Bahawalpur",
      date: "5 Mar 2026",
      title: "The Invisible Threat in Your Dinner",
      caption: "Public-interest science article on microplastic contamination across Punjab's freshwater fish supply.",
      image: "assets/press/climax-microplastics-2026-03-05.jpg",
      pdf: null,
      badge: "Public Health"
    },
    {
      id: "press-climax-2026-02-14",
      category: "english",
      categoryLabel: "National & English Press",
      outlet: "Daily The Climax, Bahawalpur",
      date: "14 Feb 2026",
      title: "Silent Crisis in Our Rivers",
      caption: "Regional English daily feature examining freshwater river pollution and ecological monitoring in South Punjab.",
      /* Drop assets/press/climax-silent-crisis-2026-02-14.jpg here if an archival clipping scan is added later */
      image: null,
      credentialHeader: true,
      headerKicker: "Archive Feature",
      pdf: null,
      badge: "Archive Feature"
    },
    {
      id: "press-urdu-col-part3-2026-12-03",
      category: "urdu",
      categoryLabel: "Urdu Science, Book & Cultural Outreach",
      outlet: "5 Urdu Dailies (Sultan ABC, Awami Awaz, Sada-e-Millat, Ailaan-e-Jang, Nawabzada)",
      date: "3 Dec 2026",
      title: "Part 3: Bandook se Algorithm Tak — Jab Dosti Balance Sheet par Tulnay Lagay",
      caption: "Third syndicated installment from Apne Hi Wirse Ke Kirayadar (5 print appearances across Lahore, Multan, Bahawalpur, Hasilpur & Karachi).",
      image: "assets/press/urdu-col-part3-2026-12-03.jpg",
      pdf: "assets/press/urdu-columns-portfolio-public-2026.pdf",
      pdfLabel: "Open 11-Clipping Portfolio PDF ↗",
      badge: "5 Print Appearances"
    },
    {
      id: "press-urdu-col-part2-2026-11-25",
      category: "urdu",
      categoryLabel: "Urdu Science, Book & Cultural Outreach",
      outlet: "3 Urdu Dailies (Daily Qayadat, Sada-e-Millat, Awami Awaz)",
      date: "25 Nov 2026",
      title: "Part 2: Khokhli Hansi ka Daur aur Zameer ke Chhay Chokidar",
      caption: "Second syndicated Urdu column installment published across Bahawalpur and Lahore print editions (Issues 224, 281 & 368).",
      image: "assets/press/urdu-col-part2-2026-11-25.jpg",
      pdf: "assets/press/urdu-columns-portfolio-public-2026.pdf",
      pdfLabel: "Open 11-Clipping Portfolio PDF ↗",
      badge: "3 Print Appearances"
    },
    {
      id: "press-urdu-col-part1-2026-11-23",
      category: "urdu",
      categoryLabel: "Urdu Science, Book & Cultural Outreach",
      outlet: "3 Urdu Dailies (Awami Awaz, Sada-e-Millat, Daily Rehbar)",
      date: "23–24 Nov 2026",
      title: "Part 1: Paakeezah aur Silicon Valley — Wajood ke Do Mutazaad Falsafay",
      caption: "Opening syndicated installment from Apne Hi Wirse Ke Kirayadar across Lahore and Bahawalpur print dailies (Issues 366, 279 & 224).",
      image: "assets/press/urdu-col-part1-2026-11-24.jpg",
      pdf: "assets/press/urdu-columns-portfolio-public-2026.pdf",
      pdfLabel: "Open 11-Clipping Portfolio PDF ↗",
      badge: "3 Print Appearances"
    },
    {
      id: "press-blue-economy-2026-03-09",
      category: "urdu",
      categoryLabel: "Urdu Science, Book & Cultural Outreach",
      outlet: "4 Urdu Dailies (BBC News, Naya Mahaz, Khabarnama, Wafa)",
      date: "9 Mar 2026",
      title: "Urdu Science Outreach — Blue Economy & Rivers",
      caption: "Published across four Urdu dailies connecting Indus Basin river health to Pakistan's sustainable blue economy.",
      /* Drop assets/press/blue-economy-urdu-2026-03-09.jpg here if an archival clipping scan is added later */
      image: null,
      credentialHeader: true,
      headerKicker: "Urdu Science Outreach",
      pdf: null,
      badge: "4 Urdu Dailies"
    },
    {
      id: "press-patent-card-1108",
      category: "patent",
      categoryLabel: "Announcements, IP & Credentials",
      outlet: "IPO-Pakistan Filing Announcement",
      date: "20 Nov 2026",
      title: "Provisional Patent Application No. 1108/2026",
      caption: "Patent Pending — Provisional Filing, Personal Capacity. Public title: Date-seed carbonaceous feed additive.",
      image: "assets/images/patent-card-1108-2026.jpg",
      pdf: null,
      badge: "Patent Pending · Personal Capacity"
    },
    {
      id: "press-kainat-2026-11-27",
      category: "patent",
      categoryLabel: "Announcements, IP & Credentials",
      outlet: "Daily Kainat, Bahawalpur (Urdu)",
      date: "27 Nov 2026",
      title: "Provisional Patent Filing 1108/2026 Coverage",
      caption: "Urdu daily report noting independent personal-capacity provisional filing 1108/2026 with IPO-Pakistan (Patent Pending).",
      image: "assets/press/kainat-patent-2026-11-27.jpg",
      pdf: null,
      badge: "Urdu Press · Patent Pending"
    },
    {
      id: "press-sultan-2026-11-27",
      category: "patent",
      categoryLabel: "Announcements, IP & Credentials",
      outlet: "Daily Sultan, Multan (Urdu)",
      date: "27 Nov 2026",
      title: "Provisional Patent Filing 1108/2026 Coverage",
      caption: "Regional Urdu press coverage of personal-capacity provisional patent application 1108/2026 (Patent Pending).",
      image: "assets/press/sultan-patent-2026-11-27.jpg",
      thumbPosition: "center 23%",
      pdf: null,
      badge: "Urdu Press · Patent Pending"
    },
    {
      id: "press-cabi-scidev-2026-11-19",
      category: "patent",
      categoryLabel: "Announcements, IP & Credentials",
      outlet: "CABI / SciDev.Net (SCRIPT)",
      date: "18 Nov 2026",
      title: "Science Communication for Researchers Certificate",
      caption: "Certificate of Participation: How to make research findings interesting to the media, policymakers and public (Credential issued 19 Nov 2026 via Certifier).",
      /* Drop assets/images/cabi-scidev-cert.png into repo and set image path here if certificate scan is added */
      image: null,
      credentialHeader: true,
      headerKicker: "Verified Credential",
      pdf: null,
      url: "https://credsverse.com/credentials/4022c739-b0a0-4c47-927f-b4d3749a1afe",
      urlLabel: "Verify Credential ↗",
      badge: "Verified Credential"
    }
  ],

  /* ========================================================================
     RESEARCH SUPERVISION & ALUMNI DIRECTORY
     Strict content integrity:
     - Only verified scholars documented in repository CV/DOIs are listed.
     - Set photo: "assets/people/<file>.jpg" and photoConsent: true ONLY when
       written student permission is on file.
     - Never label a submitted PhD thesis as an awarded degree.
     ======================================================================== */
  supervision: {
    scholars: [
      {
        id: "phd-raheel",
        group: "phd",
        cohortTag: "PhD Alumni",
        name: "Dr S.M.M.U.D. Raheel",
        initials: "SR",
        degree: "PhD, Zoology",
        role: "Principal Supervisor",
        institution: "CUVAS, Bahawalpur",
        status: "Degree Awarded (Dec 2025)",
        statusType: "awarded",
        topic: "Microplastic pollution in freshwater fishes at Head Panjnad Barrage, South Punjab",
        details: "Doctoral research investigating microplastic contamination in commercial freshwater fishes at Head Panjnad Barrage, South Punjab, Pakistan. Degree awarded December 2025; primary research published in Fishes (Q1).",
        photo: null,
        photoConsent: false,
        links: [
          { label: "Published Paper (Fishes, Q1) ↗", url: "https://doi.org/10.3390/fishes10050198" }
        ]
      },
      {
        id: "phd-arshad",
        group: "phd",
        ongoing: true,
        cohortTag: "PhD · Thesis Submitted",
        name: "Muhammad Arshad",
        initials: "MA",
        degree: "PhD, Zoology",
        role: "Principal Supervisor",
        institution: "CUVAS, Bahawalpur",
        status: "Thesis Submitted (Jul 2026)",
        statusType: "submitted",
        topic: "Heavy metals and oxidative stress in freshwater fish of South Punjab rivers",
        details: "Doctoral dissertation examining heavy-metal bioaccumulation and oxidative-stress biomarker responses in freshwater fish across South Punjab river corridors. Thesis submitted July 2026 (evaluation/defence stage; degree not yet awarded).",
        photo: null,
        photoConsent: false,
        links: []
      },
      {
        id: "phd-shakeel",
        group: "phd",
        ongoing: true,
        cohortTag: "PhD · Ongoing",
        name: "Ramsha Shakeel",
        initials: "RS",
        degree: "PhD, Zoology",
        role: "Principal Supervisor",
        institution: "CUVAS, Bahawalpur",
        status: "In Progress",
        statusType: "ongoing",
        topic: "Curcumin–garlic feed additive for pollution resilience in carp",
        details: "Ongoing doctoral research developing and evaluating a curcumin–garlic functional aquafeed strategy for mitigating heavy-metal stress and enhancing pollution resilience in farmed carp.",
        photo: null,
        photoConsent: false,
        links: []
      },
      {
        id: "phd-ramzan",
        group: "phd",
        ongoing: true,
        cohortTag: "PhD · Ongoing",
        name: "Asma Ramzan",
        initials: "AR",
        degree: "PhD, Zoology",
        role: "Principal Supervisor",
        institution: "CUVAS, Bahawalpur",
        status: "In Progress",
        statusType: "ongoing",
        topic: "Multi-compartment contaminant monitoring across the Indus Basin",
        details: "Ongoing doctoral research investigating multi-compartment contaminant distribution across water, sediment, and freshwater fish matrices in the Indus Basin barrage corridor.",
        photo: null,
        photoConsent: false,
        links: []
      },
      {
        id: "mphil-sehr",
        group: "mphil-alumni",
        cohortTag: "MPhil · Archived Dataset",
        name: "Sehr (Full name pending record verification)",
        initials: "S",
        degree: "MPhil Research (Indus Basin Cohort)",
        role: "Principal Supervisor",
        institution: "CUVAS, Bahawalpur",
        status: "Dataset Archived (2026) · Degree date pending verification",
        statusType: "archived",
        topic: "Four-barrage heavy-metal sediment enrichment, tissue bioaccumulation, and BAFs in Cirrhinus mrigala & Wallago attu",
        details: "Supervised Indus Basin multi-barrage field study spanning Head Islam, Head Sulemanki, Head Panjnad, and Taunsa Barrage, yielding three permanent CC BY 4.0 datasets archived on PANGAEA.",
        photo: null,
        photoConsent: false,
        links: [
          { label: "PANGAEA Tissue Metals ↗", url: "https://doi.org/10.1594/PANGAEA.997463" },
          { label: "PANGAEA Sediment Indices ↗", url: "https://doi.org/10.1594/PANGAEA.997450" },
          { label: "PANGAEA BAF Ratios ↗", url: "https://doi.org/10.1594/PANGAEA.997465" }
        ]
      },
      {
        id: "mphil-majeed",
        group: "mphil-alumni",
        cohortTag: "MPhil · Archived Dataset",
        name: "Majeed (Full name pending record verification)",
        initials: "M",
        degree: "MPhil Research (Head Panjnad Cohort)",
        role: "Principal Supervisor",
        institution: "CUVAS, Bahawalpur",
        status: "Dataset Archived (2026) · Degree date pending verification",
        statusType: "archived",
        topic: "Seasonal heavy-metal bioaccumulation and biometrics in Labeo rohita & Cirrhinus mrigala, Head Panjnad",
        details: "Supervised multi-season heavy-metal bioaccumulation and biometric field study at Head Panjnad Barrage, archived as a three-record PANGAEA data bundle under CC BY 4.0.",
        photo: null,
        photoConsent: false,
        links: [
          { label: "PANGAEA Seasonal Bundle ↗", url: "https://doi.org/10.1594/PANGAEA.995293" },
          { label: "PANGAEA Biometrics ↗", url: "https://doi.org/10.1594/PANGAEA.995396" }
        ]
      },
      {
        id: "mphil-bibi",
        group: "mphil-alumni",
        cohortTag: "MPhil · Archived Dataset",
        name: "Bibi (Full name pending record verification)",
        initials: "B",
        degree: "MPhil Research (Head Panjnad Cohort)",
        role: "Principal Supervisor",
        institution: "CUVAS, Bahawalpur",
        status: "Dataset Archived (2026) · Degree date pending verification",
        statusType: "archived",
        topic: "Microplastics & ATR-FTIR polymer characterisation in Wallago attu, surface water, and sediment, Head Panjnad",
        details: "Supervised multi-matrix microplastic and ATR-FTIR polymer study at Head Panjnad Barrage, published as a five-DOI open data collection on PANGAEA.",
        photo: null,
        photoConsent: false,
        links: [
          { label: "PANGAEA Microplastics Bundle ↗", url: "https://doi.org/10.1594/PANGAEA.995243" },
          { label: "PANGAEA FTIR Polymers ↗", url: "https://doi.org/10.1594/PANGAEA.995257" }
        ]
      },
      {
        id: "mphil-malik",
        group: "mphil-alumni",
        cohortTag: "MPhil · Archived Dataset",
        name: "Malik (Full name pending record verification)",
        initials: "MK",
        degree: "MPhil Research (Head Islam Cohort)",
        role: "Principal Supervisor",
        institution: "CUVAS, Bahawalpur",
        status: "Dataset Archived (2026) · Degree date pending verification",
        statusType: "archived",
        topic: "Heavy metals, water quality, and human health risk in Sperata seenghala, Head Islam, Sutlej River",
        details: "Supervised Sutlej River heavy-metal and dietary health-risk field study at Head Islam Barrage, archived openly on Zenodo under CC BY 4.0.",
        photo: null,
        photoConsent: false,
        links: [
          { label: "Zenodo Dataset ↗", url: "https://doi.org/10.5281/zenodo.20009805" }
        ]
      },
      {
        id: "mphil-qadeer",
        group: "mphil-alumni",
        cohortTag: "MPhil · Archived Dataset",
        name: "Qadeer (Full name pending record verification)",
        initials: "Q",
        degree: "MPhil Research (Head Panjnad Cohort)",
        role: "Principal Supervisor",
        institution: "CUVAS, Bahawalpur",
        status: "Dataset Archived (2026) · Degree date pending verification",
        statusType: "archived",
        topic: "Microplastics in surface water, sediment, and Cirrhinus mrigala at Head Panjnad",
        details: "Supervised Head Panjnad microplastics study across water, riverbed sediment, and benthic carp (Cirrhinus mrigala), with summary statistics archived on Zenodo.",
        photo: null,
        photoConsent: false,
        links: [
          { label: "Zenodo Summary Dataset ↗", url: "https://doi.org/10.5281/zenodo.19999967" }
        ]
      },
      {
        id: "mphil-moeen",
        group: "mphil-alumni",
        cohortTag: "MPhil · Preprint Output",
        name: "S.M. Moeen",
        initials: "SM",
        degree: "MPhil Research (Taunsa Barrage Cohort)",
        role: "Principal Supervisor",
        institution: "CUVAS, Bahawalpur",
        status: "Preprint Posted (2026) · Degree date pending verification",
        statusType: "archived",
        topic: "Tissue-specific microplastic burden, concentration, and size distribution in Labeo rohita, Taunsa Barrage",
        details: "Supervised field study investigating tissue-specific microplastic accumulation in Labeo rohita at Taunsa Barrage Ramsar wetland, posted as a Research Square preprint (manuscript under consideration at Journal of Applied Toxicology).",
        photo: null,
        photoConsent: false,
        links: [
          { label: "Research Square Preprint ↗", url: "https://doi.org/10.21203/rs.3.rs-10975804/v1" }
        ]
      }
    ]
  }
};
