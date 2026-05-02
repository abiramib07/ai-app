# mParivahan Vehicle Tax Status Checker

Automated workflow to check the road tax status of Indian vehicles using the official **VAHAN portal** (`vahan.parivahan.gov.in`).

Give it a list of vehicle registration numbers → it opens a browser, auto-fills the registration number, selects the correct State and RTO from the dropdowns, ticks the privacy checkbox, clicks **Proceed**, and saves tax status + vehicle details to a CSV report.

---

## Portal Used

```
https://vahan.parivahan.gov.in/vahanservice/vahan/ui/statevalidation/homepage.xhtml
```

---

## How It Works

```
vehicles.txt             main.py                  Browser (Chromium)
──────────────           ──────────────           ──────────────────────────────────────────
TN01AB1234         →     parse each         →     Opens vahan.parivahan.gov.in homepage
KA05CD5678               number                   Fills: Registration Number
MH02CL0555               auto-detect state        Selects: State  (from first 2 letters)
                         auto-detect RTO          Selects: RTO    (from digits 3–4)
                                           →     Ticks:   Privacy Policy checkbox
                                           →     Clicks:  Proceed button
                               ↓                 Result page loads automatically
                         extract data      ←     Reads vehicle + tax details
                               ↓
                    results/tax_status_<timestamp>.csv
```

### What gets auto-filled

| Form Field           | How it is determined                                       |
|----------------------|------------------------------------------------------------|
| Registration Number  | Entered as-is (normalised — uppercase, no spaces/hyphens)  |
| State                | First 2 letters — e.g. `TN` → Tamil Nadu                  |
| RTO                  | Digits 3–4 — e.g. `TN01` → RTO 01 of Tamil Nadu           |
| Privacy Checkbox     | Ticked automatically                                       |

> No CAPTCHA on this page — the form uses a checkbox + Proceed button only.

---

## What It Checks Per Vehicle

| Field              | Description                                      |
|--------------------|--------------------------------------------------|
| Owner Name         | Registered owner of the vehicle                  |
| Registration No    | RC number as confirmed by portal                 |
| Registration Validity | RC expiry date                                |
| **Tax Upto**       | Road tax paid-up-to date                         |
| **Tax Status**     | `VALID` or `OVERDUE`                             |
| Insurance Upto     | Insurance policy expiry                          |
| Fitness Upto       | Fitness certificate expiry                       |
| PUCC Upto          | Pollution Under Control Certificate expiry       |

> **Note on Tax Amount:** The portal shows the *tax validity date*, not a rupee figure. Exact amounts are only shown inside state-specific payment portals after login. This tool identifies which vehicles need attention so you can act accordingly.

---

## Project Structure

```
mparivahan-tax-checker/
│
├── main.py           # Entry point — argument parsing, CSV export, summary table
├── scraper.py        # Playwright automation — fills form, selects state/RTO, extracts results
├── requirements.txt  # Python dependencies
├── vehicles.txt      # Input file — one vehicle number per line
│
├── results/          # Auto-created — timestamped CSV reports saved here
├── README.md         # This file
├── test.md           # Testing guide
└── execution.md      # Quick-start for new developers
```

---

## Prerequisites

- Python 3.10 or higher
- An internet connection
- Chromium browser (downloaded automatically by Playwright — ~120 MB, one-time)

---

## Installation

```bash
# Step 1 — Install Python dependencies
pip install -r requirements.txt

# Step 2 — Download Playwright's Chromium browser (one-time)
python -m playwright install chromium
```

---

## Configuration

Edit `vehicles.txt` — one registration number per line. Lines starting with `#` are ignored.

```
# Fleet vehicles — April 2026
TN01AB1234
KA05CD5678
MH02CL0555
DL3CAF0001
```

Supported formats (all equivalent):

```
MH02CL0555
MH-02-CL-0555
MH 02 CL 0555
mh02cl0555
```

---

## Usage

```bash
# Option A — reads from vehicles.txt (default)
python main.py

# Option B — pass numbers directly
python main.py TN01AB1234 KA05CD5678 MH02CL0555

# Option C — custom input file
python main.py --file my_fleet.txt
```

---

## Workflow Diagram

```
┌──────────────────────────────────────────────────────────┐
│                        main.py                           │
│  1. Read vehicle numbers from file / CLI args            │
│  2. Call run_workflow() → scraper.py                     │
│  3. Save all results to CSV                              │
│  4. Print summary table                                  │
└────────────────────────┬─────────────────────────────────┘
                         │  for each vehicle number
                         ▼
┌──────────────────────────────────────────────────────────┐
│                       scraper.py                         │
│                                                          │
│  parse_vehicle_number("TN01AB1234")                      │
│    → state_code = "TN"   (Tamil Nadu)                    │
│    → rto_code   = "01"                                   │
│                         │                                │
│  Playwright opens Chromium browser                       │
│  Navigates to vahan.parivahan.gov.in homepage            │
│                         │                                │
│  Auto-fills form:                                        │
│    [ENTER REGISTRATION NUMBER]  ← TN01AB1234             │
│    [SELECT STATE]               ← Tamil Nadu             │
│    [SELECT RTO]                 ← RTO 01 (AJAX loaded)   │
│    [✓ Privacy checkbox]         ← ticked automatically   │
│    [Proceed]                    ← clicked automatically  │
│                         │                                │
│  Result page loads in browser                            │
│                         │                                │
│  *** USER presses ENTER to confirm result visible ***    │
│                         │                                │
│  extract_vehicle_details()                               │
│    Reads: owner, reg validity, tax upto,                 │
│           insurance, fitness, PUCC                       │
│    Flags:  VALID / OVERDUE                               │
└──────────────────────────────────────────────────────────┘
                         │
                         ▼
          results/tax_status_<timestamp>.csv
```

---

## Output

### Console (per vehicle)

```
==========================================================
  Vehicle No   : TN01AB1234
  Owner        : RAJESH KUMAR
  Reg No       : TN01AB1234
  Reg Validity : 14-Jun-2028
  Tax Upto     : 31-Mar-2026
  Tax Status   : VALID
  Insurance    : 20-Sep-2026
  Fitness      : 14-Jun-2028
  PUCC         : 01-Apr-2026
==========================================================
```

### Final Summary Table

```
======================================================================
  VEHICLE        TAX UPTO       STATUS     OWNER
----------------------------------------------------------------------
  TN01AB1234     31-Mar-2026    VALID      RAJESH KUMAR
  KA05CD5678     15-Jan-2025    OVERDUE    PRIYA SHARMA
======================================================================
Results saved to: results/tax_status_20260405_143022.csv
```

### CSV Columns

`vehicle_no` · `owner` · `reg_no` · `reg_validity` · `tax_upto` · `tax_status` · `insurance_upto` · `fitness_upto` · `pucc_upto` · `raw_status` · `error`

---

## Supported State Codes

| Code | State               | Code | State            |
|------|---------------------|------|------------------|
| AN   | Andaman & Nicobar   | MH   | Maharashtra      |
| AP   | Andhra Pradesh      | ML   | Meghalaya        |
| AR   | Arunachal Pradesh   | MN   | Manipur          |
| AS   | Assam               | MP   | Madhya Pradesh   |
| BR   | Bihar               | MZ   | Mizoram          |
| CG   | Chhattisgarh        | NL   | Nagaland         |
| CH   | Chandigarh          | OD   | Odisha           |
| DL   | Delhi               | PB   | Punjab           |
| GA   | Goa                 | PY   | Puducherry       |
| GJ   | Gujarat             | RJ   | Rajasthan        |
| HP   | Himachal Pradesh    | SK   | Sikkim           |
| HR   | Haryana             | TN   | Tamil Nadu       |
| JH   | Jharkhand           | TR   | Tripura          |
| JK   | Jammu & Kashmir     | TS   | Telangana        |
| KA   | Karnataka           | UK   | Uttarakhand      |
| KL   | Kerala              | UP   | Uttar Pradesh    |
| LA   | Ladakh              | WB   | West Bengal      |

---

## Limitations

| Limitation | Detail |
|---|---|
| Human confirmation per vehicle | You press ENTER once after the result page loads — handles slow connections gracefully |
| Tax rupee amount not shown | Exact amounts are behind state-specific login pages |
| Selector drift | If the portal updates its HTML, update selectors in `scraper.py → extract_vehicle_details()` |
| RTO auto-selection may miss | Some RTOs have non-standard codes — select manually in browser if prompted |
