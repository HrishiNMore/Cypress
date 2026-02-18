const { defineConfig } = require("cypress");

module.exports = defineConfig({
  reporter: "mocha-junit-reporter",

  reporterOptions: {
    mochaFile: "cypress/results/junit-[hash].xml",
    toConsole: true,
    testsuitesTitle: true
  },

  e2e: {
    setupNodeEvents(on, config) {
      return config;
    },
  },
});
