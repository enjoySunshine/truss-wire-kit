const mat4 = require('../../maths/mat4')

/**
 * Transform the given geometry using the given matrix.
 * This is a lazy transform of the vertices, as this function only adjusts the transforms.
 * The transforms are applied when accessing the vertices via toVertices().
 * @param {mat4} matrix - the matrix to transform with
 * @param {path3} geometry - the geometry to transform
 * @returns {path3} a new path
 * @alias module:modeling/geometries/path3.transform
 *
 * @example
 * let newpath = transform(rotateX(TAU / 8), path)
 */
const transform = (matrix, geometry) => {
  const transforms = mat4.multiply(mat4.create(), matrix, geometry.transforms)
  return Object.assign({}, geometry, { transforms })
}

module.exports = transform
