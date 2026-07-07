import { existsSync, readFileSync, statSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

const requiredFiles = [
  'dist/index.js',
  'dist/index.d.ts',
  'dist/style.css',
]

const errors = []

for (const file of requiredFiles) {
  const filePath = join(root, file)

  if (!existsSync(filePath)) {
    errors.push(`Missing required file: ${file}`)
    continue
  }

  const { size } = statSync(filePath)

  if (size === 0) {
    errors.push(`Empty build artifact: ${file}`)
  }
}

if (errors.length === 0) {
  const indexJs = readFileSync(join(root, 'dist/index.js'), 'utf8')
  const indexDts = readFileSync(join(root, 'dist/index.d.ts'), 'utf8')
  const styleCss = readFileSync(join(root, 'dist/style.css'), 'utf8')

  if (!indexJs.includes('HorizontalDatePicker')) {
    errors.push('dist/index.js does not export HorizontalDatePicker')
  }

  if (!indexDts.includes('HorizontalDatePicker')) {
    errors.push('dist/index.d.ts does not declare HorizontalDatePicker')
  }

  if (!styleCss.trim()) {
    errors.push('dist/style.css is empty')
  }
}

if (errors.length > 0) {
  console.error('Build verification failed:\n')
  errors.forEach((error) => console.error(`  - ${error}`))
  process.exit(1)
}

console.log('Build verification passed.')
requiredFiles.forEach((file) => {
  const { size } = statSync(join(root, file))
  console.log(`  ✓ ${file} (${size} bytes)`)
})
