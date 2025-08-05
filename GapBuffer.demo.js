import { GapBuffer } from './GapBuffer.js'
const buf = new GapBuffer()

buf.insert('h')
buf.insert('e')
buf.insert('l')
buf.insert('l')
buf.insert('o')
console.log(buf.toString())  // "hello"

buf.moveCursor(2)
buf.insert('X')
console.log(buf.toString())  // "heXllo"

buf.backspace()
console.log(buf.toString())  // "hello"

buf.delete()
console.log(buf.toString())  // "helo"
