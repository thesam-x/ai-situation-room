#!/usr/bin/env node
/**
 * Validate data/stack-tools.js for the Find my AI stack catalog.
 * Exits 0 on success, non-zero on any failure. Prints one issue per line.
 *
 * Usage (from the site root, e.g. site-tw or a demo copy):
 *   node tools/check-stack-data.js
 *   node tools/check-stack-data.js path/to/stack-tools.js
 */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ISO = /^\d{4}-\d{2}-\d{2}$/;
const REQUIRED = [
  'id', 'name', 'vendor', 'url', 'src', 'cat', 'roles', 'tasks',
  'free', 'fromUSD', 'autonomy', 'fits', 'price', 'why', 'first', 'checked'
];
const CATS = new Set([
  'assistant', 'suite', 'meetings', 'writing', 'research',
  'automation', 'build', 'role', 'create'
]);

const file = path.resolve(
  process.argv[2] || path.join(__dirname, '..', 'data', 'stack-tools.js')
);
const issues = [];
const err = (m) => issues.push(m);

function load(p) {
  let src;
  try {
    src = fs.readFileSync(p, 'utf8');
  } catch (e) {
    err(`cannot read ${p}: ${e.message}`);
    return null;
  }
  const ctx = { window: {} };
  try {
    vm.createContext(ctx);
    vm.runInContext(src, ctx, { filename: p });
  } catch (e) {
    err(`file does not parse as JavaScript: ${e.message}`);
    return null;
  }
  return ctx.window;
}

function validIso(v) {
  if (typeof v !== 'string' || !ISO.test(v)) return false;
  const [y, m, d] = v.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

const win = load(file);
if (!win) {
  issues.forEach((i) => console.error(i));
  process.exit(1);
}

const meta = win.STACK_META;
const tools = win.STACK_TOOLS;

if (!meta || typeof meta !== 'object') {
  err('missing window.STACK_META (catalog_meta)');
} else {
  if (!validIso(meta.updated)) err(`STACK_META.updated must be YYYY-MM-DD, got ${JSON.stringify(meta.updated)}`);
  if (typeof meta.tools_count !== 'number' || !Number.isInteger(meta.tools_count) || meta.tools_count < 1) {
    err(`STACK_META.tools_count must be a positive integer, got ${JSON.stringify(meta.tools_count)}`);
  }
  if (meta.last_change != null && meta.last_change !== '' && !validIso(meta.last_change)) {
    err(`STACK_META.last_change must be YYYY-MM-DD or null, got ${JSON.stringify(meta.last_change)}`);
  }
}

if (!Array.isArray(tools) || tools.length === 0) {
  err('window.STACK_TOOLS must be a non-empty array');
} else {
  if (meta && typeof meta.tools_count === 'number' && meta.tools_count !== tools.length) {
    err(`STACK_META.tools_count is ${meta.tools_count} but STACK_TOOLS has ${tools.length} entries`);
  }
  const ids = new Set();
  let latestChange = '';
  tools.forEach((x, i) => {
    const where = x && x.id ? `tool '${x.id}'` : `tool[${i}]`;
    if (!x || typeof x !== 'object') {
      err(`${where} is not an object`);
      return;
    }
    REQUIRED.forEach((k) => {
      if (!(k in x)) err(`${where} is missing required field '${k}'`);
    });
    if (typeof x.id !== 'string' || !/^[a-z][a-z0-9_]*$/.test(x.id)) err(`${where} has invalid id`);
    else if (ids.has(x.id)) err(`duplicate id '${x.id}'`);
    else ids.add(x.id);
    ['name', 'vendor', 'url', 'src', 'price', 'why', 'first'].forEach((k) => {
      if (k in x && (typeof x[k] !== 'string' || !x[k].trim())) err(`${where}.${k} must be a non-empty string`);
    });
    if (x.url && typeof x.url === 'string' && !/^https:\/\//.test(x.url)) err(`${where}.url must be an https URL`);
    if (x.src && typeof x.src === 'string' && !/^https:\/\//.test(x.src)) err(`${where}.src must be an https URL`);
    if (x.cat && !CATS.has(x.cat)) err(`${where}.cat '${x.cat}' is not a known category`);
    if ('roles' in x && (!Array.isArray(x.roles) || x.roles.length === 0)) err(`${where}.roles must be a non-empty array`);
    if ('tasks' in x && (!Array.isArray(x.tasks) || x.tasks.length === 0)) err(`${where}.tasks must be a non-empty array`);
    if ('fits' in x && (!Array.isArray(x.fits) || x.fits.length === 0)) err(`${where}.fits must be a non-empty array`);
    if ('free' in x && typeof x.free !== 'boolean') err(`${where}.free must be a boolean`);
    if ('fromUSD' in x && x.fromUSD != null && (typeof x.fromUSD !== 'number' || !Number.isFinite(x.fromUSD) || x.fromUSD < 0)) {
      err(`${where}.fromUSD must be a finite number >= 0, or null`);
    }
    if ('autonomy' in x && ![1, 2, 3].includes(x.autonomy)) err(`${where}.autonomy must be 1, 2 or 3`);
    if ('checked' in x && !validIso(x.checked)) err(`${where}.checked must be YYYY-MM-DD, got ${JSON.stringify(x.checked)}`);
    if ('price_history' in x) {
      if (!Array.isArray(x.price_history)) err(`${where}.price_history must be an array when present`);
      else {
        x.price_history.forEach((h, j) => {
          const hw = `${where}.price_history[${j}]`;
          if (!h || typeof h !== 'object') { err(`${hw} is not an object`); return; }
          if (!validIso(h.date)) err(`${hw}.date must be YYYY-MM-DD, got ${JSON.stringify(h.date)}`);
          if (typeof h.from !== 'string' || !h.from.trim()) err(`${hw}.from must be a non-empty string`);
          if (typeof h.to !== 'string' || !h.to.trim()) err(`${hw}.to must be a non-empty string`);
          if ('demo_only' in h && typeof h.demo_only !== 'boolean') err(`${hw}.demo_only must be a boolean when present`);
          if (validIso(h.date) && h.date > latestChange) latestChange = h.date;
        });
      }
    }
  });
  if (meta && validIso(meta.last_change) && latestChange && meta.last_change !== latestChange) {
    err(`STACK_META.last_change is ${meta.last_change} but the latest price_history date is ${latestChange}`);
  }
}

if (issues.length) {
  issues.forEach((i) => console.error(i));
  console.error(`${issues.length} issue(s) in ${file}`);
  process.exit(1);
}
console.log(`ok: ${file} (${tools.length} tools, updated ${meta.updated})`);
process.exit(0);
