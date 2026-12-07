import { readdirSync, readFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import ts from 'typescript'

const failures = []
const projectFiles = readdirSync('src', { recursive: true }).filter((file) =>
  /\.tsx?$/.test(file),
)

for (const file of projectFiles) {
  const path = join('src', file)
  const syntax = ts.createSourceFile(
    path,
    readFileSync(path, 'utf8'),
    ts.ScriptTarget.Latest,
    true,
  )
  function check(module) {
    if (!module || !ts.isStringLiteralLike(module)) return
    const value = module.text
    if (/^axios(?:\/|$)/.test(value) && file !== 'services/api.ts') {
      failures.push(`${path}: Axios belongs in src/services/api.ts`)
    }
    if (value.startsWith('.'))
      failures.push(`${path}: Use @/ for internal imports`)
    if (value.startsWith('@/')) {
      const target = join('src', value.slice(2))
      if (
        !['', '.ts', '.tsx', '/index.ts', '/index.tsx'].some((suffix) =>
          existsSync(target + suffix),
        )
      ) {
        failures.push(`${path}: Invalid internal import ${value}`)
      }
    }
  }
  function visit(node) {
    if (ts.isImportDeclaration(node) || ts.isExportDeclaration(node))
      check(node.moduleSpecifier)
    if (
      ts.isImportEqualsDeclaration(node) &&
      ts.isExternalModuleReference(node.moduleReference)
    )
      check(node.moduleReference.expression)
    if (
      ts.isCallExpression(node) &&
      (node.expression.kind === ts.SyntaxKind.ImportKeyword ||
        node.expression.getText(syntax) === 'require')
    )
      check(node.arguments[0])
    ts.forEachChild(node, visit)
  }
  visit(syntax)
}

if (failures.length) {
  console.error(failures.join('\n'))
  process.exitCode = 1
} else {
  console.log('Architecture checks passed.')
}
