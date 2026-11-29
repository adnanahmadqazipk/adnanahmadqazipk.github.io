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
    updated: "November 2026"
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
        { name: "Wallago attu", guild: "Apex Piscivore" }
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
          doi: "10.5281/zenodo.19999968",
          repo: "Zenodo",
          label: "Microplastics in water, sediment & Cirrhinus mrigala, Head Panjnad (Qazi & Qadeer, 2026)"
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
      title: "Microplastics in water, sediment and Cirrhinus mrigala, Head Panjnad",
      authors: "Qazi & Qadeer (2026)",
      repo: "Zenodo",
      doi: "10.5281/zenodo.19999968",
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
      title: "Scripts and derived data for a two-ceiling screen of adsorptive metal recovery, v1.0",
      authors: "Qazi, A.A. (2026)",
      repo: "Zenodo",
      doi: "10.5281/zenodo.22887981",
      license: "Open Source",
      sites: ["Water Treatment Modelling"],
      tags: ["Python", "Adsorption", "Metal Recovery"]
    },
    {
      id: "manual-01",
      category: "manual",
      categoryLabel: "Course Manual",
      title: "ZOOL 710 Shrimp Farming: course manual (43 pp.)",
      authors: "Qazi, A.A. (2026)",
      repo: "Zenodo",
      doi: "10.5281/zenodo.24631011",
      license: "CC BY 4.0",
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
      title: "From exposure to effect: oxidative stress biomarkers as chemical–biological indicators of heavy metal toxicity in freshwater fish",
      authors: "Qazi, A.A.",
      journal: "Journal of Applied Toxicology (Wiley)",
      badge: "Sole author · IF 3.1 · Q2",
      doi: "10.1002/jat.70467"
    },
    {
      year: "2025",
      title: "Unveiling the microplastics menace in freshwater fishes: evidence from the Panjnad Barrage, South Punjab, Pakistan",
      authors: "Raheel, S.M.M.U.D., Qazi, A.A., Latif, M., Naz, H., Waqas, Y. & Lackner, M.",
      journal: "Fishes, 10(5), 198",
      badge: "Co-corresponding · IF 2.9 · Q1",
      doi: "10.3390/fishes10050198"
    },
    {
      year: "2023",
      title: "Incidence of dog bite injuries and its associated factors in Punjab province of Pakistan",
      authors: "Alfahad, M., Butt, F., Aslam, M.A., Abbas, T. & Qazi, A.A.",
      journal: "Science in One Health, 1, 100007",
      badge: "Senior author · IF 9.3 · Q1",
      doi: "10.1016/j.soh.2023.100007"
    },
    {
      year: "2023",
      title: "The level and distribution of selected organochlorine pesticides in water of River Satluj, Pakistan",
      authors: "Qazi, A.A., Ali, M., Latif, M., Naqvi, S.A.A. et al.",
      journal: "Brazilian Journal of Biology, 83, e246776",
      badge: "First author · IF 1.5 · Q2",
      doi: "10.1590/1519-6984.246776"
    },
    {
      year: "2022",
      title: "Presence of selected organochlorine pesticides in sediments and biota of River Satluj, Pakistan: first report",
      authors: "Qazi, A.A., Ali, M., Jabeen, F., Iqbal, R. et al.",
      journal: "Brazilian Journal of Biology, 83, e243905",
      badge: "First author · IF 1.5 · Q2",
      doi: "10.1590/1519-6984.243905"
    },
    {
      year: "2026",
      title: "Human health risk assessment from heavy-metal contamination in common carp (Cyprinus carpio) from Taunsa Barrage, Pakistan",
      authors: "Mursaleen, M., Lateef, M., Naqvi, S.A.A., Sahar, Z., Farooq, Z., Awais, M. et al., Qazi, A.A.",
      journal: "Pakistan Journal of Scientific and Industrial Research, Series B",
      badge: "Accepted (28 Aug 2026; in press)",
      doi: null
    }
  ]
};
