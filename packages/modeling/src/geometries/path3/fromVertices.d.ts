import Path3 from './type'
import Vec3 from '../../maths/vec3/type'

export default fromVertices

export interface FromVerticesOptions {
  closed?: boolean
}

declare function fromVertices(options: FromVerticesOptions, vertices: Array<Vec3>): Path3
