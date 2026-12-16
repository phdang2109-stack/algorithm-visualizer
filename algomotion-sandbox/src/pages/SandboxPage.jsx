import { useEffect, useRef, useState } from 'react'
import linear from '../algorithms/linearSearch.js?raw'
import binary from '../algorithms/binarySearch.js?raw'
import selection from '../algorithms/selectionSort.js?raw'
import quick from '../algorithms/quickSort.js?raw'
import './Sandbox.css'

const templates = { quick, selection, linear, binary }
const names = { quick: 'Quick Sort', selection: 'Selection Sort', linear: 'Linear Search', binary: 'Binary Search' }
const initial = [42, 18, 35, 7, 26, 12]
const waiting = array => [{ array: [...array], indices: [], status: 'waiting', message: 'Chỉnh sửa mã rồi bấm Run Algorithm.' }]

function SandboxPage() {
  const [algorithm, setAlgorithm] = useState('quick')
  const [code, setCode] = useState(quick)
  const [input, setInput] = useState(initial.join(', '))
  const [target, setTarget] = useState('26')
  const [steps, setSteps] = useState(() => waiting(initial))
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [speed, setSpeed] = useState(500)
  const [error, setError] = useState('')
  const [output, setOutput] = useState('')
  const [running, setRunning] = useState(false)
  const worker = useRef(null)
  const timeout = useRef(null)
  const step = steps[index]
  const search = algorithm === 'linear' || algorithm === 'binary'

  function stopWorker() {
    clearTimeout(timeout.current)
    worker.current?.terminate()
    worker.current = null
  }

  useEffect(() => () => {
    clearTimeout(timeout.current)
    worker.current?.terminate()
  }, [])

  useEffect(() => {
    if (!playing) return undefined
    if (index >= steps.length - 1) {
      setPlaying(false)
      return undefined
    }
    const timer = setTimeout(() => setIndex(i => Math.min(i + 1, steps.length - 1)), speed)
    return () => clearTimeout(timer)
  }, [playing, index, steps, speed])

  function loadTemplate(value) {
    stopWorker()
    setRunning(false)
    setPlaying(false)
    setAlgorithm(value)
    setCode(templates[value])
    setSteps(waiting(initial))
    setIndex(0)
    setOutput('')
    setError('')
  }

  function run() {
    stopWorker()
    setPlaying(false)
    setRunning(false)
    setError('')
    const parts = input.trim().split(/[,\s]+/).filter(Boolean)
    const array = parts.map(Number)
    if (!array.length || array.length > 50 || array.some(n => !Number.isFinite(n) || Math.abs(n) > 1e9)) {
      setError('Nhập 1–50 số hợp lệ trong khoảng ±1 tỷ, cách nhau bằng dấu phẩy.')
      return
    }
    const value = target.trim() === '' ? null : Number(target)
    if (search && (value === null || !Number.isFinite(value) || Math.abs(value) > 1e9)) {
      setError('Nhập số cần tìm hợp lệ.')
      return
    }
    setRunning(true)
    setOutput('')
    setSteps(waiting(array))
    setIndex(0)
    const instance = new Worker(new URL('../workers/execute.js', import.meta.url), { type: 'module' })
    worker.current = instance
    timeout.current = setTimeout(() => {
      stopWorker()
      setRunning(false)
      setError('Mã chạy quá 3 giây. Hãy kiểm tra vòng lặp.')
    }, 3000)
    instance.onmessage = ({ data }) => {
      stopWorker()
      setRunning(false)
      if (data.error) { setError(data.error); return }
      setSteps(data.steps)
      setIndex(0)
      setOutput(data.output)
      setPlaying(data.steps.length > 1)
    }
    instance.onerror = () => {
      stopWorker()
      setRunning(false)
      setError('Không thể thực thi mã. Kiểm tra cú pháp JavaScript.')
    }
    instance.postMessage({ code, array, target: value })
  }
function randomize() {
  stopWorker()
  setRunning(false)
  setPlaying(false)

  const numbers = Array.from(
    { length: 8 },
    () => Math.floor(Math.random() * 90) + 10
  )

  setInput(numbers.join(', '))
  setSteps(waiting(numbers))
  setIndex(0)
  setOutput('')
  setError('')
}
  function reset() {
    stopWorker()
    setRunning(false)
    setPlaying(false)
    setIndex(0)
    setSteps(waiting(initial))
    setInput(initial.join(', '))
    setTarget('26')
    setOutput('')
    setError('')
  }

  const min = Math.min(0, ...step.array)
  const max = Math.max(0, ...step.array)
  const range = max - min || 1

  return <main className="sandbox-page">
    <header className="sandbox-header">
      <div className="sandbox-logo">Algo<span>Motion</span></div>
      <span className="sandbox-tag">ALGORITHM SANDBOX</span>
    </header>
    <section className="sandbox-intro">
      <p className="sandbox-eyebrow">KHU VỰC THỰC HÀNH</p>
      <h1>Algorithm Sandbox</h1>
      <p>Viết JavaScript, chạy thuật toán và quan sát từng bước.</p>
    </section>
    <div className="sandbox-layout">
      <section className="panel editor-panel">
        <div className="panel-title"><h2>Soạn mã</h2><span className="pill">JavaScript</span></div>
        <label>Mẫu thuật toán
          <select value={algorithm} onChange={e => loadTemplate(e.target.value)}>
            {Object.entries(names).map(([key, name]) => <option key={key} value={key}>{name}</option>)}
          </select>
        </label>
        <label>Mã nguồn
          <textarea className="code-editor" spellCheck="false" value={code} onChange={e => setCode(e.target.value)} />
        </label>
        <p className="hint">Hàm solve(array, target, step). Gọi step(mảng, chỉSố, trạngThái, môTả) để ghi hình từng bước. Chỉ chạy mã bạn tin cậy.</p>
        <label>Dãy số đầu vào
          <textarea className="data-input" value={input} onChange={e => setInput(e.target.value)} />
        </label>
        <button onClick={randomize}>
  Tạo dãy số ngẫu nhiên
</button>
        {search && <label>Số cần tìm
          <input type="number" value={target} onChange={e => setTarget(e.target.value)} />
        </label>}
        <div className="buttons">
          <button className="primary" disabled={running} onClick={run}>{running ? 'Đang chạy…' : 'Run Algorithm'}</button>
          <button onClick={() => { setCode(templates[algorithm]); setError('') }}>Khôi phục mã mẫu</button>
          <button onClick={reset}>Đặt lại</button>
        </div>
        {error && <p className="error" role="alert">{error}</p>}
      </section>
      <section className="panel visual-panel">
        <div className="panel-title"><h2>Trực quan hóa</h2><span className="pill">{names[algorithm]}</span></div>
        <div className="chart" aria-label="Biểu đồ dữ liệu">
          {step.array.map((n, i) => {
            const active = step.indices.includes(i)
            const done = step.status === 'done' || (active && ['sorted', 'found'].includes(step.status)) || i < (step.sortedCount || 0)
            const outside = step.range && (i < step.range[0] || i > step.range[1])
            const state = done ? 'complete' : active ? step.status : outside ? 'outside' : ''
            return <div className="bar-item" key={i}>
              <div className={'bar ' + state} style={{height: (18 + (n - min) / range * 230) + 'px'}} />
              <span>{n}</span>
            </div>
          })}
        </div>
        <div className="legend"><span><i /> Chờ</span><span><i className="compare" /> So sánh</span><span><i className="swap" /> Đổi chỗ</span><span><i className="complete" /> Hoàn tất</span></div>
        <div className="progress">Bước {index + 1} / {steps.length}</div>
        <p className="message" aria-live="polite">{step.message}</p>
        <div className="buttons">
          <button disabled={steps.length < 2 || (!playing && index >= steps.length - 1)} onClick={() => setPlaying(p => !p)}>{playing ? 'Tạm dừng' : 'Tiếp tục'}</button>
          <button disabled={index >= steps.length - 1} onClick={() => { setPlaying(false); setIndex(i => i + 1) }}>Bước tiếp</button>
          <button disabled={steps.length < 2} onClick={() => { setPlaying(false); setIndex(0) }}>Về đầu</button>
        </div>
        <label className="speed">Tốc độ
          <select value={speed} onChange={e => setSpeed(Number(e.target.value))}>
            <option value={1000}>Chậm</option><option value={500}>Vừa</option><option value={150}>Nhanh</option>
          </select>
        </label>
        {output && <div className="result"><h3>Giá trị trả về</h3><pre>{output}</pre></div>}
      </section>
    </div>
  </main>
}

export default SandboxPage
