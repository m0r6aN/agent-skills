'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { loadCatalog, readJSON, root } = require('./lib/catalog');

const plugins = loadCatalog();
const skills = plugins.flatMap(plugin => plugin.skills);
const names = new Set(skills.map(skill => skill.name));
assert.equal(names.size, skills.length, 'Skill names must be unique across optional providers');

const rootPlugin = plugins.find(plugin => plugin.name === 'agent-skills');
const remote = readJSON('.codex-plugin/plugin.json').repository
  .replace(/^https:\/\/github\.com\//, '');
const check = process.argv.includes('--check');

function update(file, label, content) {
  const absolute = path.join(root, file);
  const current = fs.readFileSync(absolute, 'utf8').replace(/\r\n/g, '\n');
  const start = `<!-- BEGIN GENERATED ${label} -->`;
  const end = `<!-- END GENERATED ${label} -->`;
  const from = current.indexOf(start);
  const to = current.indexOf(end);
  assert(from >= 0 && to > from, `Missing generation markers in ${file}`);
  const next = current.slice(0, from + start.length) + '\n' + content + '\n' + current.slice(to);
  if (check) assert.equal(current, next, `${file}: run node scripts/generate-catalog.js`);
  else if (next !== current) fs.writeFileSync(absolute, next);
}

const heading = {
  'agent-skills': 'Agent Skills',
  'foreman-line': 'Foreman Line (optional)',
  'audit-suite': 'Audit Suite (optional)',
};
const label = { 'melt-faces': 'Product experience review' };
const summary = skill => label[skill.name] ?? skill.description.match(/^.*?(?:\.\s|$)/)[0].trim();
function rows(link) {
  return plugins.map(plugin => [
    `### ${heading[plugin.name]}`,
    '',
    `Version ${plugin.version} · ${plugin.skills.length} skills · ${[...plugin.hosts.keys()].map(host =>
      host === 'claude' ? 'Claude Code' : 'Codex').join(', ')}`,
    '',
    '| Skill | Use |',
    '|---|---|',
    ...plugin.skills.map(skill => `| ${link(skill)} | ${summary(skill).replaceAll('|', '\\|')} |`),
  ].join('\n')).join('\n\n');
}

update('README.md', 'CATALOG', rows(skill => `[${skill.name}](${skill.file})`));
for (const host of ['claude', 'codex']) {
  const marketplace = rootPlugin.hosts.get(host);
  const install = host === 'claude' ? 'claude plugin install' : 'codex plugin add';
  const commands = [`${host} plugin marketplace add ${remote}`];
  for (const plugin of plugins.filter(plugin => plugin.hosts.has(host))) {
    commands.push(`${install} ${plugin.name}@${marketplace}${plugin === rootPlugin ? '' : ' # optional'}`);
  }
  update('README.md', `${host.toUpperCase()} INSTALL`, ['```bash', ...commands, '```'].join('\n'));
}

const guide = 'skills/using-agent-skills/SKILL.md';
update(guide, 'INDEX', rows(skill => `\`${skill.name}\``));

const handoffs = [
  ['skills/security-review/SKILL.md', 'compliance-audit'],
  ['skills/go-live-readiness/SKILL.md', 'parcel-driven-development'],
  ['skills/initiative-coordination/SKILL.md', 'parcel-driven-development'],
  ['.claude/commands/review.md', 'security-review'],
  ['commands/review.toml', 'security-review'],
  ['.gemini/commands/review.toml', 'security-review'],
];
const decisionTree = fs.readFileSync(path.join(root, guide), 'utf8').split('## Quick Reference')[0];
for (const [, name] of decisionTree.matchAll(/─→\s+([a-z0-9]+(?:-[a-z0-9]+)+)/g)) {
  assert(names.has(name), `Unknown decision-tree skill: ${name}`);
}
for (const [file, target] of handoffs) {
  assert(names.has(target), `Missing handoff provider: ${target}`);
  assert(fs.readFileSync(path.join(root, file), 'utf8').includes(target), `${file}: missing handoff to ${target}`);
}
