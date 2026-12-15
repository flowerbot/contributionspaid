/*
 * DORAS ROAD CLASSIFICATION REVIEW
 * Application Configuration
 *
 * Update this file when moving the application
 * between development and production environments.
 *
 * Do not store passwords, API keys or credentials here.
 */

window.DORAS_CONFIG = {

    // MAP SETTINGS
    map: {
        defaultCentre: [-28.33, 153.45],
        defaultZoom: 12,
        maxZoom: 19
    },

    // DATA FILES
    // typologies inform the styling of the roads, and guidance provides a link to the relevant page in the PDF
    data: {
        roads: "data/DORAS_Classification.json",
        typologies: "data/DORAS_Typologies.json",
        guidance:
            "TS 0066_1.00_Design of roads and street with bookmarks_opt.pdf"
    },

    // FEEDBACK
    // change mode to "api" to send feedback to the API endpoint
    feedback: {
        mode: "local",

        endpoints: {
            local: "/feedback",
            api: "/api/doras/feedback"
        }
    }
};
