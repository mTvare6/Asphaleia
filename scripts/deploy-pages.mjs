import { spawnSync } from 'node:child_process';
import { cp, mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

// Publish only the built site. Keep deployment history on its own branch.
const output = resolve('dist');
const remote = 'https://github.com/mTvare6/Asphaleia.git';
const checkout = await mkdtemp(join(tmpdir(), 'asphaleia-pages-'));
const identity = (field) => {
  const result = spawnSync('git', ['var', `GIT_${field}_IDENT`], { encoding: 'utf8' });
  if (result.status !== 0) throw new Error('Set your Git user.name and user.email before deploying.');
  const match = result.stdout.match(/^(.*) <([^>]+)>/);
  if (!match) throw new Error('Could not read your Git identity.');
  return match;
};
const git = (...args) => {
  const result = spawnSync('git', [
    '-c', 'credential.helper=',
    '-c', 'credential.helper=!gh auth git-credential',
    ...args,
  ], { cwd: checkout, stdio: 'inherit' });
  if (result.status !== 0) throw new Error(`Git ${args[0]} failed. Deployment stopped.`);
};

try {
  const [, name, email] = identity('AUTHOR');
  git('init', '--initial-branch=gh-pages');
  git('config', 'user.name', name);
  git('config', 'user.email', email);
  git('remote', 'add', 'origin', remote);
  const branches = spawnSync('gh', [
    'api', 'repos/mTvare6/Asphaleia/git/matching-refs/heads/gh-pages',
    '--jq', '.[].ref',
  ], { encoding: 'utf8' });
  if (branches.status !== 0) throw new Error('Could not check deployment history. Run gh auth login first.');
  if (branches.stdout.split('\n').includes('refs/heads/gh-pages')) {
    git('fetch', '--depth=1', 'origin', 'gh-pages');
    git('checkout', '-B', 'gh-pages', 'FETCH_HEAD');
  }
  for (const entry of await readdir(checkout)) {
    if (entry !== '.git' && entry !== 'CNAME') await rm(join(checkout, entry), { recursive: true, force: true });
  }
  await cp(output, checkout, { recursive: true });
  await writeFile(join(checkout, '.nojekyll'), '');
  git('add', '--all');
  const changes = spawnSync('git', ['diff', '--cached', '--quiet'], { cwd: checkout });
  if (changes.status === 1) {
    git('commit', '-m', 'Publish Asphaleia site');
    git('push', 'origin', 'HEAD:gh-pages');
  } else if (changes.status !== 0) {
    throw new Error('Could not check deployment changes.');
  } else {
    console.log('The published branch already matches this build.');
  }
  let siteUrl = 'https://mtvare6.github.io/Asphaleia/';
  try {
    const domain = (await readFile(join(checkout, 'CNAME'), 'utf8')).trim();
    if (domain) siteUrl = `https://${domain}/`;
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
  console.log(`Published branch: ${siteUrl}`);
} finally {
  await rm(checkout, { recursive: true, force: true });
}
