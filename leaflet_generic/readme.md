## Generic Leaflet Application

A reusable Leaflet mapping application developed from the DORAS Road Classification Review map. The application uses configuration files to support different mapping projects without modifying core JavaScript.

### Key Features

- **Configurable GeoJSON layers:** Multiple layers with independent styling, visibility, filtering and drawing order.
- **Classification and legends:** Simple and categorical styling, configurable legends, classification catalogues and PDF guidance links.
- **Feature interactions:** Configurable search, popups, legend highlighting and feedback actions.
- **Dynamic feedback forms:** Automatically generated from `config.js`, supporting text fields, textareas and dropdowns.
- **Flexible dropdowns:** Options sourced from classification catalogues, independent JSON files or static lists.
- **Form configuration:** Custom labels, required fields, placeholders, read-only fields and optional privacy notices.
- **Generic feedback storage:** Node.js API stores arbitrary form responses as JSON within CSV records.
- **Feedback mapping:** Submitted feedback appears as map markers with dynamically generated popups and configurable field visibility.

### Configuration

| File | Purpose |
|------|---------|
| `config.js` | Application settings, feedback forms and API configuration |
| `layers.json` | Layer sources, styling, classifications, legends and interactions |
| Classification JSON | Category definitions, colours, ordering and guidance references |
| `index.html` | Leaflet interface and application JavaScript |
| Node.js server | Local feedback submission, storage and retrieval |


### Setup and Installation

#### Requirements

- Node.js installed
- A modern web browser (Edge, Chrome or Firefox)
- The application files, including `index.html`, `config.js`, `layers.json` and the required data files

#### 1. Get the application

Clone the GitHub repository or download the project files.

```bash
git clone https://github.com/flowerbot/contributionspaid.git
```

Open the folder containing the generic Leaflet application.

#### 2. Configure the application

Edit `config.js` to configure:

- Default map centre and zoom
- Feedback form fields and labels
- Feedback service mode and endpoints
- Optional privacy notices

Edit `layers.json` to configure:

- GeoJSON data sources
- Layer visibility and styling
- Classification catalogues
- Legends and guidance documents
- Searchable attributes
- Feature popups and interactions

Ensure all referenced GeoJSON, JSON and PDF files exist at their configured paths.

#### 3. Start the local server

Open a terminal in the application directory.

Start the Node.js server using the project's server script:

```bash
node server.js
```

The generic application is currently configured to run on port `3002`.

Open:

http://localhost:3002/

**Note:** If the server script has a different filename or port configuration, use those values instead.

#### 4. Check the application

Confirm that:

- The map and basemap load correctly.
- Configured GeoJSON layers appear.
- Legends and guidance links work.
- Feature search and popups work.
- The feedback form opens when expected.
- Feedback can be submitted when the local service is available.

Use the browser developer console (F12) to investigate loading or JavaScript errors.

### Feedback Service

The application supports a local Node.js feedback service and a configurable API endpoint.

Example configuration in `config.js`:

```javascript
feedback: {
    enabled: true,
    mode: "local",

    endpoints: {
        local: "/feedback",
        api: "/api/doras/feedback"
    },

    demoFile: "data/sample_feedback.json"
}
```

#### Local feedback mode

When the local feedback service is available:

- `GET /feedback/status` checks service availability.
- `POST /feedback` saves submitted feedback.
- `GET /feedback` retrieves saved feedback for display on the map.

Feedback is stored in a CSV file containing:

```text
SubmittedAt,Latitude,Longitude,LayerId,FieldsJson
```

The `FieldsJson` column contains the configured form responses as JSON.

Adding or removing feedback form fields does not require changing the CSV structure.

#### Demo mode

If the feedback service is unavailable, the application displays demonstration feedback from the configured sample file.

Feedback submission is disabled in demo mode.

### Static Hosting

The mapping application can be hosted as static files, including through GitHub Pages.

However, static hosting cannot run the Node.js feedback service.

For production feedback collection, configure the application to communicate with an appropriate API or backend service.

The local Node.js server is intended for development and testing.

### Development Notes

- Changes to `config.js`, `layers.json`, HTML and CSS normally require only a browser refresh.
- Changes to the Node.js server require restarting the server.
- Use Ctrl + Shift + R to force a browser refresh if changes are not appearing.
- Preserve a working version before making significant changes.
- Do not publish locally stored feedback CSV files or sensitive configuration data to the public repository.
- Fields hidden from map popups are still returned by the current feedback API. Server-side filtering is required before using the application to collect personal information.


### Feedback Storage

Feedback is stored using a consistent five-column CSV structure:

`SubmittedAt, Latitude, Longitude, LayerId, FieldsJson`

The `FieldsJson` column accommodates changes to feedback forms without modifying the CSV schema.

### Current Status

The generic mapping, classification, legend, dynamic feedback form, submission, storage and popup functionality have been implemented and tested using DORAS data.

### Remaining Development

- **Privacy:** Exclude sensitive feedback fields from public API responses. Currently, `showInPopup: false` only hides fields visually.
- **Configuration:** Complete integration of feedback visibility settings and generic feature attribute mappings.
- **Code cleanup:** Remove remaining DORAS-specific variables and make legend highlighting layer-aware.
- **Maintainability:** Extract JavaScript into a separate `app.js` file and expand configuration documentation.