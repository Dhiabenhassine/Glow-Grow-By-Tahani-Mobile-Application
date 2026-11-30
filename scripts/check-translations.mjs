// Lists every t("...") / translate("...") key used in src/ that has no French or Arabic translation.
// Usage (from MobileApp/): node scripts/check-translations.mjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const tmpDir = fs.mkdtempSync(path.join(fs.realpathSync(process.env.TEMP || process.env.TMPDIR || '/tmp'), 'i18n-'));
const load = async (file) => {
  const copy = path.join(tmpDir, path.basename(file).replace(/\.js$/, '.mjs'));
  fs.writeFileSync(copy, fs.readFileSync(file, 'utf8'));
  return import(pathToFileURL(copy).href);
};
const { translations } = await load(path.join(root, 'src/i18n/web.js'));
const { appTranslations } = await load(path.join(root, 'src/i18n/app.js'));

const used = new Set();
const walk = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (/\.js$/.test(e.name) && !p.includes(`${path.sep}i18n${path.sep}`)) {
      const s = fs.readFileSync(p, 'utf8');
      // t('…') / t("…"), including multi-line calls
      for (const m of s.matchAll(/\b(?:t|translate)\(\s*(['"])((?:\\.|(?!\1).)*)\1\s*\)/gs)) {
        used.add(m[2].replace(/\\'/g, "'").replace(/\\"/g, '"'));
      }
    }
  }
};
walk(path.join(root, 'src'));

// Strings from data arrays rendered through t(item.x) — keep in sync with the screens.
['Certificate', 'Trainers', 'Years', 'Experience', 'Local', 'Clients', 'Cardio', 'Muscles', 'Full Body',
 'Our Mission', 'Our Vision', 'Male', 'Female', 'Other', 'Underweight', 'Healthy weight', 'Overweight', 'Obese',
 'Below 18.5', '30.0 and above', '15 chars', '1 uppercase', '1 symbol', '1 Month', '3 Months'].forEach((k) => used.add(k));

let missing = 0;
for (const lang of ['fr', 'ar']) {
  const dict = { ...(translations[lang] || {}), ...(appTranslations[lang] || {}) };
  const miss = [...used].filter((k) => !(k in dict) && !/^[\d .-]+$/.test(k));
  missing += miss.length;
  console.log(`${lang}: ${used.size} keys used, ${miss.length} missing`);
  miss.forEach((k) => console.log('  - ' + k));
}
fs.rmSync(tmpDir, { recursive: true, force: true });
process.exit(missing ? 1 : 0);
