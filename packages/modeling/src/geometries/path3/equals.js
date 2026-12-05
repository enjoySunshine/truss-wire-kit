const vec3 = require('../../maths/vec3')

const toVertices = require('./toVertices')

/**
  * Determine if the given paths are equal.
  * For closed paths, this includes equality under vertex order rotation.
  * @param {path3} a - the first path to compare
  * @param {path3} b - the second path to compare
  * @returns {Boolean}
  * @alias module:modeling/geometries/path3.equals
  */
const equals = (a, b) => {
  if (a.isClosed !== b.isClosed) {
    return false
  }
  if (a.vertices.length !== b.vertices.length) {
    return false
  }

  const avertex = toVertices(a)
  const bvertex = toVertices(b)

  // closed paths might be equal under graph rotation
  // so try comparison by rotating across all vertices
  const length = avertex.length
  let offset = 0
  do {
    let unequal = false
    for (let i = 0; i < length; i++) {
      if (!vec3.equals(avertex[i], bvertex[(i + offset) % length])) {
        unequal = true
        break
      }
    }
    if (unequal === false) {
      return true
    }
    // unequal open paths should only be compared once, never rotated
    if (!a.isClosed) {
      return false
    }
  } while (++offset < length)
  return false
}

module.exports = equals
