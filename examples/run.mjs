// Run the EU Organic Certified Suppliers & Importers Scraper on Apify from Node.js.
// npm install apify-client   then   APIFY_TOKEN=... node run.mjs
import { ApifyClient } from 'apify-client';
import { writeFileSync } from 'node:fs';

const client = new ApifyClient({ token: process.env.APIFY_TOKEN ?? '<YOUR_APIFY_TOKEN>' });

const input = {
    "productName": "cocoa",
    "activities": [
        "import",
        "preparation"
    ],
    "operatorCountries": [
        "DE",
        "NL",
        "BE"
    ],
    "statuses": [
        "ISSUED"
    ],
    "expiresAfter": "2027-06-30",
    "maxResults": 0
};

const run = await client.actor('rel8ble/eu-organic-operators-scraper').call(input);
const { items } = await client.dataset(run.defaultDatasetId).listItems();
console.log(`${items.length} rows`);
writeFileSync('eu-organic-operators-scraper.json', JSON.stringify(items, null, 2));
for (const row of items.slice(0, 5)) console.log(row.certificateReference, row.certificateId, row.status);
