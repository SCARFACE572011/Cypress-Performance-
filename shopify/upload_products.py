"""
Uploads products from a JSON file to your Shopify store via Admin API.
Usage: python upload_products.py --file data/products.json
Requires: SHOPIFY_SHOP_URL and SHOPIFY_ADMIN_TOKEN in .env
"""
import argparse
import json
import os
import time
from pathlib import Path
import httpx
from dotenv import load_dotenv

load_dotenv()

SHOP_URL = os.getenv("SHOPIFY_SHOP_URL")
TOKEN = os.getenv("SHOPIFY_ADMIN_TOKEN")
API_VERSION = os.getenv("SHOPIFY_API_VERSION", "2024-01")
BASE_URL = f"https://{SHOP_URL}/admin/api/{API_VERSION}"
HEADERS = {"X-Shopify-Access-Token": TOKEN, "Content-Type": "application/json"}


def upload_product(product: dict) -> dict:
    payload = {
        "product": {
            "title": product.get("title"),
            "body_html": product.get("body_html", ""),
            "vendor": product.get("vendor", ""),
            "product_type": product.get("product_type", ""),
            "tags": product.get("tags", ""),
            "variants": product.get("variants", []),
            "images": product.get("images", []),
        }
    }
    with httpx.Client(timeout=30) as client:
        r = client.post(f"{BASE_URL}/products.json", headers=HEADERS, json=payload)
        r.raise_for_status()
        return r.json().get("product", {})


def upload_all(file_path: str):
    products = json.loads(Path(file_path).read_text())
    print(f"Uploading {len(products)} products to {SHOP_URL}...")
    results = []
    for i, p in enumerate(products, 1):
        try:
            created = upload_product(p)
            results.append({"id": created.get("id"), "title": created.get("title"), "status": "ok"})
            print(f"  [{i}/{len(products)}] ✓ {created.get('title')}")
        except Exception as e:
            results.append({"title": p.get("title"), "status": "error", "error": str(e)})
            print(f"  [{i}/{len(products)}] ✗ {p.get('title')}: {e}")
        time.sleep(0.5)  # respect Shopify rate limit (2 req/s)

    out = "data/upload_results.json"
    Path("data").mkdir(exist_ok=True)
    Path(out).write_text(json.dumps(results, indent=2))
    ok = sum(1 for r in results if r["status"] == "ok")
    print(f"\nDone: {ok}/{len(products)} uploaded successfully. Results → {out}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--file", required=True, help="Path to products JSON file")
    args = parser.parse_args()
    upload_all(args.file)
