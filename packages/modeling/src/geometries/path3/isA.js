/**
 * Determine if the given object is a path3 geometry.
 * @param {Object} object - the object to interrogate
 * @returns {Boolean} true if the object matches a path3
 * @alias module:modeling/geometries/path3.isA
 */
const isA = (object) => {
  if (object && typeof object === 'object') {
    // see create for the required attributes and types
    if ('vertices' in object && 'transforms' in object && 'isClosed' in object) {
      if (Array.isArray(object.vertices) && 'length' in object.transforms) {
        return true
      }
    }
  }
  return false
}

module.exports = isA
