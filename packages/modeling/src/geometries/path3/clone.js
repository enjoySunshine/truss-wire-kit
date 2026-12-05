/**
 * Performs a shallow clone of the given geometry.
 * @param {path3} geometry - the geometry to clone
 * @returns {path3} a new path
 * @alias module:modeling/geometries/path3.clone
 */
const clone = (geometry) => Object.assign({}, geometry)

module.exports = clone
