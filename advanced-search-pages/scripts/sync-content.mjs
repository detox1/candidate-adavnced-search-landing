import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const projectRoot = resolve(__dirname, '..');
const repoRoot = resolve(projectRoot, '..');
const contentDir = resolve(projectRoot, 'src', 'content');
const mapFile = resolve(projectRoot, 'src', 'content-map.js');

const entries = [
  {
    id: 'introduction',
    label: 'Introduction',
    title: 'Introduction',
    source: resolve(repoRoot, 'docs', 'candidate-advanced-search', 'INTRODUCTION.md'),
    target: 'introduction.md',
  },
  {
    id: 'runbook',
    label: 'Runbook',
    title: 'Runbook',
    source: resolve(repoRoot, 'docs', 'runbooks', 'candidate-search-embedding-backfill.md'),
    target: 'runbook.md',
  },
  {
    id: 'workflow',
    label: 'Workflow',
    title: 'Workflow',
    source: resolve(repoRoot, 'docs', 'workflows', 'candidate-search-workflow.md'),
    target: 'workflow.md',
  },
  {
    id: 'feature-doc',
    label: 'Feature Doc',
    title: 'Feature Doc',
    source: resolve(repoRoot, 'docs', 'features', 'candidate-advanced-search.md'),
    target: 'feature-doc.md',
  },
  {
    id: 'how-to',
    label: 'How-To',
    title: 'How-To',
    source: resolve(repoRoot, 'docs', 'how-to', 'how-to-use-candidate-advanced-search.md'),
    target: 'how-to.md',
  },
  {
    id: 'faq',
    label: 'FAQ',
    title: 'FAQ',
    source: resolve(repoRoot, 'docs', 'faq', 'candidate-search-faq.md'),
    target: 'faq.md',
  },
  {
    id: 'onboarding',
    label: 'Onboarding',
    title: 'Onboarding',
    source: resolve(repoRoot, 'docs', 'onboarding', 'candidate-search-for-new-recruiters.md'),
    target: 'onboarding.md',
  },
];

await mkdir(contentDir, { recursive: true });

for (const entry of entries) {
  const markdown = await readFile(entry.source, 'utf8');
  await writeFile(resolve(contentDir, entry.target), markdown, 'utf8');
}

const imports = entries
  .map((entry, index) => `import md${index} from './content/${entry.target}?raw';`)
  .join('\n');

const sections = entries
  .map(
    (entry, index) =>
      `  { id: '${entry.id}', label: '${entry.label}', title: '${entry.title}', markdown: md${index} }`
  )
  .join(',\n');

const mapSource = `${imports}\n\nexport const sections = [\n${sections}\n];\n`;
await writeFile(mapFile, mapSource, 'utf8');

console.log(`Synced ${entries.length} documentation files.`);
