const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
global.window = {};
require('../audio/list.js');
const GermanVoice = require('../german-voice.js');
const spoken = new Set(Object.keys(window.GERMAN_AUDIO));

test('every listed recording exists and has sound in it', () => {
    for (const file of Object.values(window.GERMAN_AUDIO)) {
        assert.ok(fs.statSync(path.join(root, 'audio', file)).size > 2000, file);
    }
});

test('only German voices are used', () => {
    const english = { lang: 'en-US' };
    const austrian = { lang: 'de-AT' };
    const german = { lang: 'de-DE' };
    assert.equal(GermanVoice.findGerman([english]), null);
    assert.equal(GermanVoice.findGerman([english, austrian]), austrian);
    assert.equal(GermanVoice.findGerman([austrian, german]), german);
});

test('every dialogue line and ready-made word has a recording', () => {
    const page = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
    const texts = [...page.matchAll(/\bde: "([^"]+)"/g)].map(match => match[1]);
    assert.ok(texts.length > 20);
    assert.deepEqual(texts.filter(text => !spoken.has(text)), []);
});
