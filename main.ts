import fs from 'fs'
const f = fs.readdirSync('/input')[0]
fs.writeFileSync('/output/' + f.replace(/in$/, 'out'), fs.readFileSync('/input/' + f, 'utf8').replace(/([^\n])([^\n])/gu, '$2$1'))
