# Experimental Planetary Observatory

Live prototype: https://toan1108.github.io/planetary-observatory/

An open, static planetary observatory that inspects what Earth-observation satellites and global models actually measure, where their physical and epistemic blind spots occur, and how local ground observations can challenge or extend remote sensing.

## Two Contrasting 20 x 20 km Locked Test Sites

1. **Brandenburg (52.2°N, Germany):** Temperate glacial lakes, pine forests, heaths, and farmlands. Tests cross-zoom basemap time inversions (newer 30 cm satellite imagery jumping backward to older 15 cm aerial photos), GEDI ~600 m across-track orbital gaps, CHIRPS 50°N/50°S latitude cutoff, and radar backscatter ambiguities on sandy soil.
2. **Mui Ca Mau (8.6°N, Vietnam):** Tropical coastal accretion, mangrove stands, tidal creeks, and shrimp-aquaculture mosaics. Tests 60-80%+ persistent optical cloud obstruction, taxonomy splits between WorldCover mangroves and Dynamic World flooded vegetation, NASA SWOT's 6.25 ha surface-water floor, and turbidity/subsurface invisibility.

## 17 Open Earth-Observation & Civic Layers

- **Coarse atmospheric & climate grids (0.5 - 11.1 km):** ERA5-Land, NASA GPM IMERG, CHIRPS, Sentinel-5P NO2, VIIRS nighttime radiance
- **Medium/fine terrain, water & structure (25 - 30 m):** Copernicus 30 m DEM, Landsat LST, JRC Global Surface Water, Hansen Global Forest Change, NASA SWOT lakes/rivers, NASA GEDI 25 m lidar tracks
- **High-resolution optical, radar & civic layers (10 m / mosaic / polygons):** Sentinel-2 optical (summer/winter/cloudy wipe), Sentinel-1 C-band dual-pol radar, ESA WorldCover 10 m, Dynamic World 2025, Esri World Imagery metadata, WDPA protected areas, GBIF occurrence grid

## How the Interface Separates Observation Types

- **Left & Center (Locked Map + Active Layer Lens):** Displays real quantized pixel values (via PNG data tiles) and translates numeric thresholds from whichever layers are checked into plain-language sensor readings.
- **Tier 2 Blind-Spot Synthesis (`data/blind_spot_bank.js`):** A zero-runtime-cost rule engine of 142 audited entries (32 cross-layer conflict scenarios, 93 biome signatures across `C/G/S/T/W` gaps, and 17 single-layer fallbacks) that explains why active sensors disagree or fail to see below canopies, clouds, and water surfaces.
- **Right Panel (Separated Ground Observations):** Keeps citizen observations strictly separate from satellite layers, categorized into four explicit epistemic tiers: `Wildlife & Field Sighting`, `Local Memory & Knowledge`, `Open Question / Speculation`, and `Dispute Sensor Data`, with click-to-prefill prompts generated dynamically from the active blind spot.

## Data Provenance

Public static tiles and metadata bundles compiled from Google Earth Engine public catalogs (Copernicus/ESA, NASA/USGS, JRC, UMD/Hansen, WorldCover, Dynamic World), NASA SWOT Prior Lake Database, GBIF, UNEP-WCMC WDPA, and Esri World Imagery identify metadata.

## Local Preview

Because browsers restrict `fetch()` on `file://` URLs, serve the repository root with any static HTTP server:

```bash
python -m http.server 8000
```

## License

MIT License (see `LICENSE`).
