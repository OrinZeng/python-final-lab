const pythonEngine = (() => {
  const loadLimit = 90000
  const runLimit = 6000
  let frame
  let channel
  let active
  let sequence = 0

  function disconnect() {
    channel?.port1.close()
    channel = null
    frame?.remove()
    frame = null
  }

  function finish(error) {
    if (!active) return
    const run = active
    active = null
    clearTimeout(run.deadline)
    if (error) disconnect()
    run.resolve({ results: run.results, error })
  }

  function deadline(ms, message) {
    clearTimeout(active.deadline)
    active.deadline = setTimeout(() => finish(message), ms)
  }

  function receive(packet) {
    if (!active) return
    if (packet.phase === 'disconnected') {
      finish('浏览器未能启动 Python 运行环境，请重试。')
      return
    }
    if (packet.id !== active.id) return
    if (packet.phase === 'fatal') {
      finish('Python 环境加载失败。请检查网络后重试。'+(packet.message?'\n'+packet.message:''))
    } else if (packet.phase === 'done') {
      finish('')
    } else if (packet.phase === 'case') {
      active.results[packet.index] = packet.result
      active.update('case', packet.index, packet.result)
    } else {
      const executing = packet.phase === 'executing'
      deadline(executing ? runLimit : loadLimit, executing ? '执行超时（单个用例最多 6 秒）。' : '等待 Python 环境超时，请重试。')
      active.update(packet.phase, packet.index)
    }
  }

  function connect() {
    if (channel) return
    frame = document.createElement('iframe')
    frame.title = '隔离的 Python 运行环境'
    frame.hidden = true
    frame.setAttribute('sandbox', 'allow-scripts')
    channel = new MessageChannel()
    channel.port1.onmessage = event => receive(event.data)
    const port = channel.port2
    frame.addEventListener('load', () => frame?.contentWindow?.postMessage('python-connect', '*', [port]), { once: true })
    frame.src = './python-runtime.html?v=1'
    document.body.append(frame)
  }

  return {
    run(code, examples, packages, update) {
      if (active) return Promise.resolve({ error: '已有程序正在运行，请先停止它。', results: [] })
      return new Promise(resolve => {
        try {
          active = { id: ++sequence, results: [], update, resolve }
          deadline(loadLimit, '等待 Python 环境超时，请重试。')
          connect()
          channel.port1.postMessage({ id: active.id, code, examples, packages })
        } catch {
          finish('当前浏览器未能启动 Python 运行环境。')
        }
      })
    },
    stop() {
      finish('已停止运行。')
    }
  }
})()
