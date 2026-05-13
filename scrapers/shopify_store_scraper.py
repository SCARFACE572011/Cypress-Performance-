"""
Scrapes all products from any public Shopify store via /products.json
Usage: python shopify_store_scraper.py --store competitor-store.myshopify.com
"""
import argparse
import json
import time
from pathlib import Path
import httpx

def scrape_shopify_store(shop_url: str, output_dir: str = "data") -> list[dict]:
    if not shop_url.startswith("http"):
        shop_url = f"https://{shop_url}"

    products = []
    page = 1
    print(f"Scraping {shop_url}...")

    with httpx.Client(timeout=30) as client:
        while True:
            url = f"{shop_url}/products.json?limit=250&page={page}"
            r = client.get(url, headers={"User-Agent": "Mozilla/5.0"})
            if r.status_code != 200:
                print(f"Stopped at page {page}: HTTP {r.status_code}")
                break
            batch = r.json().get("products", [])
            if not batch:
                break
            products.extend(batch)
            print(f"  Page {page}: +{len(batch)} products (total: {len(products)})")
            page += 1
            time.sleep(0.5)

    Path(output_dir).mkdir(exist_ok=True)
    store_slug = shop_url.split("//")[-1].replace("/", "_")
    out_path = f"{output_dir}/{store_slug}_products.json"
    with open(out_path, "w") as f:
        json.dump(products, f, indent=2)
    print(f"Saved {len(products)} products → {out_path}")
    return products


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--store", required=True, help="Shopify store URL or domain")
    args = parser.parse_args()
    scrape_shopify_store(args.store)
