<p align="center">
  <img src="docs/logo.png" alt="Oryvex CRX Viewer" width="110" />
</p>

<h1 align="center">Oryvex CRX Viewer</h1>

<p align="center">
  Inspect, search, beautify, verify signatures, and download source code of Chrome, Edge, Firefox, and Opera browser extensions — 100% client-side in your browser.
</p>

<p align="center">
  <a href="https://ternuxpj.github.io/OryvexCRX/">
    <img src="https://img.shields.io/badge/Live%20Web%20App-ternuxpj.github.io%2FOryvexCRX-0A6CFF?style=for-the-badge" alt="Live Web App" />
  </a>
  <img src="https://img.shields.io/badge/Extensions-Chrome%20%E2%80%A2%20Firefox%20%E2%80%A2%20Edge%20%E2%80%A2%20Opera-111827?style=for-the-badge" alt="Supported Browsers" />
  <img src="https://img.shields.io/badge/License-MPL--2.0-10B981?style=for-the-badge" alt="MPL-2.0 License" />
</p>

---

## Features

- **Instant Online Web App** — Open [Oryvex CRX Viewer](https://ternuxpj.github.io/OryvexCRX/) directly in any browser with zero installation.
- **Multi-Store Support** — Load extensions directly from Chrome Web Store, Firefox Add-ons (AMO), Microsoft Edge Add-ons, Opera Add-ons, or any `.crx` / `.xpi` / `.nex` / `.zip` file.
- **Full-Text & Regex Search** — Filter filenames or search inside every script, stylesheet, and manifest (`!search`, `!regexp:...`, `!case:...`).
- **Syntax Highlighting & Code Beautifier** — Built-in offline Prism syntax highlighting and one-click JavaScript/CSS/JSON formatting.
- **Cryptographic Verification** — Inspect SHA-256 / MD5 file hashes and ASN.1 / COSE extension signatures locally.
- **100% Client-Side & Private** — Bundled offline fonts and local ZIP/CRX parsing; your files never leave your browser.

## Load as a Browser Extension

1. Download or clone this repository.
2. Open `chrome://extensions` (or `edge://extensions`), enable **Developer mode**, and click **Load unpacked**.
3. Select the `src/` folder.

## License

Released under the [Mozilla Public License 2.0 (MPL-2.0)](LICENSE) — Oryvex edition by **Muvixo** (`TernuxPJ`).
