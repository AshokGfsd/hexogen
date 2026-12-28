import test from 'node:test';
import assert from 'node:assert/strict';
import { APP_CATALOG, DEFAULT_CONFIG } from './defaults';
import {
  evaluateExpression,
  filterAndSortApps,
  getShapeStyle,
  isAppPinnedOnHome,
  mergeIntoFolder,
  moveHomeItem,
  parseImportedConfig,
  parseImportedIconPack,
  pinAppToPage,
  removeAppFromFolder,
  renameFolder,
} from './logic';

test('filterAndSortApps searches by query, category, and hidden flag', () => {
  const results = filterAndSortApps(APP_CATALOG, {
    query: 'cal',
    category: 'All',
    sort: 'az',
    overrides: {},
    showHidden: false,
  });
  const ids = results.map((a) => a.id);
  assert.ok(ids.includes('calendar'));
  assert.ok(ids.includes('calculator'));
  assert.ok(!ids.includes('music'));

  const hiddenFiltered = filterAndSortApps(APP_CATALOG, {
    query: '',
    category: 'All',
    sort: 'az',
    overrides: { music: { hidden: true } },
    showHidden: false,
  });
  assert.equal(
    hiddenFiltered.some((a) => a.id === 'music'),
    false
  );

  const hiddenShown = filterAndSortApps(APP_CATALOG, {
    query: '',
    category: 'All',
    sort: 'az',
    overrides: { music: { hidden: true } },
    showHidden: true,
  });
  assert.equal(
    hiddenShown.some((a) => a.id === 'music'),
    true
  );
});

test('filterAndSortApps sorts by usage score descending', () => {
  const results = filterAndSortApps(APP_CATALOG, {
    query: '',
    category: 'All',
    sort: 'usage',
    overrides: {},
    showHidden: false,
  });
  assert.equal(results[0].id, 'phone');
  assert.ok(results[0].usageScore >= results[1].usageScore);
});

test('moveHomeItem reorders icons accurately without mutating source', () => {
  const pages = DEFAULT_CONFIG.pages;
  const originalFirst = pages[0][0].id;
  const originalSecond = pages[0][1].id;
  const updated = moveHomeItem(pages, 0, 0, 1);
  assert.equal(updated[0][0].id, originalSecond);
  assert.equal(updated[0][1].id, originalFirst);
  assert.equal(pages[0][0].id, originalFirst);
});

test('mergeIntoFolder creates a folder and dissolves when reduced to one app', () => {
  const pages = [
    [
      { type: 'app' as const, id: 'a', appId: 'music' },
      { type: 'app' as const, id: 'b', appId: 'notes' },
      { type: 'app' as const, id: 'c', appId: 'maps' },
    ],
  ];
  const merged = mergeIntoFolder(pages, 0, 'a', 'b', 'Media');
  assert.equal(merged[0].length, 2);
  const folder = merged[0].find((it) => it.type === 'folder');
  assert.ok(folder && folder.type === 'folder');
  assert.deepEqual(folder.appIds, ['notes', 'music']);

  const renamed = renameFolder(merged, folder.id, 'Daily');
  const renamedFolder = renamed[0].find((it) => it.type === 'folder');
  assert.ok(renamedFolder && renamedFolder.type === 'folder');
  assert.equal(renamedFolder.name, 'Daily');

  const dissolved = removeAppFromFolder(renamed, folder.id, 'music');
  assert.equal(
    dissolved[0].some((it) => it.type === 'folder'),
    false
  );
  assert.equal(isAppPinnedOnHome(dissolved, 'notes'), true);
});

test('pinAppToPage prevents duplicate pins on the same page', () => {
  const start = [[{ type: 'app' as const, id: 's1', appId: 'music' }]];
  const dup = pinAppToPage(start, 0, 'music', 's2');
  assert.equal(dup[0].length, 1);
  const added = pinAppToPage(start, 0, 'wallet', 's3');
  assert.equal(added[0].length, 2);
});

test('getShapeStyle maps hexagon to clipPath and circle to full radius', () => {
  assert.ok(getShapeStyle('hexagon').clipPath?.includes('polygon'));
  assert.equal(getShapeStyle('circle').borderRadius, '9999px');
});

test('parseImportedIconPack validates valid and invalid icon pack JSON', () => {
  const valid = parseImportedIconPack(
    JSON.stringify({
      name: 'Nordic Pack',
      author: 'Studio',
      basePack: 'linework',
      overrides: { phone: { color: '#0f766e', label: 'Dialer' } },
    })
  );
  assert.ok(valid.pack);
  assert.equal(valid.pack?.basePack, 'linework');
  assert.equal(valid.pack?.overrides.phone.label, 'Dialer');

  const invalid = parseImportedIconPack('{not json');
  assert.ok(invalid.error);

  const missingName = parseImportedIconPack(JSON.stringify({ overrides: {} }));
  assert.ok(missingName.error);
});

test('parseImportedConfig rejects broken backups and merges defaults', () => {
  const bad = parseImportedConfig(JSON.stringify({ pages: [] }));
  assert.ok(bad.error);

  const good = parseImportedConfig(
    JSON.stringify({
      iconPack: 'matte',
      pages: [[{ type: 'app', id: 'p1', appId: 'phone' }]],
    })
  );
  assert.ok(good.config);
  assert.equal(good.config?.iconPack, 'matte');
  assert.equal(good.config?.columns, DEFAULT_CONFIG.columns);
});

test('evaluateExpression safely handles arithmetic, precedence, and divide by zero', () => {
  assert.equal(evaluateExpression('7+5'), '12');
  assert.equal(evaluateExpression('10+2*3'), '16');
  assert.equal(evaluateExpression('(10+2)×3'), '36');
  assert.equal(evaluateExpression('15÷4'), '3.75');
  assert.equal(evaluateExpression('8/0'), 'Error');
  assert.equal(evaluateExpression('alert(1)'), 'Error');
});
