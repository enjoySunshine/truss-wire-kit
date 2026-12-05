/**
 * Represents a 3D geometry consisting of a list of ordered vertices.
 * @see {@link path3} for data structure information.
 * @module modeling/geometries/path3
 *
 * @example
 * {
 *   "vertices": [[0,0,0], [4,0,0], [4,3,0]],
 *   "isClosed": true,
 *   "transforms": [1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]
 * }
 */
module.exports = {
  clone: require('./clone'),
  close: require('./close'),
  concat: require('./concat'),
  create: require('./create'),
  equals: require('./equals'),
  fromVertices: require('./fromVertices'),
  isA: require('./isA'),
  reverse: require('./reverse'),
  toVertices: require('./toVertices'),
  toString: require('./toString'),
  transform: require('./transform'),
  validate: require('./validate')
}
