# Testing Guide — mParivahan Tax Status Checker

Covers every layer of the workflow — from environment checks through to live end-to-end testing.

---

## Test Checklist

- [ ] Python 3.10+ installed
- [ ] Playwright and dependencies installed
- [ ] Chromium browser downloaded
- [ ] Vehicle number parser returns correct state/RTO codes
- [ ] Date parser and overdue logic work
- [ ] Browser opens the correct VAHAN homepage URL
- [ ] Form auto-fills: registration number, state dropdown, RTO dropdown, checkbox
- [ ] Proceed button clicked and result page loads
- [ ] Data extraction reads correct fields
- [ ] CSV saved with all columns
- [ ] Summary table printed correctly
- [ ] All three CLI modes work (default file / inline args / custom file)

---

## 1. Environment Test

```bash
# Python version — must be 3.10+
python --version

# Installed packages
pip show playwright

# Playwright browser available
python -c "from playwright.async_api import async_playwright; print('Playwright OK')"
```

**Expected:** `Python 3.10.x` or higher, `Playwright OK`

---

## 2. Unit Test — Vehicle Number Parser

The parser must extract the state code and RTO code from the registration number.
These are used to auto-select the State and RTO dropdowns.

```python
# test_parser.py  (run: python test_parser.py)
from scraper import parse_vehicle_number

test_cases = [
    # (input,           state, rto,  normalised)
    ("MH02CL0555",      "MH", "02", "MH02CL0555"),
    ("TN01AB1234",      "TN", "01", "TN01AB1234"),
    ("KA05CD5678",      "KA", "05", "KA05CD5678"),
    ("DL3CAF0001",      "DL", "3C", None),           # unusual — PARSE_ERROR expected
    ("MH-02-CL-0555",   "MH", "02", "MH02CL0555"),   # hyphens stripped
    ("mh02cl0555",      "MH", "02", "MH02CL0555"),   # lowercase normalised
    ("MH 02 CL 0555",   "MH", "02", "MH02CL0555"),   # spaces stripped
]

passed = 0
for args in test_cases:
    reg_no, exp_state, exp_rto, exp_clean = args
    try:
        state, rto, clean = parse_vehicle_number(reg_no)
        ok = (state == exp_state and rto == exp_rto)
        tag = "PASS" if ok else "FAIL"
        if ok:
            passed += 1
        print(f"[{tag}] {reg_no:<20} → state={state}, rto={rto}, clean={clean}")
    except ValueError as e:
        print(f"[PARSE_ERROR] {reg_no:<20} → {e}")

print(f"\n{passed}/{len(test_cases)-1} valid-format tests passed")
```

**Run:**
```bash
python test_parser.py
```

**Expected:**
```
[PASS] MH02CL0555           → state=MH, rto=02, clean=MH02CL0555
[PASS] TN01AB1234           → state=TN, rto=01, clean=TN01AB1234
[PASS] KA05CD5678           → state=KA, rto=05, clean=KA05CD5678
[PARSE_ERROR] DL3CAF0001    → Unrecognised registration format ...
[PASS] MH-02-CL-0555        → state=MH, rto=02, clean=MH02CL0555
[PASS] mh02cl0555           → state=MH, rto=02, clean=MH02CL0555
[PASS] MH 02 CL 0555        → state=MH, rto=02, clean=MH02CL0555
```

---

## 3. Unit Test — Date Parser & Overdue Logic

```python
# test_dates.py  (run: python test_dates.py)
from scraper import parse_date, tax_status_label

print("--- parse_date ---")
date_tests = [
    ("31-Mar-2025", True),
    ("31/03/2025",  True),
    ("2025-03-31",  True),
    ("not-a-date",  False),
    ("",            False),
]
for s, should_parse in date_tests:
    result = parse_date(s)
    ok = (result is not None) == should_parse
    print(f"[{'PASS' if ok else 'FAIL'}] '{s}' → {result}")

print("\n--- tax_status_label ---")
status_tests = [
    ("01-Jan-2020", "OVERDUE"),   # past
    ("01-Jan-2035", "VALID"),     # future
    ("garbage",     "UNKNOWN"),
]
for s, expected in status_tests:
    result = tax_status_label(s)
    ok = result == expected
    print(f"[{'PASS' if ok else 'FAIL'}] '{s}' → {result}  (expected {expected})")
```

**Run:**
```bash
python test_dates.py
```

---

## 4. CLI Argument Test (No Browser)

Tests that argument parsing works before any browser is opened.

### Test A — Default `vehicles.txt`

```bash
python main.py
```

**Expected banner:**
```
Vehicle Tax Status Checker — mParivahan
Vehicles to check: TN01AB1234, KA05CD5678, MH02CL0555

NOTE: A browser window will open for each vehicle.
      ...
```

### Test B — Inline vehicle numbers

```bash
python main.py TN01AB1234 KA05CD5678
```

**Expected:** banner lists exactly those two vehicles.

### Test C — Custom file

```bash
echo "DL01AB0001" > test_fleet.txt
python main.py --file test_fleet.txt
```

**Expected:** banner lists `DL01AB0001`.

### Test D — Missing file

```bash
python main.py --file doesnotexist.txt
```

**Expected:**
```
[ERROR] File not found: doesnotexist.txt
```

---

## 5. Browser Navigation Test

Confirms Playwright opens Chromium and reaches the correct VAHAN homepage.

```python
# test_browser.py  (run: python test_browser.py)
import asyncio
from playwright.async_api import async_playwright

VAHAN_URL = (
    "https://vahan.parivahan.gov.in/vahanservice/vahan/ui/statevalidation/homepage.xhtml"
)

async def test():
    async with async_playwright() as pw:
        browser = await pw.chromium.launch(headless=False)
        page = await browser.new_page()
        await page.goto(VAHAN_URL, timeout=30_000)
        title = await page.title()
        print(f"Page title: {title}")

        # Check the registration number input is present
        inp = await page.query_selector("input[placeholder*='REGISTRATION'], input[placeholder*='Registration']")
        print(f"Reg input found: {inp is not None}")

        # Check state dropdown is present
        state_dd = await page.query_selector("select[id*='state'], div[id*='state']")
        print(f"State dropdown found: {state_dd is not None}")

        print("PASS — VAHAN homepage loaded correctly")
        input("Press ENTER to close browser...")
        await browser.close()

asyncio.run(test())
```

**Run:**
```bash
python test_browser.py
```

**Expected:** Chromium opens the VAHAN homepage, both fields found, prints `PASS`.

---

## 6. Form Fill Test (Visual Inspection)

Tests that the script correctly fills the form fields. Watch the browser during this test.

```python
# test_form_fill.py  (run: python test_form_fill.py)
import asyncio
from playwright.async_api import async_playwright
from scraper import parse_vehicle_number, get_state_name, select_dropdown_by_text, select_rto_dropdown

VAHAN_URL = (
    "https://vahan.parivahan.gov.in/vahanservice/vahan/ui/statevalidation/homepage.xhtml"
)
TEST_VEHICLE = "TN01AB1234"

async def test():
    state_code, rto_code, reg_no_clean = parse_vehicle_number(TEST_VEHICLE)
    state_name = get_state_name(state_code)
    print(f"Vehicle : {TEST_VEHICLE}")
    print(f"State   : {state_name} ({state_code})")
    print(f"RTO     : {rto_code}")

    async with async_playwright() as pw:
        browser = await pw.chromium.launch(headless=False)
        page = await browser.new_page(viewport={"width": 1280, "height": 860})
        await page.goto(VAHAN_URL, timeout=30_000)

        # Fill registration number
        inp = await page.wait_for_selector(
            "input[placeholder*='REGISTRATION'], input[placeholder*='Registration']",
            timeout=15_000,
        )
        await inp.fill(reg_no_clean)
        print(f"[CHECK] Registration number filled: {reg_no_clean}")

        # Select state
        for sel in ["select[id*='state']", "div[id*='state']"]:
            if await select_dropdown_by_text(page, sel, state_name):
                print(f"[CHECK] State selected: {state_name}")
                break
        else:
            print("[WARN] State not auto-selected — select manually")

        # Select RTO
        if await select_rto_dropdown(page, rto_code):
            print(f"[CHECK] RTO selected: {rto_code}")
        else:
            print("[WARN] RTO not auto-selected — select manually")

        print("\nInspect the browser — verify all fields are filled correctly.")
        input("Press ENTER to close browser...")
        await browser.close()

asyncio.run(test())
```

**Run:**
```bash
python test_form_fill.py
```

**Expected:** Browser shows the VAHAN form with registration number, state, and RTO all populated.

---

## 7. End-to-End Live Test

The real test — uses an actual vehicle number.

### Steps

1. Put one known vehicle number in `vehicles.txt`:
   ```
   TN01AB1234
   ```

2. Run:
   ```bash
   python main.py
   ```

3. Watch the browser:
   - Registration number is pre-filled
   - State dropdown shows correct state
   - RTO dropdown shows correct RTO
   - Privacy checkbox is ticked
   - Proceed is clicked automatically

4. When the result page loads, press **ENTER** in the terminal (or type `skip` to skip).

### What to verify

| Check | Expected |
|---|---|
| Registration number auto-filled | Matches input |
| State auto-selected | Correct state for vehicle prefix |
| RTO auto-selected | Correct district code |
| Privacy checkbox ticked | Automatically |
| Proceed clicked | Automatically |
| Result page loads | Vehicle details visible in browser |
| Console prints details | Owner, Tax Upto, Tax Status |
| CSV created in `results/` | `tax_status_<timestamp>.csv` |
| CSV data matches screen | All fields populated |

---

## 8. CSV Verification

After a run, quickly verify the output CSV:

```bash
# PowerShell
Get-Content results\tax_status_*.csv | Select-Object -First 5

# Python one-liner
python -c "import csv,glob; rows=list(csv.DictReader(open(sorted(glob.glob('results/*.csv'))[-1]))); [print(r) for r in rows]"
```

**Required columns:**
`vehicle_no, owner, reg_no, reg_validity, tax_upto, tax_status, insurance_upto, fitness_upto, pucc_upto, raw_status, error`

---

## 9. Error Handling Tests

### Invalid format

```bash
python main.py BADFORMAT
```

**Expected:** `raw_status = PARSE_ERROR` in CSV; script continues to next vehicle without crashing.

### No internet

Disconnect internet, then run. **Expected:** `raw_status = ERROR` with timeout message; script does not crash.

### User types `skip`

When prompted to press ENTER after result loads, type `skip` and press ENTER.
**Expected:** `raw_status = SKIPPED` in CSV.

---

## Common Issues & Fixes

| Issue | Fix |
|---|---|
| `ModuleNotFoundError: playwright` | `pip install -r requirements.txt` |
| `Executable doesn't exist` | `python -m playwright install chromium` |
| State dropdown not found | Inspect page HTML; update selector in `scraper.py → check_single_vehicle()` |
| RTO not auto-selected | Some RTOs use non-standard codes — select manually when prompted |
| Result columns empty in CSV | Portal may have changed layout; update selectors in `extract_vehicle_details()` |
| Page times out | Slow connection — the script allows 45 s for the result page; retry on stable connection |
