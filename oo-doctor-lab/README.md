# oo-doctor-lab

Doctor lab provides realistic healthy and broken fixtures to validate `oo doctor` behavior.

## Fixtures

- `good/node-clean`: healthy baseline project
- `broken/missing-lockfile`: dependency state drift
- `broken/invalid-workflow-yaml`: invalid workflow configuration
- `broken/port-conflict`: conflicting service ports
- `broken/missing-env`: missing required env keys

Each fixture includes a short note describing expected doctor findings.
