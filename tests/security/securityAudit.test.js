import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { resolveSafeDistFile } from '../../server.js';
import { getProductIdFromPath } from '../../src/utils/seo';

const ROOT = process.cwd();

function listSourceFiles(dir, exts = ['.js', '.jsx', '.mjs']) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...listSourceFiles(full, exts));
    } else if (exts.some((e) => entry.name.endsWith(e))) {
      out.push(full);
    }
  }
  return out;
}

describe('Security Tests — Code Hygiene, Headers, Link Safety & Traversal Protection', () => {
  it('contains zero dangerous DOM/JS injection sinks across src/ and public scripts', () => {
    const files = [
      ...listSourceFiles(path.join(ROOT, 'src')),
      path.join(ROOT, 'public', 'catalogue-filter.js')
    ];

    const dangerousPatterns = [
      /dangerouslySetInnerHTML/,
      /\binnerHTML\s*=/,
      /\bouterHTML\s*=/,
      /\bdocument\.write\s*\(/,
      /\beval\s*\(/,
      /\bnew\s+Function\s*\(/,
      /javascript:/i
    ];

    for (const file of files) {
      const content = fs.readFileSync(file, 'utf8');
      for (const re of dangerousPatterns) {
        expect(re.test(content), `Unsafe pattern ${re} found in ${file}`).toBe(false);
      }
    }
  });

  it('enforces rel="noopener noreferrer" on every target="_blank" anchor across src/ and public/catalogue.html', () => {
    const files = [
      ...listSourceFiles(path.join(ROOT, 'src')),
      path.join(ROOT, 'public', 'catalogue.html')
    ];

    for (const file of files) {
      const content = fs.readFileSync(file, 'utf8');
      const tags = content.match(/<a\b[^>]*target="_blank"[^>]*>/g) || [];
      for (const tag of tags) {
        expect(tag, `Missing rel="noopener noreferrer" on ${tag} in ${file}`).toMatch(
          /rel="[^"]*noopener[^"]*noreferrer[^"]*"/
        );
      }
    }
  });

  it('configures strict HTTP security headers (HSTS, strict CSP without unsafe-inline scripts, XFO, XCTO, COOP) in public/_headers', () => {
    const headers = fs.readFileSync(path.join(ROOT, 'public', '_headers'), 'utf8');

    expect(headers).toMatch(/Strict-Transport-Security:\s*max-age=31536000;\s*includeSubDomains;\s*preload/);
    expect(headers).toMatch(/X-Content-Type-Options:\s*nosniff/);
    expect(headers).toMatch(/X-Frame-Options:\s*SAMEORIGIN/);
    expect(headers).toMatch(/Referrer-Policy:\s*strict-origin-when-cross-origin/);
    expect(headers).toMatch(/Cross-Origin-Opener-Policy:\s*same-origin/);
    expect(headers).toMatch(/Permissions-Policy:/);

    const cspLine = headers.match(/Content-Security-Policy:\s*(.+)/)?.[1] || '';
    expect(cspLine).toContain("default-src 'self'");
    expect(cspLine).toContain("script-src 'self'");
    expect(cspLine).not.toMatch(/script-src[^;]*unsafe-inline/);
    expect(cspLine).not.toMatch(/script-src[^;]*unsafe-eval/);
    expect(cspLine).toContain("object-src 'none'");
    expect(cspLine).toContain("base-uri 'self'");
  });

  it('blocks path traversal, encoded traversal, null bytes, and malformed URIs in server.js', () => {
    const distDir = path.join(ROOT, 'dist');
    expect(resolveSafeDistFile('/../../package.json', distDir)).toBeNull();
    expect(resolveSafeDistFile('/%2e%2e/%2e%2e/package.json', distDir)).toBeNull();
    expect(resolveSafeDistFile('/..\\..\\package.json', distDir)).toBeNull();
    expect(resolveSafeDistFile('/%00index.html', distDir)).toBeNull();
    expect(resolveSafeDistFile('/%E0%A4%A', distDir)).toBeNull();
  });

  it('rejects XSS and path-traversal payloads in client-side product route parsing', () => {
    expect(getProductIdFromPath('/produit/<script>alert(1)</script>')).toBeNull();
    expect(getProductIdFromPath('/produit/../../etc/passwd')).toBeNull();
    expect(getProductIdFromPath('/produit/oranger" onmouseover="alert(1)')).toBeNull();
    expect(getProductIdFromPath('/produit/%E0%A4%A')).toBeNull();
  });
});
