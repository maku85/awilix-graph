// Packs the library like `npm publish` would, installs the tarball in a temp
// dir and loads every entry point: require(), import and the CLI. Run after `pnpm build`.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
// Lifecycle scripts inherit the outer npm config (e.g. npm_config_dry_run), which stops `npm pack` writing.
const env = Object.fromEntries(
  Object.entries(process.env).filter(([k]) => !k.toLowerCase().startsWith('npm_config_')),
);
const dir = mkdtempSync(join(tmpdir(), 'awilix-graph-check-'));
const run = (cmd, args) => execFileSync(cmd, args, { cwd: dir, env, encoding: 'utf8' });

try {
  const tgz = execFileSync('npm', ['pack', '--silent', '--pack-destination', dir], {
    cwd: root,
    env,
    encoding: 'utf8',
  })
    .trim()
    .split('\n')
    .pop();
  writeFileSync(join(dir, 'package.json'), '{"private":true}');
  // Installs the runtime dependencies and the awilix peer from the registry, as a user would.
  run('npm', ['install', '--silent', '--no-audit', '--no-fund', join(dir, tgz)]);

  const names =
    "['render','inspect','renderGraph','buildGraph','analyzeContainerFile','detectViolations']";
  run(process.execPath, [
    '-e',
    `const m=require('awilix-graph');for(const n of ${names})if(typeof m[n]!=='function')throw new Error('require: missing '+n)`,
  ]);
  console.log('check:package: require OK');
  run(process.execPath, [
    '--input-type=module',
    '-e',
    `import * as m from 'awilix-graph';for(const n of ${names})if(typeof m[n]!=='function')throw new Error('import: missing '+n)`,
  ]);
  console.log('check:package: import OK');
  run(process.execPath, ['-e', "require('awilix-graph/package.json')"]);
  const version = run(join(dir, 'node_modules', '.bin', 'awilix-graph'), ['--version']).trim();
  console.log(`check:package: CLI OK (${version})`);
} finally {
  rmSync(dir, { recursive: true, force: true });
}
