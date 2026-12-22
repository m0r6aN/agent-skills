import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

export function importSecurityReview(source) {
  if (!source || typeof source.target !== 'string' || typeof source.date !== 'string'
      || !Array.isArray(source.findings) || source.provenance) {
    throw new TypeError('Expected a standalone security-review findings sidecar');
  }
  const ids = new Set();
  const findings = source.findings.map(finding => {
    if (!finding || !/^F-\d+$/.test(finding.id) || ids.has(finding.id)
        || typeof finding.locator !== 'string' || !Object.hasOwn(finding, 'evidence')) {
      throw new TypeError('Expected unique standalone finding IDs, locators and evidence');
    }
    ids.add(finding.id);
    return {
      ...finding,
      framework_tags: finding.framework_mappings ?? [],
      owner: null,
      accepted_risk: null,
    };
  });
  return {
    ...source,
    provenance: {
      skill: 'security-review',
      date: source.date,
      suite_version: null,
      modules: null,
      status: 'suite-provenance-unavailable',
    },
    findings,
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    if (process.argv.length !== 3) throw new Error('Usage: node import-security-review.mjs <sidecar.json>');
    const source = JSON.parse(readFileSync(process.argv[2], 'utf8'));
    console.log(JSON.stringify(importSecurityReview(source), null, 2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
