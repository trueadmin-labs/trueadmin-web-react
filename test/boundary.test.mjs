import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import test from 'node:test';

const sourceFiles = (directoryUrl) =>
  readdirSync(directoryUrl, { withFileTypes: true }).flatMap((entry) => {
    const entryUrl = new URL(`${entry.name}${entry.isDirectory() ? '/' : ''}`, directoryUrl);
    return entry.isDirectory() ? sourceFiles(entryUrl) : [entryUrl];
  });

test('package declares React boundary', () => {
  const packageJson = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
  assert.equal(packageJson.dependencies['@trueadmin/web-core'], '^0.1.9');
  assert.equal(packageJson.peerDependencies.react, '>=18');
  assert.equal(packageJson.exports['./i18n'].types, './src/i18n/index.d.ts');
  assert.equal(packageJson.exports['./error'].types, './src/error/index.d.ts');
});

test('package does not depend on Ant Design', () => {
  const forbiddenPatterns = [
    /\bfrom ['"]antd['"]/,
    /\bfrom ['"]@ant-design\//,
    /\bfrom ['"]@\//,
    /\bfrom ['"]@core\//,
    /\bfrom ['"]@config\//,
    /\bfrom ['"]@modules\//,
    /\bfrom ['"]@plugins\//,
    /\bimport\.meta\.env\b/,
  ];
  for (const fileUrl of sourceFiles(new URL('../src/', import.meta.url))) {
    const source = readFileSync(fileUrl, 'utf8');
    for (const pattern of forbiddenPatterns) {
      assert.doesNotMatch(source, pattern, fileUrl.pathname);
    }
  }
});
