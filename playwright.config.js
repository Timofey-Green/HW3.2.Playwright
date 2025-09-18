const { defineConfig } = require("@playwright/test");

module.exports = defineConfig({
  use: {
    headless: false,
    slowMo: 2000,
    devtools: true,
  },
  projects: [
    {
      name: "chromium",
      use: { browserName: "chromium" },
    },
  ],
});
