const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://automationpratice.com.br"
  },

  screenshotOnRunFailure: true,
  video: true
});