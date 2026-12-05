const { EPS } = require('../../maths/constants')

const vec3 = require('../../maths/vec3')

const close = require('./close')
const create = require('./create')

/**
 * Create a new path from the given vertices.
 * The vertices must be provided as an array of vertices,
 * where each vertex is an array of three numbers.
 * @param {Object} options - options for construction
 * @param {Boolean} [options.closed=false] - if the path should be open or closed
 * @param {Array} vertices - array of vertices (3D) from which to create the path
 * @returns {path3} a new path
 * @alias module:modeling/geometries/path3.fromVertices
 *
 * @example
 * let newpath = fromVertices({closed: true}, [[10, 10, 10], [-10, 10, -10]])
 */
const fromVertices = (options, vertices) => {
  const defaults = { closed: false }
  let { closed } = Object.assign({}, defaults, options)

  let created = create()
  created.vertices = vertices.map((vertex) => vec3.clone(vertex))

  // check if first and last vertices are equal
  if (created.vertices.length > 1) {
    const p0 = created.vertices[0]
    const pn = created.vertices[created.vertices.length - 1]
    if (vec3.distance(p0, pn) < (EPS * EPS)) {
      // and close automatically
      closed = true
    }
  }
  if (closed === true) created = close(created)

  return created
}

module.exports = fromVertices
