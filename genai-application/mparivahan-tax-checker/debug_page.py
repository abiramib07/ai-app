"""
Run this once to inspect what elements are actually on the VAHAN homepage.
It will print all inputs, selects, buttons, and checkboxes — and save a screenshot.
  python debug_page.py
"""
import asyncio
from playwright.async_api import async_playwright

VAHAN_URL = (
    "https://vahan.parivahan.gov.in/vahanservice/vahan/ui/statevalidation/homepage.xhtml"
)

async def main():
    async with async_playwright() as pw:
        browser = await pw.chromium.launch(headless=False, args=["--start-maximized"])
        page = await browser.new_page(viewport={"width": 1400, "height": 900})

        print(f"Opening {VAHAN_URL} ...")
        await page.goto(VAHAN_URL, wait_until="domcontentloaded", timeout=30_000)
        await page.wait_for_timeout(3000)   # let JS finish rendering

        # Screenshot
        await page.screenshot(path="debug_screenshot.png", full_page=True)
        print("Screenshot saved -> debug_screenshot.png\n")

        # ── All <input> elements ───────────────────────────────────────────────
        print("=" * 60)
        print("INPUT ELEMENTS")
        inputs = await page.query_selector_all("input")
        for inp in inputs:
            id_   = await inp.get_attribute("id") or ""
            name  = await inp.get_attribute("name") or ""
            type_ = await inp.get_attribute("type") or "text"
            ph    = await inp.get_attribute("placeholder") or ""
            cls   = await inp.get_attribute("class") or ""
            print(f"  type={type_:<10} id={id_:<35} name={name:<25} placeholder={ph!r}")

        # ── All <select> elements ──────────────────────────────────────────────
        print("\n" + "=" * 60)
        print("SELECT / DROPDOWN ELEMENTS")
        selects = await page.query_selector_all("select")
        for sel in selects:
            id_  = await sel.get_attribute("id") or ""
            name = await sel.get_attribute("name") or ""
            opts = await sel.query_selector_all("option")
            texts = [((await o.inner_text()).strip()) for o in opts[:5]]
            print(f"  id={id_:<40} name={name:<20} first_options={texts}")

        # ── PrimeFaces custom dropdowns (div-based) ────────────────────────────
        print("\n" + "=" * 60)
        print("PRIMEFACES / CUSTOM DROPDOWN DIVS")
        pf_dropdowns = await page.query_selector_all("div.ui-selectonemenu, div[role='combobox']")
        for dd in pf_dropdowns:
            id_  = await dd.get_attribute("id") or ""
            aria = await dd.get_attribute("aria-label") or ""
            txt  = (await dd.inner_text()).strip()[:60]
            print(f"  id={id_:<40} aria-label={aria!r}  text={txt!r}")

        # ── All <button> and <input type=button/submit> ────────────────────────
        print("\n" + "=" * 60)
        print("BUTTONS")
        buttons = await page.query_selector_all("button, input[type='button'], input[type='submit']")
        for btn in buttons:
            id_  = await btn.get_attribute("id") or ""
            val  = await btn.get_attribute("value") or ""
            txt  = (await btn.inner_text()).strip()[:40]
            print(f"  id={id_:<40} value={val!r:<20} text={txt!r}")

        # ── Checkboxes ─────────────────────────────────────────────────────────
        print("\n" + "=" * 60)
        print("CHECKBOXES")
        checkboxes = await page.query_selector_all("input[type='checkbox']")
        for cb in checkboxes:
            id_  = await cb.get_attribute("id") or ""
            name = await cb.get_attribute("name") or ""
            print(f"  id={id_:<40} name={name}")

        # ── PrimeFaces checkboxes (div-based) ──────────────────────────────────
        pf_cb = await page.query_selector_all("div.ui-chkbox, div.ui-checkbox")
        for cb in pf_cb:
            id_ = await cb.get_attribute("id") or ""
            txt = (await cb.inner_text()).strip()[:60]
            print(f"  [PF chkbox] id={id_}  text={txt!r}")

        print("\n" + "=" * 60)
        print("Done. Check debug_screenshot.png for a visual of the page.")
        await browser.close()

asyncio.run(main())
