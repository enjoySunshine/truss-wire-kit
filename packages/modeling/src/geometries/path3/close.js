const { EPS } = require('../../maths/constants')

const vec3 = require('../../maths/vec3')

const clone = require('./clone')

/**
 * Close the given geometry.
 * @param {path3} geometry - the path to close
 * @returns {path3} a new path
 * @alias module:modeling/geometries/path3.close
 */
const close = (geometry) => {
  if (geometry.isClosed) return geometry

  const cloned = clone(geometry)
  cloned.isClosed = true
  cloned.vertices = geometry.vertices.slice()

  if (cloned.vertices.length > 1) {
    // make sure the paths are formed properly
    const vertices = cloned.vertices
    const p0 = vertices[0]
    let pn = vertices[vertices.length - 1]
    while (vec3.distance(p0, pn) < (EPS * EPS)) {
      vertices.pop()
      if (vertices.length === 1) break
      pn = vertices[vertices.length - 1]
    }
  }
  return cloned
}

module.exports = close
