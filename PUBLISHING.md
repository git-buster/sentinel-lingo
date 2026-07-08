# GitHub Publishing Notes

This folder is prepared for a public GitHub repository.

Current stable version: `0.1.9`

It contains the extension source code, required icons, README, and privacy/permission documents. It intentionally does not include store submission zip files, private account details, API keys, certificates, or local browser profiles.

Before publishing:

1. Review `README.md`.
2. Review `docs/privacy-policy.md`.
3. Do not commit private support emails, phone numbers, addresses, API keys, GitHub tokens, or Microsoft/Chrome account information.
4. Use `manifest.json` version bumps for future releases.

For store updates, create a new extension zip from the source after increasing the version number in `manifest.json`.

Stable behavior to preserve:

- Trigger translation after `mouseup` with a short delay.
- Read only the current selected text.
- Show the translation bubble near the mouse release position.
- Keep the provider and target-language header separate from copied translation text.
- Keep the result header non-selectable while leaving the translated text copyable.
- Do not replace webpage text.
