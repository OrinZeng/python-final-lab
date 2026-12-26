function returnCase(call, expected, options = {}) {
  return { mode: 'return', call, expression: call, expected, ...options }
}

function outputCase(call, expected) {
  return { mode: 'stdout', call, expected }
}

function exercise(signatures, cases, options = {}) {
  const starter = signatures.map(signature => `def ${signature}:\n    pass  # 在这里实现函数`).join('\n\n')
  return { starter: starter + '\n', cases, packages: [], ...options }
}

function inputFile(path, text, extra = '') {
  return {
    input: path + '\n' + text,
    setup: 'from pathlib import Path\nPath(' + JSON.stringify(path) + ').write_text('
      + JSON.stringify(text) + ', encoding="utf-8")\n' + extra
  }
}

function orderCase(rows, expected) {
  return returnCase('top_channels(frame)', expected, {
    input: 'frame = ' + rows,
    setup: 'import pandas as pd\nframe = pd.DataFrame(' + rows + ')',
    expression: 'list(top_channels(frame).items())'
  })
}

function meanCase(rows, expected) {
  return returnCase('project_means(frame)', expected, {
    input: 'frame = ' + rows,
    setup: 'import pandas as pd\nframe = pd.DataFrame(' + rows + ')',
    expression: "project_means(frame).to_dict('records')"
  })
}

function trafficCase(csv, expected) {
  const setup = `import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.patches import Wedge
plt.close('all')

def _practice_chart(series):
    axes = plt.gca()
    labels = [text.get_text() for text in axes.texts if not text.get_text().endswith('%')]
    wedges = sum(isinstance(patch, Wedge) for patch in axes.patches)
    return series.to_dict(), labels, wedges
`
  return returnCase("report('traffic.csv')", expected, {
    ...inputFile('traffic.csv', csv, setup),
    expression: "_practice_chart(report('traffic.csv'))"
  })
}

const pythonExercises = {
  '汉明距离': exercise(['hamming(n, m)'], [
    returnCase('hamming(117, 17)', '3'),
    returnCase('hamming(0, 0)', '0'),
    returnCase('hamming(8, 7)', '4')
  ]),
  '最大跨度': exercise(['maxspan(s)'], [
    returnCase("maxspan('abcaaca')", '6'),
    returnCase("maxspan('python')", '0'),
    returnCase("maxspan('abcbde')", '2')
  ]),
  '成对数字差': exercise(['maxdiff(s)'], [
    returnCase("maxdiff('19245')", '8'),
    returnCase("maxdiff('55')", '0'),
    returnCase("maxdiff('43278')", '5')
  ]),
  '成绩分组': exercise(['grade(scores)'], [
    returnCase("grade({'Lin': 90, 'Mo': 89, 'Ai': 97, 'Su': 72})", "{'A': ['Ai', 'Lin'], 'B': ['Mo', 'Su']}"),
    returnCase('grade({})', "{'A': [], 'B': []}"),
    returnCase("grade({'A': 85, 'B': 98})", "{'A': ['B'], 'B': ['A']}")
  ]),
  '一元二次方程': exercise(['roots(a, b, c)'], [
    returnCase('roots(1, -3, 2)', '[1.0, 2.0]', { expression: 'sorted(roots(1, -3, 2))' }),
    returnCase('roots(2, 4, 2)', '[-1.0]'),
    returnCase('roots(1, 0, 4)', '[]')
  ], { note: '两个不同实根的返回顺序不限，用例将结果排序后比较。' }),
  '最快成绩': exercise(['fastest(times)'], [
    returnCase("fastest(['2:03', '2-03', '0:48', '1-15', '3:20'])", "['0.48', '1.15', '2.03']"),
    returnCase("fastest(['1:01', '1-01'])", "['1.01']"),
    returnCase('fastest([])', '[]')
  ]),
  '字符直方图': exercise(['plot(items)'], [
    outputCase('plot([(2021, 2), (2023, 1), (2022, 4)])', "2023 " + '*'.repeat(10) + "\n2022 " + '*'.repeat(40) + "\n2021 " + '*'.repeat(20)),
    outputCase('plot([(2000, 5)])', '2000 ' + '*'.repeat(40)),
    outputCase('plot([(2003, 3), (2004, 2)])', '2004 ' + '*'.repeat(26) + '\n2003 ' + '*'.repeat(40))
  ], { note: '在函数内逐行打印结果。每行年份和星号之间用一个空格。' }),
  '相邻数位统计': exercise(['encode(n)', 'stat(k)'], [
    returnCase('encode(1270)', "'低中高'"),
    returnCase('encode(885)', "'低低'"),
    returnCase('stat(2)', "{'低': 54, '中': 27, '高': 9}")
  ]),
  '最长数字串': exercise(['longest(path)'], [
    returnCase("longest('sample.txt')", "(1, '0019')", inputFile('sample.txt', 'A12\n B0019X\n9999')),
    returnCase("longest('sample.txt')", "(-1, '')", inputFile('sample.txt', 'No digits\nnone')),
    returnCase("longest('sample.txt')", "(0, '008')", inputFile('sample.txt', 'x008y 999\n42'))
  ], { note: '测试会在运行环境内创建 UTF-8 文本文件，并把相对路径传给函数。' }),
  '网络流量分析': exercise(['report(path)'], [
    trafficCase('Protocol,MB,Status\nHTTP,12,OK\nSSH,7,OK\nHTTP,12,OK\nSSH,36,Failed\nHTTP,,OK',
      "({'HTTP': 12, 'SSH': 7}, ['HTTP', 'SSH'], 2)"),
    trafficCase('Protocol,MB,Status\nDNS,5,OK\nDNS,2,OK\nHTTP,1,Failed',
      "({'DNS': 7}, ['DNS'], 1)"),
    trafficCase('Protocol,MB,Status\nUDP,3,OK\nTCP,3,OK\nUDP,8,OK\nTCP,,OK',
      "({'TCP': 3, 'UDP': 11}, ['TCP', 'UDP'], 2)")
  ], { packages: ['pandas', 'matplotlib'], note: '返回 pandas Series 并画出饼图。用例依次核对汇总字典、图例标签和扇区个数。' }),
  '求方程的实数根': exercise(['real_roots(a, b, c)'], [
    returnCase('real_roots(-1, 0, 4)', '[-2.0, 2.0]'),
    returnCase('real_roots(1, 2, 1)', '[-1.0]'),
    returnCase('real_roots(1, 0, 3)', '[]')
  ]),
  '按成绩分档': exercise(['classify(scores)'], [
    returnCase("classify({'Li': 80, 'Qin': 94, 'He': 60, 'Wei': 59})", "{'高分': ['Qin', 'Li'], '达标': ['He']}"),
    returnCase("classify({'Qiu': 67, 'Nan': 79, 'Bai': 80})", "{'高分': ['Bai'], '达标': ['Nan', 'Qiu']}"),
    returnCase('classify({})', "{'高分': [], '达标': []}")
  ]),
  '订单表清洗与汇总': exercise(['top_channels(frame)'], [
    orderCase("{'channel': ['A', 'B', 'A', 'C', 'A'], 'amount': ['2', '7', '2', 'bad', '100'], 'status': ['done', 'done', 'done', 'done', 'void']}", "[('B', 7.0), ('A', 2.0)]"),
    orderCase("{'channel': ['web', 'web', 'app'], 'amount': [4, 8, 2], 'status': ['done', 'void', 'void']}", "[('web', 4)]"),
    orderCase("{'channel': ['web', 'app'], 'amount': ['2', '8'], 'status': ['void', 'void']}", '[]')
  ], { packages: ['pandas'], note: '返回以渠道为索引的 pandas Series。用例按排名顺序对照 (渠道, 金额) 列表。' }),
  '定位最长数字串': exercise(['longest_run(lines)'], [
    returnCase("longest_run(['a98b76', 'x00'])", "(0, 2, '98')"),
    returnCase("longest_run(['a9', 'x0007', '5'])", "(1, 4, '0007')"),
    returnCase("longest_run(['无数字', 'x'])", "(-1, 0, '')")
  ]),
  '二进制位差异': exercise(['distance(a, b)'], [
    returnCase('distance(117, 17)', '3'),
    returnCase('distance(0, 0)', '0'),
    returnCase('distance(16, 3)', '3')
  ]),
  '相邻升降模式的频数': exercise(['pattern(n)', 'distribution(k)'], [
    returnCase('pattern(255)', "'UE'"),
    returnCase('pattern(98216)', "'DDDU'"),
    returnCase('distribution(2)', "{'D': 45, 'E': 9, 'U': 36}")
  ]),
  '同一字符的最远距离': exercise(['widest_repeat(text)'], [
    returnCase("widest_repeat('abaca')", '4'),
    returnCase("widest_repeat('')", '0'),
    returnCase("widest_repeat('abcbdd')", '2')
  ]),
  '奇偶分组求和': exercise(['parity_summary(numbers)'], [
    returnCase('parity_summary([-3, 0, 2, 5])', '(2, 2, 2, 2)'),
    returnCase('parity_summary([])', '(0, 0, 0, 0)'),
    returnCase('parity_summary([2, -2, 4, 6])', '(0, 0, 4, 10)')
  ]),
  '文本成绩清洗': exercise(['best_scores(lines)'], [
    returnCase("best_scores(['A,90', 'A,70', 'B,x', '', ' C,90'])", "[('A', 90), ('C', 90)]"),
    returnCase("best_scores(['Bi,70', 'An,92', 'Bi,95', 'Ce,85'])", "[('Bi', 95), ('An', 92), ('Ce', 85)]"),
    returnCase("best_scores(['  ', 'Z,?'])", '[]')
  ]),
  '相邻成对的最大差': exercise(['pair_gap(digits)'], [
    returnCase("pair_gap('39738')", '6'),
    returnCase("pair_gap('8')", '0'),
    returnCase("pair_gap('14289')", '6')
  ]),
  '按整数升序列频数': exercise(['number_counts(numbers)'], [
    returnCase('number_counts([2, -3, 0, 2])', '[(-3, 1), (0, 1), (2, 2)]'),
    returnCase('number_counts([9, 1, 9, 1, 9])', '[(1, 2), (9, 3)]'),
    returnCase('number_counts([])', '[]')
  ]),
  '标准化时间并取最快': exercise(['seconds(value)', 'fastest(records)'], [
    returnCase("seconds('2-03')", '123'),
    returnCase("fastest(['1:09', '1-09', '0:59', '2:00', '3:00'])", '[59, 69, 120]'),
    returnCase("fastest(['4-30', '4:30'])", '[270]')
  ]),
  '稳定去重': exercise(['stable_unique(items)'], [
    returnCase("stable_unique(iter(['b', 'a', 'b', 'c']))", "['b', 'a', 'c']"),
    returnCase("stable_unique('abacad')", "['a', 'b', 'c', 'd']"),
    returnCase('stable_unique([])', '[]')
  ]),
  '从 JSON 提取通过者': exercise(['passed(payload)'], [
    returnCase(`passed('[{"name":"C","score":60},{"name":"B"},{"name":"A","score":98}]')`, "['A', 'C']"),
    returnCase(`passed('[{"name":"A","score":59}]')`, '[]'),
    returnCase("passed('[]')", '[]')
  ]),
  '按组汇总与平均值': exercise(['project_means(frame)'], [
    meanCase("{'project': ['B', 'A', 'B', 'C'], 'score': ['6', '8', '10', 'bad']}", "[{'project': 'A', 'score': 8.0}, {'project': 'B', 'score': 8.0}]"),
    meanCase("{'project': ['A', 'A', 'B'], 'score': [10, 0, 7]}", "[{'project': 'B', 'score': 7.0}, {'project': 'A', 'score': 5.0}]"),
    meanCase("{'project': ['A'], 'score': ['bad']}", '[]')
  ], { packages: ['pandas'], note: '返回含 project 和 score 两列的 pandas DataFrame。用例按行对照记录字典。' })
}
