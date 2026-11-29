<p align="center">
  <img src="https://raw.githubusercontent.com/TernuxPJ/OryvexCRX/main/icon.png" alt="Oryvex CRX Logo" width="120" />
</p>

<h1 align="center">Oryvex CRX Viewer</h1>

<p align="center">
  A fast browser extension source code inspector and CRX/ZIP downloader powered by a private, license-protected Cloudflare Worker backend.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Backend-Private%20Edge%20Worker-378eff?style=for-the-badge&labelColor=0b0d13" alt="Backend" /> <img src="https://img.shields.io/badge/Theme-VexoStream%20v25-51c672?style=for-the-badge&labelColor=0b0d13" alt="Theme" /> <img src="https://img.shields.io/badge/License-MPL--2.0-f5ae39?style=for-the-badge&labelColor=0b0d13" alt="License" />
</p>

<p align="center">
  <a href="https://ternuxpj.github.io/OryvexCRX/"><strong>Launch Oryvex CRX Viewer</strong></a>
</p>

## Overview

Oryvex CRX Viewer enables developers, auditors, and power users to inspect Chrome Web Store extensions directly in the browser before installing them. Simply paste an extension ID or store link to explore its file tree, read syntax-formatted source files, or download the raw package.

Unlike legacy tools that rely on fragile public CORS proxies, Oryvex CRX Viewer routes package fetches through a dedicated, license-protected Cloudflare Worker for fast, reliable downloads.

## Core Features

- **Instant In-Browser Source Audit:** Browse manifests, background service workers, scripts, stylesheets, and assets directly in your browser.
- **Private License-Protected Worker:** Dedicated Cloudflare Worker backend replacing unreliable third-party CORS proxies.
- **VexoStream v25 Dark Viewer:** Modular CSS architecture, custom animated download loader, and thirteen locally bundled Geist and Vazirmatn fonts.

## Design & Architecture

- Modular multi-file stylesheet and viewer structure with clean separation of tokens, layout, hero, loader, and inspector views.
- Strict secret hygiene: backend URLs and license headers are injected cleanly during Pages deployment.

## License & Maintainer

Created and maintained by **Muvixo** (`@TernuxPJ`) under the **MPL-2.0 License**.
