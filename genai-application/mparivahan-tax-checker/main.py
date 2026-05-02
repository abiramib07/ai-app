"""
Vehicle Tax Status Checker — mParivahan Workflow
================================================
Usage:
  python main.py                        # reads from vehicles.txt
  python main.py MH02CL0555 TN01AB1234  # pass numbers directly as args
  python main.py --file my_list.txt     # custom input file

Output: results/tax_status_<timestamp>.csv
"""

import asyncio
import csv
import os
import sys
from datetime import datetime
from pathlib import Path

from scraper import run_workflow

RESULTS_DIR = Path("results")
DEFAULT_INPUT = Path("vehicles.txt")


def load_vehicles_from_file(path: Path) -> list[str]:
    """Read vehicle numbers from a file, skipping blank lines and comments."""
    if not path.exists():
        print(f"[ERROR] File not found: {path}")
        sys.exit(1)

    numbers = []
    with open(path, encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if line and not line.startswith("#"):
                numbers.append(line)
    return numbers


def parse_args() -> list[str]:
    """Return list of vehicle numbers from CLI args or default file."""
    args = sys.argv[1:]

    if not args:
        # No args → use default vehicles.txt
        return load_vehicles_from_file(DEFAULT_INPUT)

    if args[0] == "--file" and len(args) >= 2:
        return load_vehicles_from_file(Path(args[1]))

    # Treat each arg as a vehicle number
    return [a.upper() for a in args]


def save_results_to_csv(results: list[dict]) -> Path:
    """Write results list to a timestamped CSV in the results/ folder."""
    RESULTS_DIR.mkdir(exist_ok=True)
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    out_path = RESULTS_DIR / f"tax_status_{timestamp}.csv"

    fieldnames = [
        "vehicle_no",
        "owner",
        "reg_no",
        "reg_validity",
        "tax_upto",
        "tax_status",
        "insurance_upto",
        "fitness_upto",
        "pucc_upto",
        "raw_status",
        "error",
    ]

    with open(out_path, "w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(results)

    return out_path


def print_summary(results: list[dict]) -> None:
    """Print a compact summary table to stdout."""
    print("\n" + "=" * 70)
    print(f"  {'VEHICLE':<14} {'TAX UPTO':<14} {'STATUS':<10} {'OWNER'}")
    print("-" * 70)
    for r in results:
        if r["raw_status"] in ("ERROR", "PARSE_ERROR"):
            line = f"  {r['vehicle_no']:<14} {'—':<14} {'ERROR':<10} {r['error'][:30]}"
        else:
            tax_flag = "⚠ OVERDUE" if r["tax_status"] == "OVERDUE" else r["tax_status"]
            line = (
                f"  {r['vehicle_no']:<14} "
                f"{r['tax_upto'] or 'N/A':<14} "
                f"{tax_flag:<10} "
                f"{r['owner'][:30]}"
            )
        print(line)
    print("=" * 70)


def main() -> None:
    vehicle_numbers = parse_args()

    if not vehicle_numbers:
        print("[ERROR] No vehicle numbers provided.")
        print("  Usage: python main.py MH02CL0555 TN01AB1234")
        print("  Or add numbers to vehicles.txt and run: python main.py")
        sys.exit(1)

    print(f"\nVehicle Tax Status Checker — mParivahan")
    print(f"Vehicles to check: {', '.join(vehicle_numbers)}\n")
    print("NOTE: A browser window will open for each vehicle.")
    print("      Solve the CAPTCHA manually, click Search, then press ENTER here.\n")

    # Run the async scraper workflow
    results = asyncio.run(run_workflow(vehicle_numbers))

    # Save to CSV
    out_path = save_results_to_csv(results)
    print_summary(results)
    print(f"\nResults saved to: {out_path}\n")


if __name__ == "__main__":
    main()
