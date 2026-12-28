# Restricted Ministry AI demonstration

This proposal adds a backend adapter for the existing same-origin `POST /api/companion` contract. It does not change the current public GitHub Pages application, enable the endpoint attribute, provision a model, or imply government affiliation.

## Deployment gates
1. Confirm Ms Ester's actual security-layer architecture, authorised data classification, data residency, provider, retention, budget and demonstration audience. No citizen PII, government credentials, payment or identity data may enter the demo. Obtain sign-off before live model calls.
2. Provision an approved backend in the authorised environment; use the approved model identifier and server-held OpenAI API key. Do not commit credentials. The adapter's `store: false` does not establish contractual zero retention or data residency. Confirm provider terms separately.
3. Put the demonstration site and API behind a verified identity gateway with MFA, role-based access and a same-origin router. Gateway must strip all incoming x-namibone-* headers, inject a high-entropy server-only edge secret and an opaque authenticated principal, and prevent direct backend access. The adapter rejects requests without these headers or the expected Origin.
4. Apply upstream request size, concurrency, rate limits and a provider hard budget across replicas. The adapter's in-memory limits are supplemental only. Store audit metadata without raw prompt or response text. Implement security monitoring, escalation, backup and incident response.
5. Set the companion endpoint to /api/companion only in the protected demo build, not the public site. Run the real-model acceptance tests and existing browser/design quality gate; confirm error states, mobile and keyboard/a11y paths, no data leakage, no ability to transact, and no bypass of the gateway.
6. Obtain written security and stakeholder acceptance before Ministry demonstration. The demo is not production, licensed, official, or certified; no operational government integration is implied.

## Local tests
`node --test server/companion-api.test.mjs` tests access rejection, origin checks, input limits, role validation, cache controls, reply contract and rate limiting with an injected test transport. This is not live inference.

## Proposed defense in depth (for review with Ms Ester)
Identity/MFA and least privilege; network/edge isolation; application and API controls; encryption and secret management; data governance; monitoring and incident response; operational resilience. These are proposed categories, not a representation of her design or the actual current controls.

## Before enabling
Use an approved dedicated project/key, explicit model configuration, approved origin and a randomly generated edge secret (at least 32 characters); run the server module behind the gateway. For example, a separate entrypoint can import `createCompanionServer` and pass those settings from its environment, then bind only to the private network. No browser-side secrets or direct provider calls.
