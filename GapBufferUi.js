import { GapBuffer } from './GapBuffer.js'

const editor = document.getElementById('editor')
const buffer = new GapBuffer(20)
window.buffer = buffer // Expose for debugging
function render() {
  editor.innerHTML = ''
  const chars = buffer.buffer

  for (let i = 0; i < chars.length; i++) {
    const span = document.createElement('span')
    if (i === buffer.gapStart) {
      const cursor = document.createElement('span')
      cursor.className = 'cursor'
      cursor.textContent = '|'
      editor.appendChild(cursor)
    }

    if (i < buffer.gapStart || i >= buffer.gapEnd) {
      span.textContent = chars[i]
      editor.appendChild(span)
    }
  }

  if (buffer.gapStart === chars.length) {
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
