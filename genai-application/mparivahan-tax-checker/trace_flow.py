"""
Visual end-to-end test of the simplified flow:
  dismiss popups -> fill reg -> tick checkbox -> proceed -> screenshot result
Run:  python trace_flow.py
"""
import asyncio
from pathlib import Path
from playwright.async_api import async_playwright
from scraper import dismiss_popups, fill_registration, tick_checkbox, click_proceed, handle_post_proceed_dialogs

VAHAN_URL    = "https://vahan.parivahan.gov.in/vahanservice/vahan/ui/statevalidation/homepage.xhtml"
TEST_VEHICLE = "TN01AB1234"
SHOTS_DIR    = Path("screenshots")


async def shot(page, name):
    SHOTS_DIR.mkdir(exist_ok=True)
    p = SHOTS_DIR / f"{name}.png"
    await page.screenshot(path=str(p))
    print(f"  [ss] {p}")


async def main():
    async with async_playwright() as pw:
        browser = await pw.chromium.launch(headless=False, args=["--start-maximized"])
        page = await browser.new_page(viewport={"width": 1400, "height": 900})
        page.on("dialog", lambda d: asyncio.ensure_future(d.dismiss()))

        print(f"\n[1] Opening VAHAN homepage...")
        await page.goto(VAHAN_URL, wait_until="domcontentloaded", timeout=30_000)
        await page.wait_for_timeout(2500)
        await shot(page, "s1_loaded")

        print("[2] Dismissing popups...")
        await dismiss_popups(page)
        await shot(page, "s2_clear")

        print(f"[3] Filling registration: {TEST_VEHICLE}")
        await fill_registration(page, TEST_VEHICLE)
        await page.wait_for_timeout(300)
        await shot(page, "s3_reg_filled")

        print("[4] Ticking checkbox...")
        name = await tick_checkbox(page)
        print(f"  checkbox name={name}")
        await page.wait_for_timeout(300)
        await shot(page, "s4_checkbox")

        print("[5] Clicking Proceed...")
        ok = await click_proceed(page)
        print(f"  proceed clicked={ok}")

        print("[6] Handling post-Proceed dialog (Authentication Modes)...")
        await handle_post_proceed_dialogs(page)
        await dismiss_popups(page)
        await shot(page, "s5_after_proceed")

        await page.wait_for_timeout(3000)
        await shot(page, "s6_rto_services_page")
        print(f"  URL after proceed: {page.url}")

        # ── Click 'Pay Your Tax' tile ─────────────────────────────────────────
        print("[7] Clicking 'Pay Your Tax' tile...")

        # The href is an anchor fragment (#), so goto() won't work.
        # Use JS click to trigger the PrimeFaces onclick handler directly.
        clicked_pay_tax = await page.evaluate("""
            () => {
                const links = document.querySelectorAll('a');
                for (const a of links) {
                    const txt = a.textContent.trim();
                    if (txt === 'Pay Your Tax' || txt.includes('Pay Your Tax')) {
                        a.click();
                        return a.href || a.getAttribute('href') || 'clicked';
                    }
                }
                // Also check spans/divs that act as tiles
                const tiles = document.querySelectorAll('[onclick], .service-tile, .tile');
                for (const t of tiles) {
                    if (t.textContent.trim().includes('Pay Your Tax')) {
                        t.click();
                        return 'tile-clicked';
                    }
                }
                return null;
            }
        """)
        print(f"  Pay Your Tax click result: {clicked_pay_tax}")

        if not clicked_pay_tax:
            # Last resort: Playwright locator click
            try:
                await page.locator("a:has-text('Pay Your Tax')").first.click()
                print("  Fallback locator click used.")
            except Exception as e:
                print(f"  Could not click Pay Your Tax: {e}")

        # Wait for page to respond after the click
        await page.wait_for_timeout(4000)
        await shot(page, "s7_pay_tax_page")
        print(f"  URL after Pay Tax: {page.url}")

        # Print visible text to help diagnose what loaded
        body_text = await page.evaluate("() => document.body.innerText.slice(0, 600)")
        print(f"  Page text preview:\n{body_text}\n")

        await page.wait_for_timeout(3000)
        await shot(page, "s8_final")

        print(f"\n  Final URL: {page.url}")
        print("Done. Check screenshots/")
        await page.wait_for_timeout(8000)
        await browser.close()


asyncio.run(main())
