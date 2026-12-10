import ts from 'typescript';
import { readFileSync, writeFileSync } from 'node:fs';
const root = new URL('../', import.meta.url);
const result = ts.transpileModule(readFileSync(new URL('src/App.jsx',root),'utf8'),{compilerOptions:{jsx:ts.JsxEmit.React,target:ts.ScriptTarget.ES2020,module:ts.ModuleKind.None},reportDiagnostics:true,fileName:'App.jsx'});
if(result.diagnostics.length){console.error(result.diagnostics);process.exit(1);}
writeFileSync(new URL('assets/app.js',root),result.outputText);
