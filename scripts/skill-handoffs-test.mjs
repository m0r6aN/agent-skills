import { doesNotMatch, equal, match } from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');

test('cross-repo gates use the same contract in either standalone installation', () => {
  const contract = 'references/coordination-contract.md';
  const initiative = 'skills/initiative-coordination/';
  const parcels = 'plugins/foreman-line/skills/parcel-driven-development/';
  equal(read(initiative + contract), read(parcels + contract));
  match(read(initiative + contract), /one authoritative record per gate/);
  for (const root of [initiative, parcels]) {
    match(read(root + 'SKILL.md'), /\]\(references\/coordination-contract\.md\)/);
  }
});

test('worktree inventory stops before mutation and recovery checks the exact PR tip', () => {
  const skill = read('skills/lumber-jack/SKILL.md');
  match(skill, /Stop at inventory by default/);
  match(skill, /head SHA equal to the rescued SHA/);
  doesNotMatch(skill, /refs\/heads\/dev|--base dev/);
});

test('modernize can resume directly from the existing app baseline', () => {
  const modernize = read('skills/modernize/SKILL.md');
  match(modernize, /unless a current baseline spec is already provided/);
  const extraction = read('skills/get-app-specs/SKILL.md');
  match(extraction, /APP_SPECIFICATION\.md/);
  match(modernize, /APP_SPECIFICATION\.md/);
});
