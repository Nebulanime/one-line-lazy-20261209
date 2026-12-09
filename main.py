#!/usr/bin/env python3
"""Funniest lazy one-liner.

Writes a single joke about being lazy to the harness output file
(/output/entry.txt): one sentence, under 200 characters, with the
punchline landing at the end.
"""

import os

LINE = (
    "I moved my phone charger across the room so I'd have to get up, "
    "then I bought a longer cable."
)


def main():
    if not 1 <= len(LINE) <= 200:
        raise SystemExit(f"line is {len(LINE)} chars, must be 1-200")
    if "\n" in LINE or not LINE.strip():
        raise SystemExit("line must be a single non-blank line")
    out_dir = os.environ.get("MAKEFUN_OUTPUT_DIR", "/output")
    os.makedirs(out_dir, exist_ok=True)
    path = os.path.join(out_dir, "entry.txt")
    with open(path, "w", encoding="utf-8") as f:
        f.write(LINE)
    print(LINE)


if __name__ == "__main__":
    main()
