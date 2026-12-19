// Gives every css/js link in index.html a new ?v= stamp so phones fetch the new files together,
// instead of mixing cached old files with new ones. Run before merging a change: npm run bump
const fs = require('fs'), path = require('path');
const f = path.join(__dirname, '..', 'index.html');
const v = new Date().toISOString().replace(/[-:T]/g, '').slice(0, 12);
const html = fs.readFileSync(f, 'utf8').replace(/\?v=[\w.]+"/g, '?v=' + v + '"');
fs.writeFileSync(f, html);
console.log('index.html files now load with ?v=' + v);
