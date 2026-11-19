#!/usr/bin/env node
/* Prints one line per strategy: id and a hash of every educational field. Used by the regression
   suite to prove that a change to the code has not altered any strategy's text.
       node tools/strategy-hash.js [path-to-content.js]      (reads stdin when the path is "-") */
const fs = require("fs"), path = require("path"), vm = require("vm");
const E = require(path.join(__dirname, "..", "edits.js"));
const arg = process.argv[2] || path.join(__dirname, "..", "content.js");
const src = arg === "-" ? fs.readFileSync(0, "utf8") : fs.readFileSync(arg, "utf8");
const sb = { window: {} }; vm.runInNewContext(src, sb);
for (const s of sb.window.PB.strategies) console.log(s.id + " " + E.hashOf(s));
