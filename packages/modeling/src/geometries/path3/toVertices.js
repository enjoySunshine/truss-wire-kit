const applyTransforms = require('./applyTransforms')

/**
 * Produces an array of vertices from the given geometry.
 * The returned array should not be modified as the data is shared with the geometry.
 * @param {path3} geometry - the geometry
 * @returns {Array} an array of vertices
 * @alias module:modeling/geometries/path3.toVertices
 *
 * @example
 * let sharedvertices = toVertices(geometry)
 */
const toVertices = (geometry) => applyTransforms(geometry).vertices

module.exports = toVertices
