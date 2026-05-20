const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: "bxrzy3",

  e2e: {
    setupNodeEvents(on, config) {
      return config;
    },
  },
});