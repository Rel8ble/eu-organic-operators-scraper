# EU Organic Certified Suppliers & Importers Scraper - TRACES

This **EU organic operators scraper** pulls **organic certified suppliers, importers, exporters, processors and producers** from the European Commission's public **TRACES NT directory of organic operator certificates** (Regulation (EU) 2018/848): **organic coffee, cocoa, tea, olive oil, wine, grain, nut and spice suppliers** in all **27 EU countries, Norway, Iceland and Northern Ireland**, each with **certificate status, company address, certified activities, product categories, issue and expiry dates, control body and the certificate PDF link**.

Use it as an **organic importer and exporter lead list**, an **organic ingredient sourcing** shortlist, a **supplier organic certificate check** ("is this supplier's certificate still valid?"), or a **compliance feed** of withdrawn, suspended and expired certificates, from your own code, Make, Zapier, n8n or an AI agent.

It reads the directory's public JSON over plain HTTP, with **no browser and no login**. The prefilled demo (organic coffee importers) returns 20 companies in 2.6 s of crawl time locally and 5.7 s in an Apify cloud run on 10 November 2026. **$1.00 per 1,000 results, no start fee.**

**What goes in:** a product (e.g. `coffee`), operator name words, activities (import, export, production, preparation, distribution, storing), product categories (a)-(g), countries, a postal code, an operator number, certificate statuses, an "expires on or after" date. **What comes out:** one row per organic certificate held by a **company**: name, legal form, operator number, street, postcode, city, region, country, activities, product categories, certified products (when listed), issued / expires / updated dates, control body code and name, certificate PDF and signed-PDF links. **When to use it:** you buy, sell to, or verify organic businesses in Europe and need a filtered, fresh list.

**Companies only, by design.** Many organic operators are individual farmers. The actor outputs an operator only when its name carries a company legal form (GmbH, SRL, SAS, S.L., B.V., Sp. z o.o., s.r.o., A.E., Kft ...) or a clearly organisational word (cooperative, association, foundation ...). Natural persons and sole traders (e.K., e.U., PFA, EI ...) are **skipped and never charged**; the run summary counts them. Addresses marked confidential are left out.

**What it does not have:** no e-mails, no phone numbers, no contact persons, no prices, no minimum order quantities, no volumes. The directory does not publish them.

> **Store page:** [EU Organic Certified Suppliers & Importers Scraper - TRACES](https://apify.com/rel8ble/eu-organic-operators-scraper) on Apify. I built and maintain this actor; it is a paid tool that runs on your own Apify account (Apify's free plan includes monthly credit). This repo holds free, copy-paste examples for calling it from Python and Node.

## What it extracts

- **Certificate**: reference (unique), status (Issued / Suspended / Withdrawn / Expired), issued on, expires on, last updated, group-of-operators flag.
- **Company**: operator name, detected legal form, operator number from the control body.
- **Address**: street, postcode, city, region and region code, country code and name (confidential parts null).
- **Scope**: certified activities (Production, Preparation, Import, Export, Distribution, Placing on the market, Storing), product categories (a)-(g) with labels, product lines (CN code + label) when the certificate lists them.
- **Control body**: code (e.g. `DE-ÖKO-007`, `FR-BIO-01`, `IT-BIO-009`), name and country.
- **Links**: public certificate PDF and digitally signed PDF on TRACES (the actor links them, it does not download them).

Size on 10 November 2026: 1,015,376 certificates in the directory, 513,812 of them issued (valid). Valid certificates by country include Italy 97,170, France 87,182, Spain 57,838, Germany 53,525, Greece 45,642, Austria 28,552, Poland 28,402, Portugal 17,296, Romania 15,701. Importers with a valid certificate: 7,923; exporters: 7,891. Product searches: coffee 1,958, cocoa 2,154, olive oil 22,187. Only the share held by companies is output.

## Sample output

Real rows from `sample-output.json` (a cloud run of the actor), trimmed to a few columns. The full rows are in [`sample-output.json`](sample-output.json).

| status | operatorName | city | countryCode | controlBodyName | controlBodyCountry |
|---|---|---|---|---|---|
| Issued | Naturata AG | Marbach am Neckar | DE | Prüfgesellschaft ökologischer Landbau mbH | DE |
| Issued | SA ROBERTET | Grasse | FR | ECOCERT FRANCE | FR |
| Issued | SAS HUILERIE EMILE NOEL | Pont-Saint-Esprit | FR | ECOCERT FRANCE | FR |
| Issued | CAFES BATALLA 2000, SL | Lleida | ES | CONSEJO CATALÁN DE LA PRODUCCIÓN AGRARIA... | ES |
| Issued | SAS PROVA | Montreuil | FR | ECOCERT FRANCE | FR |

## Run it

Get an API token at [console.apify.com/settings/integrations](https://console.apify.com/settings/integrations) and replace `<YOUR_APIFY_TOKEN>` (or set `APIFY_TOKEN`). Both scripts are in [`examples/`](examples/).

### Python

```bash
pip install apify-client
python examples/run.py
```

```python
from apify_client import ApifyClient

client = ApifyClient("<YOUR_APIFY_TOKEN>")
run = client.actor("rel8ble/eu-organic-operators-scraper").call(run_input={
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
})
for item in client.dataset(run["defaultDatasetId"]).iterate_items():
    print(item)
```

### Node.js

```bash
npm install apify-client
node examples/run.mjs
```

```js
import { ApifyClient } from 'apify-client';

const client = new ApifyClient({ token: '<YOUR_APIFY_TOKEN>' });
const run = await client.actor('rel8ble/eu-organic-operators-scraper').call({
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
});
const { items } = await client.dataset(run.defaultDatasetId).listItems();
console.log(items);
```

### One HTTP call (curl)

```bash
curl -X POST "https://api.apify.com/v2/acts/rel8ble~eu-organic-operators-scraper/run-sync-get-dataset-items?token=<YOUR_APIFY_TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{"productName":"cocoa","activities":["import","preparation"],"operatorCountries":["DE","NL","BE"],"statuses":["ISSUED"],"expiresAfter":"2027-06-30","maxResults":0}'
```

All input fields are documented on the [Store page](https://apify.com/rel8ble/eu-organic-operators-scraper) (Input tab). It also runs from the Apify console with no code, on a schedule, and from Make, Zapier, n8n or an AI agent via the [Apify MCP server](https://mcp.apify.com?tools=rel8ble/eu-organic-operators-scraper).

## Pricing

**$1.00 per 1,000 results** (pay per result, $0.001 each), no start fee, platform usage included. A result is one company certificate saved to your dataset. Skipped natural persons, runs where nothing matches, input errors and failed requests are never charged. Set **Max results** to cap the cost: the 20-row demo costs $0.02; every valid organic importer certificate held by a company in the EU (a few thousand) costs a few dollars.

## Use cases

- **Organic ingredient sourcing**: find certified suppliers of coffee, cocoa, tea, spices, nuts, dried fruit, olive oil, grain or wine by product, country and activity, and check their certificate is valid until your delivery date.
- **Importer and exporter lead lists**: every company certified to import or export organic products in a country, for freight forwarders, customs brokers, packaging, lab testing, certification consultants and ingredient brokers.
- **Supplier certificate verification**: look up a supplier by name or operator number and get all its certificates with status and expiry; schedule it to catch withdrawals and suspensions.
- **Compliance and due diligence**: lists of withdrawn, suspended or soon-expiring certificates (`statuses`, `sort: expires_soonest`).
- **Scheduled supplier monitoring**: run your supplier list weekly on an Apify schedule and diff on the certificate reference and status to get an alert when a certificate is suspended, withdrawn or about to expire.
- **Market mapping**: count and map organic processors, distributors and producer cooperatives by region and product category.

## FAQ

### Where does the data come from?

From the public directory of organic operator certificates in TRACES NT (webgate.ec.europa.eu/tracesnt), run by the European Commission's DG Health and Food Safety, where EU control bodies and authorities publish the certificates required by Regulation (EU) 2018/848. Source: © European Union, TRACES NT, reused under the Commission's reuse policy (Decision 2011/833/EU, CC BY 4.0). Changes: rows reshaped, natural persons removed, confidential address parts removed. **This actor is not affiliated with or endorsed by the European Commission.**

### Why are some operators missing?

Natural persons (individual farmers, sole traders) are left out on purpose, and names that do not carry a recognisable company form are treated the same way. On farm-heavy searches (e.g. Italian or Austrian producers) that is most of the directory; on importers and processors most rows are companies. The summary shows how many were skipped.

### How fresh is it?

Each run reads the live directory. Control bodies publish and update certificates there directly; the demo's newest certificate was issued the same day.

### Is the PDF included?

The row links the public certificate PDF and the signed PDF. The actor does not download them.

### Are there limits?

The directory serves at most 10,000 certificates per search. For bigger lists, split by country, activity or product category (each country is its own search). The actor is polite: one request at a time, at most 40 a minute, 100 certificates per call.

### What is not included?

E-mails, phone numbers, websites, contact persons, prices, MOQ, volumes. Product lines are only filled when the certificate lists them.

**Known gaps**: the legal-form screen is name-based, so a company written without its legal form is skipped; region is missing for some addresses; results from several searches are not re-sorted against each other.

## More scrapers

This is one of 150+ scrapers in the [rel8ble catalog](https://github.com/Rel8ble/rel8ble-scrapers-mcp) (leads, trade-fair exhibitors, company registers, B2B suppliers, e-commerce, jobs, real estate). All of them: [apify.com/rel8ble](https://apify.com/rel8ble).

## License

The example code in this repo is MIT licensed. The actor itself is a hosted Apify service, used under Apify's terms.
