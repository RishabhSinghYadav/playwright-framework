module.exports = {
  testDir: './tests',
  reporter: [['list'], ['html']],
  use: {
    headless: true,
    screenshot: 'on',
    video: 'retain-on-failure',
  },
};
