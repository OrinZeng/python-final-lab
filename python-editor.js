const pythonDraftViews = new WeakMap()
let activePythonRun

function getPythonDraft(s, id) {
  const suite = pythonExercises[bank[id].tag]
  s.python ??= {}
  return s.python[id] ??= { mode: 'python', code: suite.starter, stdin: '' }
}

function pythonMode(s, id) {
  return s.python?.[id]?.mode === 'python'
}

function pythonFraction(s, id) {
  const test = s.python?.[id]?.test
  if (!test) return 0
  return test.results.filter(result => result.passed).length / test.results.length
}

function pythonTested(s, id) {
  return Boolean(s.python?.[id]?.test)
}

function pythonOutput(result) {
  return result.actual ?? (result.stdout || (result.error ? '' : null))
}

function outputText(value) {
  if (value === null || value === undefined) return '无输出'
  return value === '' ? '（空输出）' : esc(value)
}

function pythonCaseView(example, result, index) {
  const verdict = !result ? '未运行' : result.passed ? '通过' : result.error ? '运行错误' : '结果不符'
  const tone = !result ? 'pending' : result.passed ? 'good' : 'review'
  const call = example.input ? example.input+'\n'+example.call : example.call
  const actual = pythonOutput(result ?? {})
  return '<details class="python-case" '+(result&&(!result.passed||index===0)?'open':'')+'><summary><span>用例 '+(index+1)+'</span><span class="case-verdict '+tone+'">'+verdict+'</span></summary>'
    +'<div class="case-content"><div class="case-column"><b>输入和调用</b><pre>'+esc(call)+'</pre></div>'
    +'<div class="case-outputs"><div class="case-column"><b>预期输出</b><pre>'+outputText(example.expected)+'</pre></div>'
    +'<div class="case-column"><b>实际输出</b><pre>'+(result?outputText(actual):'尚未运行')+'</pre></div></div>'
    +(result?.error?'<div class="case-column python-error"><b>错误信息</b><pre>'+esc(result.error)+'</pre></div>':'')
    +(example.mode==='return'&&result?.actual!==null&&result?.stdout?'<div class="case-column"><b>额外打印</b><pre>'+esc(result.stdout)+'</pre></div>':'')
    +'</div></details>'
}

function renderPythonOutput(suite, draft) {
  const view = pythonDraftViews.get(draft) ?? draft.test
  const cases = view?.kind === 'run' ? [] : suite.cases
  const results = view?.results ?? []
  const running = view?.running
  const status = view?.message || (view?.kind === 'run' ? '程序运行结束' : '准备就绪')
  const count = results.filter(result => result?.passed).length
  const tested = Boolean(view && view.kind === 'test' && !running && results.length)
  const heading = view?.kind === 'run' ? '运行输出' : '测试用例'
  const result = results[0]
  const runOutput = result ? '<div class="case-column python-run-output"><b>标准输出</b><pre>'+outputText(result.stdout)+'</pre></div>'
    +(result.stderr?'<div class="case-column"><b>标准错误</b><pre>'+esc(result.stderr)+'</pre></div>':'')
    +(result.error?'<div class="case-column python-error"><b>错误信息</b><pre>'+esc(result.error)+'</pre></div>':'') : ''
  return '<div class="python-output-head"><h3>'+heading+'</h3><span class="python-run-status '+(running?'working':'')+'" role="status">'+esc(tested?('通过 '+count+' / '+suite.cases.length+' 个用例'):status)+'</span></div>'
    +(view?.error?'<pre class="python-run-error" role="status">'+esc(view.error)+'</pre>':'')
    +(view?.kind==='run'?runOutput:cases.map((example,i)=>pythonCaseView(example,results[i],i)).join(''))
}

function lineNumbers(code) {
  return code.split('\n').map((_, index) => index+1).join('\n')
}

function pythonWorkspace(s, id, q, done) {
  const suite = pythonExercises[q.tag]
  const draft = getPythonDraft(s, id)
  const running = activePythonRun?.draft === draft
  const space = '<div class="python-area"><pre data-python-lines aria-hidden="true">'+lineNumbers(draft.code)+'</pre>'
    +'<textarea id="python-code" aria-label="Python 代码编辑器" aria-describedby="python-editor-help" wrap="off" autocapitalize="off" autocomplete="off" spellcheck="false" maxlength="12000" '
    +(done?'readonly':'')+'>'+esc(draft.code)+'</textarea></div>'
  const console = done ? '' : '<p id="python-editor-help" class="python-help">Tab 缩进。先按 Esc 再按 Tab 可离开编辑器。⌘ / Ctrl + Enter 运行测试。</p>'
    +'<details class="python-stdin"><summary>自定义输入</summary><label for="python-stdin" class="python-help">为运行代码提供 input() 需要的输入，每行一个值。</label>'
    +'<textarea id="python-stdin" class="field" rows="2" spellcheck="false" maxlength="2000">'+esc(draft.stdin)+'</textarea></details>'
    +'<div class="python-controls">'+btn('python-run',ic('terminal',17)+'运行代码','outline','','',running?'disabled':'')
    +btn('python-test',ic('check',17)+'运行测试','primary','','',running?'disabled':'')
    +btn('python-stop','停止','outline','','',running?'':'hidden')+'</div>'
  return '<section class="python-workspace" aria-label="在线 Python">'+(suite.note?'<p class="python-contract">'+esc(suite.note)+'</p>':'')
    +'<div class="python-editor-shell"><div class="python-file">'+pyIcon+'<span>solution.py</span></div>'+space+'</div>'
    +console+'<div class="python-output" data-python-output>'+renderPythonOutput(suite,draft)+'</div></section>'
}

function pythonModePicker(s, id, done) {
  const online = pythonMode(s,id)
  const toggle = (mode,label,selected) => btn('python-mode',label,selected?'active':'',mode,'',
    'aria-pressed="'+selected+'" '+(done?'disabled':''))
  return '<div class="python-mode" role="group" aria-label="编程作答方式">'
    +toggle('fill','代码补全',!online)+toggle('python','Python 编辑器',online)+'</div>'
}

function refreshPython(s, id, draft) {
  if (current() !== s || s.ids[s.i] !== id || s.summary || id in s.done || !pythonMode(s,id)) return
  const output = $('[data-python-output]')
  if (!output) return
  const open = [...output.querySelectorAll('.python-case')].map(panel => panel.open)
  output.innerHTML = renderPythonOutput(pythonExercises[bank[id].tag], draft)
  output.querySelectorAll('.python-case').forEach((panel,i) => {
    if (open[i]) panel.open = true
  })
  const running = activePythonRun?.draft === draft
  $('[data-go="python-run"]').disabled = running
  $('[data-go="python-test"]').disabled = running
  $('[data-go="python-stop"]').hidden = !running
}

function stopPythonAway(s) {
  const job = activePythonRun
  if (job && (job.session !== s || s.summary || s.ids[s.i] !== job.id || !pythonMode(s,job.id) || job.id in s.done)) {
    pythonEngine.stop()
  }
}

async function runPythonEditor(s, id, kind) {
  if (activePythonRun || id in s.done || s.summary) return
  const suite = pythonExercises[bank[id].tag]
  const draft = getPythonDraft(s, id)
  const code = draft.code
  if (!code.trim()) {
    toast('请先填写 Python 代码')
    $('#python-code')?.focus()
    return
  }

  const previous = draft.test
  const view = { kind, running: true, message: '正在准备 Python 环境', results: [] }
  const examples = kind === 'test' ? suite.cases : [{ mode: 'run', stdin: draft.stdin }]
  const job = { session: s, id, draft }
  activePythonRun = job
  pythonDraftViews.set(draft, view)
  refreshPython(s,id,draft)

  const verdict = await pythonEngine.run(code, examples, suite.packages, (phase,index,result) => {
    if (draft.code !== code) return
    if (phase === 'loading') view.message = '正在启动 Python'
    if (phase === 'packages') view.message = '正在加载题目依赖'
    if (phase === 'executing') view.message = kind==='test'?'正在运行用例 '+(index+1)+' / '+examples.length:'程序运行中'
    if (phase === 'case') view.results[index] = result
    refreshPython(s,id,draft)
  })

  activePythonRun = null
  if (draft.code === code && !(id in s.done)) {
    view.running = false
    view.error = verdict.error
    view.results = verdict.results
    view.message = verdict.error ? '运行中止' : '运行完成'
    if (kind === 'test' && !verdict.error && view.results.length === examples.length) {
      draft.test = view
      if (live(s) && current() === s && s.ids[s.i] === id) updateExamProgress(s,s.i)
      save()
    } else if (previous && !draft.test) {
      draft.test = previous
    }
  }
  refreshPython(s,id,draft)
}

function updatePythonDraft(field) {
  if (field.id !== 'python-code' && field.id !== 'python-stdin') return false
  const s = current()
  const id = s.ids[s.i]
  const draft = getPythonDraft(s,id)
  if (field.id === 'python-stdin') {
    draft.stdin = field.value
  } else {
    if (activePythonRun?.draft === draft) pythonEngine.stop()
    draft.code = field.value
    delete draft.test
    pythonDraftViews.delete(draft)
    $('[data-python-lines]').textContent = lineNumbers(draft.code)
    syncPythonLines(field)
    refreshPython(s,id,draft)
    if (live(s)) updateExamProgress(s,s.i)
  }
  save()
  return true
}

function syncPythonLines(field) {
  const gutter = $('[data-python-lines]')
  if (gutter) gutter.scrollTop = field.scrollTop
}

function handlePythonKeys(event) {
  const field = event.target
  if (field.id !== 'python-code' || field.readOnly || event.isComposing || event.altKey) return false
  if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
    event.preventDefault()
    const s = current()
    runPythonEditor(s,s.ids[s.i],'test')
    return true
  }
  if (event.key === 'Escape') {
    field.dataset.releaseTab = '1'
    return true
  }
  if (event.key !== 'Tab') {
    delete field.dataset.releaseTab
    if (event.key === 'Enter' && !event.ctrlKey && !event.metaKey) {
      const start = field.selectionStart
      const line = field.value.slice(0,start).split('\n').at(-1)
      const indent = line.match(/^\s*/)[0] + (line.trimEnd().endsWith(':')?'    ':'')
      event.preventDefault()
      field.setRangeText('\n'+indent,start,field.selectionEnd,'end')
      updatePythonDraft(field)
    }
    return true
  }
  if (field.dataset.releaseTab) {
    delete field.dataset.releaseTab
    return true
  }
  event.preventDefault()
  const start = field.selectionStart
  const end = field.selectionEnd
  const firstLine = start ? field.value.lastIndexOf('\n',start-1)+1 : 0
  if (event.shiftKey) {
    const lastLine = field.value.indexOf('\n',end)
    const stop = lastLine < 0 ? field.value.length : lastLine
    const old = field.value.slice(firstLine,stop)
    const trimmed = old.replace(/^(?: {1,4}|\t)/gm,'')
    field.setRangeText(trimmed,firstLine,stop,'select')
  } else if (start !== end && field.value.slice(start,end).includes('\n')) {
    const selected = field.value.slice(firstLine,end).replace(/^/gm,'    ')
    field.setRangeText(selected,firstLine,end,'select')
  } else {
    field.setRangeText('    ',start,end,'end')
  }
  updatePythonDraft(field)
  return true
}
