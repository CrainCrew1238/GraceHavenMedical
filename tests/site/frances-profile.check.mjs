import assert from 'node:assert/strict';
import fs from 'node:fs';

const expected = {
  en: {
    name: 'Frances Anell Nicole',
    text: 'Frances Anell Nicole brings a background in operations, customer experience, and digital marketing. She is passionate about helping Grace Haven Medical create a welcoming, attentive experience for patients exploring our medspa services, with a focus on clear communication, organized support, and thoughtful follow-through.',
    imageURI: '/frances.jpeg'
  },
  es: {
    name: 'Frances Anell Nicole',
    text: 'Frances Anell Nicole aporta experiencia en operaciones, experiencia del cliente y marketing digital. Le apasiona ayudar a Grace Haven Medical a crear una experiencia acogedora y atenta para los pacientes que exploran nuestros servicios de medspa, con un enfoque en una comunicación clara, apoyo organizado y seguimiento atento.',
    imageURI: '/frances.jpeg'
  }
};

for (const [locale, profile] of Object.entries(expected)) {
  const dictionary = JSON.parse(fs.readFileSync(`src/messages/${locale}.json`, 'utf8'));
  const cards = dictionary.aboutUs.leadershipTeam.items.filter(({ name }) => name === profile.name);
  assert.equal(cards.length, 1, `${locale}: Frances appears once with her full name`);
  assert.deepEqual(cards[0], profile, `${locale}: Frances has the approved non-clinical profile only`);
}
assert.ok(fs.existsSync('public/frances.jpeg'), 'supplied Frances image is present');
console.log('Frances profile checks passed');
