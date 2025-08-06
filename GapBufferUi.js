import { GapBuffer } from './GapBuffer.js'

const editor = document.getElementById('editor')
const buffer = new GapBuffer(20)
window.buffer = buffer // Expose for debugging

function render() {
  editor.innerHTML = ''
  const chars = buffer.buffer

  let logicalIndex = 0
  for (let i = 0; i < chars.length; i++) {
    if (i === buffer.gapStart) {
      const cursor = document.createElement('span')
      cursor.className = 'cursor'
      cursor.textContent = '|'
      editor.appendChild(cursor)
    }

    if (i < buffer.gapStart || i >= buffer.gapEnd) {
      const span = document.createElement('span')
      span.textContent = chars[i]
      span.addEventListener('click', () => {
        buffer.moveCursor(logicalIndex)
        render()
      })
      editor.appendChild(span)
      logicalIndex++
    }
  }

  // If cursor is at the very end
  if (buffer.gapStart === buffer.buffer.length) {
    const cursor = document.createElement('span')
    cursor.className = 'cursor'
    cursor.textContent = '|'
    editor.appendChild(cursor)
  }
}


editor.addEventListener('keydown', e => {
  if (e.key.length === 1 && !e.ctrlKey && !e.metaKey) {
    buffer.insert(e.key)
    render()
  } else if (e.key === 'Backspace') {
    buffer.backspace()
    render()
  } else if (e.key === 'Delete') {
    buffer.delete()
    render()
  } else if (e.key === 'ArrowLeft') {
    buffer.moveCursor(buffer.gapStart - 1)
    render()
  } else if (e.key === 'ArrowRight') {
    buffer.moveCursor(buffer.gapStart + 1)
    render()
  }
  e.preventDefault()
})

editor.focus()
render()
