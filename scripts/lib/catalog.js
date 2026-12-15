'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { parse } = require('yaml');

const root = path.resolve(__dirname, '..', '..');
const marketplaces = {
  claude: '.claude-plugin/marketplace.json',
  codex: '.agents/plugins/marketplace.json',
};
const readJSON = file => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));

function readSkill(file) {
  const source = fs.readFileSync(path.join(root, file), 'utf8');
  const frontmatter = source.match(/^---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/);
  if (!frontmatter) throw new Error(`Missing frontmatter: ${file}`);
  const { name, description } = parse(frontmatter[1]);
  if (typeof name !== 'string' || typeof description !== 'string' || !description.trim()) {
    throw new Error(`Expected name and description: ${file}`);
  }
  return { name, description: description.trim().replace(/\s+/g, ' '), file };
}

function loadCatalog() {
  const plugins = new Map();
  for (const [host, file] of Object.entries(marketplaces)) {
    const marketplace = readJSON(file);
    for (const entry of marketplace.plugins) {
      const source = typeof entry.source === 'string' ? entry.source : entry.source.path;
      const manifest = readJSON(path.join(source, `.${host}-plugin`, 'plugin.json'));
      const prefix = path.posix.join(source, manifest.skills ?? './skills/').replace(/\/$/, '');
      const plugin = plugins.get(entry.name) ?? {
        name: entry.name, source, version: manifest.version, prefix, hosts: new Map(),
      };
      if (plugin.prefix !== prefix || plugin.version !== manifest.version || manifest.name !== entry.name) {
        throw new Error(`Manifest mismatch: ${host}/${entry.name}`);
      }
      plugin.hosts.set(host, marketplace.name);
      plugins.set(entry.name, plugin);
    }
  }
  return [...plugins.values()].map(plugin => ({
    ...plugin,
    skills: fs.readdirSync(path.join(root, plugin.prefix), { withFileTypes: true })
      .filter(entry => entry.isDirectory() && !entry.name.startsWith('.'))
      .map(entry => path.posix.join(plugin.prefix, entry.name, 'SKILL.md'))
      .filter(file => fs.existsSync(path.join(root, file)))
      .sort()
      .map(file => ({ ...readSkill(file), plugin: plugin.name })),
  }));
}

module.exports = { loadCatalog, readJSON, root };
