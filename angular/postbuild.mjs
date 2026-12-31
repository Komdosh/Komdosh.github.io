import { readFileSync, renameSync, writeFileSync } from 'node:fs';

const licenses = '../dist/3rdpartylicenses.txt';
writeFileSync(licenses, readFileSync(licenses, 'utf8').replace(/[ \t]+$/gm, ''));
renameSync('../dist/index.html', '../index.html');
