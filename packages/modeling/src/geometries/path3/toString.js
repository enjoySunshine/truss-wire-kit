const vec3 = require('../../maths/vec3')

const toVertices = require('./toVertices')

/**
 * Create a string representing the contents of the given path.
 * @param {path3} geometry - the path
 * @returns {String} a representative string
 * @alias module:modeling/geometries/path3.toString
 *
 * @example
 * console.out(toString(path))
 */
const toString = (geometry) => {
  const vertices = toVertices(geometry)
  let result = 'path (' + vertices.length + ' vertices, ' + geometry.isClosed + '):\n[\n'
  vertices.forEach((vertex) => {
    result += '  ' + vec3.toString(vertex) + ',\n'
  })
  result += ']\n'
  return result
}

module.exports = toString
