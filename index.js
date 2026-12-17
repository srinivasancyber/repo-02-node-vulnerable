// lodash is imported and used (reachable). minimist and mongoose are declared but never imported (Not Used).
const _ = require('lodash');
console.log(_.merge({}, { a: 1 }, { b: 2 }));
