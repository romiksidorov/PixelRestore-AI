const fs = require('fs');
const vm = require('vm');
const path = require('path');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/i);

if (!script) throw new Error('index.html: script block not found');

const requiredIds = [
  'upload', 'process', 'save', 'batch', 'eraserCanvas',
  'before', 'after', 'undo', 'redo', 'themeSelect'
];
for (const id of requiredIds) {
  if (!html.includes('id="' + id + '"')) {
    throw new Error('index.html: missing #' + id);
  }
}

const requiredContracts = [
  ['multiple image upload', 'multiple'],
  ['PNG export', "image/png"],
  ['ZIP generation', 'makeZip'],
  ['undo history', 'recordEdit'],
  ['eraser diffusion bound', 'maxDiffusionPasses'],
  ['ZIP memory bound', 'maxZipBytes=256*1024*1024'],
  ['pixel safety bound', 'maxPixels=12500000']
];
for (const [name, contract] of requiredContracts) {
  if (!html.includes(contract)) throw new Error('index.html: missing ' + name);
}

if (/<script\s+src=/i.test(html)) {
  throw new Error('index.html: unexpected external script dependency');
}
if (!html.includes('без загрузки на сервер')) {
  throw new Error('index.html: offline processing notice missing');
}

new vm.Script(script[1], { filename: 'index.html<script>' });
console.log('PixelRestore-AI checks passed');
