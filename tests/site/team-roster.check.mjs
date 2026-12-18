// About Us leadership roster guard (EN/ES dictionaries + optional rendered pages).
// Usage: node tests/site/team-roster.check.mjs            (dictionaries only)
//        BASE_URL=http://127.0.0.1:3000 node tests/site/team-roster.check.mjs   (also rendered /about-us, EN and ES via locale cookie)
import { readFileSync } from 'node:fs';

const EXPECTED = ['Tracy Crain', 'Micah Craig, MD', 'Suzy Dahdal', 'Theresa Zorn', 'Arlyn Sieg', 'Dru Miranda', 'Naomi Barragan', 'Diane Allen', 'Frances Anell Nicole'];
// Removed / never-public people and misspellings: must not appear anywhere in the dictionary or page.
const FORBIDDEN = /Roxanna|Namavar|Michelle|Neubauer|Criag|Teresa Zorn/i;
// Unverified roster claims: must not appear in any leadership card.
const ROSTER_CLAIMS = /Licensed Massage Therapist|Terapeuta de masaje licenciado|migraine|migraña|board-certified|certificad/i;
const MICAH_IMAGE = '/micah-craig.jpg';
const ARLYN_IMAGE = '/arlyn-sieg.jpg';
const THERESA_TEXT = {
  en: 'Theresa Zorn, APRN, is Grace Haven Medical’s Lead Autonomous APRN.',
  es: 'Theresa Zorn, APRN, es la APRN autónoma principal de Grace Haven Medical.',
};

let failures = 0;
const check = (ok, msg) => { console.log(`${ok ? 'PASS' : 'FAIL'} ${msg}`); if (!ok) failures++; };

for (const loc of ['en', 'es']) {
  const raw = readFileSync(new URL(`../../src/messages/${loc}.json`, import.meta.url), 'utf8');
  const items = JSON.parse(raw).aboutUs.leadershipTeam.items;
  const names = items.map((i) => i.name);
  check(JSON.stringify(names) === JSON.stringify(EXPECTED), `${loc} order: ${names.join(' | ')}`);
  const by = Object.fromEntries(items.map((i) => [i.name, i]));
  check(by['Micah Craig, MD']?.imageURI === MICAH_IMAGE, `${loc} Micah keeps ${MICAH_IMAGE}`);
  check(by['Arlyn Sieg']?.imageURI === ARLYN_IMAGE, `${loc} Arlyn uses ${ARLYN_IMAGE}`);
  check(by['Theresa Zorn']?.text === THERESA_TEXT[loc], `${loc} Theresa text trimmed to verified name/title`);
  check(!/licen/i.test(by['Dru Miranda']?.title ?? ''), `${loc} Dru title has no licensure claim: "${by['Dru Miranda']?.title}"`);
  check(!FORBIDDEN.test(raw), `${loc} dictionary has no removed names`);
  check(!ROSTER_CLAIMS.test(JSON.stringify(items)), `${loc} roster has no unverified licence/certification claims`);
}

const base = process.env.BASE_URL;
if (base) {
  for (const loc of ['en', 'es']) {
    const res = await fetch(`${base}/about-us`, { headers: { cookie: `locale=${loc}` }, redirect: 'manual' });
    const html = await res.text();
    check(res.ok, `${loc} /about-us HTTP ${res.status}`);
    const idx = EXPECTED.map((n) => html.indexOf(`>${n.toUpperCase()}<`));
    check(idx.every((v, k) => v >= 0 && (k === 0 || v > idx[k - 1])), `${loc} rendered order ${idx.join(',')}`);
    check(!FORBIDDEN.test(html), `${loc} rendered page has no removed names`);
  }
}

console.log(failures ? `\n${failures} check(s) failed` : '\nAll roster checks passed');
process.exit(failures ? 1 : 0);
