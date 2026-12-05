const test = require('ava')

const mat4 = require('../../maths/mat4')
const measurements = require('../../measurements')

const { path3 } = require('../')

const { create, fromVertices, toVertices, transform, equals, concat, reverse, validate } = path3

test('path3: create produces an empty, open path', (t) => {
  const path = create()
  t.false(path.isClosed)
  t.deepEqual(path.vertices, [])
  t.deepEqual(path.transforms, mat4.create())
})

test('path3: fromVertices produces a path with the given vertices', (t) => {
  const path = fromVertices({}, [[0, 0, 0], [0, 0, 8]])
  t.false(path.isClosed)
  t.deepEqual(path.vertices, [[0, 0, 0], [0, 0, 8]])
})

test('path3: fromVertices closes automatically when first and last vertices match', (t) => {
  const path = fromVertices({}, [[0, 0, 0], [1, 0, 0], [0, 0, 0]])
  t.true(path.isClosed)
  t.deepEqual(path.vertices, [[0, 0, 0], [1, 0, 0]])
})

test('path3: toVertices applies the transforms', (t) => {
  const path = fromVertices({}, [[0, 0, 0], [0, 0, 8]])
  const matrix = mat4.fromTranslation(mat4.create(), [0, 0, 2])
  const translated = transform(matrix, path)
  t.deepEqual(toVertices(translated), [[0, 0, 2], [0, 0, 10]])
  // the original path is not modified
  t.deepEqual(toVertices(path), [[0, 0, 0], [0, 0, 8]])
})

test('path3: measurements treat paths as having no volume or area', (t) => {
  const path = fromVertices({}, [[0, 0, 0], [3, 4, 12]])
  t.is(measurements.measureVolume(path), 0)
  t.is(measurements.measureArea(path), 0)
  t.deepEqual(measurements.measureBoundingBox(path), [[0, 0, 0], [3, 4, 12]])
})

test('path3: equals compares open paths by vertex order', (t) => {
  const a = fromVertices({}, [[0, 0, 0], [1, 2, 3]])
  const b = fromVertices({}, [[1, 2, 3], [0, 0, 0]])
  t.false(equals(a, b))
})

test('path3: concat merges paths with a shared junction', (t) => {
  const a = fromVertices({}, [[0, 0, 0], [1, 0, 0]])
  const b = fromVertices({}, [[1, 0, 0], [1, 1, 0]])
  t.deepEqual(toVertices(concat(a, b)), [[0, 0, 0], [1, 0, 0], [1, 1, 0]])
})

test('path3: reverse swaps the order of the vertices', (t) => {
  const path = fromVertices({}, [[0, 0, 0], [1, 2, 3]])
  t.deepEqual(toVertices(reverse(path)), [[1, 2, 3], [0, 0, 0]])
})

test('path3: validate throws on duplicate vertices', (t) => {
  const path = create([[0, 0, 0], [0, 0, 0]])
  t.throws(() => validate(path), { message: /path3 duplicate vertices/ })
})
