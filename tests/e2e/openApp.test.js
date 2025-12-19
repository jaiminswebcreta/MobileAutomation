const { initDriver } = require('../../drivers/driver');

describe('Open App Test', function () {

  this.timeout(60000);

  it('should open the app', async () => {
    await initDriver();
    // app will open automatically
    await new Promise(resolve => setTimeout(resolve, 5000));
  });

});
