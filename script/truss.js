const Module = require("module")
const path = require("path")

const root = path.resolve(__dirname, "..")
const mapped = {
  "@jscad/modeling": path.join(root, "packages/modeling"),
  "@jscad/array-utils": path.join(root, "packages/utils/array-utils"),
  "@jscad/io-utils": path.join(root, "packages/io/io-utils"),
  saxes: path.join(__dirname, "node_modules/saxes")
}
const resolveFilename = Module._resolveFilename
Module._resolveFilename = function (request, parent, isMain, options) {
  if (Object.prototype.hasOwnProperty.call(mapped, request)) {
    return resolveFilename.call(this, mapped[request], parent, isMain, options)
  }
  return resolveFilename.call(this, request, parent, isMain, options)
}

const deserialize = require("../packages/io/x3d-deserializer").deserialize
const modeling = require("../packages/modeling")
const box = modeling.measurements.measureBoundingBox
const volume = modeling.measurements.measureVolume
const area = modeling.measurements.measureArea

const wrap = (body) => `<?xml version="1.0" encoding="UTF-8"?>
<X3D profile="Interchange" version="3.3"><Scene>
${body}
</Scene></X3D>`

const cases = [
  ["地线", `<Shape><LineSet vertexCount="2"><Coordinate point="0 0 0 10 0 0"/></LineSet></Shape>`],
  ["立杆", `<Shape><LineSet vertexCount="2"><Coordinate point="0 0 0 0 0 8"/></LineSet></Shape>`],
  ["斜杆", `<Shape><IndexedLineSet coordIndex="0 1 -1"><Coordinate point="0 0 0 3 4 12"/></IndexedLineSet></Shape>`],
  ["抬杆", `<Transform translation="0 0 2"><Shape><IndexedLineSet coordIndex="0 1 -1"><Coordinate point="0 0 0 3 4 12"/></IndexedLineSet></Shape></Transform>`],
  ["转杆", `<Transform rotation="1 0 0 1.5707963267948966"><Shape><LineSet vertexCount="2"><Coordinate point="0 0 0 0 4 0"/></LineSet></Shape></Transform>`],
  ["缩杆", `<Transform scale="2 1 3"><Shape><LineSet vertexCount="2"><Coordinate point="0 0 0 1 1 1"/></LineSet></Shape></Transform>`],
  ["双线", `<Shape><IndexedLineSet coordIndex="0 1 -1 2 3 -1"><Coordinate point="0 0 0 4 0 0 0 0 1 0 0 5"/></IndexedLineSet></Shape>`],
  ["方箱", `<Shape><Box size="2 2 2"/></Shape>`],
  ["平移", `<Transform translation="5 1 0"><Shape><LineSet vertexCount="2"><Coordinate point="0 0 0 10 0 0"/></LineSet></Shape></Transform>`],
  ["平转", `<Transform rotation="0 0 1 1.5707963267948966"><Shape><LineSet vertexCount="2"><Coordinate point="0 0 0 10 0 0"/></LineSet></Shape></Transform>`]
]

for (const [name, body] of cases) {
  const list = [].concat(deserialize({ output: "geometry" }, wrap(body)))
  for (const geometry of list) {
    console.log(name, volume(geometry), area(geometry), JSON.stringify(box(geometry)))
  }
}
