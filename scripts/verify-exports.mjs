import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))

const errors = []

const expectedTypeExports = [
  'HorizontalDatePickerProps',
  'HorizontalDatePickerColors',
  'HorizontalDatePickerDesign',
]

try {
  const indexPath = pathToFileURL(join(root, 'dist/index.js')).href
  const module = await import(indexPath)

  if (typeof module.HorizontalDatePicker !== 'function') {
    errors.push('HorizontalDatePicker is not exported as a function from dist/index.js')
  }
} catch (error) {
  errors.push(`Failed to import dist/index.js: ${error instanceof Error ? error.message : String(error)}`)
}

const indexDts = readFileSync(join(root, 'dist/index.d.ts'), 'utf8')

for (const exportName of expectedTypeExports) {
  if (!indexDts.includes(exportName)) {
    errors.push(`dist/index.d.ts is missing type export: ${exportName}`)
  }
}

const mainExport = pkg.exports?.['.']

if (mainExport?.import !== './dist/index.js') {
  errors.push('package.json exports["."].import must point to ./dist/index.js')
}

if (mainExport?.types !== './dist/index.d.ts') {
  errors.push('package.json exports["."].types must point to ./dist/index.d.ts')
}

if (pkg.exports?.['./style.css'] !== './dist/style.css') {
  errors.push('package.json exports["./style.css"] must point to ./dist/style.css')
}

if (errors.length > 0) {
  console.error('Export validation failed:\n')
  errors.forEach((error) => console.error(`  - ${error}`))
  process.exit(1)
}

console.log('Export validation passed.')
console.log('  ✓ HorizontalDatePicker runtime export')
expectedTypeExports.forEach((name) => console.log(`  ✓ ${name} type export`))
console.log('  ✓ package.json export map')
