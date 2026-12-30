import fs from 'fs';
let [f]=fs.readdirSync('/input');
fs.writeFileSync('/output/'+f.slice(0,-2)+'out',fs.readFileSync('/input/'+f).map(c=>(c|32)>96&&(c|32)<123?c^32:c));