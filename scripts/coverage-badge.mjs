import { readFile, writeFile } from 'node:fs/promises'

const summary = JSON.parse(
  await readFile('coverage/coverage-summary.json', 'utf8'),
)
const percent = summary.total.lines.pct
if (!Number.isFinite(percent) || percent < 0 || percent > 100) {
  throw new Error('Invalid line coverage percentage')
}

const badge = `<svg xmlns="http://www.w3.org/2000/svg" width="119" height="20" role="img" aria-label="Line coverage: ${percent}%">
  <title>Line coverage: ${percent}%</title>
  <rect width="119" height="20" rx="3" fill="#555"/>
  <path d="M67 0h49q3 0 3 3v14q0 3-3 3H67z" fill="#246957"/>
  <g fill="white" font-family="Verdana, sans-serif" font-size="11" text-anchor="middle">
    <text x="33.5" y="14">coverage</text>
    <text x="93" y="14">${percent}%</text>
  </g>
</svg>\n`
await writeFile('dist/coverage.svg', badge)
