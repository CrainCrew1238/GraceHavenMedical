import assert from 'node:assert/strict';
import fs from 'node:fs';

const expected = {
  en: {
    'Suzy Dahdal': 'Suzy Dahdal, APRN, specializes in PRP joint injections, male and female hormone wellness, and sexual wellness services within Grace Haven Medical’s approved care offerings.',
    'Arlyn Sieg': 'Arlyn Sieg specializes in helping patients explore Grace Haven Medical’s peptide, GLP-1, TRT, EMS, and ionic foot detox services. He is committed to clear education and a thoughtful, service-centered experience.',
    'Dru Miranda': 'Dru Miranda is a massage therapist offering relaxation, stretching, cupping, decompression, sports, and deep-tissue massage, along with related body-renewal services. Massage services are provided under Grace Haven Medical Massage Establishment License MM48198.'
  },
  es: {
    'Suzy Dahdal': 'Suzy Dahdal, APRN, se especializa en inyecciones articulares de PRP, bienestar hormonal para hombres y mujeres, y servicios de bienestar sexual dentro de las ofertas de atención aprobadas de Grace Haven Medical.',
    'Arlyn Sieg': 'Arlyn Sieg se especializa en ayudar a los pacientes a explorar los servicios de péptidos, GLP-1, TRT, EMS y desintoxicación iónica de pies de Grace Haven Medical. Está comprometido con una educación clara y una experiencia atenta y centrada en el servicio.',
    'Dru Miranda': 'Dru Miranda es terapeuta de masaje y ofrece masajes de relajación, estiramiento, ventosas, descompresión, deportivos y de tejido profundo, junto con servicios relacionados de renovación corporal. Los servicios de masaje se brindan bajo la licencia de establecimiento de masaje de Grace Haven Medical MM48198.'
  }
};

for (const [locale, bios] of Object.entries(expected)) {
  const dictionary = JSON.parse(fs.readFileSync(`src/messages/${locale}.json`, 'utf8'));
  assert.ok(dictionary.aboutUs.leadershipTeam.items.every((item) => item.text), `${locale}: every existing leadership card has a bio`);
  for (const [name, text] of Object.entries(bios)) {
    const cards = dictionary.aboutUs.leadershipTeam.items.filter((item) => item.name === name);
    assert.equal(cards.length, 1, `${locale}: ${name} appears once`);
    assert.equal(cards[0].text, text, `${locale}: ${name} has the approved patient-facing bio`);
  }
  const dru = dictionary.aboutUs.leadershipTeam.items.find((item) => item.name === 'Dru Miranda');
  assert.ok(dru.text.includes('MM48198'), `${locale}: Dru’s massage profile carries MM48198`);
  assert.ok(!dru.title.toLowerCase().includes('licensed'), `${locale}: Dru’s title does not assert an unverified license`);
}
console.log('Team bio checks passed');
