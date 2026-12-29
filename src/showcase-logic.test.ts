import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const source = fs.readFileSync(new URL('./showcase-logic.js', import.meta.url), 'utf8');
const sandbox: { globalThis: Record<string, unknown> } = { globalThis: {} };
vm.runInNewContext(source, sandbox);

const logic = sandbox.globalThis.ShowcaseLogic as {
  CLASS_OPTIONS: string[];
  extractUniqueOptions: (projects: Array<Record<string, unknown>>, field: string) => string[];
  filterProjects: (projects: Array<Record<string, unknown>>, filters: Record<string, string>) => Array<Record<string, unknown>>;
  findProjectById: (projects: Array<Record<string, unknown>>, id: string) => Record<string, unknown> | null;
  buildFallbackGradient: (accentColor: string) => string;
  sanitizeRelativeUrl: (url: string) => string;
  formatResultSummary: (visibleCount: number, totalCount: number) => string;
};

const sampleProjects = JSON.parse(
  fs.readFileSync(new URL('../data/projects.json', import.meta.url), 'utf8')
) as Array<Record<string, unknown>>;

test('CLASS_OPTIONS covers XII-1 through XII-10 in order', () => {
  assert.deepEqual(Array.from(logic.CLASS_OPTIONS), [
    'XII-1',
    'XII-2',
    'XII-3',
    'XII-4',
    'XII-5',
    'XII-6',
    'XII-7',
    'XII-8',
    'XII-9',
    'XII-10',
  ]);
});

test('extractUniqueOptions populates angkatan and category from projects.json', () => {
  assert.deepEqual(Array.from(logic.extractUniqueOptions(sampleProjects, 'angkatan')), ['26/27']);
  assert.deepEqual(Array.from(logic.extractUniqueOptions(sampleProjects, 'category')), ['Game', 'Utilitas']);
});

test('filterProjects matches query across title, studentName, and description', () => {
  assert.equal(logic.filterProjects(sampleProjects, { query: 'nadya' }).length, 1);
  assert.equal(logic.filterProjects(sampleProjects, { query: 'sejarah' }).length, 1);
  assert.equal(logic.filterProjects(sampleProjects, { query: 'delapan pertanyaan' }).length, 1);
  assert.equal(logic.filterProjects(sampleProjects, { query: 'tidak ada sama sekali' }).length, 0);
});

test('filterProjects combines angkatan, className, and category filters accurately', () => {
  assert.equal(
    logic.filterProjects(sampleProjects, { angkatan: '26/27', className: 'XII-1', category: 'Utilitas' }).length,
    1
  );
  assert.equal(
    logic.filterProjects(sampleProjects, { angkatan: '26/27', className: 'XII-5' }).length,
    0
  );
  assert.equal(
    logic.filterProjects(sampleProjects, { className: 'XII-2', category: 'Utilitas' }).length,
    0
  );
});

test('findProjectById locates valid IDs and returns null for unknown IDs', () => {
  const calc = logic.findProjectById(sampleProjects, '26-27-xii-1-kalkulator');
  assert.equal(calc?.className, 'XII-1');
  assert.equal(calc?.entryUrl, './submissions/26-27/xii-1-kalkulator/index.html');
  assert.equal(logic.findProjectById(sampleProjects, 'tidak-ada'), null);
  assert.equal(logic.findProjectById(sampleProjects, ''), null);
});

test('sanitizeRelativeUrl accepts safe relative paths and blocks unsafe schemes', () => {
  assert.equal(
    logic.sanitizeRelativeUrl('./submissions/26-27/xii-1-kalkulator/index.html'),
    './submissions/26-27/xii-1-kalkulator/index.html'
  );
  assert.equal(logic.sanitizeRelativeUrl('javascript:alert(1)'), '');
  assert.equal(logic.sanitizeRelativeUrl('data:text/html,<script>alert(1)</script>'), '');
  assert.equal(logic.sanitizeRelativeUrl('//evil.example/app'), '');
  assert.equal(logic.sanitizeRelativeUrl('./../../etc/passwd'), '');
});

test('buildFallbackGradient handles valid and malformed colors', () => {
  const g1 = logic.buildFallbackGradient('#9a5b32');
  assert.match(g1, /^linear-gradient\(135deg,/);
  assert.ok(g1.includes('#9a5b32'));

  const gFallback = logic.buildFallbackGradient('not-a-color');
  assert.ok(gFallback.includes('#0071e3'));
});

test('formatResultSummary outputs Indonesian count labels', () => {
  assert.equal(logic.formatResultSummary(2, 2), 'Menampilkan 2 karya');
  assert.equal(logic.formatResultSummary(1, 2), 'Menampilkan 1 dari 2 karya');
  assert.equal(logic.formatResultSummary(0, 0), 'Belum ada karya di katalog');
});
