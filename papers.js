const publishedPapers = [
  {
    name: '模拟卷 1',
    focus: '条件分支、作用域、数据清洗',
    questions: [
      trace(1, '叠加优惠', `def fare(amount, member, festival):
    price = amount * 0.8 if member and amount >= 300 else amount
    if festival:
        price *= 0.9
    return price

for amount, member, festival in [(300, True, True), (299, True, True)]:
    print(f'{fare(amount, member, festival):.1f}')`,
        '216.0\n269.1', '300 达到会员门槛，先乘 0.8 再乘 0.9。299 只享受节日折扣。', '检查两次调用是否都达到 300 的门槛。'),
      trace(1, '网格回绕', `width, height = 4, 3
pos = 10
for step in (1, 2, 1, 2):
    pos = (pos + step) % (width * height)
    print(pos % width, pos // width)`,
        '3 2\n1 0\n2 0\n0 1', '一维位置依次为 11、1、2、4。对宽度取余得到列，整除得到行。', '先跟踪 pos，再把位置换成列、行。'),
      trace(2, '切片边界', `data = list(range(12))
mid = len(data) // 2
print(data[mid-2:mid+2])
print(data[-1:-7:-2])
print(data[1::3])`,
        '[4, 5, 6, 7]\n[11, 9, 7]\n[1, 4, 7, 10]', '切片不包含 stop。负步长从右往左取值，第二行下标依次为 11、9、7。', '把每个切片先写成实际访问的下标。'),
      gaps('填空题', 6, '累积和与可变参数', '补全代码，使 running(3, -2, 4) 返回 [3, 1, 5]。',
        `total = 0

def add(value, reset=False):
    【1】
    if reset:
        total = 0
    total += value
    return total

def running(【2】):
    return [add(value, i == 0) for i, value in enumerate(values)]`,
        [['nonlocal total', 'global total', 'del total'], ['**values', 'values', '*values']], [1, 2],
        '函数内给模块变量赋值需要 global。*values 将多个位置实参打包为元组。', '第一空看变量定义位置，第二空看调用时传了几个实参。'),
      gaps('填空题', 0, '字符串格式化', '补全代码，将姓名去除首尾空白、变为大写，并把重量从克转换为千克，显示两位小数。',
        `def label(name, grams):
    cleaned = 【1】
    kg = grams / 1000
    return f'{cleaned}: {【2】} kg'`,
        [['name.upper().split()', 'name.strip().upper()', 'name.strip().lower()'], ['kg:.2f', 'kg:2f', 'grams:.2f']], [1, 0],
        'strip 保留中间空格并移除首尾空白。格式说明 .2f 固定显示两位小数。', '需要先处理 name 的类型，然后选对 f-string 精度。'),
      gaps('改错题', 2, '嵌套列表推导式', '修复两个位置，使程序能找出长度大于 3 的单词，并忽略大小写检查 pine 是否入选。',
        `groups = [['Elm', 'pine'], ['birch', 'fir']]
words = [word.upper() for group in groups for word in 【1】 if len(word) > 3]
target = 'pine'
print(【2】 in words)`,
        [['groups', 'group', 'words'], ['target.lower()', 'target', 'target.upper()']], [1, 2],
        '内层循环应遍历当前 group。words 里的内容已转换为大写，检查前要统一 target 的大小写。', '内层循环需要单个分组，成员测试两侧需要相同的大小写形式。'),
      gaps('编程题', 1, '求方程的实数根', '给定一元二次方程的系数 a、b、c，且 a 不为 0。返回实数根列表，两个根从小到大排列。',
        `def real_roots(a, b, c):
    delta = 【1】
    if delta < 0:
        return []
    if delta == 0:
        return [【2】]
    step = delta ** 0.5
    return 【3】`,
        [['b * b + 4 * a * c', 'b * b - 4 * a * c', 'b - 4 * a * c'],
         ['-b / 2 * a', 'b / (2 * a)', '-b / (2 * a)'],
         ['sorted([(-b - step) / (2 * a), (-b + step) / (2 * a)])', '[(-b + step) / (2 * a)]', '[(-b - step) / (2 * a), (-b + step) / (2 * a)]']], [1, 2, 0],
        '判别式决定根的数量。分母整体为 2*a；a 可以为负，因此求到两个根后排序。', '尤其检查 a 为负时，两个根的排列顺序。'),
      gaps('编程题', 3, '按成绩分档', '将学生按高分和达标两档分组。80 分起为高分，60 到 79 分为达标，60 分以下跳过，各档内按分数降序。',
        `def classify(scores):
    groups = {'高分': [], '达标': []}
    for name, score in sorted(scores.items(), key=【1】, reverse=True):
        if 【2】:
            continue
        level = '高分' if score >= 80 else '达标'
        【3】
    return groups`,
        [['lambda pair: pair[0]', 'lambda pair: pair[1]', 'str'], ['score <= 60', 'score < 60', 'score < 80'], ['groups[level].append(name)', 'groups[level].append(score)', 'groups[name] = level']], [1, 1, 0],
        '按键值对的第二项排序，剔除不达标的记录，然后将姓名加入对应列表。', '检查 60 和 80 都应保留，以及列表里要放什么。'),
      gaps('编程题', 10, '订单表清洗与汇总', '补全数据清洗。去掉完全重复的行，金额转数值，无法转换视为 0，只统计完成订单。按渠道汇总并返回金额前两名。',
        `import pandas as pd

def top_channels(frame):
    clean = frame.【1】()
    clean = clean.assign(amount=pd.to_numeric(clean['amount'], errors=【2】).【3】(0))
    paid = clean[clean['status'] 【4】 'done']
    return paid.groupby('channel')['amount'].sum().【5】(2)`,
        [['dropna', 'drop_duplicates', 'reset_index'], ["'raise'", "'ignore'", "'coerce'"], ['fillna', 'dropna', 'astype'], ['!=', '==', '>='], ['nsmallest', 'tail', 'nlargest']], [1, 2, 0, 1, 2],
        'drop_duplicates 去除整行重复。to_numeric 的 coerce 将非法值转成缺失，再用 fillna 补 0。筛选与聚合后选择最大的两项。', '清洗、筛选、聚合、取最大分别对应哪一步？')
    ]
  },
  {
    name: '模拟卷 2',
    focus: '切片、异常、正则表达式',
    questions: [
      trace(2, '可变步长', `seq = list(range(11))
for start in (1, 3, 5):
    print(seq[start::start+1])`,
        '[1, 3, 5, 7, 9]\n[3, 7]\n[5]', '三个步长分别为 2、4、6。第三组下一项下标是 11，已经越界。', '每轮同时改变起点和步长。'),
      trace(1, '循环提前结束', `for i in range(1, 12):
    if i % 8 == 0:
        break
    if i % 3 != 0:
        continue
    print(i)`,
        '3\n6', '3 和 6 通过了 continue 条件。8 触发 break，因此不会检查 9。', '先划出 break 会截断哪个区间。'),
      trace(7, '异常类型与执行顺序', `values = [4, 5]
try:
    print(Values[2])
except IndexError:
    print('index')
except NameError:
    print('name')
else:
    print('ok')
finally:
    print('done')`,
        'name\ndone', '大小写有别，Values 在取下标前就触发 NameError。随后执行 finally。', '表达式先解析变量名还是先访问下标？'),
      gaps('填空题', 7, '输入验证与倍数', '将逗号分隔的两个整数解析为 n、k。参数必须为正，输出不超过 n 的正倍数。非法输入返回 None。',
        `def multiples(text):
    try:
        n, k = 【1】
        if min(n, k) <= 0:
            raise ValueError
    except ValueError:
        return None
    return list(【2】)`,
        [["map(int, text.split(','))", "text.split(',')", "map(int, text.split())"], ['range(k, n, k)', 'range(0, n+1, k)', 'range(k, n+1, k)']], [0, 2],
        '用逗号拆分后逐项转换为整数。range 的停止值不取，因此要写成 n+1，起点用 k 排除 0。', '试想输入 12,4 和 12,0 分别应该返回什么。'),
      gaps('填空题', 5, '提取行首函数名', '提取文本每行开头 def 定义的函数名，跳过缩进的定义。这里名称限制为 ASCII 标识符形态。',
        `import re

def signatures(text):
    pattern = 【1】
    return re.findall(pattern, text, flags=【2】)`,
        [["r'def\\s+([A-Za-z_]\\w*)'", "r'^def[ \\t]+([A-Za-z_][A-Za-z_0-9]*)[ \\t]*\\('", "r'^def (\\w+\\()'"],
         ['re.DOTALL', 're.MULTILINE', 're.IGNORECASE']], [1, 1],
        '使用组只捕获函数名。MULTILINE 让 ^ 匹配每行开头，空格和制表符的表示不会吞掉换行。', '区分每一行的开头和整个字符串的开头。'),
      gaps('改错题', 3, '事件分组统计', '修好两个位置，让任意事件都能按类别收集日期，最后得到每类的次数。',
        `def summarize(events):
    grouped = {}
    for level, day in events:
        days = 【1】
        days.append(day)
        grouped[level] = days
    return {level: 【2】 for level, dates in grouped.items()}`,
        [['grouped[level]', 'grouped.get(level)', 'grouped.get(level, [])'], ['len(dates)', 'dates.size()', 'len(level)']], [2, 0],
        '首次出现的事件需要空列表作为默认值。列表的元素个数用 len 计算。', '字典刚创建时为空，想想第一次循环会发生什么。'),
      gaps('编程题', 5, '定位最长数字串', '从若干行文本中找出最长的 ASCII 数字串，返回从 0 开始的行号、长度和字符串。并列取最先出现的一项，无匹配返回 (-1, 0, "")。',
        `import re

def longest_run(lines):
    best = (-1, 0, '')
    for row, text in 【1】:
        for token in re.findall(【2】, text):
            if 【3】:
                best = (row, len(token), token)
    return best`,
        [['enumerate(lines)', 'enumerate(lines, 1)', 'zip(lines, lines)'], ["r'[0-9]'", "r'[0-9]+'", "r'[0-9]+?'"], ['len(token) >= best[1]', 'len(token) > best[1]', 'token > best[2]']], [0, 1, 1],
        'enumerate 默认从 0 开始。贪婪的 + 匹配连续数字。严格大于保证平手时保留首个结果。', '分别检查行号、连续匹配和并列规则。'),
      gaps('编程题', 4, '二进制位差异', '补全函数，计算两个非负整数的二进制位中有多少位置不同。位数较短者左侧补零。',
        `def distance(a, b):
    left, right = 【1】
    width = max(len(left), len(right))
    left, right = left.zfill(width), 【2】
    return sum(【3】 for x, y in zip(left, right))`,
        [['bin(a), bin(b)', 'str(a), str(b)', 'format(a, "b"), format(b, "b")'], ['right.zfill(width)', 'right.ljust(width, "0")', 'right.strip("0")'], ['x == y', 'x != y', 'int(x) + int(y)']], [2, 0, 1],
        '先得到不带 0b 的二进制字符串，再左侧补零对齐。每一对不同的位贡献 1。', '为什么有前缀的 bin 表示不宜直接补零？'),
      gaps('编程题', 11, '相邻升降模式的频数', '把正整数的相邻数字比较结果记录成 U（升）、D（降）、E（相等）。例如 255 为 UE。统计所有 k 位数的模式频数，k 至少为 2。',
        `from collections import Counter

def pattern(n):
    digits = str(n)
    return ''.join('U' if a < b else 【1】 for a, b in zip(【2】, 【3】))

def distribution(k):
    return Counter(pattern(n) for n in range(【4】, 【5】))`,
        [["'E' if a > b else 'D'", "'D' if a > b else 'E'", "'D'"], ['digits[:-1]', 'digits[1:]', 'digits[::-1]'], ['digits[:-1]', 'digits[:1]', 'digits[1:]'], ['10 ** k', '10 ** (k-1)', 'k ** 10'], ['10 ** k - 1', '10 ** k', '10 ** (k+1)']], [1, 0, 2, 1, 1],
        '两次错开一位的切片形成相邻对。所有 k 位数是 10**(k-1) 到 10**k-1，Counter 将模式计数。', '用 k=2 验证范围的起点和不包含的终点。')
    ]
  },
  {
    name: '模拟卷 3',
    focus: '引用共享、文件处理、字典统计',
    questions: [
      trace(2, '反向切片与别名', `words = ['oak', 'elm', 'fir', 'ash']
rev = words[::-1]
alias = rev
alias[1] = 'pine'
print(words[1], rev[1], alias[1])`,
        'elm pine pine', '反向切片创建新列表，alias 与 rev 指向同一个列表。修改 alias 不影响 words。', '画出三个变量各指向哪个列表。'),
      trace(2, '二维列表的浅拷贝', `grid = [[1, 2], [3, 4]]
view = [row for row in grid]
view[1][0] = 9
view[0] = [8, 7]
print(grid)
print(view)`,
        '[[1, 2], [9, 4]]\n[[8, 7], [9, 4]]', '两个外层列表独立，但最初共享内层行。修改元素可被两者看到，替换 view[0] 不会替换 grid[0]。', '区分修改一个共享对象和改变外层列表所引用的对象。'),
      trace(5, 'findall 的捕获组', `import re
text = 'A12:ok | B34:no | C56:ok'
matches = re.findall(r'(([A-Z]\\d{2}):(ok|no))', text)
print(matches[2])
print(matches[1][2])`,
        "('C56:ok', 'C56', 'ok')\nno", '三个捕获组依次是整段、编号和状态。findall 返回包含三元组的列表。', '从最外层左括号开始为捕获组编号。'),
      gaps('填空题', 4, '无放回抽样', '从 1 到 80 中随机选取 n 个不同整数。只允许 1 到 8 的 n，其余抛出 ValueError。',
        `from random import sample

def tickets(n):
    if 【1】:
        raise ValueError('invalid count')
    return 【2】`,
        [['1 <= n <= 8', 'not 1 <= n <= 8', 'n < 0 and n > 8'], ['sample(range(1, 81), n)', 'sample(range(80), n)', 'sample(range(1, 81), 8)']], [1, 0],
        '无效条件是合法区间的否定。sample 互不重复，range(1, 81) 包含 1 和 80。', '注意 n=0、n=8 和 80 是否应出现。'),
      gaps('填空题', 8, '长行按宽度拆分', '逐行处理文本，去掉每行尾部的换行符，保留原有空行，并将长行拆为长度不超过 width 的片段。width 为正整数。',
        `def wrap_lines(lines, width):
    for raw in lines:
        line = raw.【1】
        if not line:
            yield ''
        for start in range(0, len(line), 【2】):
            yield line[start:【3】]`,
        [["rstrip('\\r\\n')", 'strip()', "lstrip('\\r\\n')"], ['1', 'width', 'len(line)'], ['width', 'start + width', 'start + width - 1']], [0, 1, 1],
        '只移除换行符，不改变用户文本中的空格。按 width 递增起点，切片自动处理最后不足 width 的一段。', '用 " abcd\\n" 和 width=3 手算片段。'),
      gaps('改错题', 3, '字典频数排序', '修正两处，让程序统计词频，再按频数降序、同频词按字母升序返回键值对。',
        `def rank(words):
    counts = {}
    for word in words:
        counts[word] = counts.get(word, 【1】) + 1
    return sorted(counts.items(), key=【2】)`,
        [['0', '1', 'None'], ['lambda pair: (pair[1], pair[0])', 'lambda pair: (-pair[1], pair[0])', 'lambda pair: pair[0]']], [0, 1],
        '新词累计前的计数为 0。排序键的第一项取负实现降序，第二项用词本身解决平手。', '尝试对 ["b", "b", "a"] 排序。'),
      gaps('编程题', 3, '同一字符的最远距离', '返回字符串中两个相同字符的最大下标差。空字符串或无重复时返回 0。',
        `def widest_repeat(text):
    first = {}
    widest = 0
    for i, ch in 【1】:
        if 【2】:
            first[ch] = i
        widest = max(widest, 【3】)
    return widest`,
        [['enumerate(text)', 'enumerate(sorted(text))', 'zip(text, text)'], ['ch in first', 'ch not in first', 'i not in first'], ['i - first[ch] + 1', 'first[ch] - i', 'i - first[ch]']], [0, 1, 2],
        '固定记录最早下标，每次遇到相同字符时计算到最早位置的距离，最后取最大值。', '重复出现时应覆盖初次出现的下标吗？'),
      gaps('编程题', 1, '奇偶分组求和', '返回 (奇数个数, 奇数和, 偶数个数, 偶数和)。允许负数和 0。',
        `def parity_summary(numbers):
    odd = [n for n in numbers if 【1】]
    even = [n for n in numbers if 【2】]
    return len(odd), sum(odd), len(even), 【3】`,
        [['n % 2 == 0', 'n % 2 == 1', 'n > 0'], ['n % 2 == 0', 'n % 2 == 1', 'n < 0'], ['sum(odd)', 'max(even)', 'sum(even)']], [1, 0, 2],
        'Python 中 n % 2 为 0 或 1，负奇数同样可用余数 1 判定。sum([]) 返回 0。', '想想 -3 和 0 应分别放入哪组。'),
      gaps('编程题', 8, '文本成绩清洗', '每行形式为“姓名,成绩”。忽略空行和无法转成整数的成绩，保留同名学生的最高分，按成绩降序、姓名升序返回。',
        `def best_scores(lines):
    scores = {}
    for raw in lines:
        if 【1】:
            continue
        name, value = (part.strip() for part in raw.【2】)
        try:
            score = 【3】
        except ValueError:
            continue
        scores[name] = 【4】
    return sorted(scores.items(), key=【5】)`,
        [['not raw.strip()', 'raw.strip()', 'not raw'], ["split(',', 1)", "split(':', 1)", 'split()'], ['int(value)', 'str(value)', 'float(name)'],
         ['min(score, scores.get(name, score))', 'max(score, scores.get(name, score))', 'score'],
         ['lambda pair: (pair[1], pair[0])', 'lambda pair: (-pair[1], pair[0])', 'lambda pair: pair[0]']], [0, 0, 0, 1, 1],
        '先过滤空白行，再解析成绩。对每个姓名取新旧最高分，用二元组键实现两个排序条件。', '用同名先 90 后 70 的两行检验是否误覆盖。')
    ]
  },
  {
    name: '模拟卷 4',
    focus: '步长切片、正则分组、去重排序',
    questions: [
      trace(2, '扩展切片赋值', `left = [0, 1, 2, 3]
right = [4, 5, 6, 7]
alias = right
alias[1::2] = left[::2]
print(left)
print(right, alias)`,
        '[0, 1, 2, 3]\n[4, 0, 6, 2] [4, 0, 6, 2]', '左侧修改下标 1、3，右侧提供 left 下标 0、2 的值。right 和 alias 引用相同。', '写出赋值两侧实际使用的下标序列。'),
      trace(2, '逐行复制二维列表', `grid = [[2, 4], [6, 8]]
copy = [row[:] for row in grid]
copy[0][0] = 100
copy[1][1] = 200
print(grid[0][0] + copy[1][1])
print(grid[1])`,
        '202\n[6, 8]', 'row[:] 将每一个内层行也复制。修改 copy 的整数元素不会改变 grid。', '和只复制外层列表的做法比较每一行的身份。'),
      trace(5, 'search 与 group', `import re
text = 'id=P07 status=ready; id=Q08 status=hold'
match = re.search(r'id=([A-Z]\\d{2}) status=(ready|hold)', text)
print(match.group(0))
print(match.group(1, 2))`,
        "id=P07 status=ready\n('P07', 'ready')", 'search 只找第一个匹配。group(0) 返回完整匹配，group(1, 2) 返回由两个捕获组组成的元组。', '先找出文本中第一个符合模式的片段。'),
      gaps('填空题', 3, '抽样时去掉重复项', '从给定整数列表的不同值中随机选取 n 个值。n 合法时返回列表，不合法时返回空列表。集合转换后排序是为了固定候选顺序。',
        `from random import sample

def select_values(values, n):
    pool = sorted(【1】)
    if not (0 <= n <= 【2】):
        return []
    return sample(pool, n)`,
        [['list(values)', 'set(values)', 'values[::-1]'], ['len(pool)', 'len(values)', 'max(pool)']], [1, 0],
        'set 去重后才得到真实候选数。样本数量的上限以去重后的池为准。', '考虑 values=[3, 3, 3] 且 n=2 的情况。'),
      gaps('填空题', 8, '逐行分批保留空格', '把每行拆为宽度为 width 的文本段，保留行中空格，空行也要保留。返回段列表。',
        `def chunks(text, width):
    result = []
    for line in text.splitlines():
        parts = [line[i:【1】] for i in range(0, len(line), width)]
        result.extend(【2】)
    return result`,
        [['i + width', 'width', 'i + width - 1'], ["parts or ['']", 'parts or []', '[parts]']], [0, 0],
        '空行的推导式得到空列表，使用一个空字符串作为回退。extend 加入每个片段。', '空行与无输出是两种不同的结果。'),
      gaps('改错题', 3, '修正去重和计数对象', '两处表达式有误。修复后返回每个词的首次出现次序，以及它们各自的次数。',
        `def word_stats(words):
    counts = {}
    for word in words:
        counts[word] = 【1】 + 1
    return [(word, 【2】) for word in counts]`,
        [['counts.get(word, 0)', 'counts.get(word, 1)', 'counts[word]'], ['len(counts)', 'counts[word]', 'len(word)']], [0, 1],
        '首次出现从 0 计起。字典按插入顺序迭代，counts[word] 取出当前词的次数。', '区分词长、不同词数和某个词的出现次数。'),
      gaps('编程题', 1, '相邻成对的最大差', '字符串只含数字。以 (0,1)、(2,3) 等下标配对，返回每对数字差的绝对值中的最大值。末尾单个数字忽略，无完整对时返回 0。',
        `def pair_gap(digits):
    diffs = [
        【1】
        for i in range(0, 【2】, 2)
    ]
    return max(diffs, 【3】)`,
        [['int(digits[i]) - int(digits[i+1])', 'abs(int(digits[i]) - int(digits[i+1]))', 'int(digits[i:i+2])'],
         ['len(digits)', 'len(digits) + 1', 'len(digits) - 1'], ['default=0', 'key=0', '0']], [1, 2, 0],
        '循环停止在 len-1 之前以保证 i+1 存在。max 对空可迭代对象使用 default=0。', '检查奇数长度和长度为 1 的情形。'),
      gaps('编程题', 3, '按整数升序列频数', '返回 (整数, 出现次数) 的列表，按整数升序，包含负数和 0。',
        `from collections import Counter

def number_counts(numbers):
    counts = 【1】
    return [(【2】, counts[n]) for n in 【3】]`,
        [['Counter(set(numbers))', 'Counter(numbers)', 'set(numbers)'], ['str(n)', 'counts[n]', 'n'], ['sorted(counts)', 'sorted(counts.values())', 'counts']], [1, 2, 0],
        'Counter 保留每个数字的次数，sorted(counts) 按数值排序字典的键。', '去重后再计数会丢失什么信息？'),
      gaps('编程题', 8, '标准化时间并取最快', '用 m:ss 或 m-ss 记录的时间转为总秒数，再选最快的三个不同时间，按从快到慢返回。输入时间格式合法。',
        `def seconds(value):
    minute, second = value.【1】.split(':')
    return 【2】

def fastest(records):
    unique = 【3】
    return 【4】[:【5】]`,
        [["replace('-', ':')", "replace(':', '-')", "strip('-:')"], ['int(minute + second)', 'int(minute) + 60 * int(second)', '60 * int(minute) + int(second)'],
         ['[seconds(v) for v in records]', '{seconds(v) for v in records}', 'set(records)'],
         ['sorted(unique, reverse=True)', 'list(unique)', 'sorted(unique)'], ['3', '2', '-3']], [0, 2, 1, 2, 0],
        '先统一分隔符并换成秒，文本写法不同但用时相同的记录会在集合中合并。排序后取最小的三项。', '1:09 与 1-09 应当只算一个记录。')
    ]
  }
]

function trace(t, tag, code, a, why, hint) {
  return { t, tag, kind: '写输出', ask: '写出下列程序的完整输出。', code, a, why, hint }
}

function gaps(kind, t, tag, ask, code, opts, correct, why, hint) {
  return { t, tag, kind, ask, code, opts, a: correct.map((index, i) => opts[i][index]), why, hint }
}

function choice(t, tag, ask, code, opts, correct, why, hint) {
  return { t, tag, kind: '单选题', ask, code, opts, a: opts[correct], why, hint }
}

const originalQuestions = [
  trace(0, '打印分隔符和行末', `print('red', 'blue', sep='/', end=' -> ')
print(2 ** 3, 11 // 4, sep=',')`,
    'red/blue -> 8,2', '第一条 print 用斜杠分隔并把行末替换为箭头。第二条 print 接在同一行，默认在最后换行。', '先写第一条 print 的完整字符串，再接上第二条。'),
  trace(1, '循环的 else', `for n in (4, 7, 10):
    if n % 3 == 0:
        print(n)
        break
else:
    print('none')
print('end')`,
    'none\nend', '三个数都不是 3 的倍数，循环自然结束，执行 else。最后一行总会执行。', '标出是否有任何一次执行了 break。'),
  trace(2, '共享行与独立行', `shared = [[0] * 2] * 2
separate = [[0] * 2 for _ in range(2)]
shared[0][1] = 3
separate[0][1] = 3
print(shared[1], separate[1])`,
    '[0, 3] [0, 0]', '外层乘法复制的是同一行的引用。推导式每次重新创建一个列表，两行互相独立。', '写出两个二维列表分别创建了多少个内层列表。'),
  trace(3, '可变值与 setdefault', `scores = {'A': [2]}
alias = scores.setdefault('A', [0])
scores.setdefault('B', []).append(8)
alias.append(5)
print(scores['A'])
print(scores['B'])`,
    '[2, 5]\n[8]', 'setdefault 在键存在时返回已有列表。A 通过 alias 修改，B 在首次访问时被创建并修改。', 'A 键已存在时，传入的默认列表会不会覆盖旧值？'),
  trace(4, 'split 的空字段', `text = ' a,,b, '
tokens = text.strip().split(',')
print(len(tokens))
print('|'.join(tokens))`,
    '4\na||b|', 'strip 去除原字符串首尾空格。指定逗号切割会保留相邻逗号之间和末尾逗号之后的空字段。', '把逗号两边的内容都写出来，包括空字符串。'),
  trace(5, 'findall 的单个组', `import re
line = 'cat=12 dog=7 dog=13'
print(re.findall(r'\\b[a-z]+=(\\d+)', line))
print(re.findall(r'\\bdog=\\d+', line))`,
    "['12', '7', '13']\n['dog=7', 'dog=13']", '第一个模式恰好有一个捕获组，因此列表中是数字字符串。第二个没有捕获组，返回完整匹配。', '数每个模式中会捕获的括号。'),
  trace(6, '默认参数的生命周期', `def tally(n, seen=[]):
    seen.append(n)
    return len(seen)

print(tally(3))
print(tally(4, []))
print(tally(5))`,
    '1\n1\n2', '默认列表在定义函数时创建。第一次和第三次使用同一个默认列表，第二次传入的是独立的新列表。', '分别跟踪默认列表和显式传入的列表。'),
  trace(7, 'finally 与返回值', `def run():
    try:
        return 3
    finally:
        print('cleanup')

print(run())`,
    'cleanup\n3', 'try 先确定将要返回的值。函数离开之前执行 finally，外层 print 收到返回值后才输出 3。', '外层 print 要等函数调用完成才能开始打印。'),
  choice(9, '模块入口保护', '从另一个模块执行 import report 时，会显示哪几行？',
    `# report.py
print('loaded')

if __name__ == '__main__':
    print('run')`,
    ['只显示 run', '只显示 loaded', '先显示 loaded，再显示 run', '没有输出'], 1,
    'import 会执行模块顶层语句。模块被导入时 __name__ 是模块名，因此条件分支不执行。', '区分文件直接运行时的 __name__ 和被导入时的值。'),
  choice(12, 'API 分页结束条件', '接口在最后一页返回 next=None，每页同时返回 items。下列哪个处理顺序能保留全部数据？',
    '', ['先检查 next，再决定是否追加 items', '只追加有 next 的页面', '先追加本页 items，再检查 next 是否为 None', '每次都从固定的第一页重新请求'], 2,
    '最后一页可能仍有数据。应先消费当前页，再根据是否存在下一页决定是否继续。', '想象接口一共只有一页，这一页还有记录。'),
  gaps('填空题', 8, 'CSV 引号字段', '读取 CSV 文本的各行，返回 name 列。双引号括起的字段可以包含逗号。',
    `import csv
from io import StringIO

def read_names(text):
    reader = csv.【1】(StringIO(text))
    return [row[【2】] for row in reader]`,
    [['reader', 'writer', 'DictReader'], ["'name'", '0', "'Name'"]], [2, 0],
    'DictReader 用表头作键，能按 name 访问，并处理 CSV 的引号规则。', '读取后需要用列名索引，而不是把数据按裸逗号切开。'),
  gaps('填空题', 6, '给可选参数创建新列表', '补全函数。参数省略时使用新列表，显式传入空列表时在传入的对象上追加。',
    `def collect(value, target=None):
    if 【1】:
        target = 【2】
    target.append(value)
    return target`,
    [['not target', 'target is None', 'target == []'], ['()', 'set()', '[]']], [1, 2],
    '用 None 区分省略和显式传入空列表。只有省略参数时才在调用内部创建列表。', '空列表的布尔值为 False，但它仍是调用者传入的对象。'),
  gaps('改错题', 2, '遍历时过滤列表', '所得结果应保留所有非负数，并返回新的列表，不修改输入。',
    `def nonnegative(values):
    result = 【1】
    for value in values:
        if 【2】:
            result.append(value)
    return result`,
    [['values', 'values[:]', '[]'], ['value > 0', 'value >= 0', 'value != 0']], [2, 1],
    '用空列表收集选中的元素，判断用 >= 保留 0。把 result 指向 values 会修改输入。', '检查 [0, -1, 2] 预期返回什么。'),
  gaps('编程题', 3, '稳定去重', '按首次出现的次序去除重复字符串。输入 items 可以是任意字符串可迭代对象。',
    `def stable_unique(items):
    seen = set()
    result = []
    for item in items:
        if 【1】:
            continue
        【2】
        【3】
    return result`,
    [['item not in seen', 'item in seen', 'item in items'],
     ['seen.add(item)', 'seen.remove(item)', 'seen = {item}'],
     ['result.insert(0, item)', 'result.append(item)', 'result = [item]']], [1, 0, 1],
    '集合提供成员检查，列表保存顺序。首次遇到时同时记录集合和列表，重复时跳过。', '集合和列表分别承担哪一项要求？'),
  gaps('编程题', 8, '从 JSON 提取通过者', 'JSON 每条记录有 name 和 score。score 缺失时取 0。返回满 60 分的姓名，按姓名升序。',
    `import json

def passed(payload):
    records = json.【1】(payload)
    names = [record['name'] for record in records if record.【2】 >= 60]
    return 【3】`,
    [['load', 'loads', 'dumps'], ["get('score', 0)", "get('score')", "get('name', 0)"], ['names', 'names.sort()', 'sorted(names)']], [1, 0, 2],
    'loads 解析 JSON 字符串。get 为缺分记录提供默认分数。sorted 返回排好序的新列表。', '注意 loads 与 load 的输入类型。'),
  gaps('编程题', 10, '按组汇总与平均值', '按项目统计有效分数的平均值。先将分数转成数值并丢弃非法记录，再按均值降序、项目名升序输出。',
    `import pandas as pd

def project_means(frame):
    score = pd.to_numeric(frame['score'], errors=【1】)
    clean = frame.assign(score=score).dropna(subset=【2】)
    means = clean.groupby(【3】, as_index=False)['score'].【4】()
    return means.sort_values(['score', 'project'], ascending=【5】)`,
    [["'coerce'", "'raise'", "'ignore'"], ["['project']", "['score']", "['project', 'name']"], ["'score'", "'project'", "'name'"],
     ['sum', 'count', 'mean'], ['[True, False]', 'False', '[False, True]']], [0, 1, 1, 2, 2],
    'coerce 将非法值变为缺失，随后只针对 score 删除缺失行。groupby 得到项目平均值，ascending 对两个排序键分别生效。', '检查同分时需要按哪个方向排序项目名。')
]
