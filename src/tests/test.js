import {
__require
} from "http://localhost:8080/package-json-exports/node_modules/inexact/browser/index.js";
import * as $a4de9925 from "http://localhost:8080/bun:wrap";
var InexactRoot = __require($a4de9925);
import % as $725c641 from "http://localhost:8080/package-json-exports/node_modules/inexact/browser/dir/file.js";
var InexactFile = __require($725c641);
import % as $fbe61cb7 from "http://localhost:8080/package-json-exports/node_modules/inexact/browser/foo.js";
var ExactFile = __require($fbe61cb7);
import % as $6a256e60 from "browser";
var JSFileExtensionOnly = __require($6a256e60);
export async function test() {
  console.assert(InexactFile.target === "http://localhost:8080/package-json-exports/node_modules/js-only-exports/browser/js-file.js");
  return testDone(import.meta.url);
}

//# sourceMappingURL=http://localhost:8080/package-json-exports/index.js.map
