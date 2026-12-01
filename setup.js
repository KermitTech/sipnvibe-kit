// Sip n Vibe kit setup.
// Reads PROJECT.md, hides the other projects from Bob (.bobignore),
// and writes "My project" into AGENTS.md.
// Usage: node setup.js            (uses PROJECT.md)
//        node setup.js <project>  (also writes the name into PROJECT.md)

const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const PROJECTS = {
  'sleigh-dash': 'Sleigh Dash',
  'gingerbread-village': 'Gingerbread village',
  'party-planner': 'Party planner',
  'my-idea': 'Your own idea',
};
const REMIX_BASES = ['sleigh-dash', 'gingerbread-village', 'party-planner'];

const file = (name) => path.join(ROOT, name);
const read = (name) => fs.readFileSync(file(name), 'utf8');
const write = (name, text) => fs.writeFileSync(file(name), text);

function fail(message) {
  console.error('\n❌ ' + message + '\n');
  process.exit(1);
}

function clean(value) {
  return (value || '').replace(/[`\[\]<>"']/g, '').trim().toLowerCase();
}

function readField(text, field) {
  const match = text.match(new RegExp('^' + field + ':[ \\t]*(.*)$', 'mi'));
  return match ? clean(match[1]) : '';
}

function setField(text, field, value) {
  return text.replace(new RegExp('^(' + field + ':)[ \\t]*.*$', 'mi'), '$1 ' + value);
}

if (!fs.existsSync(file('PROJECT.md')) || !fs.existsSync(file('AGENTS.md'))) {
  fail('Run this in your project folder: the folder with PROJECT.md and AGENTS.md.');
}

let projectText = read('PROJECT.md');
const fromArgs = clean(process.argv[2]);
const remixFromArgs = clean(process.argv[3]);
if (fromArgs) {
  projectText = setField(projectText, 'project', fromArgs);
  projectText = setField(projectText, 'remix of', fromArgs === 'my-idea' ? remixFromArgs : '');
  write('PROJECT.md', projectText);
}

const project = readField(projectText, 'project');
let remix = readField(projectText, 'remix of');

if (!project) {
  fail('PROJECT.md has no project yet. Write one of these after "project:", save, and run node setup.js again:\n   ' + Object.keys(PROJECTS).join(', '));
}
if (!PROJECTS[project]) {
  fail('"' + project + '" is not a project in this kit. Use one of: ' + Object.keys(PROJECTS).join(', '));
}
if (project !== 'my-idea') remix = '';
if (remix && !REMIX_BASES.includes(remix)) {
  fail('"remix of: ' + remix + '" is not a kit project. Use one of: ' + REMIX_BASES.join(', ') + ', or leave it empty.');
}
if (!fs.existsSync(file('projects/' + project + '/RULES.md'))) {
  fail('projects/' + project + '/RULES.md is missing. Ask a host.');
}

// 1. .bobignore: hide what Bob never needs, and every other project.
const visible = new Set([project, remix].filter(Boolean));
const ignore = [
  '# Written by setup.js. Run node setup.js again to change it.',
  '.vercel/',
  '.env*',
  'node_modules/',
  'docs/',
  '*.docx',
  '*.pdf',
  'PROMPTS.md',
  'PROJECT.md',
  'setup.js',
  'projects/README.md',
  'projects/*/PROMPTS.md',
];
for (const name of Object.keys(PROJECTS)) {
  if (!visible.has(name)) ignore.push('projects/' + name + '/');
}
write('.bobignore', ignore.join('\n') + '\n');

// 2. AGENTS.md: the "My project" block.
const folder = 'projects/' + project + '/';
const lines = [
  '## My project',
  '- Project: ' + PROJECTS[project] + '. Folder: `' + folder + '`.',
  '- Project rules: `' + folder + 'RULES.md`. Read other files in this folder only when a card names them.',
];
if (project === 'my-idea') {
  lines.push(remix
    ? '- This is a remix of ' + PROJECTS[remix] + '. Read `projects/' + remix + '/RULES.md` only in Lab 2, to write the project rules.'
    : '- The human fills in the project rules with you in Lab 2.');
}
lines.push('- The plan: `specs/plan.md`. Do not open other folders in `projects/` unless a line above names them.');

const START = '<!-- PROJECT:START -->';
const END = '<!-- PROJECT:END -->';
let agents = read('AGENTS.md');
const a = agents.indexOf(START);
const b = agents.indexOf(END);
if (a === -1 || b === -1) fail('AGENTS.md is missing the PROJECT markers. Ask a host.');
agents = agents.slice(0, a + START.length) + '\n' + lines.join('\n') + '\n' + agents.slice(b);
write('AGENTS.md', agents);

// 3. A plan for another project? Warn, do not delete.
if (fs.existsSync(file('specs/plan.md'))) {
  const plan = read('specs/plan.md');
  if (!plan.includes(folder)) {
    console.log('\n⚠️  specs/plan.md is a plan for another project. Bob writes a new plan in Lab 2.');
  }
}

console.log('\n✅ Project: ' + PROJECTS[project] + (remix ? ' (remix of ' + PROJECTS[remix] + ')' : ''));
console.log('   Bob now reads only ' + folder + (remix ? ' and projects/' + remix + '/' : '') + ' (plus the shared rules).');
console.log('\nNext:');
console.log('   1. Start Bob: bob chat   (Bob is open already? Press Ctrl+C twice, then start it again.)');
console.log('   2. Your prompt cards: PROMPTS.md (Lab 1), then ' + folder + 'PROMPTS.md\n');
