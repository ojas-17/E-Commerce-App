const fs = require('node:fs');
const path = require('node:path');

const apiBaseUrl = process.env.API_BASE_URL?.trim();
if (!apiBaseUrl) {
  throw new Error('API_BASE_URL is required to create the deployment runtime config.');
}

const parsedUrl = new URL(apiBaseUrl);
if (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:') {
  throw new Error('API_BASE_URL must use HTTP or HTTPS.');
}

const outputPath = path.resolve(__dirname, '..', 'dist', 'e-commerce-app', 'browser', 'config.json');
fs.writeFileSync(outputPath, `${JSON.stringify({ apiBaseUrl }, null, 2)}\n`);
