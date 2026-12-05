const clone = require('./clone')

/**
 * Reverses the path so that the vertices are in the opposite order.
 * @param {path3} geometry - the path to reverse
 * @returns {path3} a new path
 * @alias module:modeling/geometries/path3.reverse
 *
 * @example
 * let newpath = reverse(mypath)
 */
const reverse = (geometry) => {
  // NOTE: this only updates the order of the vertices
  const cloned = clone(geometry)
  cloned.vertices = geometry.vertices.slice().reverse()
  return cloned
}

module.exports = reverse
