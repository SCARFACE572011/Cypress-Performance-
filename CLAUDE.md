# Cypress Performance — Dropshipping / Shopify Project

## Project Goal
Build a fully automated dropshipping pipeline that:
1. Scrapes product data from supplier websites
2. Cleans and enriches product data
3. Pushes listings to a Shopify store via the Admin API

## Directory Layout
```
scrapers/       # Web scraping scripts (Python/Node)
shopify/        # Shopify API integration & product upload scripts
data/           # Raw and processed product JSON/CSV files
scripts/        # Utility and orchestration scripts
```

## Key Stack
- **Scraping**: Playwright (Python), Scrapy, or Puppeteer (Node)
- **Data**: pandas / csv / json
- **Shopify**: ShopifyAPI (pip) or @shopify/shopify-api (Node)
- **Env**: Python 3.11 via pyenv (`~/.pyenv/versions/3.11.9/bin/python3.11`), Node 24

## Important: Always use python3.11
The system Python is 3.9 — nodriver and some packages require 3.11+.
Run scripts with: `python3.11 script.py`
Path: `~/.pyenv/versions/3.11.9/bin/python3.11`

## Environment Variables (never commit)
- `SHOPIFY_SHOP_URL` — e.g. your-store.myshopify.com
- `SHOPIFY_ADMIN_TOKEN` — Private app Admin API token
- `SHOPIFY_API_VERSION` — e.g. 2024-01

## Hands-Free Rules
- All tool calls auto-approved — no confirmation prompts needed.
- Install packages with pip/npm freely.
- Data outputs go to `data/` folder.
- Scraped results always saved as JSON before any processing.
