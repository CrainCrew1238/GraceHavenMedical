import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const source = readFileSync('src/app/layout.tsx', 'utf8');
const widgetUrl = 'https://connect.vagaro.com/widget.js?bid=5Wyz~4HXr-jwd63oZu574g==&id=6b342adf2a1fb8008df950cf';

assert.equal(source.split(widgetUrl).length - 1, 1, 'Vagaro Connect loads once in the shared layout');
assert.match(source, /id="vagaro-connect-widget"/, 'Vagaro Connect has a stable script id');
assert.match(source, /data-vcw/, 'Vagaro Connect receives its required data attribute');
assert.match(source, /strategy="afterInteractive"/, 'Vagaro Connect loads after the page is interactive');
console.log('Vagaro Connect widget guard passed.');
