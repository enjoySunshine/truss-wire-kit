const mat4 = require('../../maths/mat4')

/**
 * Represents a 3D geometry consisting of a list of ordered vertices.
 * @typedef {Object} path3
 * @property {Array} vertices - list of ordered vertices (3D)
 * @property {Boolean} isClosed - true if the path is closed where start and end vertices are the same
 * @property {mat4} transforms - transforms to apply to the vertices, see transform()
 */

/**
 * Create an empty, open path.
 * @param {Array} [vertices] - a list of vertices (3D) of which to create the path
 * @returns {path3} a new path
 * @alias module:modeling/geometries/path3.create
 *
 * @example
 * let pathA = path3.create()
 * let pathB = path3.create([[0,0,0], [4,0,0], [4,3,0]])
 */
const create = (vertices) => {
  if (vertices === undefined) {
    vertices = []
  }
  return {
    vertices: vertices,
    isClosed: false,
    transforms: mat4.create()
  }
}

module.exports = create
