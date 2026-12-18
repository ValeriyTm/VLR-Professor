const s = require('fs').readFileSync(process.argv[2], 'utf8');
const m = [...s.matchAll(/require\((["'])([^"']+)\1/g)].map((x) => x[2]);
console.log([...new Set(m)].join('\n'));
