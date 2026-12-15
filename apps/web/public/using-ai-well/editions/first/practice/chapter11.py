"""Reproduce the numbers in Chapter 11 of "Using AI Well". Python 3, standard library only."""
import csv
import io
from datetime import date
from decimal import Decimal

# The four-row file from Chapter 11 (valuations in US$ billions; the first value is missing).
CSV = """event_date,post_money_usd_bn
2015-12-11,
2024-10-02,157
2025-03-31,300
2026-03-31,852
"""

# 1. The multiplication
print("1. 987654321 x 123456789 =", f"{987654321 * 123456789:,}")

# 2. Rows in, values plotted
rows = list(csv.DictReader(io.StringIO(CSV)))
reported = [r for r in rows if r["post_money_usd_bn"].strip()]
print("2. Input rows:", len(rows), "| reported valuations:", len(reported))
print("   Dates plotted:", ", ".join(r["event_date"] for r in reported))
print("   Kept as missing (not plotted):", ", ".join(r["event_date"] for r in rows if not r["post_money_usd_bn"].strip()))
print("   Days from 2 Oct 2024 to 31 Mar 2025:", (date(2025, 3, 31) - date(2024, 10, 2)).days)

# 3. The 0.1 placeholder on an axis in US$ billions
print(f"3. 0.1 x US$1,000,000,000 = US${int(Decimal('0.1') * 1_000_000_000):,}")

# 4. Steps between the reported values
v = [Decimal(r["post_money_usd_bn"]) for r in reported]
print("4. Steps: +", v[1] - v[0], "bn then +", v[2] - v[1], "bn;",
      f"ratios x{v[1] / v[0]:.2f} then x{v[2] / v[1]:.2f}")

# 5. Two rules from 31 March 2026 to 31 March 2030 (four annual steps)
step, factor = v[2] - v[1], v[2] / v[1]
add_2030 = v[2] + 4 * step
multiply_2030 = v[2] * factor ** 4
print(f"5. Add US${step} bn a year: {add_2030:,} bn = US${add_2030 / 1000:.2f} trillion")
print(f"   Multiply by {factor} a year: {multiply_2030:,.2f} bn = US${multiply_2030 / 1000:.2f} trillion")
print(f"   The multiply rule gives {multiply_2030 / add_2030:.1f} times the add rule")