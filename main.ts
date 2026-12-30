import*as fs from'fs';
const f=fs.readdirSync('/input')[0];
const d=fs.readFileSync(`/input/${f}`);
const s=Buffer.from(d.map(b=>(b>=65&&b<=90||b>=97&&b<=122)?b^32:b));
fs.writeFileSync(`/output/${f.slice(0,-2)}out`,s);

