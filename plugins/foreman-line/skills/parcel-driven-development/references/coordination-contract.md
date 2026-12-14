# Cross-repository coordination contract

Initiative Coordination owns the charter, track map, state, cross-project evidence, and release decisions. Name one coordinator and one durable state location in the charter. When Initiative Coordination is unavailable, the Foreman Line coordinator applies this contract from its bundled reference.

- Give each track an owner and repository. Give each shared surface an ID, producer, consumers, contract version, and environment constraints.
- Give each scenario an ID, surface ID, expected result, environment and required evidence. Cover positive, negative and failure paths. Record each run against its commit set, environment, configuration or deployment identity and evidence location.
- Store gate requirements, current status, supporting scenario runs, decision owner and any authorized exception in the coordinator's durable state. Keep one authoritative record per gate. Treat reports, parcel notes and handoffs as references to that record.
- A gate passes when its required evidence covers the nominated release candidate and environment. Rerun affected scenarios after contract, code, deployment or configuration changes. Record explicit waiver authority and scope before relying on an exception.
- A parcel supplies its track, surface and scenario IDs and links to its verification evidence. The coordinator evaluates initiative gates. Standalone parcels track their own acceptance, dependencies and verification in the repository, and can omit initiative-level records.
