const { EPS } = require('../../maths/constants')

const vec3 = require('../../maths/vec3')

const isA = require('./isA')

/**
 * Determine if the given object is a valid path3.
 * Checks for valid data vertices, and duplicate vertices.
 *
 * **If the geometry is not valid, an exception will be thrown with details of the geometry error.**
 *
 * @param {Object} object - the object to interrogate
 * @throws {Error} error if the geometry is not valid
 * @alias module:modeling/geometries/path3.validate
 */
const validate = (object) => {
  if (!isA(object)) {
    throw new Error('invalid path3 structure')
  }

  // check for duplicate vertices
  if (object.vertices.length > 1) {
    for (let i = 0; i < object.vertices.length; i++) {
      if (vec3.distance(object.vertices[i], object.vertices[(i + 1) % object.vertices.length]) < (EPS * EPS)) {
        throw new Error(`path3 duplicate vertices ${object.vertices[i]}`)
      }
    }
  }

  // check for infinity, nan
  object.vertices.forEach((vertex) => {
    if (!vertex.every(Number.isFinite)) {
      throw new Error(`path3 invalid vertex ${vertex}`)
    }
  })

  // check transforms
  if (!object.transforms.every(Number.isFinite)) {
    throw new Error(`path3 invalid transforms ${object.transforms}`)
  }
}

module.exports = validate
