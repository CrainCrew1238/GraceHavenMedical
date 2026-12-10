import { readFileSync } from 'node:fs';

const source = readFileSync('src/app/layout.tsx', 'utf8');
const canonical = '5132 Land O Lakes Blvd, Suite 101, Land O’ Lakes, FL 34639';
const retired = "5132 Land O Lakes Blvd Ste 101, Land O' Lakes, FL 34639";

if (([...source.matchAll(new RegExp(canonical, 'g'))].length) !== 2) {
  throw new Error('Expected the canonical address in both shared layout surfaces.');
}
if (source.includes(retired)) {
  throw new Error('Retired address formatting remains in the shared layout.');
}
console.log('Canonical NAP address guard passed.');
