export class GapBuffer {
  constructor(initialSize = 10) {
    this.buffer = new Array(initialSize).fill(null)
    this.gapStart = 0
    this.gapEnd = initialSize
  }

  get length() {
    return this.buffer.length - (this.gapEnd - this.gapStart)
  }

  _ensureGap(size) {
    if (this.gapEnd - this.gapStart >= size) return

    const newGapSize = Math.max(size, this.buffer.length)
    const newBuffer = new Array(this.buffer.length + newGapSize).fill(null)

    // Copy before gap
    for (let i = 0; i < this.gapStart; i++) {
      newBuffer[i] = this.buffer[i]
    }

    // Copy after gap
    const afterGapCount = this.buffer.length - this.gapEnd
    for (let i = 0; i < afterGapCount; i++) {
      newBuffer[newBuffer.length - afterGapCount + i] = this.buffer[this.gapEnd + i]
    }

    this.gapEnd = newBuffer.length - afterGapCount
    this.buffer = newBuffer
  }

  moveCursor(position) {
    if (position < 0 || position > this.length) {
      throw new Error('Invalid cursor position')
    }

    if (position < this.gapStart) {
      // Move gap left
      const shift = this.gapStart - position
      for (let i = 0; i < shift; i++) {
        this.buffer[this.gapEnd - 1 - i] = this.buffer[this.gapStart - 1 - i]
        this.buffer[this.gapStart - 1 - i] = null
      }
      this.gapStart -= shift
      this.gapEnd -= shift
    } else if (position > this.gapStart) {
      // Move gap right
      const shift = position - this.gapStart
      for (let i = 0; i < shift; i++) {
        this.buffer[this.gapStart + i] = this.buffer[this.gapEnd + i]
        this.buffer[this.gapEnd + i] = null
      }
      this.gapStart += shift
      this.gapEnd += shift
    }
  }

  insert(char) {
    this._ensureGap(1)
    this.buffer[this.gapStart++] = char
  }

  delete() {
    if (this.gapEnd < this.buffer.length) {
      this.buffer[this.gapEnd++] = null
    }
  }

  backspace() {
    if (this.gapStart > 0) {
      this.buffer[--this.gapStart] = null
    }
  }

  toString() {
    return this.buffer.filter(c => c !== null).join('')
  }
}
