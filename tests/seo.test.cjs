const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');

const read = (file) => fs.readFileSync(file, 'utf8');

/** Compiles a dependency-free TypeScript module so its behaviour can be tested directly. */
function load(file, stubs = {}) {
  const { outputText } = ts.transpileModule(read(file), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  const module = { exports: {} };
  new Function('require', 'module', 'exports', outputText)((name) => stubs[name] ?? require(name), module, module.exports);
  return module.exports;
}

test('buildings with landing pages are linked by their canonical path', () => {
  const { propertyPath } = load('src/lib/property-path.ts');
  assert.equal(propertyPath('atma-miami-by-aman'), '/atma');
  assert.equal(propertyPath('faena-residences-miami'), '/faena');
  assert.equal(propertyPath('619-brickell-nobu-residences'), '/619-brickell');
  assert.equal(propertyPath('una-residences'), '/property/una-residences');
});

test('floor-plan PDF addresses are removed before records reach the browser', () => {
  const { toPublicProject } = load('src/lib/public-project.ts');
  const open = toPublicProject({ slug: 'a', floorPlanPdf: 'https://example.com/plans.pdf' });
  assert.equal('floorPlanPdf' in open, false);
  assert.equal(open.hasFloorPlanPdf, true);
  assert.equal(toPublicProject({ slug: 'b' }).hasFloorPlanPdf, false);
});

test('floor-plan route checks inquiry access before redirecting to the PDF', () => {
  const route = read('src/app/api/floor-plan/route.ts');
  assert.ok(route.indexOf('readInquiryAccess') < route.indexOf('Location: project.floorPlanPdf'));
});

test('neighborhood navigation uses crawlable links and pages are server rendered', () => {
  assert.equal(read('src/components/Navbar.tsx').includes('router.push(`/neighborhood'), false);
  assert.equal(read('src/features/Neighborhood/components/NeighborhoodDetailWrapper.tsx').includes('ssr: false'), false);
  assert.equal(read('src/features/Neighborhood/components/NeighborhoodDetailPage.tsx').includes('onClick={() => router.push'), false);
});

test('referrer policy lets partner sites and analytics see referrals', () => {
  assert.ok(read('src/app/layout.tsx').includes('referrer: "strict-origin-when-cross-origin"'));
});

test('every renamed image exists at its new descriptive path', () => {
  for (const target of Object.values(JSON.parse(read('src/data/image-renames.json')))) {
    assert.ok(fs.existsSync(`public/images/${target}`), `missing public/images/${target}`);
  }
});
