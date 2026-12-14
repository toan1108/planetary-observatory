// Scientifically audited Blind-Spot Synthesis + Paired UNANSWERED Question Bank (142 entries: 32 scenarios + 93 biome signatures + 17 solo fallbacks)
// All texts verified against Earth-Observation sensor physics, regional climate/biome boundaries, and legal UI control states.
window.BLIND_SPOT_BANK = {
  SCENARIOS: [
    {
      id: "PHOTO_PREDATES_LOSS",
      layers: ["esri_base", "hansen"],
      test: (c) => c.has("esri_base") && c.has("hansen") && Boolean(c.lossYr && c.basemapYr && c.basemapYr < c.lossYr),
      render: (v) => `Hansen Landsat records show canopy loss in ${v.lossYr}, yet the basemap photo dates from ${v.basemapYr} and still displays standing forest visually.`,
      ask: (v) => ({ q: `Basemap shows ${v.basemapYr} trees, while Landsat logged loss in ${v.lossYr}: what grows here today?`, target: "Land Cover (AI)", tier: "Dispute Sensor Data" })
    },
    {
      id: "BARE_VS_FOREST",
      layers: ["worldcover", "hansen", "gedi", "dem"],
      test: (c) => c.has("worldcover") && c.wc === 60 && (c.isForested || c.tc00 >= 50 || (c.isTropical && c.dem !== null && c.dem >= 10)),
      render: (v) => `WorldCover (2021) labels this pixel bare ground even though ${v.isTropical && v.dem !== null ? v.dem + " m canopy elevation" : (v.ethH !== null ? v.ethH + " m ETH canopy height" : "historical forest baselines")} and 2025 classifiers show closed forest, a classic dark-shadow artifact over dense stands.`,
      ask: () => ({ q: "2021 marked bare ground inside standing forest: true clearing, canopy shadow, or map error?", target: "Land Cover (AI)", tier: "Dispute Sensor Data" })
    },
    {
      id: "MANGROVE_TAXONOMY_SPLIT",
      layers: ["worldcover"],
      test: (c) => c.has("worldcover") && c.wc === 95 && c.dw_cls === 3,
      render: () => `WorldCover (2021) maps this pixel as Mangrove (class 95), whereas Dynamic World (2025) has no mangrove class and splits tidal roots into Flooded Vegetation, mimicking real change.`,
      ask: () => ({ q: "Two AI maps split Mangrove vs Flooded Veg here: intact mangroves or flooded marsh edge?", target: "Land Cover (AI)", tier: "Dispute Sensor Data" })
    },
    {
      id: "NEW_WATER_VS_JRC0",
      layers: ["worldcover", "jrc"],
      test: (c) => c.has("worldcover") && c.has("jrc") && c.dw_cls === 0 && c.jrc === 0,
      render: (v) => `Dynamic World (2025) detects open water over ground with 0% surface water in the 1984-2021 JRC archive, pointing to post-2021 pond excavation or ${v.isTropical ? "tidal sluice" : "seasonal"} flooding.`,
      ask: (v) => ({ q: `38-year history shows dry land while 2025 sees water: new pond, ${v.isTropical ? "tidal sluice" : "seasonal marsh"}, or shadow?`, target: "Water & SWOT", tier: "Local Memory & Knowledge" })
    },
    {
      id: "POST2000_GAIN_THEN_EROSION",
      layers: ["hansen"],
      test: (c) => c.has("hansen") && Boolean(c.lossYr) && c.tc00 === 0,
      render: (v) => `Global 2000 baselines show 0% tree cover here, meaning trees colonized above 5 m after 2000 and lost canopy in ${v.lossYr}, invisible as net change unless both layers are read together.`,
      ask: (v) => ({ q: `Young post-2000 trees lost canopy in ${v.lossYr}: coastal erosion, storm damage, or clearing?`, target: "Land Cover (AI)", tier: "Local Memory & Knowledge" })
    },
    {
      id: "JRC_SEASONAL_VS_STATIC_AI",
      layers: ["jrc", "worldcover"],
      test: (c) => c.has("jrc") && c.has("worldcover") && c.jrc >= 1 && c.jrc <= 65,
      render: (v) => `Landsat records water here ${v.jrc}% of the time since 1984, yet annual static AI maps freeze a ${v.waterCycle} transition into a single fixed label.`,
      ask: (v) => ({ q: `Water appears ${v.jrc}% of years on record: when does this spot actually flood and drain?`, target: "Water & SWOT", tier: "Local Memory & Knowledge" })
    },
    {
      id: "JRC_VS_SWOT_FLOOR",
      layers: ["jrc", "swot"],
      test: (c) => c.has("jrc") && c.has("swot") && c.jrc > 0 && !c.swotHit,
      render: (v) => `Thirty-eight years of 30 m Landsat history confirm surface water (${v.jrc}% occurrence), yet NASA SWOT maps nothing because narrow ${v.localFeatures} sit below its 6.25 ha lake and ~50-100 m river cutoff.`,
      ask: () => ({ q: "Historic water falls under SWOT's 6.25 ha floor: how wide and active is this channel?", target: "Water & SWOT", tier: "Wildlife & Field Sighting" })
    },
    {
      id: "CLOUD_PLUS_RADAR",
      layers: ["s2", "s1_radar"],
      test: (c) => c.has("s2") && c.has("s1_radar") && c.s2_clr < 50,
      render: (v) => `Overcast skies hide this point from optical Sentinel-2 for ${v.cloudPct}% of 2025; C-band Sentinel-1 radar pierces clouds via surface roughness, though it cannot separate plant species or distinguish smooth dry sand from calm water.`,
      ask: (v) => ({ q: `Optical sky was blocked ${v.cloudPct}% of 2025 while radar saw ${v.sarTag.toLowerCase()}: what stands beneath the clouds?`, target: "Whole location", tier: "Open Question / Speculation" })
    },
    {
      id: "HEAVY_CLOUD_VS_TREE_LOSS",
      layers: ["s2", "hansen"],
      test: (c) => c.has("s2") && c.has("hansen") && c.s2_clr < 30 && Boolean(c.lossYr || c.nearbyLossYr > 0),
      render: (v) => `With ${v.cloudPct}% annual cloud obstruction delaying optical checks, tree-loss mapping registers that canopy dropped without identifying whether storm blowdown, erosion, or clearing drove it.`,
      ask: (v) => ({ q: `Heavy clouds (${v.cloudPct}%) hid recent canopy loss: what drove it and has vegetation returned?`, target: "Land Cover (AI)", tier: "Local Memory & Knowledge" })
    },
    {
      id: "RESERVE_WITH_TREE_LOSS",
      layers: ["wdpa", "hansen"],
      test: (c) => c.has("wdpa") && c.wdpaNames.length > 0 && c.has("hansen") && Boolean(c.lossYr),
      render: (v) => `Official boundaries place this coordinate inside ${v.wdpaName}, yet Hansen 30 m monitoring records ${v.lossYr} canopy loss; legal polygons reflect paper designation, not causes or enforcement on site.`,
      ask: (v) => ({ q: `Reserve polygon (${v.wdpaName}) overlaps ${v.lossYr} loss: natural dieback, permitted work, or encroachment?`, target: "Land Cover (AI)", tier: "Open Question / Speculation" })
    },
    {
      id: "RESERVE_WITH_ZERO_GBIF",
      layers: ["wdpa", "gbif"],
      test: (c) => c.has("wdpa") && c.wdpaNames.length > 0 && c.has("gbif") && c.gbif_cell === 0,
      render: (v) => `Despite lying inside ${v.wdpaName}, the surrounding ~2.5 km cell holds zero public GBIF wildlife records, exposing a survey blind spot rather than biological emptiness.`,
      ask: (v) => ({ q: `Protected zone (${v.wdpaName}) shows 0 public wildlife logs here: which species live on site?`, target: "Wildlife (GBIF)", tier: "Wildlife & Field Sighting" })
    },
    {
      id: "RESERVE_WITH_STALE_PHOTO",
      layers: ["wdpa", "esri_base"],
      test: (c) => c.has("wdpa") && c.wdpaNames.length > 0 && c.has("esri_base") && vAgeOk(c),
      render: (v) => `Inside ${v.wdpaName}, the highest-resolution basemap photo dates back ${v.staleAge} years (${v.basemapDate}), leaving remote auditors blind to recent habitat shifts inside the reserve.`,
      ask: (v) => ({ q: `Inside ${v.wdpaName}, the basemap froze in ${v.basemapDate}: what habitat changes occurred since?`, target: "Basemap Photo Date", tier: "Local Memory & Knowledge" })
    },
    {
      id: "RESERVE_WITH_AI_CONFLICT",
      layers: ["wdpa", "worldcover"],
      test: (c) => c.has("wdpa") && c.wdpaNames.length > 0 && c.has("worldcover") && c.hasConflict,
      render: (v) => `Within ${v.wdpaName}, global AI land classifiers split between ${v.wcLabel} (2021) and ${v.dwLabel} (2025); automated audits cannot separate classification drift from real ecological change.`,
      ask: (v) => ({ q: `Inside ${v.wdpaName}, AI maps split (${v.wcLabel} vs ${v.dwLabel}): which label matches reality?`, target: "Land Cover (AI)", tier: "Dispute Sensor Data" })
    },
    {
      id: "HEAT_VS_AIR_ANOMALY",
      layers: ["lst", "era5"],
      test: (c) => c.has("lst") && c.has("era5") && c.lst !== null && c.eraTemp !== null && Math.abs(c.lst - c.eraTemp) >= 4.5,
      render: (v) => `Clear-sky ~10:15 AM Landsat skin temperature (${v.lst}°C) sits ${v.lstAbsDiff}°C apart from the 11.1 km ERA5 2025 annual air mean (${v.eraTemp}°C), showing solar skin heating or shade effects averaged out by regional weather cells.`,
      ask: (v) => ({ q: `Morning ground skin reached ${v.lst}°C here: how hot, dry, or shaded does it feel at ground level?`, target: "Climate, Rain & Air", tier: "Wildlife & Field Sighting" })
    },
    {
      id: "TWO_RAIN_MODELS_DIVERGE",
      layers: ["gpm", "chirps"],
      test: (c) => c.has("gpm") && c.has("chirps") && c.rainGap >= 120,
      render: (v) => `Satellite rainfall estimates disagree by ${v.rainGap} mm/yr here (${v.chirpsRain} mm CHIRPS 5.5 km vs ${v.gpmRain} mm GPM 11.1 km) because sparse coastal rain gauges and infrared cloud-top retrieval bias convective storm totals.`,
      ask: (v) => ({ q: `Rain products diverge by ${v.rainGap} mm/yr (${v.chirpsRain} vs ${v.gpmRain} mm): how did 2025 rainfall match local gauges?`, target: "Climate, Rain & Air", tier: "Local Memory & Knowledge" })
    },
    {
      id: "DEM_VS_GEDI_CANOPY",
      layers: ["dem", "gedi"],
      test: (c) => c.has("dem") && c.has("gedi") && c.gedi !== null && c.dem !== null && c.isForested,
      render: (v) => `Copernicus X-band radar DEM (${v.dem} m) reflects upper-canopy scattering rather than bare mud or soil, while NASA GEDI measures ${v.gedi} m canopy top strictly along a single 25 m orbital footprint.`,
      ask: (v) => ({ q: `Radar DEM reads ${v.dem} m and GEDI hit ${v.gedi} m canopy top: how tall are trees above bare ground?`, target: "Tree Height (GEDI / ETH / Meta)", tier: "Wildlife & Field Sighting" })
    },
    {
      id: "RADAR_FLAT_SAND_AMBIG",
      layers: ["s1_radar"],
      test: (c) => c.has("s1_radar") && c.sarTag === "Flat/Bare",
      render: (v) => `Smooth flat surfaces produce weak specular radar return (${v.vv}/${v.vh} dB); C-band Sentinel-1 alone cannot separate dry quartz sand, paved surfaces, or drained mudflats from calm shallow water.`,
      ask: () => ({ q: "Radar sees a mirror-smooth bounce: dry sand, paved yard, bare mud, or shallow water?", target: "Water & SWOT", tier: "Dispute Sensor Data" })
    },
    {
      id: "RADAR_VS_WATER_ARCHIVE",
      layers: ["s1_radar", "jrc", "swot"],
      test: (c) => c.has("s1_radar") && (c.has("jrc") || c.has("swot")) && ((c.sarTag === "Water" && c.jrc === 0) || (c.sarTag === "Veg" && c.jrc >= 50)),
      render: (v) => `Current C-band radar (${v.sarTag}) disagrees with the 38-year water archive (${v.jrc}%), either from recent flooding, double-bounce glare off protruding stems, or rough waves breaking calm-water rules.`,
      ask: (v) => ({ q: `Radar reads ${v.sarTag} where water history logs ${v.jrc}%: flooded today or dry vegetation?`, target: "Water & SWOT", tier: "Dispute Sensor Data" })
    },
    {
      id: "AIR_NO2_VS_DARK_NIGHT",
      layers: ["s5p", "viirs"],
      test: (c) => c.has("s5p") && c.has("viirs") && c.no2 >= 25 && c.viirs10 < 5,
      render: (v) => `Sentinel-5P afternoon tropospheric NO2 reads ${v.no2} umol/m2 over a dark night pixel (${v.viirs} radiance), mixing downwind highway/urban plumes into a 5.5 km column that never measures 2 m breathing-level air.`,
      ask: (v) => ({ q: `Regional air column shows ${v.no2} umol/m2 NO2 over dark land: nearby highway drift or woodsmoke?`, target: "Climate, Rain & Air", tier: "Open Question / Speculation" })
    },
    {
      id: "BRIGHT_NIGHT_LOW_NO2",
      layers: ["s5p", "viirs"],
      test: (c) => c.has("s5p") && c.has("viirs") && c.viirs10 >= 20 && c.no2 < 25,
      render: (v) => `VIIRS night imagery detects bright lighting (${v.viirs}) beneath a low NO2 column (${v.no2} umol/m2) because wind dispersion and 01:30 AM vs afternoon overpasses sample different emissions timing.`,
      ask: () => ({ q: "Night lights shine over clean air column readings: what kind of lighting operates here at 1 AM?", target: "Whole location", tier: "Local Memory & Knowledge" })
    },
    {
      id: "ZOOM_TIME_INVERSION",
      layers: ["esri_base"],
      test: (c) => c.has("esri_base") && c.hasInv && (c.activeCount <= 2 || c.lastToggled === "esri_base"),
      render: (v) => `Zooming closer switches the basemap from a ${v.yr30} satellite frame (30 cm/px) to an older ${v.yr15} aerial photo (15 cm/px)${v.hasConflict ? `, putting high-zoom detail 4 years behind recent ${v.dwLabel.toLowerCase()} trends` : ", creating a hidden 4-year step back in time"}.`,
      ask: (v) => ({ q: `Basemap jumps backward from ${v.yr30} to ${v.yr15} at high zoom: what actually changed between ${v.yr15} and today?`, target: "Basemap Photo Date", tier: "Local Memory & Knowledge" })
    },
    {
      id: "STALE_PHOTO_VS_CHANGE",
      layers: ["esri_base"],
      test: (c) => c.has("esri_base") && vAgeOk(c) && (c.hasConflict || Boolean(c.lossYr)) && (c.activeCount <= 2 || c.lastToggled === "esri_base"),
      render: (v) => `A ${v.staleAge}-year-old basemap (${v.basemapDate}) freezes past land layout on screen while ${v.lossYr ? `${v.lossYr} canopy loss` : `2021 (${v.wcLabel}) vs 2025 (${v.dwLabel}) AI divergence`} already signals change.`,
      ask: (v) => ({ q: `Basemap dates from ${v.basemapDate} (${v.staleAge}y old) while sensors flag recent shifts: what covers this site now?`, target: "Basemap Photo Date", tier: "Dispute Sensor Data" })
    },
    {
      id: "GBIF_HOTSPOT_PATH_BIAS",
      layers: ["gbif"],
      test: (c) => c.has("gbif") && c.gbif_cell >= 500,
      render: (v) => `${v.gbifCount} GBIF records inside this ~2.5 km grid cell reflect heavy observer traffic along boardwalks, roads, or lookouts rather than an even biological survey across neighboring fields or marshes.`,
      ask: (v) => ({ q: `${v.gbifCount} records cluster here: are species actually concentrated here or just easier to spot from paths?`, target: "Wildlife (GBIF)", tier: "Wildlife & Field Sighting" })
    },
    {
      id: "GBIF_ZERO_IN_HABITAT",
      layers: ["gbif", "worldcover"],
      test: (c) => c.has("gbif") && c.gbif_cell === 0 && (c.isForested || c.isOpenWater || c.has("worldcover")),
      render: () => `Zero public GBIF records over living habitat indicates unrecorded citizen-science absence rather than sterile ground or empty water.`,
      ask: () => ({ q: "Public biodiversity records read 0 here: which birds, fish, or plants are locally common?", target: "Wildlife (GBIF)", tier: "Wildlife & Field Sighting" })
    },
    {
      id: "OPEN_WATER_SUBSURFACE",
      layers: ["jrc", "dem", "s1_radar", "s2", "worldcover"],
      test: (c) => c.isOpenWater && (c.has("jrc") || c.has("dem") || c.has("s1_radar") || c.has("s2") || c.has("worldcover")),
      render: (v) => (v.isTropical || (v.dem !== null && v.dem <= 2))
        ? `${v.jrc > 0 ? `Satellite bands confirm coastal open water (${v.jrc}% 38-yr occurrence, 0 m flattened DEM)` : `Satellite bands confirm coastal open water (0 m flattened DEM)`}, but optical photons attenuate in turbid water and radar reflects at the surface, leaving depth, salinity, and seabed life unseen.`
        : `${v.jrc > 0 ? `Satellite bands confirm an inland lake (${v.jrc}% 38-yr occurrence, ${v.dem ?? 33} m water surface)` : `Satellite bands confirm open lake water (${v.dem ?? 33} m surface)`}, yet optical and radar sensors penetrate poorly, leaving bathymetry, thermal layering, and benthic life unseen.`,
      ask: (v) => ({
        q: (v.isTropical || (v.dem !== null && v.dem <= 2))
          ? "Satellites stop at the water skin: how deep, salty, or sediment-laden is this water?"
          : "Satellites stop at the lake surface: how deep, clear, or ecologically healthy is this water?",
        target: "Water & SWOT",
        tier: "Open Question / Speculation"
      })
    },
    {
      id: "SWOT_LAKE_NO_BATHYMETRY",
      layers: ["swot"],
      test: (c) => c.has("swot") && Boolean(c.swotHit),
      render: (v) => `NASA SWOT maps the surface boundary of ${v.swotName} (${v.swotHa} ha), yet Ka-band altimetry cannot measure lake depth, stratification, or aquatic water chemistry.`,
      ask: (v) => ({ q: `SWOT tracks surface height of ${v.swotName}: what is happening to its water quality, depth, and reedbanks?`, target: "Water & SWOT", tier: "Wildlife & Field Sighting" })
    },
    {
      id: "SHARP_DEM_EDGE_3X3",
      layers: ["dem"],
      test: (c) => c.has("dem") && !c.isOpenWater && c.demSpan >= 5 && (c.activeCount <= 2 || c.lastToggled === "dem"),
      render: (v) => `Elevation shifts by ${v.demSpan} m across the surrounding 60 m window, indicating a steep dike, bank, or forest canopy edge smoothed over 30 m DEM postings.`,
      ask: (v) => ({ q: `Elevation jumps ${v.demSpan} m over 60 m here: tall tree wall, earth dike, or real ground slope?`, target: "Tree Height (GEDI / ETH / Meta)", tier: "Wildlife & Field Sighting" })
    },
    {
      id: "MIXED_BOUNDARY_PIXEL_3X3",
      layers: ["worldcover", "s2", "s1_radar", "jrc"],
      test: (c) => c.isMixedEdge && (c.has("worldcover") || c.has("s2") || c.has("s1_radar") || c.has("jrc")) && (c.activeCount <= 2 || ["worldcover", "s2", "s1_radar", "jrc"].includes(c.lastToggled)),
      render: () => `Neighboring 60 m pixels contain multiple cover classes, meaning 10-30 m reflectance blends adjacent features into one mixed signal and raises misclassification risk.`,
      ask: () => ({ q: "This 60 m pixel straddles a sharp edge: what two habitats or uses actually meet here?", target: "Land Cover (AI)", tier: "Wildlife & Field Sighting" })
    },
    {
      id: "GEDI_MISSED_NEAR_TRACK",
      layers: ["gedi"],
      test: (c) => c.has("gedi") && c.gedi === null && c.hasNearbyGedi && (c.activeCount <= 2 || c.lastToggled === "gedi"),
      render: () => `A NASA GEDI 25 m laser shot landed within 60 m of this point yet missed this exact pixel due to ~600 m across-track orbital spacing.`,
      ask: () => ({ q: "GEDI's 25 m laser passed just outside this pixel: how tall is the vegetation right on this spot?", target: "Tree Height (GEDI / ETH / Meta)", tier: "Wildlife & Field Sighting" })
    },
    {
      id: "S2_CLEAR_NDVI_SATURATION",
      layers: ["s2"],
      test: (c) => c.has("s2") && c.s2_clr >= 50 && c.ndvi !== null && c.ndvi >= 0.72 && (c.activeCount <= 2 || c.lastToggled === "s2"),
      render: (v) => `Clear optical passes (${v.s2_clr}%) show saturated green NDVI (${v.ndvi}); above ~0.7, Sentinel-2 cannot tell monoculture plantations or single-age stands apart from complex native forest.`,
      ask: () => ({ q: "Dense green index saturates here: diverse old-growth species or uniform plantation?", target: "Land Cover (AI)", tier: "Wildlife & Field Sighting" })
    },
    {
      id: "HANSEN_STABLE_UNDERSTORY_BLIND",
      layers: ["hansen"],
      test: (c) => c.has("hansen") && !c.lossYr && c.tc00 >= 50 && (c.activeCount <= 2 || c.lastToggled === "hansen"),
      render: (v) => `Hansen records 0 canopy loss since 2000 (${v.tc00}% cover), yet 30 m upper-crown tracking misses selective understory clearing, drainage changes, and sub-canopy stress.`,
      ask: () => ({ q: "Upper tree canopy reads stable since 2000: has anything changed beneath the branches?", target: "Land Cover (AI)", tier: "Local Memory & Knowledge" })
    },
    {
      id: "SWOT_COASTAL_CREEKS_HIDDEN",
      layers: ["swot"],
      test: (c) => c.has("swot") && !c.swotHit && (c.activeCount <= 2 || c.lastToggled === "swot"),
      render: (v) => `NASA SWOT reports no surface water here solely because local channels and ${v.swotHidden} surrounding ponds fall below its 6.25 ha lake and ~50-100 m river threshold.`,
      ask: () => ({ q: "Invisible below SWOT's 6.25 ha floor: are there streams, ponds, or drainage canals working here?", target: "Water & SWOT", tier: "Local Memory & Knowledge" })
    }
  ],

  // Complete 31-signature biome banks (forest, water_edge, open_land x 31 C/G/S/T/W keys = 93 entries)
  BIOME_SIGNATURES: {
    forest: {
      "C": (v) => `Canopy models diverge here (${v.cDetail}), revealing dense shadows, mixed boundaries, or structural shifts that confuse single-year classifiers.`,
      "G": (v) => `Vertical and spectral forest structure falls into physical gaps (${v.gDetail}), leaving lower strata and between-track height unmeasured.`,
      "S": (v) => `Coarse ${v.span} atmospheric and climate cells average dense forest microclimates with surrounding clearings into one blended regional figure.`,
      "T": (v) => `${v.tCap}, leaving recent regrowth, thinning, or windfall hidden behind dated records and trail-biased wildlife logs.`,
      "W": () => `Under closed forest canopy or wet margins, optical and X-band signals stop at upper leaves and water surfaces without measuring sub-canopy hydrology.`,
      "C+G": (v) => `Forest classifiers split (${v.cDetail}) while physical gaps (${v.gDetail}) withhold the clear optical or laser proof needed to resolve what stands under the canopy.`,
      "C+S": (v) => `Canopy labels disagree locally (${v.cDetail}) inside coarse ${v.span} climate grids that smear ${v.localFeatures} into regional averages.`,
      "C+T": (v) => `Forest cover splits (${v.cDetail}) combine with archive limits (${v.tDetail}), masking whether disturbance happened before or after the reference photo.`,
      "C+W": (v) => `Wet-forest sensors contradict (${v.cDetail}), while optical and radar feeds stay blind to standing water depth or soil ${v.soilWaterNoun} beneath roots.`,
      "G+S": (v) => `Coarse ${v.span} grids smooth local forest patches while ${v.gDetail} leaves multi-month canopy dynamics and height unmeasured.`,
      "G+T": (v) => `Observational gaps (${v.gDetail}) combine with time/survey skew (${v.tDetail}), hiding both recent forest change and quieter non-trail species.`,
      "G+W": (v) => `Physical gaps (${v.gDetail}) break surface tracking above waterlogged stands, while depth and root-zone ${v.soilWaterNoun} stay completely unseen.`,
      "S+T": (v) => `${v.span} climate cells smooth forest micro-habitats while ${v.tDetail}, separating regional curves from present ground conditions.`,
      "S+W": (v) => `Regional ${v.span} grids blur flooded forest fringes while surface satellites miss sub-canopy water depth and ${v.waterCycle} exchange.`,
      "T+W": (v) => `${v.tCap}, missing shifting inundation levels, ${v.waterCycle} pulses, and submerged root habitats across seasons.`,
      "C+G+S": (v) => `Forest layers conflict (${v.cDetail}) inside physical blind spots (${v.gDetail}) while ${v.span} grids average away ${v.localFeatures}.`,
      "C+G+T": (v) => `Canopy classifications clash (${v.cDetail}) where ${v.gDetail} limits proof and ${v.tDetail} stalls visual verification.`,
      "C+G+W": (v) => `Swamp-forest layers diverge (${v.cDetail}), ${v.gDetail} breaks continuity, and sub-canopy water depth or chemistry remains invisible.`,
      "C+S+T": (v) => `Stand labels conflict (${v.cDetail}), ${v.span} grids smooth forest microclimates, and ${v.tDetail} leaves change dates unresolved.`,
      "C+S+W": (v) => `Flooded-forest layers disagree (${v.cDetail}), ${v.span} pixels blur water margins, and root-zone depth or ${v.soilWaterNoun} goes unmeasured.`,
      "C+T+W": (v) => `Wet-canopy classifiers split (${v.cDetail}), underwater states stay invisible, and ${v.tDetail} obscures current management.`,
      "G+S+T": (v) => `Three forest limits overlap: ${v.span} grids blur patches, ${v.gDetail} drops height/optical checks, and ${v.tDetail}.`,
      "G+S+W": (v) => `${v.span} cells average wet forest edges, ${v.gDetail} drops understory water tracking, and submerged depth stays unseen.`,
      "G+T+W": (v) => `Observational gaps (${v.gDetail}) fragment canopy history while ${v.tDetail} and sub-surface blindness hide flooded-forest ecology.`,
      "S+T+W": (v) => `Coarse ${v.span} pixels smooth forest stands, water depth stays hidden, and ${v.tDetail} masks seasonal moisture shifts.`,
      "C+G+S+T": (v) => `All four forest blind spots stack here: ${v.cDetail}, ${v.gDetail}, ${v.span} smoothing, and ${v.tDetail}.`,
      "C+G+S+W": (v) => `Flooded-stand models conflict (${v.cDetail}) across ${v.gDetail} and ${v.span} blurring while sub-canopy depth stays hidden.`,
      "C+G+T+W": (v) => `Wet-forest labels clash (${v.cDetail}) amid gaps (${v.gDetail}) as ${v.tDetail} and water blindness hide ground reality.`,
      "C+S+T+W": (v) => `Canopy maps diverge (${v.cDetail}), ${v.span} grids smooth habitats, ${v.tDetail} lags reality, and water depth stays unmeasured.`,
      "G+S+T+W": (v) => `Between ${v.span} smoothing, ${v.gDetail}, ${v.tDetail}, and submerged invisibility, only field walks confirm stand condition.`,
      "C+G+S+T+W": (v) => `Every major forest blind spot converges here: conflicting classifiers (${v.cDetail}), gaps (${v.gDetail}), ${v.span} blur, ${v.tDetail}, and unseen hydrology.`
    },
    water_edge: {
      "C": (v) => `Shoreline and wetland feeds conflict (${v.cDetail}), showing mixed bank boundaries or ${v.waterCycle} water shifts that static pixels misclassify.`,
      "G": (v) => `Water monitoring misses fine local hydrology: ${v.gDetail}, leaving ${v.smallWaters} and seasonal floods unmapped.`,
      "S": (v) => `Coarse ${v.span} cells average water boundaries and wetlands with surrounding terrain, erasing sharp shoreline gradients.`,
      "T": (v) => `${v.tCap}, freezing one arbitrary water level while missing ${v.waterDynamics} and aquatic species shifts.`,
      "W": (v) => `Sensors register only the water skin, leaving depth, ${v.waterChem}, sediment load, and benthic habitats unmeasured.`,
      "C+G": (v) => `Wetland sensors clash (${v.cDetail}) while physical gaps (${v.gDetail}) hide ${v.smallWaters} and submerged edges.`,
      "C+S": (v) => `Water-edge classifications conflict (${v.cDetail}) inside coarse ${v.span} cells that smear ${v.localFeatures} together.`,
      "C+T": (v) => `Water-land maps diverge (${v.cDetail}) while ${v.tDetail}, making it hard to separate temporary levels from permanent bank change.`,
      "C+W": (v) => `Shoreline layers clash (${v.cDetail}), and beneath the water surface optical and radar feeds stay blind to depth and ${v.waterChem}.`,
      "G+S": (v) => `Coarse ${v.span} pixels smooth water margins while ${v.gDetail} hides ${v.smallWaters}.`,
      "G+T": (v) => `Hydrological gaps (${v.gDetail}) miss smaller waterbodies while ${v.tDetail} locks the scene to outdated water levels or path-biased logs.`,
      "G+W": (v) => `Above the waterline, ${v.gDetail} drops narrow waterways; below the surface, depth, ${v.waterChem}, and aquatic life stay invisible.`,
      "S+T": (v) => `${v.span} grids blur shoreline dynamics while ${v.tDetail}, disconnecting coarse climate totals from present water conditions.`,
      "S+W": (v) => `Regional ${v.span} cells blend water and land climate while satellites remain blind to underwater depth and ${v.waterChem}.`,
      "T+W": (v) => `Only surface water is imaged (no depth or ${v.waterChem}), and ${v.tDetail}, hiding ${v.waterDynamics}.`,
      "C+G+S": (v) => `Shoreline layers conflict (${v.cDetail}) amid hydrological gaps (${v.gDetail}) and ${v.span} blurring of ${v.localFeatures}.`,
      "C+G+T": (v) => `Wet-edge labels diverge (${v.cDetail}) where ${v.gDetail} omits smaller waters and ${v.tDetail} hides timing.`,
      "C+G+W": (v) => `Water-edge pixels conflict (${v.cDetail}), ${v.gDetail} hides local channels, and underwater depth or ${v.waterChem} stays unseen.`,
      "C+S+T": (v) => `Shoreline classifiers split (${v.cDetail}), ${v.span} grids smooth ${v.localFeatures}, and ${v.tDetail} misses level changes.`,
      "C+S+W": (v) => `Water-margin maps conflict (${v.cDetail}), ${v.span} cells average shoreline contrast, and underwater ${v.waterChem} stays unseen.`,
      "C+T+W": (v) => `Wet-edge models disagree (${v.cDetail}), water depth stays invisible, and ${v.tDetail} obscures active shore or pond use.`,
      "G+S+T": (v) => `Hydrological gaps (${v.gDetail}), ${v.span} smoothing of ${v.localFeatures}, and ${v.tDetail} leave water dynamics unverified.`,
      "G+S+W": (v) => `${v.span} smoothing, unmapped fine channels (${v.gDetail}), and zero depth/${v.waterChem} data limit aquatic diagnostics.`,
      "G+T+W": (v) => `Physical gaps (${v.gDetail}) drop small channels while ${v.tDetail} and subsurface blindness leave aquatic conditions unknown.`,
      "S+T+W": (v) => `Coarse ${v.span} pixels average local climate, underwater depth/${v.waterChem} goes unseen, and ${v.tDetail} freezes one snapshot.`,
      "C+G+S+T": (v) => `Shoreline models clash (${v.cDetail}), ${v.gDetail} hides small channels, ${v.span} cells blur ${v.localFeatures}, and ${v.tDetail}.`,
      "C+G+S+W": (v) => `Wet-margin maps disagree (${v.cDetail}) amid gaps (${v.gDetail}) and ${v.span} blur while subsurface depth stays hidden.`,
      "C+G+T+W": (v) => `Water-edge layers conflict (${v.cDetail}), ${v.gDetail} drops local waterways, ${v.tDetail} lags change, and depth vanishes.`,
      "C+S+T+W": (v) => `Water-edge labels diverge (${v.cDetail}), ${v.span} grids smooth ${v.localFeatures}, ${v.tDetail}, and subsurface water vanishes.`,
      "G+S+T+W": (v) => `Between ${v.span} smoothing, ${v.gDetail}, ${v.tDetail}, and zero underwater sensing, only local water checks tell the story.`,
      "C+G+S+T+W": (v) => `All wetland limits stack here: conflicting edge labels (${v.cDetail}), ${v.gDetail}, ${v.span} blur, ${v.tDetail}, and blind subsurface water.`
    },
    open_land: {
      "C": (v) => `Surface feeds contradict (${v.cDetail}), pointing to seasonal crop cover, bare-sand radar reflection, or rapid land-use shifts between map releases.`,
      "G": (v) => `Direct sensing misses small landscape features (${v.gDetail}), leaving micro-topography, drainage ditches, and intermittent cover unmeasured.`,
      "S": (v) => `Coarse ${v.span} pixels merge heterogeneous ${v.localFeatures}, buildings, and bare soils into one blended regional number.`,
      "T": (v) => `${v.tCap}, missing seasonal cultivation, covered crop rows, and local biodiversity outside public survey routes.`,
      "W": () => `Water surface bounds show extent only without measuring pond depth, agricultural runoff, or groundwater levels.`,
      "C+G": (v) => `Land-use layers disagree (${v.cDetail}) while physical gaps (${v.gDetail}) omit small ditches and structure checks needed to arbitrate.`,
      "C+S": (v) => `Local surface labels split (${v.cDetail}) inside coarse ${v.span} grids that blur individual ${v.localFeatures}.`,
      "C+T": (v) => `Classifiers diverge (${v.cDetail}) against sampling lags (${v.tDetail}), making it unclear whether ground changed or the photo predates it.`,
      "C+W": (v) => `Wet-vs-dry indicators conflict (${v.cDetail}) while sensors remain blind to shallow pond depth, drainage flow, or groundwater.`,
      "G+S": (v) => `Coarse ${v.span} grids blur ${v.localFeatures} while physical gaps (${v.gDetail}) hide field-level height and micro-channels.`,
      "G+T": (v) => `Physical blind spots (${v.gDetail}) leave thin field coverage while ${v.tDetail} freezes seasonal land work.`,
      "G+W": (v) => `Small ditches and ponds fall into observational gaps (${v.gDetail}), and surface water layers never capture depth or runoff chemistry.`,
      "S+T": (v) => `${v.span} grids blend fields and settlements together while ${v.tDetail}, missing seasonal harvests and local fauna.`,
      "S+W": (v) => `${v.span} pixels blur drainage mosaics while surface water bands hide pond depth and soil-moisture transport.`,
      "T+W": (v) => `${v.tCap}, while mapped water surfaces miss seasonal field water depth and chemical quality.`,
      "C+G+S": (v) => `Open-land layers clash (${v.cDetail}) alongside gaps (${v.gDetail}) and ${v.span} smoothing over ${v.localFeatures}.`,
      "C+G+T": (v) => `Land models disagree (${v.cDetail}) amid gaps (${v.gDetail}) while ${v.tDetail} keeps recent farm or clearing history unclear.`,
      "C+G+W": (v) => `Soil and water labels diverge (${v.cDetail}), ${v.gDetail} hides small ponds/ditches, and water depth stays unseen.`,
      "C+S+T": (v) => `Field classifications split (${v.cDetail}), ${v.span} pixels smooth ${v.localFeatures}, and ${v.tDetail} misses seasonal rotation.`,
      "C+S+W": (v) => `Land-water layers disagree (${v.cDetail}), ${v.span} grids average plots, and shallow water depth stays unmeasured.`,
      "C+T+W": (v) => `Surface models split across wet soil/water (${v.cDetail}), depth stays hidden, and ${v.tDetail} misses current land management.`,
      "G+S+T": (v) => `Coarse ${v.span} pixels average ${v.localFeatures}, ${v.gDetail} hides small structures, and ${v.tDetail} freezes seasonal activity.`,
      "G+S+W": (v) => `${v.span} smoothing, missed ditches (${v.gDetail}), and zero bathymetry leave local drainage poorly characterized.`,
      "G+T+W": (v) => `Gaps (${v.gDetail}) skip small reservoirs while ${v.tDetail} and zero depth readings obscure actual field water use.`,
      "S+T+W": (v) => `Regional ${v.span} pixels blur farm mosaics, water depth stays hidden, and ${v.tDetail} lags seasonal drainage changes.`,
      "C+G+S+T": (v) => `Four gaps combine over open land: ${v.cDetail}, ${v.gDetail}, ${v.span} smoothing over ${v.localFeatures}, and ${v.tDetail}.`,
      "C+G+S+W": (v) => `Soil/water labels clash (${v.cDetail}), ${v.gDetail} misses small ponds, ${v.span} blurs plots, and water depth stays hidden.`,
      "C+G+T+W": (v) => `Surface classes split (${v.cDetail}) amid gaps (${v.gDetail}), ${v.tDetail} lags seasonal use, and water chemistry goes unseen.`,
      "C+S+T+W": (v) => `Field models diverge (${v.cDetail}), ${v.span} grids blur ${v.localFeatures}, ${v.tDetail}, and subsurface water vanishes.`,
      "G+S+T+W": (v) => `Between ${v.span} averaging, ${v.gDetail}, ${v.tDetail}, and unseen water depth, only ground visits capture actual land practice.`,
      "C+G+S+T+W": (v) => `Every structural limit meets here: ${v.cDetail}, ${v.gDetail}, ${v.span} plot blur, ${v.tDetail}, and missing water depth.`
    }
  },

  SOLO_FALLBACKS: {
    era5: (v) => `ERA5-Land models meteorology across ${v.span} cells, smoothing local microclimates, soil pockets, and ${v.isTropical ? "coastal wind transitions" : "valley and field variations"}.`,
    gpm: () => `NASA GPM IMERG estimates annual rain over an 11.1 km footprint, smoothing localized convective downpours and storm cells.`,
    chirps: () => `CHIRPS blends infrared cold-cloud duration with sparse rain gauges at 5.5 km resolution and stops completely above 50°N/50°S.`,
    s5p: () => `Sentinel-5P measures the afternoon ~5.5 km tropospheric NO2 vertical column rather than street-level 2 m breathing concentration.`,
    gbif: (v) => `GBIF records presence sightings only (${v.gbifCount} here), heavily skewed toward accessible paths and active observers.`,
    viirs: () => `VIIRS captures ~500 m upward night light near 01:30 AM on clear nights, missing unlit human activity and daytime land use.`,
    wdpa: () => `Protected area boundaries show legal or administrative designations on paper, not enforcement status or ecosystem health inside.`,
    dem: (v) => v.isForested
      ? `Copernicus 30 m X-band DEM measures canopy phase centers (~${v.dem} m) rather than bare soil, masking true ${v.isTropical ? "dike height" : "ground micro-relief"} beneath trees.`
      : `At 30 m posting with vertical radar noise, subtle embankments, drainage ditches, and +/-1-2 m ${v.isTropical ? "dikes" : "ridges"} vanish into the DEM grid.`,
    lst: () => `Landsat thermal snapshots record daytime surface skin temperature (~10:15 AM local) only on cloud-free passes, missing nocturnal heat and sub-canopy cooling.`,
    jrc: () => `JRC optical water history tracks 30 m Landsat reflectance through 2021, missing post-2021 excavations, narrow creeks, and water under canopies.`,
    hansen: () => `Hansen 30 m mapping detects upper-canopy (>5 m) clearing events without recording logging causes, understory degradation, or species shifts.`,
    gedi: (v) => v.gedi !== "n/a"
      ? `NASA GEDI samples a single 25 m NIR laser waveform (${v.gedi} m rh98) along sparse orbital tracks (with ~600 m cross-track gaps), leaving nearby plots unmeasured.`
      : `NASA GEDI leaves wide ~600 m spacing between laser tracks, so vertical forest height at unhit pixels stays completely blank.`,
    swot: (v) => `NASA SWOT Ka-band radar targets lakes >=6.25 ha and rivers >=50-100 m wide, omitting ${v.swotHidden} smaller ponds and narrow creeks.`,
    s2: (v) => `Even on clear optical passes (${v.s2_clr}%), 10 m pixels saturate at high greenness and see only top foliage above water or understory.`,
    s1_radar: () => `C-band Sentinel-1 radar measures surface roughness and moisture geometry, separating structure without identifying plant species or crop value.`,
    worldcover: () => `Static 10 m global AI classifications flatten local species diversity, seasonal management, and small community boundaries into broad classes.`,
    esri_base: (v) => `High-resolution basemap imagery shows a stitched single-date archive (${v.basemapDate}), hiding ${v.isTropical ? "tides and seasons" : "seasonal crop shifts"} and post-capture changes.`
  },

  SOLO_ASK: {
    era5: (v) => ({ q: `Regional air reads ${v.eraTemp}°C across 11.1 km: how do shade, moisture, or wind differ right here?`, target: "Climate, Rain & Air", tier: "Local Memory & Knowledge" }),
    gpm: (v) => ({ q: `GPM averages ${v.gpmRain} mm/yr over 11.1 km: did heavy storms hit or miss this specific plot?`, target: "Climate, Rain & Air", tier: "Local Memory & Knowledge" }),
    chirps: (v) => ({ q: `CHIRPS reads ${v.chirpsRain} mm/yr over 5.5 km: how did local rain and water balance compare?`, target: "Climate, Rain & Air", tier: "Local Memory & Knowledge" }),
    s5p: (v) => ({ q: `Tropospheric NO2 column reads ${v.no2} umol/m2 across 5.5 km: any smoke or traffic sources nearby?`, target: "Climate, Rain & Air", tier: "Open Question / Speculation" }),
    gbif: (v) => ({ q: `${v.gbifCount} public wildlife records logged here: which animals or plants live on site?`, target: "Wildlife (GBIF)", tier: "Wildlife & Field Sighting" }),
    viirs: () => ({ q: "Night imagery skips daytime activity and unlit zones: how is this spot used day and night?", target: "Whole location", tier: "Local Memory & Knowledge" }),
    wdpa: (v) => ({ q: `Protected registry shows ${v.wdpaName}: what management rules or informal uses apply here?`, target: "Whole location", tier: "Local Memory & Knowledge" }),
    dem: (v) => ({ q: v.isForested ? `30 m DEM sits at ${v.dem} m on top of trees: what is the true ground or dike height beneath?` : "What small ditches, dikes, or slopes lie beneath this 30 m terrain pixel?", target: "Tree Height (GEDI / ETH / Meta)", tier: "Wildlife & Field Sighting" }),
    lst: (v) => ({ q: `Morning skin temperature reached ${v.lst ?? "cloud-masked"}°C: what surface heats or cools this ground?`, target: "Climate, Rain & Air", tier: "Wildlife & Field Sighting" }),
    jrc: (v) => ({ q: `1984-2021 water record shows ${v.jrc}% occurrence: how does water behave here after 2021?`, target: "Water & SWOT", tier: "Local Memory & Knowledge" }),
    hansen: () => ({ q: "Tree-loss grids only track >5 m canopy removal: what happens beneath the crown?", target: "Land Cover (AI)", tier: "Wildlife & Field Sighting" }),
    gedi: () => ({ q: "GEDI samples isolated 25 m strips: how tall and layered is the vegetation right here?", target: "Tree Height (GEDI / ETH / Meta)", tier: "Wildlife & Field Sighting" }),
    swot: () => ({ q: "Below SWOT's 6.25 ha cutoff, what waterways or ponds exist and how are they managed?", target: "Water & SWOT", tier: "Local Memory & Knowledge" }),
    s2: (v) => ({ q: `Optical sky was clear ${v.s2_clr}% of 2025: what species mix or ground activity sits below top leaves?`, target: "Land Cover (AI)", tier: "Wildlife & Field Sighting" }),
    s1_radar: () => ({ q: "Radar maps structure and moisture, not plant identity: what exact cover stands here?", target: "Land Cover (AI)", tier: "Dispute Sensor Data" }),
    worldcover: (v) => ({ q: `Global AI labels this ${v.wcLabel} vs ${v.dwLabel}: does either match actual land use?`, target: "Land Cover (AI)", tier: "Dispute Sensor Data" }),
    esri_base: (v) => ({ q: `Basemap shows ${v.basemapDate}: what changed on the ground after this snapshot?`, target: "Basemap Photo Date", tier: "Local Memory & Knowledge" })
  },

  getBiomeAsk: (biome, sig, v, c) => {
    const lt = c && c.lastToggled;
    if (lt === "esri_base") return { q: `Basemap shows ${v.basemapDate} over ${v.span} context: what changed here since that snapshot?`, target: "Basemap Photo Date", tier: "Local Memory & Knowledge" };
    if (lt === "gbif") return { q: `${v.gbifCount} public wildlife records appear across ${v.span} habitat zones: which species live on site?`, target: "Wildlife (GBIF)", tier: "Wildlife & Field Sighting" };
    if (lt === "jrc" || lt === "swot") return { q: `Across ${v.smallWaters} (${v.jrc}% 38-yr record): how do water depth, timing, and channels work today?`, target: "Water & SWOT", tier: "Local Memory & Knowledge" };
    if (lt === "hansen" || lt === "worldcover" || lt === "s2" || lt === "s1_radar") return { q: `Surface and canopy feeds split here (${v.wcLabel} vs ${v.dwLabel}): what vegetation or disturbance covers this site?`, target: "Land Cover (AI)", tier: "Dispute Sensor Data" };
    if (lt === "era5" || lt === "gpm" || lt === "chirps" || lt === "lst" || lt === "s5p") return { q: `Regional weather grids read ${v.eraTemp}°C and ${v.gpmRain} mm/yr: how do shade, moisture, and storms differ locally?`, target: "Climate, Rain & Air", tier: "Local Memory & Knowledge" };
    if (lt === "gedi" || lt === "dem") return { q: `Between ${v.dem ?? 0} m radar terrain and sparse laser tracks: how tall is vegetation or ground relief right here?`, target: "Tree Height (GEDI / ETH / Meta)", tier: "Wildlife & Field Sighting" };
    if (lt === "wdpa" || lt === "viirs") return { q: `Registry and night layers leave daily site use vague: how is this area actively managed or visited?`, target: "Whole location", tier: "Local Memory & Knowledge" };

    if (biome === "water_edge") {
      if (sig.includes("W") && sig.includes("S")) return { q: `Across ${v.span} cells and surface-only water bounds: how deep, ${v.isTropical ? "turbid or salty" : "clear"}, and active is this water today?`, target: "Water & SWOT", tier: "Open Question / Speculation" };
      if (sig.includes("W")) return { q: `Sensors stop at the water skin here: how deep or ${v.isTropical ? "salty" : "clean"} is this water?`, target: "Water & SWOT", tier: "Open Question / Speculation" };
      if (sig.includes("C")) return { q: `Edge models split (${v.cDetail}): where is the true boundary between water and vegetation today?`, target: "Water & SWOT", tier: "Dispute Sensor Data" };
      return { q: `Across ${v.smallWaters} and ${v.span} weather grids: how do water levels and shoreline uses shift across seasons?`, target: "Water & SWOT", tier: "Local Memory & Knowledge" };
    }
    if (biome === "forest") {
      if (sig.includes("C") && sig.includes("S")) return { q: `Canopy maps split (${v.cDetail}) inside ${v.span} grids: what trees and understory grow here today?`, target: "Whole location", tier: "Wildlife & Field Sighting" };
      if (sig.includes("C")) return { q: `Canopy layers diverge (${v.cDetail}): natural stand variation, storm gap, or real clearing?`, target: "Land Cover (AI)", tier: "Dispute Sensor Data" };
      if (sig.includes("G") && sig.includes("S")) return { q: `Across ${v.span} climate grids, orbital height gaps, and ${v.basemapDate} imagery: what stands under this canopy today?`, target: "Whole location", tier: "Wildlife & Field Sighting" };
      if (sig.includes("G")) return { q: "Orbital and cloud gaps leave understory blind: which tree species and layers grow beneath the crown?", target: "Tree Height (GEDI / ETH / Meta)", tier: "Wildlife & Field Sighting" };
      if (sig.includes("S")) return { q: `Inside ${v.span} climate averages, how do canopy shade, moisture, or harvests differ right here?`, target: "Climate, Rain & Air", tier: "Local Memory & Knowledge" };
      return { q: "Behind coarse canopy metrics, how is this woodland tended, harvested, or protected locally?", target: "Land Cover (AI)", tier: "Local Memory & Knowledge" };
    }
    if (sig.includes("C") && sig.includes("S")) return { q: `Local cover splits (${v.cDetail}) inside ${v.span} grids: what crops, ditches, or uses operate here today?`, target: "Whole location", tier: "Dispute Sensor Data" };
    if (sig.includes("C")) return { q: `Surface labels split (${v.cDetail}): what crop, soil, or building cover exists on site today?`, target: "Land Cover (AI)", tier: "Dispute Sensor Data" };
    if (sig.includes("G") && sig.includes("S")) return { q: `Across ${v.span} weather averages, sub-pixel ponds and creeks, and ${v.basemapDate} imagery: what covers and waters this ground today?`, target: "Whole location", tier: "Local Memory & Knowledge" };
    if (sig.includes("G")) return { q: `Beyond sparse tracks and missed ${v.smallWaters}: what vegetation, height, or drainage lies right here?`, target: "Water & SWOT", tier: "Wildlife & Field Sighting" };
    if (sig.includes("S")) return { q: `Across ${v.span} regional weather cells, what local heat, rain, or micro-habitat shifts go unseen?`, target: "Climate, Rain & Air", tier: "Local Memory & Knowledge" };
    if (sig === "T" && c && c.has && c.has("esri_base") && !c.has("gbif") && !c.has("wdpa")) return { q: `Dated frames (${v.basemapDate}) miss daily work: how has this plot been used this year?`, target: "Basemap Photo Date", tier: "Local Memory & Knowledge" };
    return { q: "What small ditches, crops, wildlife, or recent ground changes exist here that coarse sensors miss?", target: "Whole location", tier: "Local Memory & Knowledge" };
  }
};

function vAgeOk(c) {
  return Boolean(c.staleAge && c.staleAge >= 6);
}
