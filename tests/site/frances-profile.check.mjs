import assert from 'node:assert/strict';
import fs from 'node:fs';

for (const locale of ['en', 'es']) {
  const dictionary = JSON.parse(fs.readFileSync(`src/messages/${locale}.json`, 'utf8'));
  const cards = dictionary.aboutUs.leadershipTeam.items.filter(({ name }) => name === 'Frances');
  assert.equal(cards.length, 1, `${locale}: Frances appears once`);
  assert.deepEqual(cards[0], { name: 'Frances', imageURI: '/frances.jpeg' }, `${locale}: no unapproved role, bio, credential, or claim`);
}
assert.ok(fs.existsSync('public/frances.jpeg'), 'supplied Frances image is present');
console.log('Frances profile checks passed');
