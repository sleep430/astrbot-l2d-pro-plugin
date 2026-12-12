import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { importModel } from '../electron/services/models/importModel'

vi.mock('../electron/utils/logger', () => ({
  createScopedLogger: () => ({
    debug: vi.fn(),
    info: vi.fn(),
    timer: () => ({ done: vi.fn(), fail: vi.fn() })
  })
}))

let root: string
let source: string
let library: string
beforeEach(() => {
  root = fs.mkdtempSync(path.join(os.tmpdir(), 'l2d-import-'))
  library = path.join(root, 'library')
  source = path.join(root, 'Sample')
  fs.mkdirSync(source)
  fs.writeFileSync(
    path.join(source, 'Sample.model3.json'),
    JSON.stringify({
      Version: 3,
      FileReferences: { Moc: 'sample.moc3', Textures: ['texture.png'] }
    })
  )
  fs.writeFileSync(path.join(source, 'sample.moc3'), 'moc')
  fs.writeFileSync(path.join(source, 'texture.png'), 'png')
})
afterEach(() => {
  vi.restoreAllMocks()
  fs.rmSync(root, { recursive: true, force: true })
})

test('folder import supports local Electron and dev URLs and reuses an installed model', async () => {
  const target = path.join(library, 'Demo')
  expect(await importModel(source, 'Demo', library, true)).toMatchObject({
    success: true,
    sourceType: 'folder',
    chosenFile: 'Sample.model3.json',
    modelPath: pathToFileURL(path.join(target, 'Sample.model3.json')).href
  })
  expect(fs.readFileSync(path.join(target, 'texture.png'), 'utf8')).toBe('png')
  expect(await importModel(target, 'Demo', library, false)).toMatchObject({
    success: true,
    modelPath: '/models/Demo/Sample.model3.json'
  })
})

test('missing required resources stop the copy before it starts', async () => {
  fs.unlinkSync(path.join(source, 'sample.moc3'))
  expect(await importModel(source, 'Demo', library, true)).toMatchObject({
    success: false,
    error: expect.stringContaining('sample.moc3')
  })
  expect(fs.existsSync(library)).toBe(false)
})

test('an import cannot recursively copy its own destination', async () => {
  vi.spyOn(console, 'error').mockImplementation(() => {})
  expect(await importModel(source, 'Demo', source, true)).toMatchObject({ success: false })
  expect(fs.existsSync(path.join(source, 'Demo'))).toBe(false)
})

test('STD2_0 archive converts resource paths and restores bytes', async () => {
  // Synthetic manifest with one costume and short text placeholders for moc and texture.
  const archive = path.join(root, 'Demo.lpk')
  fs.copyFileSync(path.resolve('tests/fixtures/synthetic.lpk.bin'), archive)
  expect(await importModel(archive, 'Demo', library, false)).toMatchObject({
    success: true,
    sourceType: 'lpk',
    modelPath: '/models/Demo/Demo.model3.json'
  })
  const output = path.join(library, 'Demo')
  expect(fs.readFileSync(path.join(output, 'Moc.moc3'), 'utf8')).toBe('synthetic-moc')
  expect(fs.readFileSync(path.join(output, 'Textures', 'texture_00.png'), 'utf8')).toBe(
    'synthetic-texture'
  )
})

test('invalid LPK does not create a partial library entry', async () => {
  vi.spyOn(console, 'error').mockImplementation(() => {})
  const archive = path.join(root, 'invalid.lpk')
  fs.writeFileSync(archive, 'broken')
  expect(await importModel(archive, 'Demo', library, true)).toMatchObject({ success: false })
  expect(fs.existsSync(library)).toBe(false)
})
