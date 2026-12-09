'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

// The hosted Ubuntu 24.04 image already trusts these three Ubuntu archives:
// https://raw.githubusercontent.com/actions/runner-images/ubuntu24/20261012.334/images/ubuntu/scripts/build/configure-apt-sources.sh
// APT tries lower priorities first, and falls back when fetching a file fails:
// https://manpages.debian.org/bookworm/apt/apt-transport-mirror.1.en.html
// Our cancelled jobs received Azure packages at about 50 kB/s without a fetch
// error. For this mirror table, change only its priorities and retain Azure.
const priorities = new Map([
  ['https://archive.ubuntu.com/ubuntu/', 1],
  ['https://security.ubuntu.com/ubuntu/', 2],
  ['http://azure.archive.ubuntu.com/ubuntu/', 3]
]);

function prepare({ aptDirectory = '/etc/apt', env = process.env, platform = process.platform,
  readFile = fs.readFileSync, writeFile = writeHostedFile, aptUpdateUris = () =>
    execFileSync('apt-get', ['--print-uris', 'update'], { encoding:'utf8' }), log = console.log } = {}) {
  function unchanged(reason) {
    log('[apt mirrors] not applied: ' + reason + '; normal dependency installation remains enabled.');
    return { changed: false, reason };
  }
  if (env.GITHUB_ACTIONS !== 'true' || env.RUNNER_OS !== 'Linux' || platform !== 'linux') {
    return unchanged('not a GitHub Actions Linux runner');
  }
  if (env.RUNNER_ENVIRONMENT === 'github-hosted' && env.RUNNER_ARCH === 'X64' &&
      restoreResoluteSources({aptDirectory, readFile, writeFile, aptUpdateUris})) {
    log('[apt mirrors] restored official signed Ubuntu 26.04 main and universe indexes alongside Microsoft packages.');
    return { changed: true };
  }
  const sourcesFile = path.join(aptDirectory, 'sources.list.d/ubuntu.sources');
  const mirrorsFile = path.join(aptDirectory, 'apt-mirrors.txt');
  let sources, mirrors;
  try {
    sources = readFile(sourcesFile, 'utf8');
    mirrors = readFile(mirrorsFile, 'utf8');
  } catch (error) {
    if (error.code === 'ENOENT') return unchanged('expected Ubuntu sources or mirror table is missing');
    throw error;
  }
  if (!/^URIs:[ \t]+mirror\+file:\/etc\/apt\/apt-mirrors\.txt[ \t]*\r?$/m.test(sources)) {
    return unchanged('Ubuntu sources do not use the recognized mirror table');
  }
  const seen = new Set();
  const lines = mirrors.split(/(?<=\n)/);
  const updated = [];
  for (const line of lines) {
    const body = line.replace(/\r?\n$/, '');
    if (!body.trim() || body.trimStart().startsWith('#')) { updated.push(line); continue; }
    const entry = body.match(/^(\S+)[ \t]+priority:(\d+)[ \t]*$/);
    if (!entry || !priorities.has(entry[1]) || seen.has(entry[1])) {
      return unchanged('mirror table layout is unknown');
    }
    seen.add(entry[1]);
    updated.push(line.replace(/priority:\d+/, 'priority:' + priorities.get(entry[1])));
  }
  if (seen.size !== priorities.size) return unchanged('expected official mirror entries are missing');
  const next = updated.join('');
  if (next === mirrors) return unchanged('official archive priorities are already configured');
  writeFile(mirrorsFile, next);
  if (readFile(mirrorsFile, 'utf8') !== next) throw new Error('Ubuntu mirror priority write could not be verified');
  log('[apt mirrors] applied: archive HTTPS first, security HTTPS second, Azure retained as fallback.');
  return { changed: true };
}

// Some hosted 26.04 images offer only Microsoft's feed. Let APT resolve all
// enabled .list, deb822 and mirror+file sources before considering an addition.
function restoreResoluteSources({aptDirectory, readFile, writeFile, aptUpdateUris}) {
  const release = readFile('/etc/os-release', 'utf8');
  if (!/^ID=(?:ubuntu|"ubuntu")$/m.test(release) || !/^VERSION_ID=(?:26\.04|"26\.04")$/m.test(release) ||
      !/^VERSION_CODENAME=(?:resolute|"resolute")$/m.test(release)) return false;
  const targets = aptUpdateUris().trim().split(/\r?\n/);
  const microsoft = "'https://packages.microsoft.com/ubuntu/26.04/prod/dists/resolute/";
  if (!targets.every(line => line.startsWith(microsoft)) ||
      !targets.some(line => line.startsWith(microsoft + "InRelease' "))) return false;
  const file = path.join(aptDirectory, 'sources.list.d/canran-ubuntu.sources');
  if (fs.lstatSync(file, {throwIfNoEntry:false})) return false;
  const keyring = '/usr/share/keyrings/ubuntu-archive-keyring.gpg';
  if (!readFile(keyring).length) throw new Error('Ubuntu archive keyring is empty');
  const stanza = (host, suites) => [
    'Types: deb', 'URIs: https://' + host + '/ubuntu', 'Suites: ' + suites,
    'Components: main universe', 'Architectures: amd64', 'Signed-By: ' + keyring, ''
  ].join('\n');
  const contents = stanza('archive.ubuntu.com', 'resolute resolute-updates') + '\n' +
    stanza('security.ubuntu.com', 'resolute-security');
  writeFile(file, contents);
  if (readFile(file, 'utf8') !== contents) throw new Error('Ubuntu source addition could not be verified');
  const active = aptUpdateUris();
  for (const [host,suite] of [['archive.ubuntu.com','resolute'], ['archive.ubuntu.com','resolute-updates'],
    ['security.ubuntu.com','resolute-security']]) {
    if (!active.includes("'https://" + host + '/ubuntu/dists/' + suite + "/InRelease' "))
      throw new Error('APT did not activate the signed source for ' + suite);
  }
  return true;
}

function writeHostedFile(file, contents) {
  // The CLI supplies only the fixed /etc/apt path; it accepts no path arguments.
  // Permission or installation failures must fail the CI step, never be hidden.
  execFileSync('sudo', ['-n', 'tee', '--', file], { input: contents, stdio: ['pipe', 'ignore', 'inherit'] });
}

if (require.main === module) {
  try { prepare(); } catch (error) { console.error('[apt mirrors] ' + error.message); process.exitCode = 1; }
}
module.exports = { prepare };
