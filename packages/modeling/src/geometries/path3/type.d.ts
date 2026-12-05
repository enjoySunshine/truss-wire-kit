import Vec3 from '../../maths/vec3/type'
import Mat4 from '../../maths/mat4/type'
import { Color } from '../types'

export default Path3

declare interface Path3 {
  vertices: Array<Vec3>
  isClosed: boolean
  transforms: Mat4
  color?: Color
}
