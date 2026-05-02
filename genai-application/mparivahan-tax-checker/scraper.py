"""
mParivahan Vehicle Tax Status Scraper
URL: https://vahan.parivahan.gov.in/vahanservice/vahan/ui/statevalidation/homepage.xhtml

Confirmed working flow (from captured network requests):
  1. Navigate to homepage
  2. Dismiss popup dialogs via PrimeFaces widget API
  3. Fill registration number  (#regnid)
  4. Tick the privacy checkbox (located dynamically — ID changes each session)
  5. Click Proceed             (#proccedHomeButtonId)
  6. Extract vehicle + tax details from the AJAX-updated result panel
     (page stays on same URL; content loads inside #mainhomepagepnl)

Note: State and RTO selection are OPTIONAL — the portal works without them.
"""

import asyncio
import re
from datetime import datetime
from playwright.async_api import async_playwright, Page, Browser

VAHAN_URL      = "https://vahan.parivahan.gov.in/vahanservice/vahan/ui/statevalidation/homepage.xhtml"
PAGE_TIMEOUT   = 30_000   # ms — navigation
ACTION_TIMEOUT = 15_000   # ms — element waits
RESULT_TIMEOUT = 45_000   # ms — waiting for result panel after Proceed

# ── Vehicle number helpers ─────────────────────────────────────────────────────

def normalise(reg_no: str) -> str:
    return reg_no.strip().upper().replace(" ", "").replace("-", "")


def parse_vehicle_number(reg_no: str) -> str:
    """Validate and return normalised registration number."""
    reg_no = normalise(reg_no)
    if not re.match(r"^[A-Z]{2}\d{2}[A-Z]{1,3}\d{1,4}$", reg_no):
        raise ValueError(
            f"Unrecognised format: '{reg_no}'. "
            "Expected: TN01AB1234  (state + district + series + number)"
        )
    return reg_no


# ── Date / tax helpers ─────────────────────────────────────────────────────────

def parse_date(date_str: str) -> datetime | None:
    for fmt in ("%d-%b-%Y", "%d/%m/%Y", "%Y-%m-%d", "%d-%m-%Y", "%b %d, %Y"):
        try:
            return datetime.strptime(date_str.strip(), fmt)
        except ValueError:
            continue
    return None


def tax_status_label(tax_upto_str: str) -> str:
    dt = parse_date(tax_upto_str)
    if dt is None:
        return "UNKNOWN"
    return "OVERDUE" if dt < datetime.now() else "VALID"


# ── Page interaction helpers ───────────────────────────────────────────────────

async def dismiss_popups(page: Page) -> None:
    """
    Hide all PrimeFaces dialogs via their widget API.
    Known dialog widget names on the VAHAN homepage.
    Falls back to clicking visible Close/OK buttons.
    """
    # Dismiss via PrimeFaces widget (most reliable — bypasses z-index issues)
    await page.evaluate("""
        () => {
            const names = ["dlgparivahan", "welcomedialog", "instructionMsg",
                           "myDialogVar", "mypendingdlg", "confirmkhol"];
            names.forEach(n => {
                if (PrimeFaces.widgets[n]) PrimeFaces.widgets[n].hide();
            });
        }
    """)
    await page.wait_for_timeout(500)

    # Belt-and-suspenders: also click any visible Close/OK button
    for sel in ["button:has-text('Close')", "button:has-text('OK')", ".ui-dialog-titlebar-close"]:
        try:
            els = await page.query_selector_all(sel)
            for el in els:
                if await el.is_visible():
                    await el.click()
                    await page.wait_for_timeout(400)
        except Exception:
            pass


async def fill_registration(page: Page, reg_no: str) -> None:
    inp = await page.wait_for_selector("#regnid", timeout=ACTION_TIMEOUT)
    await inp.click()
    await inp.fill(reg_no)


async def tick_checkbox(page: Page) -> bool:
    """
    Tick the privacy/terms checkbox.
    The checkbox ID is dynamic (JSF-generated, changes each session),
    so we find it by type and make it checked via JS.
    """
    return await page.evaluate("""
        () => {
            // Find the first non-hidden checkbox in the form
            const checkboxes = document.querySelectorAll(
                'form input[type="checkbox"]:not([style*="display:none"])'
            );
            for (const cb of checkboxes) {
                if (cb.name && cb.name.includes('idt')) {
                    cb.checked = true;
                    cb.dispatchEvent(new Event('change', { bubbles: true }));
                    // Update PrimeFaces visual state
                    const box = cb.closest('.ui-chkbox') &&
                                cb.closest('.ui-chkbox').querySelector('.ui-chkbox-box');
                    if (box) {
                        box.classList.add('ui-state-active');
                        const icon = box.querySelector('.ui-chkbox-icon');
                        if (icon) {
                            icon.classList.remove('ui-icon-blank');
                            icon.classList.add('ui-icon-check');
                        }
                    }
                    return cb.name;
                }
            }
            return null;
        }
    """)


async def click_proceed(page: Page) -> bool:
    """Click the Proceed button via JS (confirmed ID: #proccedHomeButtonId)."""
    return await page.evaluate("""
        () => {
            const btn = document.querySelector('#proccedHomeButtonId');
            if (btn) { btn.click(); return true; }
            return false;
        }
    """)


async def handle_post_proceed_dialogs(page: Page) -> None:
    """
    After the first Proceed click, the portal shows an
    'Information regarding Authentication Modes' info dialog
    with its own Proceed button (id=j_idt388 or similar).
    Click through it automatically.
    """
    await page.wait_for_timeout(2000)

    # Look for any visible Proceed button that is NOT the home form button
    clicked = await page.evaluate("""
        () => {
            const btns = document.querySelectorAll('button, input[type="button"]');
            for (const btn of btns) {
                const txt = btn.textContent.trim();
                const id  = btn.id || '';
                // Skip the homepage Proceed button
                if (id === 'proccedHomeButtonId') continue;
                if (txt === 'Proceed' && btn.offsetParent !== null) {
                    btn.click();
                    return id || txt;
                }
            }
            return null;
        }
    """)
    if clicked:
        print(f"  [dialog]   Clicked post-Proceed button: {clicked}")
        await page.wait_for_timeout(2000)

    # Also dismiss any remaining PF dialogs
    await page.evaluate("""
        () => {
            ["dlgparivahan","welcomedialog","instructionMsg",
             "myDialogVar","mypendingdlg","confirmkhol"].forEach(n => {
                if (PrimeFaces.widgets[n]) PrimeFaces.widgets[n].hide();
            });
        }
    """)
    await page.wait_for_timeout(500)


# ── Result extraction ──────────────────────────────────────────────────────────

async def extract_vehicle_details(page: Page, vehicle_no: str) -> dict:
    """
    After Proceed, the page partially updates via AJAX (same URL).
    The vehicle detail content lands inside #mainhomepagepnl.
    We parse all table rows for label→value pairs.
    """
    result = {
        "vehicle_no":      vehicle_no,
        "owner":           "",
        "reg_no":          "",
        "reg_validity":    "",
        "tax_upto":        "",
        "tax_status":      "",
        "insurance_upto":  "",
        "fitness_upto":    "",
        "pucc_upto":       "",
        "raw_status":      "SUCCESS",
        "error":           "",
    }

    try:
        # Wait for the result panel to render
        await page.wait_for_selector(
            "#mainhomepagepnl table, #mainhomepagepnl .ui-panelgrid, "
            "#mainhomepagepnl div[class*='detail'], "
            "span.ui-messages-error-summary",
            timeout=RESULT_TIMEOUT,
        )

        # Check for error messages
        for err_sel in ["span.ui-messages-error-summary", ".ui-messages-error"]:
            err_el = await page.query_selector(err_sel)
            if err_el and await err_el.is_visible():
                msg = (await err_el.inner_text()).strip()
                if msg:
                    result["raw_status"] = "ERROR"
                    result["error"] = msg
                    return result

        # Extract all table row label→value pairs
        rows = await page.query_selector_all("#mainhomepagepnl table tr, table tr")
        for row in rows:
            cells = await row.query_selector_all("td")
            if len(cells) < 2:
                continue
            label = (await cells[0].inner_text()).strip().lower()
            value = (await cells[1].inner_text()).strip()
            _map_field(result, label, value)

        # Fallback: scan th elements
        if not result["owner"] and not result["tax_upto"]:
            ths = await page.query_selector_all("th")
            for th in ths:
                label = (await th.inner_text()).strip().lower()
                sib = await th.evaluate_handle("el => el.nextElementSibling")
                if sib:
                    try:
                        value = (await sib.as_element().inner_text()).strip()
                        _map_field(result, label, value)
                    except Exception:
                        pass

        # Last resort: capture raw text
        if not result["owner"] and not result["tax_upto"]:
            body = (await page.inner_text("#mainhomepagepnl")).strip()
            if not body:
                body = (await page.inner_text("body"))[:600]
            result["raw_status"] = "PARTIAL"
            result["error"] = f"Could not parse. Page text: {body[:400]}"

    except Exception as exc:
        result["raw_status"] = "ERROR"
        result["error"] = str(exc)

    return result


def _map_field(result: dict, label: str, value: str) -> None:
    if not value or value.strip() in ("-", "N/A", "NA", ""):
        return
    label = label.lower()
    if any(k in label for k in ("owner", "applicant", "registered owner")):
        result["owner"] = value
    elif any(k in label for k in ("regn no", "reg no", "registration no", "vehicle no")):
        result["reg_no"] = value
    elif any(k in label for k in ("regn upto", "reg upto", "valid upto", "registration validity")):
        result["reg_validity"] = value
    elif any(k in label for k in ("tax upto", "tax valid", "mv tax", "road tax", "tax paid")):
        result["tax_upto"] = value
        result["tax_status"] = tax_status_label(value)
    elif "insurance" in label:
        result["insurance_upto"] = value
    elif "fitness" in label:
        result["fitness_upto"] = value
    elif any(k in label for k in ("pucc", "pollution", "puc")):
        result["pucc_upto"] = value


# ── Pay Your Tax navigation ───────────────────────────────────────────────────

async def click_pay_your_tax(page: Page) -> bool:
    """
    On the RTO services page, find and click the 'Pay Your Tax' tile.
    The <a> href is an anchor fragment (#), so we use JS click to trigger
    the PrimeFaces onclick handler.
    Returns True if something was clicked.
    """
    result = await page.evaluate("""
        () => {
            // Try <a> links first
            for (const a of document.querySelectorAll('a')) {
                if (a.textContent.trim().includes('Pay Your Tax')) {
                    a.click();
                    return true;
                }
            }
            // Try any clickable element
            for (const el of document.querySelectorAll('[onclick]')) {
                if (el.textContent.trim().includes('Pay Your Tax')) {
                    el.click();
                    return true;
                }
            }
            return false;
        }
    """)
    if result:
        await page.wait_for_timeout(3000)
        return True

    # Playwright fallback
    try:
        await page.locator("a:has-text('Pay Your Tax')").first.click(timeout=5000)
        await page.wait_for_timeout(3000)
        return True
    except Exception:
        return False


async def extract_tax_details(page: Page, vehicle_no: str) -> dict:
    """
    Extract tax status and amount from the Pay Your Tax result page.
    Parses all visible table rows for tax-related fields.
    """
    result = {
        "vehicle_no":   vehicle_no,
        "owner":        "",
        "reg_no":       "",
        "tax_upto":     "",
        "tax_status":   "",
        "tax_amount":   "",
        "raw_status":   "SUCCESS",
        "error":        "",
    }

    try:
        # Wait for tax details to load (table or panel)
        await page.wait_for_selector(
            "table tr td, .ui-panelgrid-cell, div[class*='tax'], div[class*='detail']",
            timeout=RESULT_TIMEOUT,
        )

        # Check for error messages
        for err_sel in ["span.ui-messages-error-summary", ".ui-messages-error"]:
            err_el = await page.query_selector(err_sel)
            if err_el and await err_el.is_visible():
                msg = (await err_el.inner_text()).strip()
                if msg:
                    result["raw_status"] = "ERROR"
                    result["error"] = msg
                    return result

        # Parse all table rows
        rows = await page.query_selector_all("table tr")
        for row in rows:
            cells = await row.query_selector_all("td, th")
            if len(cells) < 2:
                continue
            label = (await cells[0].inner_text()).strip().lower()
            value = (await cells[1].inner_text()).strip()
            if not value or value in ("-", "N/A", "NA"):
                continue
            _map_tax_field(result, label, value)

        # Fallback: capture raw page text
        if not result["tax_upto"] and not result["tax_amount"]:
            body = (await page.inner_text("body"))[:800]
            result["raw_status"] = "PARTIAL"
            result["error"] = f"Could not parse. Text: {body[:400]}"

    except Exception as exc:
        result["raw_status"] = "ERROR"
        result["error"] = str(exc)

    return result


def _map_tax_field(result: dict, label: str, value: str) -> None:
    if any(k in label for k in ("owner", "applicant", "registered owner")):
        result["owner"] = value
    elif any(k in label for k in ("regn no", "reg no", "registration no", "vehicle no")):
        result["reg_no"] = value
    elif any(k in label for k in ("tax upto", "tax valid", "mv tax", "road tax", "tax paid", "valid upto")):
        result["tax_upto"] = value
        result["tax_status"] = tax_status_label(value)
    elif any(k in label for k in ("amount", "tax due", "penalty", "payable", "fee")):
        result["tax_amount"] = value


# ── Per-vehicle workflow ───────────────────────────────────────────────────────

async def check_single_vehicle(browser: Browser, vehicle_no: str) -> dict:
    context = await browser.new_context(viewport={"width": 1400, "height": 900})
    page = await context.new_page()
    page.on("dialog", lambda d: asyncio.ensure_future(d.dismiss()))

    result = {
        "vehicle_no": vehicle_no,
        "owner": "", "reg_no": "", "reg_validity": "",
        "tax_upto": "", "tax_status": "", "tax_amount": "",
        "insurance_upto": "", "fitness_upto": "", "pucc_upto": "",
        "raw_status": "PENDING", "error": "",
    }

    try:
        reg_no_clean = parse_vehicle_number(vehicle_no)

        # ── 1. Navigate ────────────────────────────────────────────────────────
        print(f"\n[{vehicle_no}] Opening VAHAN homepage...")
        await page.goto(VAHAN_URL, wait_until="domcontentloaded", timeout=PAGE_TIMEOUT)
        await page.wait_for_timeout(2500)

        # ── 2. Dismiss popups ──────────────────────────────────────────────────
        await dismiss_popups(page)
        print(f"  [popup]    Dismissed.")

        # ── 3. Fill registration number ────────────────────────────────────────
        await fill_registration(page, reg_no_clean)
        print(f"  [reg]      Filled: {reg_no_clean}")

        # ── 4. Tick checkbox ───────────────────────────────────────────────────
        cb_name = await tick_checkbox(page)
        print(f"  [checkbox] Ticked (name={cb_name})")

        # ── 5. Click Proceed ───────────────────────────────────────────────────
        proceeded = await click_proceed(page)
        print(f"  [proceed]  Clicked: {proceeded}")

        # Handle the Authentication Modes info dialog + any other post-Proceed popups
        await handle_post_proceed_dialogs(page)
        await dismiss_popups(page)
        print(f"  [url]      {page.url}")

        # ── 6. Click 'Pay Your Tax' tile ───────────────────────────────────────
        print(f"  [tax]      Clicking 'Pay Your Tax'...")
        pay_clicked = await click_pay_your_tax(page)
        print(f"  [tax]      Clicked: {pay_clicked}  URL: {page.url}")

        # ── 7. Extract tax data ────────────────────────────────────────────────
        result = await extract_tax_details(page, vehicle_no)

    except ValueError as exc:
        result["raw_status"] = "PARSE_ERROR"
        result["error"] = str(exc)
        print(f"  [error]    {exc}")

    except Exception as exc:
        result["raw_status"] = "ERROR"
        result["error"] = str(exc)
        print(f"  [error]    {exc}")

    finally:
        await context.close()

    return result


# ── Main workflow ──────────────────────────────────────────────────────────────

async def run_workflow(vehicle_numbers: list[str]) -> list[dict]:
    results = []
    async with async_playwright() as pw:
        browser = await pw.chromium.launch(
            headless=False,
            args=["--start-maximized"],
        )
        print(f"\nBrowser launched. Processing {len(vehicle_numbers)} vehicle(s)...")
        for veh_no in vehicle_numbers:
            res = await check_single_vehicle(browser, veh_no)
            results.append(res)
            _print_result(res)
        await browser.close()
    return results


def _print_result(res: dict) -> None:
    w = 60
    print("\n" + "=" * w)
    print(f"  Vehicle No   : {res['vehicle_no']}")
    if res["raw_status"] in ("ERROR", "PARSE_ERROR"):
        print(f"  Status       : {res['raw_status']}")
        print(f"  Detail       : {res['error'][:80]}")
    elif res["raw_status"] == "SKIPPED":
        print(f"  Status       : SKIPPED")
    else:
        flag = "  *** OVERDUE ***" if res.get("tax_status") == "OVERDUE" else ""
        print(f"  Owner        : {res.get('owner') or 'N/A'}")
        print(f"  Reg No       : {res.get('reg_no') or 'N/A'}")
        print(f"  Reg Validity : {res.get('reg_validity') or 'N/A'}")
        print(f"  Tax Upto     : {res.get('tax_upto') or 'N/A'}{flag}")
        print(f"  Tax Status   : {res.get('tax_status') or 'N/A'}")
        print(f"  Tax Amount   : {res.get('tax_amount') or 'N/A'}")
        print(f"  Insurance    : {res.get('insurance_upto') or 'N/A'}")
        print(f"  Fitness      : {res.get('fitness_upto') or 'N/A'}")
        print(f"  PUCC         : {res.get('pucc_upto') or 'N/A'}")
    print("=" * w)
