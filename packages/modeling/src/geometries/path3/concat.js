const vec3 = require('../../maths/vec3')

const fromVertices = require('./fromVertices')
const toVertices = require('./toVertices')

/**
 * Concatenate the given paths.
 * If both contain the same vertex at the junction, merge it into one.
 * A concatenation of zero paths is an empty, open path.
 * A concatenation of one closed path to a series of open paths produces a closed path.
 * A concatenation of a path to a closed path is an error.
 * @param {...path3} paths - the paths to concatenate
 * @returns {path3} a new path
 * @alias module:modeling/geometries/path3.concat
 *
 * @example
 * let newpath = concat(fromVertices({}, [[1, 2, 3]]), fromVertices({}, [[3, 4, 5]]))
 */
const concat = (...paths) => {
  // Only the last path can be closed, producing a closed path.
  let isClosed = false
  let newvertices = []
  paths.forEach((path, i) => {
    const tmp = toVertices(path).slice()
    if (newvertices.length > 0 && tmp.length > 0 && vec3.equals(tmp[0], newvertices[newvertices.length - 1])) tmp.shift()
    if (tmp.length > 0 && isClosed) {
      throw new Error(`Cannot concatenate to a closed path; check the ${i}th path`)
    }
    isClosed = path.isClosed
    newvertices = newvertices.concat(tmp)
  })
  return fromVertices({ closed: isClosed }, newvertices)
}

module.exports = concat
