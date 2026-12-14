import { deepEqual, equal, throws } from 'node:assert/strict';
import { test } from 'node:test';
import { importSecurityReview } from '../plugins/audit-suite/skills/compliance-audit/scripts/import-security-review.mjs';

test('standalone handoff preserves evidence, source IDs and coverage without claiming suite provenance', () => {
  const source = {
    target: 'sample', date: '2026-12-14', depth: 'standard', mode: 'local',
    findings: [{
      id: 'F-001', severity: 'High', title: 'Missing tenant filter',
      locator: 'src/query.js:14', evidence: 'Query omits tenant ID',
      framework_mappings: ['CWE-862'], confidence: 'High',
    }],
    coverage: { reviewed: ['query'], skipped: [], gaps: ['runtime'] },
  };
  const imported = importSecurityReview(source);
  deepEqual(imported.findings[0], {
    ...source.findings[0], framework_tags: ['CWE-862'], owner: null, accepted_risk: null,
  });
  deepEqual(imported.coverage, source.coverage);
  equal(imported.provenance.suite_version, null);
  equal(imported.provenance.modules, null);
  equal(imported.provenance.status, 'suite-provenance-unavailable');
});

test('native suite sidecars are rejected by the standalone importer', () => {
  throws(() => importSecurityReview({ provenance: { skill: 'security-audit' }, findings: [] }), /security-review/);
});
