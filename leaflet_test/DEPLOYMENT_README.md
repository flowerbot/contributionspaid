# DORAS Road Classification Review
## Deployment and maintenance README

**Tweed Shire Council | Roads and Stormwater Unit**

**Status:** Working local/internal-trial application. Digital review and production API implementation required before production deployment.

## Overview

`index.html` offers separate Esri and OpenStreetMap map views. The Leaflet application displays road classification GeoJSON, a typology legend, road search, guidance links and feedback markers. A feedback form submits JSON to a configured endpoint.

The map pages are static HTML/JavaScript. Node.js is used locally to serve the application and collect feedback, but is not required as the production hosting technology. Digital can host the static files using its approved web platform and provide a compatible feedback API.

## Files to include

Check actual filenames and paths before packaging:

- `index.html` (landing page)
- Esri and OSM map HTML pages
- `config.js`
- `DORAS_Classification.json` (road GeoJSON)
- `DORAS_Typologies.json` (typology catalogue)
- Referenced guidance PDF and approved Council SVG logo
- Other local CSS, JavaScript and assets referenced by the pages
- `server.js` as an optional local reference implementation
- Third-party licence notices, where applicable

Do **not** include live feedback CSVs, credentials, `.env` files or unrelated repository contents in the general ZIP.

## Browser configuration

The intended `config.js` structure is:

```javascript
window.DORAS_CONFIG = {
  map: {
    defaultCentre: [-28.33, 153.45],
    defaultZoom: 12,
    maxZoom: 19
  },
  data: {
    roads: 'DORAS_Classification.json',
    typologies: 'DORAS_Typologies.json',
    guidance: 'TS 0066_1.00_Design of roads and street with bookmarks_opt.pdf'
  },
  feedback: {
    mode: 'local',
    endpoints: {
      local: '/feedback',
      api: '/api/doras/feedback'
    }
  }
};
```

Both map pages must load `config.js` before using its settings. Verify the deployed HTML actually reads each configuration value. The Esri/OSM choice currently remains in separate pages; no basemap switch is needed in this configuration.

**Do not put the VM IP, port, CSV location or secrets in browser `config.js`.** It is publicly readable by anyone who can load the site.

## Local VM trial

The documented command is:

```powershell
cd C:\Work\GitHub\contributionspaid\leaflet_test
node server.js
```

The trial has been accessed at `http://<server-ip>:3001/`. This is a local VM address, not a deployment requirement. Verify the actual listening address and port in `server.js`.

Host and port should be server-side settings, potentially via environment variables:

```javascript
const HOST = process.env.HOST || '127.0.0.1';
const PORT = Number(process.env.PORT || 3001);
```

This is an example, **not an applied change**. Binding to `127.0.0.1` allows only same-VM access; an approved network binding is needed for the internal trial. A static-only server does not automatically implement feedback storage.

## Production hosting and API

Digital can deploy the static files on an approved HTTPS web server and route a same-origin path such as `/api/doras/feedback` to its backend. Relative API paths avoid hardcoded VM URLs. If deployed under a subdirectory, review root-relative API and asset paths.

### POST feedback

The current browser sends `Content-Type: application/json` with fields:

```json
{
  "roadName": "Example Road",
  "existingTypology": "Neighbourhood street",
  "suggestedTypology": "Connector street",
  "comment": "Example comment",
  "submittedBy": "Example Reviewer",
  "latitude": -28.33,
  "longitude": 153.45
}
```

A 2xx HTTP response is treated as success. The API must validate inputs, restrict abuse, save the record securely and return appropriate error statuses.

### GET feedback

The map also retrieves saved feedback from the configured endpoint. The local response is a JSON array with fields including `Latitude`, `Longitude`, `RoadName`, `ExistingTypology`, `SuggestedTypology`, `Comment`, `SubmittedBy` and `SubmittedAt`.

Digital must implement a compatible GET response or coordinate a front-end schema change. It may prefer distinct read and write endpoints, which would require updating both configuration and JavaScript together.

**Privacy:** The map displays reviewer names and comments. Digital must determine who may retrieve them before wider deployment.

## CSV storage

CSV path and filename are server-side settings, **not** browser settings. The actual implementation has not yet been reviewed in `server.js`. Digital may use a database or another approved store without changing the front-end payload. Keep live feedback outside publicly served files and source control.

## Data maintenance

To refresh road classifications, replace the configured road GeoJSON after exporting from FME. Preserve the expected properties: `ROAD_NAME`, `ROAD_NUMBER`, `DORAS_Typology`, `DORAS_Environ`. Typology catalogue fields include `Value`, `StreetEnvironment`, `HexColour`, `SortOrder`, `GuidancePage` and `Guidance`.

Test road styling, search, legend, map extent, feedback prepopulation and guidance links after updates. Consider displaying a dataset publication date.

## Adding layers

The current code creates road and map-extent layers from the classification GeoJSON, plus feedback markers. Adding a new layer currently requires JavaScript changes to load, style and control that layer; adding a filename to `config.js` alone will not display it. Define source, styling, visibility, attribution, popups and access rules, and test in both map versions.

## External dependencies

The supplied source references Leaflet 1.9.4, Leaflet.markercluster 1.5.3 and, for Esri, MapLibre GL 4.7.1 and a Leaflet bridge. Basemap tiles/styles are fetched from external services. Digital should review licences, service usage policies, CDN or vendored assets, and network access. Offline use is not assumed.

## Production security checklist

- HTTPS, approved hosting and appropriate authentication/authorisation.
- Server-side validation, rate limiting, logging and error handling.
- Restrict access to reviewer names and comments; define retention and backup.
- No credentials or storage paths in client-side files.
- Tested Content Security Policy and other appropriate response headers.
- Third-party dependency, licence and basemap-service review.
- Accessibility and browser compatibility checks.
- Verify user-supplied text is rendered safely, not as executable HTML.

## Acceptance tests

1. Extract the ZIP to a new directory and confirm all local paths resolve.
2. Open the landing page and both Esri and OSM maps.
3. Check basemaps, roads, search, legend, extent toggle and PDF links.
4. Submit feedback locally, verify persistence, then reload and verify markers.
5. Confirm failed submissions display errors rather than false success.
6. Repeat with Digital's API and production URL/path.
7. Check permissions for viewing saved feedback and inspect browser console/network errors.

## Items to verify before handover

- Inspect `server.js` for actual host/port, CSV path, input validation and file access.
- Confirm both HTML pages use the current `config.js` structure.
- Confirm actual filenames, linked assets and permissions to redistribute the logo/PDF.
- Agree on the production feedback API and access model with Digital.

**Handover assessment:** Suitable as a basis for Digital's technical review after packaging and local smoke testing. Not yet production-security approved.
