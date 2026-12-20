const fs = require('fs');
const vm = require('vm');
const path = require('path');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const script = html.match(/<script>([\\s\\S]*?)<\\/script>/i);

if (!script) throw new Error('index.html: script block not found');
for (const id of ['upload', 'process', 'save', 'batch', 'eraserCanvas']) {
  if (!html.includes('id="' + id + '"')) throw new Error('index.html: missing #' + id);
}

new vm.Script(script[1], { filename: 'index.html<script>' });
console.log('PixelRestore-AI checks passed');
