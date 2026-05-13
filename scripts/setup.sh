#!/bin/bash
# Run once to install all dependencies for the scraping + Shopify pipeline
# Requires Python 3.11 via pyenv (installed at ~/.pyenv/versions/3.11.9)

export PYENV_ROOT="$HOME/.pyenv"
export PATH="$PYENV_ROOT/bin:$PYENV_ROOT/versions/3.11.9/bin:$PATH"

echo "Setting up Cypress Performance dropshipping environment..."

# Python 3.11 deps (nodriver requires 3.10+)
pip3.11 install scrapy playwright scrapling crawlee ShopifyAPI httpx pandas \
    cloudscraper nodriver playwright-stealth scrapy-playwright \
    scrapy-rotating-proxies python-dotenv requests beautifulsoup4 lxml

# Playwright browsers
python3.11 -m playwright install chromium

# Node deps
npm install crawlee puppeteer cheerio @shopify/shopify-api dotenv

echo "Done. Copy .env.example to .env and fill in your Shopify credentials."
echo "Use: python3.11 to run all scrapers (not python3)"
