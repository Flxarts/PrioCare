// PrioCare – App verschlüsseln und passwortgeschützte index.html erzeugen
// Aufruf:  PRIOCARE_PASSWORD='geheim' node tools/encrypt.mjs [quelle.html] [ziel.html]
// Standard: src/priocare-app.html → index.html
import { readFileSync, writeFileSync } from 'node:fs';
import { webcrypto as crypto } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const src = process.argv[2] || join(here, '..', 'src', 'priocare-app.html');
const out = process.argv[3] || join(here, '..', 'index.html');
const pw = process.env.PRIOCARE_PASSWORD;
if (!pw || pw.length < 8) { console.error('Bitte PRIOCARE_PASSWORD setzen (mindestens 8 Zeichen).'); process.exit(1); }

const ITER = 600000;
const b64 = a => Buffer.from(a).toString('base64');
const salt = crypto.getRandomValues(new Uint8Array(16));
const iv = crypto.getRandomValues(new Uint8Array(12));
const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveKey']);
const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: ITER, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
const data = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(readFileSync(src, 'utf8')));

const payload = JSON.stringify({ v: 1, iter: ITER, salt: b64(salt), iv: b64(iv), data: b64(data) });
const tpl = readFileSync(join(here, 'gate-template.html'), 'utf8');
if (!tpl.includes('/*PAYLOAD*/')) throw new Error('Platzhalter fehlt in gate-template.html');
writeFileSync(out, tpl.replace('/*PAYLOAD*/', () => payload));
console.log(`Verschlüsselt: ${src} → ${out} (${(payload.length / 1024).toFixed(0)} KB)`);
