#!/usr/bin/env python3
"""Add a live GitHub star badge after every README entry that links to a repository.

Only links to a repository's root (https://github.com/OWNER/REPO) get a badge.
Links into a subfolder, such as one extension inside a monorepo, are skipped,
because the badge would show the whole monorepo's stars.
"""
import re
from pathlib import Path

README = Path(__file__).resolve().parent.parent / "README.md"

ENTRY = re.compile(
    r"^(?P<prefix>\s*- \[[^\]]+\]\(https://github\.com/(?P<repo>[\w.-]+/[\w.-]+)\))(?P<rest>.*)$"
)


def add_badges(text: str) -> tuple[str, int]:
    """Return the text with badges added, and how many were added."""
    added = 0
    lines = []
    for line in text.split("\n"):
        match = ENTRY.match(line)
        if match and not match["rest"].startswith(" ![Stars]"):
            added += 1
            badge = f"![Stars](https://img.shields.io/github/stars/{match['repo']}?style=social)"
            line = f"{match['prefix']} {badge}{match['rest']}"
        lines.append(line)
    return "\n".join(lines), added


if __name__ == "__main__":
    updated, added = add_badges(README.read_text())
    README.write_text(updated)
    print(f"added {added} star badge(s)")
