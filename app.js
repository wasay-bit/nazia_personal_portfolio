// Starts the site. The photo and résumé are files in this repository, so nothing runs on a server.

import site from "./client.js";

const source = {
  // The files the page shows. Paths are relative to index.html.
  async getAssets() {
    return {
      photo: "assets/photo.jpg",
      resume: { url: "assets/resume.pdf", name: "Nazia_Quadri_Resume.pdf" },
    };
  },
};

site.main(source).catch((error) => console.error("The site could not start:", error));
