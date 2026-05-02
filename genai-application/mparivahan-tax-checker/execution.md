# Execution Guide — mParivahan Vehicle Tax Status Checker

> For any developer picking this up for the first time. Follow top to bottom — you'll be running it within 5 minutes.

---

## What This Does

Give it a list of Indian vehicle registration numbers → it opens a browser, navigates to the VAHAN homepage, auto-fills the registration number, selects the correct State and RTO from the dropdowns, ticks the privacy checkbox, clicks **Proceed**, and saves all results (tax validity, owner, insurance, fitness, PUCC) to a CSV.

**Portal used:**
```
https://vahan.parivahan.gov.in/vahanservice/vahan/ui/statevalidation/homepage.xhtml
```

---

## Prerequisites

| Requirement | Check command | Minimum version |
|---|---|---|
| Python | `python --version` | 3.10+ |
| pip | `pip --version` | any |
| Internet | — | required |

---

## Step 1 — Install Dependencies

```bash
cd mparivahan-tax-checker
pip install -r requirements.txt
```

Then install the Playwright browser (one-time, ~120 MB download):

```bash
python -m playwright install chromium
```

Verify it worked:

```bash
python -c "from playwright.async_api import async_playwright; print('OK')"
```

---

## Step 2 — Add Your Vehicle Numbers

Open `vehicles.txt` and add registration numbers, one per line:

```
# My vehicles
TN01AB1234
KA05CD5678
MH02CL0555
```

Lines starting with `#` are ignored. Any spacing/hyphen format is accepted:
- `MH02CL0555`
- `MH-02-CL-0555`
- `MH 02 CL 0555`

---

## Step 3 — Run

```bash
python main.py
```

That's it. The workflow now loops through each vehicle number automatically.

---

## Step 4 — What Happens at Runtime

For **each vehicle**, the workflow does the following automatically:

```
Terminal                            Browser (Chromium)
───────────────────────────────     ──────────────────────────────────────────────
[TN01AB1234] Navigating...     →    Opens vahan.parivahan.gov.in homepage
[TN01AB1234] Filling form...   →    Fills: Registration Number = TN01AB1234
                               →    Selects: State = Tamil Nadu  (from "TN")
                               →    Selects: RTO = 01            (from "01")
                               →    Ticks:   Privacy Policy checkbox
                               →    Clicks:  Proceed button
                                    Result page loads in browser

*** ACTION REQUIRED ***
  Check the browser — result          Vehicle details table visible
  page has loaded.
  Press ENTER to extract data...

[Press ENTER]                   →    Script reads result from page
                                     Saves to CSV, moves to next vehicle
```

> No CAPTCHA on this form — only the privacy checkbox and Proceed button.
> You only need to press ENTER once per vehicle to confirm the result is on screen.

---

## Other Ways to Run

**Pass vehicle numbers directly (no file needed):**

```bash
python main.py TN01AB1234 KA05CD5678 MH02CL0555
```

**Use a custom input file:**

```bash
python main.py --file path/to/my_fleet.txt
```

---

## Output

After all vehicles are processed:

**1. Console summary:**

```
======================================================================
  VEHICLE        TAX UPTO       STATUS     OWNER
----------------------------------------------------------------------
  TN01AB1234     31-Mar-2026    VALID      RAJESH KUMAR
  KA05CD5678     15-Jan-2025    OVERDUE    PRIYA SHARMA
======================================================================

Results saved to: results/tax_status_20260329_143022.csv
```

**2. CSV file** — saved automatically inside the `results/` folder:

```
results/
└── tax_status_20260329_143022.csv
```

CSV columns: `vehicle_no, owner, reg_no, reg_validity, tax_upto, tax_status, insurance_upto, fitness_upto, pucc_upto, raw_status, error`

---

## Folder Structure

```
mparivahan-tax-checker/
├── main.py           ← Run this
├── scraper.py        ← Browser automation logic (do not run directly)
├── requirements.txt  ← Python dependencies
├── vehicles.txt      ← Your input vehicle numbers
├── results/          ← CSV outputs land here (auto-created)
├── README.md         ← Full project documentation
├── test.md           ← Testing guide
└── execution.md      ← This file
```

---

## Troubleshooting

**`ModuleNotFoundError: No module named 'playwright'`**
```bash
pip install -r requirements.txt
```

**`Executable doesn't exist at ...`**
```bash
python -m playwright install chromium
```

**Vehicle number not recognized / PARSE_ERROR in CSV**

Check the format — Indian reg numbers follow: `2 letters (state) + 2 digits (district) + 1–3 letters (series) + 4 digits`.
```bash
python main.py TN01AB1234   # correct format example
```

**State or RTO not auto-selected**

The script prints a warning and asks you to select it manually in the browser.
After selecting, press ENTER in the terminal as usual.

**Result columns are empty in CSV**

The portal may have updated its HTML. Open [scraper.py](scraper.py) and update the CSS selectors inside `extract_vehicle_details()` to match the current page structure.

**Page doesn't load / timeout**

Check your internet connection. The script allows 30 s for navigation and 45 s for the result page to appear after Proceed.
