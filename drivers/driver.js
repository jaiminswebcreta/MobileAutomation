const { remote } = require('webdriverio');
const config = require('../config/appium.config').config;

let driver;

async function initDriver() {
  driver = await remote(config);
  return driver;
}

function getDriver() {
  return driver;
}

module.exports = { initDriver, getDriver };
