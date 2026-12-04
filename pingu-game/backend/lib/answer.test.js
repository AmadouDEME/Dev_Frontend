'use strict';
const assert = require('assert');
const floors = require('../data/floors.json');
const { isCorrect } = require('./answer');

const byYear = Object.fromEntries(floors.map((f) => [f.year, f]));
const ok = (y, a) => assert.strictEqual(isCorrect(a, byYear[y]), true, `${y} devrait accepter « ${a} »`);
const ko = (y, a) => assert.strictEqual(isCorrect(a, byYear[y]), false, `${y} devrait refuser « ${a} »`);

ok(2006, 'le cloud'); ok(2006, 'Cloud computing'); ok(2006, 'Cloudd'); ko(2006, 'disquette');
ok(2007, 'tactile'); ok(2007, "l'écran multi-touch"); ok(2007, 'multi-touch'); ko(2007, 'stylet');
ok(2009, 'la cryptographie'); ok(2009, 'crypto'); ko(2009, 'papier');
ok(2012, "l'ADN"); ok(2012, 'adn'); ko(2012, 'béton');
ok(2017, "l'auto-attention"); ok(2017, 'attention'); ko(2017, 'zip');
ok(2019, 'un trou noir'); ok(2019, 'Trou Noir'); ko(2019, 'une étoile');
ok(2021, "l'infrarouge"); ok(2021, 'infrarouge'); ko(2021, 'hubble');
ok(2026, "la Nuit de l'Info"); ok(2026, "nuit de l'info"); ko(2026, 'immobilisme');
ok(2036, 'ordinateur quantique'); ok(2036, 'quantique'); ko(2036, 'spam');
ok(2046, "l'intelligence collective"); ok(2046, 'intelligence collective'); ko(2046, 'chance');
ko(2007, ''); ko(2007, '   ');

console.log('✔ Tous les tests de réponses (2006–2046) passent');
