"""
Captures the network request that fires when state is selected manually.
Run this, select a state in the browser, wait for RTOs to load, close the browser.
Results are written to screenshots/captured_requests.txt
"""
import asyncio
import json
from pathlib import Path
from playwright.async_api import async_playwright

VAHAN_URL = "https://vahan.parivahan.gov.in/vahanservice/vahan/ui/statevalidation/homepage.xhtml"
OUT_FILE  = Path("screenshots/captured_requests.txt")

async def main():
    captured = []

    async with async_playwright() as pw:
        browser = await pw.chromium.launch(headless=False, args=["--start-maximized"])
        page = await browser.new_page(viewport={"width": 1400, "height": 900})
        page.on("dialog", lambda d: asyncio.ensure_future(d.dismiss()))

        # Capture every POST
        async def on_request(req):
            if req.method == "POST":
                body = req.post_data or ""
                captured.append({
                    "url":  req.url,
                    "body": body,
                })
        page.on("request", on_request)

        await page.goto(VAHAN_URL, wait_until="domcontentloaded", timeout=30_000)
        await page.wait_for_timeout(3000)

        # Hide popups
        await page.evaluate("""() => {
            ["dlgparivahan","welcomedialog","instructionMsg"].forEach(n => {
                if (PrimeFaces.widgets[n]) PrimeFaces.widgets[n].hide();
            });
        }""")
        await page.wait_for_timeout(500)

        print("Browser is open.")
        print("Please manually select a STATE from the dropdown.")
        print("Wait for the RTO dropdown to populate.")
        print("Then wait — the browser will close automatically after 60 seconds.")
        print("Request log will be saved to:", OUT_FILE)

        # Wait 60 s for user to interact, capturing all requests
        await page.wait_for_timeout(60_000)

        # Save captured requests
        OUT_FILE.parent.mkdir(exist_ok=True)
        lines = [f"Total POST requests captured: {len(captured)}\n\n"]
        for i, r in enumerate(captured):
            lines.append(f"=== Request {i+1} ===\n")
            lines.append(f"URL: {r['url']}\n")
            lines.append(f"Body:\n{r['body']}\n\n")

        OUT_FILE.write_text("\n".join(lines), encoding="utf-8")
        print(f"\nSaved {len(captured)} requests to {OUT_FILE}")

        await page.screenshot(path="screenshots/capture_final.png")
        await browser.close()

asyncio.run(main())
