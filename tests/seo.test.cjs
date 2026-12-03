const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const read = (file) => fs.readFileSync(file, 'utf8');

test('no injected loader or hidden code in scripts and config files', () => {
  assert.equal(fs.existsSync('init'), false, 'the injected init file must not exist');
  assert.equal(read('package.json').includes('node init'), false, 'npm scripts must not run an init loader');
  for (const file of ['postcss.config.mjs', 'next.config.ts', 'package.json']) {
    assert.equal(/[ \t]{150,}\S/.test(read(file)), false, `${file} must not hide code after long whitespace`);
  }
});

test('root metadata does not force the homepage canonical onto other pages', () => {
  const layout = read('src/app/layout.tsx');
  assert.equal(layout.includes('canonical'), false);
  assert.equal(layout.includes('"no-referrer"'), false);
  assert.ok(read('src/app/page.tsx').includes('canonical: "/"'));
});

test('neighborhood menu and pages are crawlable', () => {
  assert.equal(read('src/components/Navbar.tsx').includes('router.push(`/neighborhood'), false);
  assert.ok(read('src/features/Neighborhood/components/NeighborhoodDetailWrapper.tsx').includes('ssr: true'));
});

test('unknown property slugs are a 404, not another building', () => {
  const page = read('src/app/property/[slug]/page.tsx');
  assert.equal(page.includes('all[0]'), false);
  assert.ok(page.includes('notFound()'));
});

test('ATMA is listed in the building catalog', () => {
  const catalog = JSON.parse(read('src/data/miami-projects.json'));
  assert.equal(catalog.filter((p) => p.slug === 'atma-miami-by-aman').length, 1);
});
