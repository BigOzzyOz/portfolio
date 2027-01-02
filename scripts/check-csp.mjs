import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const dir = 'dist/portfolio/browser';
const html = readFileSync(`${dir}/index.html`, 'utf8');
const htaccess = readFileSync(`${dir}/.htaccess`, 'utf8');

// Inline scripts only, files with src are covered by 'self'
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];

for (const [, code] of scripts) {
    const hash = 'sha256-' + createHash('sha256').update(code).digest('base64');
    if (!htaccess.includes(hash)) {
        console.error(`CSP hash missing in .htaccess: ${hash}`);
        process.exitCode = 1;
    }
}