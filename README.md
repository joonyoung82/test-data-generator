# Test Data Generator

A client-side tool that generates realistic test data and intentionally problematic edge cases for QA testing. No API key required — runs entirely in your browser.

## Features

- **16 Data Types** — Names, emails, phones, addresses, dates, UUIDs, passwords, credit cards, IPs, URLs, and more
- **Edge Case Mode** — Generates SQL injection, XSS payloads, unicode/encoding issues, and boundary values
- **Multiple Export Formats** — JSON, CSV, or plain text
- **Bulk Generation** — Up to 500 records at once
- **Zero Dependencies** — Vanilla HTML, CSS, and JavaScript
- **No API Key** — Everything runs client-side, nothing leaves your browser
- **Dark Mode** — Respects system preference with manual toggle

## Edge Cases Included

| Category | Examples |
|----------|---------|
| SQL Injection | `' OR '1'='1`, `'; DROP TABLE users;--`, UNION attacks |
| XSS Payloads | `<script>alert(1)</script>`, event handlers, SVG injection |
| Unicode | Emoji, CJK characters, RTL text (Arabic/Hebrew), accented names, Zalgo |
| Boundary Values | Empty strings, MAX_INT, null literals, 5000-char strings, whitespace |
| Format Edge Cases | Malformed emails, invalid dates, impossible IPs, broken URLs |

## Usage

1. Visit [joonyoung82.github.io/test-data-generator](https://joonyoung82.github.io/test-data-generator)
2. Toggle **Standard** or **Edge Case** mode
3. Select which data fields to generate
4. Set number of records and output format
5. Click **Generate Data**
6. Copy or download the results

## Local Development

```bash
cd test-data-generator
python3 -m http.server 8000
# Open http://localhost:8000
```

## Tech Stack

- HTML5 / CSS3 / Vanilla JavaScript
- GitHub Pages

## Author

[Joon Lee](https://joonyoung82.github.io/) — Senior QA Engineer
