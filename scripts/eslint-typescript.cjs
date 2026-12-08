// typescript-eslint imports `typescript` and refuses TypeScript 7, which has
// no compiler API yet. This project keeps TypeScript 7 for Astro and gives
// typescript-eslint the TypeScript 6 API from @typescript/typescript6.
const Module = require('module');
const path = require('path');

const resolveFilename = Module._resolveFilename;
Module._resolveFilename = function (request, parent, ...rest) {
  if (
    request === 'typescript' &&
    parent &&
    typeof parent.filename === 'string' &&
    (parent.filename.includes(`${path.sep}@typescript-eslint${path.sep}`) ||
      parent.filename.includes(`${path.sep}typescript-eslint${path.sep}`) ||
      parent.filename.includes(`${path.sep}ts-api-utils${path.sep}`))
  ) {
    try {
      return resolveFilename.call(this, '@typescript/typescript6', parent, ...rest);
    } catch {
      // No TypeScript 6 API package here. Use the normal lookup.
    }
  }
  return resolveFilename.call(this, request, parent, ...rest);
};
