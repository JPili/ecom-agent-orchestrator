# Security Policy

## Supported Versions

Security fixes are applied to the `main` branch.

## Reporting a Vulnerability

Please do not open public issues, pull requests, or discussions for suspected security vulnerabilities.

Use GitHub Private Vulnerability Reporting to submit a confidential report directly to the maintainer:

- https://github.com/JPili/ecom-agent-orchestrator/security/advisories/new

Include a clear description of the affected component (Cloudflare Worker gateway, policy enforcement, HMAC approval token verification, or console UI), reproduction steps against a local instance, and the observed security impact.

## Scope & Safe Testing

- Test strictly against local instances (`npm test` or `npm run dev`).
- Do not run automated scanners, fuzzers, or denial-of-service probes against the live demo deployment (`ecom-agent-orchestrator-demo.statutorytelemetry.workers.dev`).
- The public sandbox operates strictly on synthetic zero-PII fixtures with no live merchant credentials; do not submit real API keys or personal data.

## Response Targets

- Initial acknowledgement: within 3 business days.
- Triage and remediation plan: within 7 business days for confirmed issues.
