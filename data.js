const topics=["基础语法与输入输出", "分支与循环", "列表、元组与切片", "字典与集合", "字符串与标准库", "正则表达式", "函数与作用域", "异常处理与调试", "文件、CSV 与 JSON", "模块化", "pandas 与画图", "综合编程", "流程图与 API"],bank=[
 {
  "t": 2,
  "p": 5,
  "tag": "列表切片",
  "code": "nums = [0, 1, 2, 3, 4, 5, 6, 7]\nresult = nums[1:7:2]\nprint(result)",
  "a": "[1, 3, 5]",
  "opts": [
   "[1, 3, 5, 7]",
   "[1, 3, 5]",
   "[2, 4, 6]",
   "[1, 2, 3, 4, 5, 6]"
  ],
  "why": "切片的三个参数依次是起点、终点和步长。从下标 1 开始，每次加 2，依次取到 1、3、5。下标 7 是终点，不包含在结果里。",
  "hint": "先写出下标序列。正步长切片只取严格小于 stop 的下标。",
  "ask": "以下代码的输出结果是什么？",
  "kind": "单选题",
  "test": 0
 },
 {
  "t": 1,
  "p": 5,
  "tag": "跳过与退出",
  "code": "for i in range(1, 10):\n    if i % 7 == 0: break\n    if i % 2: continue\n    print(i, end=' ')",
  "a": "2 4 6",
  "opts": [
   "2 4 6 8",
   "2 4 6",
   "1 3 5",
   "1 2 3 4 5 6"
  ],
  "why": "奇数对 2 取余为 1，于是跳过输出。i 到 7 时先遇到 break，8 不会被处理。",
  "hint": "分别标记被 continue 跳过的值和触发 break 的值。",
  "ask": "以下代码的输出结果是什么？",
  "kind": "单选题",
  "test": 0
 },
 {
  "t": 0,
  "p": 4,
  "tag": "百分号格式化",
  "code": "print(\"%s:%d,%.1f\" % (\"alice\", 1000.9, 720))",
  "a": "alice:1000,720.0",
  "opts": [
   "alice:1001,720.0",
   "alice:1000,720.0",
   "alice:1000.9,720",
   "alice:1000,720"
  ],
  "why": "%s 写出字符串，%d 对这里的浮点数向零截断，%.1f 固定保留一位小数，整数 720 也要显示小数部分。",
  "hint": "检查 %d 的截断规则和 %.1f 的小数位数。",
  "ask": "以下代码的输出结果是什么？",
  "kind": "单选题",
  "test": 0
 },
 {
  "t": 3,
  "p": 8,
  "tag": "频次统计",
  "code": "cnt = {}\nfor ch in 'abac':\n    cnt[ch] = cnt.____(ch, 0) + 1",
  "a": "get；setdefault",
  "opts": null,
  "why": "get(ch, 0) 在缺键时返回 0。赋值语句再把加 1 后的结果写回，最终 a 出现 2 次。setdefault 也能完成此题。",
  "hint": "用字典中可以接收默认值的读取方法。",
  "ask": "填入一个方法名，使首次出现的字符从 0 开始计数。",
  "kind": "填空题",
  "test": 0
 },
 {
  "t": 2,
  "p": 6,
  "tag": "浅拷贝",
  "code": "a = [[1], [2]]\nb = a[:]\nb[0].append(3)\nb[1] = [4]\nprint(a)",
  "a": "[[1, 3], [2]]",
  "opts": [
   "[[1], [4]]",
   "[[1, 3], [2]]",
   "[[1], [2]]",
   "[[1, 3], [4]]"
  ],
  "why": "切片只复制外层。append 修改两个列表共享的第一行，重新给 b[1] 赋值仅替换 b 中的引用。",
  "hint": "把外层列表和内层列表分别画出来。",
  "ask": "以下代码的输出结果是什么？",
  "kind": "单选题",
  "test": 0
 },
 {
  "t": 5,
  "p": 11,
  "tag": "捕获组",
  "code": "import re\ns = 'a1=10, b22=200'\nprint(re.findall(r'([a-z])(\\d+)', s))",
  "a": "[('a', '1'), ('b', '22')]",
  "opts": [
   "[('a', 1), ('b', 22)]",
   "[('a', '1'), ('b', '22')]",
   "['a1', 'b22']",
   "['1', '22']"
  ],
  "why": "两个捕获组对应一个二元组，先是字母，再是连续数字。匹配得到的数字仍然是字符串。",
  "hint": "先数捕获组，再看每组匹配到的类型。",
  "ask": "以下代码的输出结果是什么？",
  "kind": "单选题",
  "test": 0
 },
 {
  "t": 6,
  "p": 12,
  "tag": "全局变量",
  "code": "total = 0\ndef add(x):\n    total = 0  # 修改此行\n    total += x\nadd(2)\nadd(3)",
  "a": "global total",
  "opts": [
   "return total",
   "global total",
   "total += 0",
   "nonlocal total"
  ],
  "why": "global 指向模块中的 total。原来的赋值每次都创建局部变量并归零。nonlocal 只能指向外层函数作用域的名字。",
  "hint": "total 定义在模块顶层。",
  "ask": "要让两次调用后 total 等于 5，应如何改正标注行？",
  "kind": "改错题",
  "test": 0
 },
 {
  "t": 7,
  "p": 13,
  "tag": "异常分支",
  "code": "try:\n    print(int('3.5'))\nexcept TypeError: print('T', end='')\nexcept ValueError: print('V', end='')\nelse: print('E', end='')\nfinally: print('F')",
  "a": "VF",
  "opts": [
   "VEF",
   "VF",
   "EF",
   "TF"
  ],
  "why": "int 可以接收字符串，但 '3.5' 不是合法整数字面量，触发 ValueError。跳过 else，最后执行 finally。",
  "hint": "区分传入参数类型不对和参数取值不合法。",
  "ask": "以下代码的输出结果是什么？",
  "kind": "单选题",
  "test": 0
 },
 {
  "t": 8,
  "p": 14,
  "tag": "逐行读取",
  "code": "with open('scores.txt', encoding='utf-8') as f:\n    lines = f.____()",
  "a": "readlines",
  "opts": null,
  "why": "read() 返回一个字符串，readline() 只读一行，readlines() 返回各行组成的列表。文件最后一行可能没有换行符。",
  "hint": "比较 read、readline 和它们的复数形式。",
  "ask": "填写方法名，一次读出所有剩余行，得到保留换行符的列表。",
  "kind": "填空题",
  "test": 0
 },
 {
  "t": 10,
  "p": 16,
  "tag": "多条件筛选",
  "code": "s = df['Sales'] > 200\nn = df['Region'] == 'North'\nresult = df[____]",
  "a": "s & n",
  "opts": [
   "s + 1",
   "s & n",
   "s ^ n",
   "s and n"
  ],
  "why": "两个条件各自生成一列布尔值。& 对相同行做逻辑与。and 会尝试判断整个 Series 的真值，从而报错。",
  "hint": "需要逐行比较两个布尔序列。",
  "ask": "筛选北区销售额超过 200 的记录，应在空处填入什么？",
  "kind": "单选题",
  "test": 0
 },
 {
  "t": 2,
  "p": 21,
  "tag": "列表别名",
  "code": "a = [1, 2, 3]\nb = a\nc = a[:]\nb += [4]\nc.append(5)\na = a + [6]\nprint(a, b, c)",
  "a": "[1, 2, 3, 4, 6] [1, 2, 3, 4] [1, 2, 3, 5]",
  "opts": null,
  "why": "b += 在原列表上追加，a 也能看到 4。c 是独立副本。最后的加法创建新列表，仅 a 改为指向新列表。",
  "hint": "分别画出赋值、切片、原地扩展后的引用关系。",
  "ask": "写出程序的完整输出。",
  "kind": "写输出",
  "test": 1
 },
 {
  "t": 2,
  "p": 21,
  "tag": "正反向切片",
  "code": "s = \"Python\"\nprint(s[1:4], s[::-2], s[-2:], s[4:1:-1])",
  "a": "yth nhy on oht",
  "opts": null,
  "why": "四段分别取下标 1、2、3，5、3、1，4、5 和 4、3、2。print 默认用空格分隔各段。",
  "hint": "先写 P 到 n 对应的下标 0 到 5。",
  "ask": "写出程序的完整输出。",
  "kind": "写输出",
  "test": 2
 },
 {
  "t": 2,
  "p": 21,
  "tag": "共享内层列表",
  "code": "m = [[0]] * 2 + [[0]]\nm[0].append(1)\nm[2].append(2)\nprint(m)",
  "a": "[[0, 1], [0, 1], [0, 2]]",
  "opts": null,
  "why": "列表乘法重复的是引用，所以前两项指向同一个列表。第三项由加号右侧单独创建。",
  "hint": "数一数代码一共创建了几个不同的内层列表。",
  "ask": "写出程序的完整输出。",
  "kind": "写输出",
  "test": 3
 },
 {
  "t": 6,
  "p": 21,
  "tag": "嵌套作用域",
  "code": "x = 10\ndef f():\n    x = 20\n    def g():\n        global x\n        x += 1\n    g()\n    return x\nprint(f(), x)",
  "a": "20 11",
  "opts": null,
  "why": "global x 指向模块中的 10，累加后变成 11。f 返回的是自己的局部值 20。",
  "hint": "区分 global 和 nonlocal。",
  "ask": "写出程序的完整输出。",
  "kind": "写输出",
  "test": 4
 },
 {
  "t": 6,
  "p": 21,
  "tag": "可变默认参数",
  "code": "def f(a, L=[]):\n    L.append(a)\n    return L\np = f(1)\nq = f(2, [])\nr = f(3)\nprint(p, q, r)",
  "a": "[1, 3] [2] [1, 3]",
  "opts": null,
  "why": "默认列表只在定义函数时创建一次。p 和 r 指向同一列表，q 使用显式传入的新列表。",
  "hint": "注意最终才执行 print，p 仍引用原对象。",
  "ask": "写出程序的完整输出。",
  "kind": "写输出",
  "test": 5
 },
 {
  "t": 1,
  "p": 21,
  "tag": "循环的 else",
  "code": "for i in range(2, 8):\n    if i % 3 == 0:\n        continue\n    if i == 7:\n        break\n    print(i, end=\" \")\nelse:\n    print(\"end\")",
  "a": "2 4 5",
  "opts": null,
  "why": "3 和 6 跳过，7 触发 break。循环提前退出，所以不执行 else。",
  "hint": "先判断循环有没有正常结束。",
  "ask": "写出程序的完整输出。",
  "kind": "写输出",
  "test": 6
 },
 {
  "t": 7,
  "p": 21,
  "tag": "异常执行顺序",
  "code": "def f():\n    try:\n        print(int(\"3.5\"))\n    except TypeError:\n        print(\"T\")\n    except ValueError:\n        print(\"V\")\n    else:\n        print(\"E\")\n    finally:\n        print(\"F\")\nf()",
  "a": "V\nF",
  "opts": null,
  "why": "转换时抛出 ValueError，进入第二个 except。finally 在离开前执行，两次 print 各占一行。",
  "hint": "int 接受字符串，但字符串要符合整数格式。",
  "ask": "写出程序的完整输出。",
  "kind": "写输出",
  "test": 7
 },
 {
  "t": 5,
  "p": 22,
  "tag": "分组与跨度",
  "code": "import re\ns = \"a1=10, b22=200\"\nprint(re.findall(r\"[a-z]\\d+=\\d+\", s))\nprint(re.findall(r\"([a-z])(\\d+)\", s))\nm = re.search(r\"(\\d+)=(\\d+)\", s)\nprint(m.group(), m.group(2), m.span(2))",
  "a": "['a1=10', 'b22=200']\n[('a', '1'), ('b', '22')]\n1=10 10 (3, 5)",
  "opts": null,
  "why": "第一行无组，保留完整匹配。第二行两组，得到元组列表。search 找到首个 1=10，第二组 10 占下标 3、4，结束位置为 5。",
  "hint": "先数每个模式中的捕获组。span 的右端点不包含在内。",
  "ask": "写出程序的完整输出。",
  "kind": "写输出",
  "test": 8
 },
 {
  "t": 3,
  "p": 22,
  "tag": "字典排序",
  "code": "d = {\"b\": 2, \"a\": 3, \"c\": 1}\nprint(sorted(d))\nprint(sorted(d.items(), key=lambda x: x[1]))\nprint(max(d), max(d, key=d.get))",
  "a": "['a', 'b', 'c']\n[('c', 1), ('b', 2), ('a', 3)]\nc a",
  "opts": null,
  "why": "直接迭代字典拿到键。items() 得到键值对，x[1] 是值。max(d, key=d.get) 比较值，返回对应的键。",
  "hint": "标出每次排序究竟在比较什么。",
  "ask": "写出程序的完整输出。",
  "kind": "写输出",
  "test": 9
 },
 {
  "t": 0,
  "p": 22,
  "tag": "短路与整除",
  "code": "print(0 or \"\" or [], 3 and 0 and 5, not [], 5 // -2, 5 % -2)",
  "a": "[] 0 True -3 -1",
  "opts": null,
  "why": "or 全假时返回最后一项，and 返回第一个假值。-2.5 向下取整为 -3，代入 5 = (-3) × (-2) + r 得 r = -1。",
  "hint": "and 和 or 直接返回操作数。用商和余数的等式检查符号。",
  "ask": "写出程序的完整输出。",
  "kind": "写输出",
  "test": 10
 },
 {
  "t": 2,
  "p": 22,
  "tag": "生成器消费",
  "code": "g = (i * i for i in range(5))\nprint(4 in g)\nprint(list(g))",
  "a": "True\n[9, 16]",
  "opts": null,
  "why": "成员检查依次取出 0、1、4，到 4 后停止。生成器不会回到开头，只剩 9 和 16。",
  "hint": "in 会一直取值到找到目标为止。",
  "ask": "写出程序的完整输出。",
  "kind": "写输出",
  "test": 11
 },
 {
  "t": 2,
  "p": 22,
  "tag": "排序返回值",
  "code": "n = [3, 1, 2]\nk = n.sort()\nprint(k, n, sorted(n, reverse=True), n)",
  "a": "None [1, 2, 3] [3, 2, 1] [1, 2, 3]",
  "opts": null,
  "why": "sort 原地排序并返回 None。sorted 返回一个降序新列表，原来的 n 仍为升序。",
  "hint": "区分方法的返回值和调用后的对象状态。",
  "ask": "写出程序的完整输出。",
  "kind": "写输出",
  "test": 12
 },
 {
  "t": 0,
  "p": 3,
  "tag": "类型转换",
  "code": "print(int(-3.7), bool(\"False\"))",
  "a": "-3 True",
  "opts": [
   "-4 False",
   "-3 False",
   "-4 True",
   "-3 True"
  ],
  "why": "int 向零截断，非空字符串都为真。引号里的 False 只是五个字符。",
  "hint": "分别判断截断方向和字符串是否为空。",
  "ask": "以下代码的输出结果是什么？",
  "kind": "单选题",
  "test": 0
 },
 {
  "t": 0,
  "p": 3,
  "tag": "乘方优先级",
  "code": "print(-2 ** 2, 2 ** 3 ** 2)",
  "a": "-4 512",
  "opts": [
   "4 64",
   "-4 64",
   "-4 512",
   "4 512"
  ],
  "why": "负号在乘方之后生效，连续乘方从右结合，所以先算 3 的平方再算 2 的 9 次方。",
  "hint": "尝试给两个表达式加括号。",
  "ask": "以下代码的输出结果是什么？",
  "kind": "单选题",
  "test": 0
 },
 {
  "t": 0,
  "p": 4,
  "tag": "补零与百分比",
  "code": "n, x = 7, 0.125\nprint(f\"{n:04d} {x:.1%}\")",
  "a": "0007 12.5%",
  "opts": null,
  "why": "04d 表示总宽度为 4，左边补零。.1% 先乘 100，再保留一位小数并加百分号。",
  "hint": "注意总宽度和百分号。",
  "ask": "写出程序的完整输出。",
  "kind": "写输出",
  "test": 0
 },
 {
  "t": 0,
  "p": 21,
  "tag": "换行勘误",
  "code": "print(\"A\\n\")\nprint(\"B\")",
  "a": "A\n\nB",
  "opts": null,
  "why": "字符串末尾的换行符与 print 默认添加的换行符叠加，中间留一个空行。这是笔记里 A 卷的勘误点。",
  "hint": "检查每次 print 的默认 end。",
  "ask": "写出程序的完整输出。",
  "kind": "写输出",
  "test": 0
 },
 {
  "t": 0,
  "p": 3,
  "tag": "短路判断",
  "code": "x = 0\nprint(x and 10 / x, x or \"empty\")",
  "a": "0 empty",
  "opts": null,
  "why": "x 为假，and 直接返回 0，除法没有运行。or 继续取右侧字符串。",
  "hint": "左侧已经能决定结果时，右侧不会执行。",
  "ask": "写出程序的完整输出。",
  "kind": "写输出",
  "test": 0
 },
 {
  "t": 0,
  "p": 3,
  "tag": "输入拆分",
  "code": "a, b = map(【1】, input().【2】)\nprint(a + b)",
  "a": [
   "float",
   "split(',')"
  ],
  "opts": [
   [
    "int",
    "float",
    "str",
    "list"
   ],
   [
    "split(',')",
    "strip(',')",
    "split(':')",
    "split()"
   ]
  ],
  "why": "先按逗号分成两个字符串，再用 float 分别转换，得到 2.5 和 3.0。",
  "hint": "输入中有小数，分隔符是逗号。",
  "ask": "输入形如 2.5,3，补齐两处，使程序输出两数之和。",
  "kind": "填空题",
  "test": 0
 },
 {
  "t": 0,
  "p": 3,
  "tag": "输入类型",
  "code": "n = input()\nprint(n + 1)",
  "a": "print(int(n) + 1)",
  "opts": [
   "print(n + \"1\")",
   "print(str(n) + 1)",
   "print(int(n) + 1)",
   "print(n[1])"
  ],
  "why": "input 返回字符串，转换为整数后才能执行加法。字符串拼接会得到 91。",
  "hint": "检查 n 的类型。",
  "ask": "输入 9 时要输出 10，应怎样修改第二行？",
  "kind": "改错题",
  "test": 0
 },
 {
  "t": 1,
  "p": 4,
  "tag": "负步长",
  "code": "print(list(range(9, 0, -3)))",
  "a": "[9, 6, 3]",
  "opts": [
   "[9, 6, 3]",
   "[6, 3, 0]",
   "[9, 6, 3, 0]",
   "[]"
  ],
  "why": "从 9 开始每次减 3，遇到 0 停止，0 不计入。",
  "hint": "负步长要求当前值大于终点。",
  "ask": "以下代码的输出结果是什么？",
  "kind": "单选题",
  "test": 0
 },
 {
  "t": 1,
  "p": 4,
  "tag": "闰年判断",
  "code": "def leap(y):\n    return y%4 == 0 and y%100 != 0 or y%400 == 0\nprint(leap(1900), leap(2000))",
  "a": "False True",
  "opts": [
   "False False",
   "True True",
   "False True",
   "True False"
  ],
  "why": "世纪年需要能被 400 整除。1900 不能，2000 可以。",
  "hint": "and 比 or 优先。",
  "ask": "以下代码的输出结果是什么？",
  "kind": "单选题",
  "test": 0
 },
 {
  "t": 1,
  "p": 5,
  "tag": "数位拆分",
  "code": "n = 472\nprint(n // 100, n // 10 % 10, n % 10)",
  "a": "4 7 2",
  "opts": null,
  "why": "整除 100 得百位，整除 10 后取余 10 得十位，直接取余 10 得个位。",
  "hint": "先去掉末尾数字，再取最后一位。",
  "ask": "写出程序的完整输出。",
  "kind": "写输出",
  "test": 0
 },
 {
  "t": 1,
  "p": 5,
  "tag": "循环棋盘",
  "code": "pos = 23\nfor step in [2, 4, 1]:\n    pos = (pos + step) % 25\nprint(pos % 5, pos // 5)",
  "a": "0 1",
  "opts": null,
  "why": "位置依次为 0、4、5。每行有 5 格，取余为列号，整除为行号。",
  "hint": "第 25 格会回到编号 0。",
  "ask": "写出程序的完整输出。",
  "kind": "写输出",
  "test": 0
 },
 {
  "t": 1,
  "p": 4,
  "tag": "枚举序号",
  "code": "for i, x in enumerate('ABC', ____):\n    print(i, x)",
  "a": "1",
  "opts": null,
  "why": "enumerate 的第二个参数设置序号起点，默认从 0 开始。",
  "hint": "起点不影响字符串本身的下标。",
  "ask": "填入一个整数，使首个输出为 1 A。",
  "kind": "填空题",
  "test": 0
 },
 {
  "t": 1,
  "p": 4,
  "tag": "素数判定",
  "code": "for n in range(2, 20):\n    for d in range(2, 【1】):\n        if n % d == 0:\n            【2】\n    else:\n        print(n)",
  "a": [
   "int(n**0.5) + 1",
   "break"
  ],
  "opts": [
   [
    "int(n**0.5) + 1",
    "int(n**0.5)",
    "n + 1"
   ],
   [
    "continue",
    "pass",
    "break"
   ]
  ],
  "why": "要检查到平方根本身，否则会漏掉 4、9 等完全平方数。找到因子立即 break，内层循环的 else 就不会执行。",
  "hint": "用 4 测试右边界，再考虑如何跳过 else。",
  "ask": "补齐试除循环，使程序只打印 2 到 19 中的素数。",
  "kind": "填空题",
  "test": 0
 },
 {
  "t": 2,
  "p": 5,
  "tag": "切片赋值",
  "code": "a = [3, 5, 7, 9, 11]\na[:3] = [1]\na[1:1] = [0]\nprint(a)",
  "a": "[1, 0, 9, 11]",
  "opts": [
   "[1, 0, 11]",
   "[1, 0, 9, 11]",
   "[1, 9, 11, 0]",
   "[1, 0, 7, 9, 11]"
  ],
  "why": "先用一个元素替换前三个，变为 [1, 9, 11]。空切片赋值会在下标 1 前插入 0。",
  "hint": "普通切片赋值允许长度发生变化。",
  "ask": "以下代码的输出结果是什么？",
  "kind": "单选题",
  "test": 0
 },
 {
  "t": 2,
  "p": 6,
  "tag": "追加与扩展",
  "code": "a = [0]\na.append([1, 2])\na.extend([3, 4])\nprint(a.pop(), a)",
  "a": "4 [0, [1, 2], 3]",
  "opts": [
   "4 [0, 1, 2, 3]",
   "[3, 4] [0, [1, 2]]",
   "4 [0, [1, 2], 3]",
   "3 [0, [1, 2], 4]"
  ],
  "why": "append 把列表作为一个元素加入，extend 逐个加入，pop 删除并返回末尾的 4。",
  "hint": "跟踪每次操作后外层的长度。",
  "ask": "以下代码的输出结果是什么？",
  "kind": "单选题",
  "test": 0
 },
 {
  "t": 2,
  "p": 7,
  "tag": "星号解包",
  "code": "a, *mid, z = \"ABCDE\"\nprint(a, mid, z)",
  "a": "A ['B', 'C', 'D'] E",
  "opts": null,
  "why": "首尾各取一个字符，星号收集其余字符，类型为列表。",
  "hint": "注意中间部分的数据类型。",
  "ask": "写出程序的完整输出。",
  "kind": "写输出",
  "test": 0
 },
 {
  "t": 2,
  "p": 7,
  "tag": "配对截断",
  "code": "print(list(zip([1, 2, 3], \"ab\")))",
  "a": "[(1, 'a'), (2, 'b')]",
  "opts": null,
  "why": "zip 从两个对象各取一项配对，较短的字符串耗尽时结束。",
  "hint": "默认不会自动补齐。",
  "ask": "写出程序的完整输出。",
  "kind": "写输出",
  "test": 0
 },
 {
  "t": 2,
  "p": 6,
  "tag": "条件推导式",
  "code": "a = [2, 3, 5, 4, -1]\nprint([v*v if v%2 == 0 else v+1 for v in a if v > 0])",
  "a": "[4, 4, 6, 16]",
  "opts": null,
  "why": "末尾 if 先过滤掉 -1，对剩余元素中的偶数求平方，奇数加 1。",
  "hint": "先看 for 之后的条件，再看表达式。",
  "ask": "写出程序的完整输出。",
  "kind": "写输出",
  "test": 0
 },
 {
  "t": 2,
  "p": 7,
  "tag": "嵌套推导式",
  "code": "words = [['a', 'code'], ['list']]\nans = [w.upper() for w in words if len(w) > 3]",
  "a": "ans = [w.upper() for row in words for w in row if len(w) > 3]",
  "opts": [
   "ans = [w.upper() for row in words for w in row if len(w) > 3]",
   "ans = [row.upper() for row in words]",
   "ans = [w for row in words for w in row]",
   "ans = [w.upper() for w in row for row in words]"
  ],
  "why": "外层取出每一行，内层才取到字符串。过滤长度后调用 upper，结果为 ['CODE', 'LIST']。",
  "hint": "先写等价的两层 for 循环。",
  "ask": "要提取长度大于 3 的单词并转为大写，如何替换第二行？",
  "kind": "改错题",
  "test": 0
 },
 {
  "t": 2,
  "p": 6,
  "tag": "列表长度",
  "code": "a = [2, 2, 3]\nprint(a.size())",
  "a": "print(len(a))",
  "opts": [
   "print(a.count())",
   "print(len(a))",
   "print(a.length())",
   "print(len(set(a)))"
  ],
  "why": "列表长度由内置函数 len 计算。count 需要传入具体元素，集合会去重。",
  "hint": "重复值也要计入长度。",
  "ask": "要输出列表元素个数，最后一行应改成哪一项？",
  "kind": "改错题",
  "test": 0
 },
 {
  "t": 2,
  "p": 7,
  "tag": "多关键字排序",
  "code": "songs = [('A', 3, '80'), ('B', 4, '100')]\nsongs.sort(key=lambda x: (【1】, 【2】))",
  "a": [
   "-int(x[2])",
   "x[1]"
  ],
  "opts": [
   [
    "x[2]",
    "-int(x[2])",
    "int(x[2])",
    "x[0]"
   ],
   [
    "x[1]",
    "x[0]",
    "-x[1]"
   ]
  ],
  "why": "主关键字先转整数再取负，使评论多的排在前面。相同时再按正的时长升序比较。",
  "hint": "字符串按字典序比较。两个字段的排序方向不同。",
  "ask": "记录为（歌名，时长，评论数字符串）。按评论数降序、时长升序排列。",
  "kind": "填空题",
  "test": 0
 },
 {
  "t": 3,
  "p": 8,
  "tag": "默认值共享",
  "code": "d = dict.fromkeys('ab', [])\nd['a'].append(1)\nprint(d['b'])",
  "a": "[1]",
  "opts": [
   "[0]",
   "[]",
   "None",
   "[1]"
  ],
  "why": "fromkeys 使用同一份默认对象。要独立存储，用 {k: [] for k in 'ab'}。",
  "hint": "观察 [] 表达式创建了几次列表。",
  "ask": "以下代码的输出结果是什么？",
  "kind": "单选题",
  "test": 0
 },
 {
  "t": 3,
  "p": 8,
  "tag": "集合运算",
  "code": "a, b = {1, 2, 3}, {2, 4}\nprint(sorted(a ^ b))",
  "a": "[1, 3, 4]",
  "opts": [
   "[2]",
   "[1, 2, 3, 4]",
   "[1, 3, 4]",
   "[1, 3]"
  ],
  "why": "对称差保留只出现在一个集合里的元素，共有的 2 被排除。",
  "hint": "对称差等于并集减交集。",
  "ask": "以下代码的输出结果是什么？",
  "kind": "单选题",
  "test": 0
 },
 {
  "t": 3,
  "p": 8,
  "tag": "保序去重",
  "code": "print(list(dict.fromkeys([2, 2, 3, 2, 1])))",
  "a": "[2, 3, 1]",
  "opts": null,
  "why": "重复的键只保留一份，字典按首次插入顺序迭代。",
  "hint": "默认迭代字典得到键。",
  "ask": "写出程序的完整输出。",
  "kind": "写输出",
  "test": 0
 },
 {
  "t": 3,
  "p": 8,
  "tag": "安全删除",
  "code": "s = {1, 2}\ns.____(4)",
  "a": "discard",
  "opts": null,
  "why": "discard 在元素不存在时不报错，remove 会抛出 KeyError。",
  "hint": "比较 remove 和另一个单元素删除方法。",
  "ask": "填入集合方法名。即使 4 不在集合中，也要正常结束。",
  "kind": "填空题",
  "test": 0
 },
 {
  "t": 3,
  "p": 8,
  "tag": "分组收集",
  "code": "rows = [('A', 2), ('B', 4), ('A', 5)]\nd = {}\nfor k, x in rows:\n    d.【1】(k, []).【2】(x)",
  "a": [
   "setdefault",
   "append"
  ],
  "opts": [
   [
    "setdefault",
    "pop",
    "get"
   ],
   [
    "append",
    "add",
    "extend"
   ]
  ],
  "why": "setdefault 会在键不存在时把空列表写入字典，随后 append 一个整数。get 的默认列表不会自动存回字典。",
  "hint": "缺键时需要真正插入初始列表。",
  "ask": "将同一组的分数收进同一个列表，补齐方法名。",
  "kind": "填空题",
  "test": 0
 },
 {
  "t": 3,
  "p": 8,
  "tag": "键和值",
  "code": "d = {'Yan': 70, 'Bo': 95}\nprint(max(d))",
  "a": "print(max(d, key=d.get))",
  "opts": [
   "print(max(d, key=d.get))",
   "print(max(d.values()))",
   "print(max(d.items()))",
   "print(max(d.keys()))"
  ],
  "why": "max 迭代的是姓名。key=d.get 用对应分数作比较依据，最后返回姓名 Bo。",
  "hint": "比较时用分数，返回时保留键。",
  "ask": "要得到分数最大的同学姓名，第二行应该怎样写？",
  "kind": "改错题",
  "test": 0
 },
 {
  "t": 4,
  "p": 9,
  "tag": "分隔符",
  "code": "s = ' a  b '\nprint(len(s.split()), len(s.split(' ')))",
  "a": "2 5",
  "opts": [
   "2 5",
   "4 5",
   "2 4",
   "2 2"
  ],
  "why": "无参 split 合并连续空白并忽略首尾空白。指定空格时，每一个空格都是分隔符，四个空格分出五段。",
  "hint": "显式分隔符会保留空字段。",
  "ask": "以下代码的输出结果是什么？",
  "kind": "单选题",
  "test": 0
 },
 {
  "t": 4,
  "p": 9,
  "tag": "字符剥离",
  "code": "print('report.txt'.strip('.txt'))",
  "a": "repor",
  "opts": [
   "report.",
   "report",
   "repor",
   "repor."
  ],
  "why": "strip 参数表示字符集合。从末尾依次移除 t、x、t、点，还会继续移除 report 最后的 t。",
  "hint": "不要把参数当作一个固定后缀。",
  "ask": "以下代码的输出结果是什么？",
  "kind": "单选题",
  "test": 0
 },
 {
  "t": 4,
  "p": 9,
  "tag": "非重叠匹配",
  "code": "print('aaaaa'.count('aa'), 'abc'.find('z'))",
  "a": "2 -1",
  "opts": null,
  "why": "count 只计不重叠匹配，最后剩一个 a。find 找不到时返回 -1，index 则抛出异常。",
  "hint": "从第一个匹配的末尾继续。",
  "ask": "写出程序的完整输出。",
  "kind": "写输出",
  "test": 0
 },
 {
  "t": 4,
  "p": 9,
  "tag": "进制转换",
  "code": "print(bin(17)[2:].zfill(7), int('101', 2))",
  "a": "0010001 5",
  "opts": null,
  "why": "去掉 0b 后得到 10001，左侧补零到 7 位。二进制 101 对应 4 + 1。",
  "hint": "先忽略 bin 的前缀。",
  "ask": "写出程序的完整输出。",
  "kind": "写输出",
  "test": 0
 },
 {
  "t": 4,
  "p": 10,
  "tag": "取整方向",
  "code": "import math\nprint(math.floor(-5.5), math.ceil(-5.5), round(2.5))",
  "a": "-6 -5 2",
  "opts": [
   "-6 -5 2",
   "-6 -5 3",
   "-5 -6 3",
   "-5 -5 2"
  ],
  "why": "floor 向下、ceil 向上。2.5 到 2 和 3 的距离相同，round 取偶数 2。",
  "hint": "在数轴上找相邻的两个整数。",
  "ask": "以下代码的输出结果是什么？",
  "kind": "单选题",
  "test": 0
 },
 {
  "t": 4,
  "p": 10,
  "tag": "随机抽样",
  "code": "import random\npool = range(1, 34)",
  "a": "random.sample(pool, 6)",
  "opts": [
   "random.choice(pool)",
   "random.randint(1, 33)",
   "random.choices(pool, k=6)",
   "random.sample(pool, 6)"
  ],
  "why": "sample 从这组互异的值中不放回地抽样。choices 允许重复，其余两项只返回一个数。",
  "hint": "检查结果长度和能否重复。",
  "ask": "要从 1 到 33 中等概率抽出 6 个互不重复的整数，应选择什么？",
  "kind": "单选题",
  "test": 0
 },
 {
  "t": 4,
  "p": 9,
  "tag": "连接字符串",
  "code": "a = [1, 2, 3]\nprint(','.join(a))",
  "a": "print(','.join(map(str, a)))",
  "opts": [
   "print(str(a))",
   "print(a.join(','))",
   "print(','.join(map(str, a)))",
   "print(','.join(str(a)))"
  ],
  "why": "join 的每个元素都必须是字符串。map(str, a) 逐项转换，str(a) 则把整个列表变成一串带括号的文本。",
  "hint": "要转换的是每一项。",
  "ask": "要输出 1,2,3，怎样修改最后一行？",
  "kind": "改错题",
  "test": 0
 },
 {
  "t": 5,
  "p": 10,
  "tag": "开头匹配",
  "code": "import re\ns = 'id=42'\nprint(re.match(r'\\d+', s), re.search(r'\\d+', s).group())",
  "a": "None 42",
  "opts": [
   "None None",
   "id 42",
   "42 42",
   "None 42"
  ],
  "why": "match 从下标 0 开始，首字符 i 不是数字。search 向后找到第一个连续数字串 42。",
  "hint": "注意目标数字的位置。",
  "ask": "以下代码的输出结果是什么？",
  "kind": "单选题",
  "test": 0
 },
 {
  "t": 5,
  "p": 11,
  "tag": "捕获组编号",
  "code": "import re\nm = re.search(r'((\\d+)-(\\d+))', 'tel:010-123')\nprint(m.group(1), m.group(2, 3))",
  "a": "010-123 ('010', '123')",
  "opts": null,
  "why": "按左括号出现顺序编号，最外层是组 1，区号和其余数字是组 2、3，同时取两个组返回元组。",
  "hint": "从左往右给每个捕获组的左括号编号。",
  "ask": "写出程序的完整输出。",
  "kind": "写输出",
  "test": 0
 },
 {
  "t": 5,
  "p": 10,
  "tag": "非贪婪匹配",
  "code": "import re\nprint(re.findall(r'<.*?>', '<a><b>'))",
  "a": "['<a>', '<b>']",
  "opts": null,
  "why": "*? 尽量少地匹配，遇到第一个能结束模式的 > 就停止。两次匹配分别得到两个标签。",
  "hint": "比较 .* 与 .*?。",
  "ask": "写出程序的完整输出。",
  "kind": "写输出",
  "test": 0
 },
 {
  "t": 5,
  "p": 10,
  "tag": "全串校验",
  "code": "import re\nok = re.____(r'\\d{4}', text) is not None",
  "a": "fullmatch",
  "opts": null,
  "why": "fullmatch 要求整个 text 都匹配。match 仍可能放过后面带多余字符的输入。",
  "hint": "试想 1234a 能否通过。",
  "ask": "填入函数名，要求字符串必须完全由 4 位数字组成。",
  "kind": "填空题",
  "test": 0
 },
 {
  "t": 5,
  "p": 11,
  "tag": "搜索位置",
  "code": "import re\npat = re.compile(r'\\d+')\npos = 0\nwhile True:\n    m = pat.【1】(text, pos)\n    if not m: break\n    print(m.group())\n    pos = m.【2】()",
  "a": [
   "search",
   "end"
  ],
  "opts": [
   [
    "search",
    "findall",
    "match"
   ],
   [
    "span",
    "start",
    "end"
   ]
  ],
  "why": "search 从 pos 向后寻找。end 给出本次匹配的右开边界。此模式至少匹配一位数字，因此位置必然推进。",
  "hint": "一个空负责跨过非数字，另一个空负责推进起点。",
  "ask": "逐段输出文本中的数字串，每次从上次匹配结束处继续。",
  "kind": "填空题",
  "test": 0
 },
 {
  "t": 5,
  "p": 21,
  "tag": "正则勘误",
  "code": "import re\ns = '01,C,2022-04-01 02,T,2022-04-01'\nr = re.findall(r'((\\d+),([CT]),([\\d-]+))', s)\nprint(r[1][2])",
  "a": "T",
  "opts": [
   "02",
   "C",
   "2022-04-01",
   "T"
  ],
  "why": "r[1] 取第二条记录。每个元组依次包含整条、编号、类别、日期，元组下标 2 对应类别 T。",
  "hint": "分两次索引，先确定记录，再看元组中的字段。",
  "ask": "以下代码的输出结果是什么？",
  "kind": "单选题",
  "test": 0
 },
 {
  "t": 6,
  "p": 12,
  "tag": "修改与重新绑定",
  "code": "def change(x):\n    x.append(3)\n    x = [9]\na = [1, 2]\nchange(a)\nprint(a)",
  "a": "[1, 2, 3]",
  "opts": [
   "[1, 2, 3]",
   "[1, 2]",
   "[1, 2, 3, 9]",
   "[9]"
  ],
  "why": "append 直接修改共享列表。随后局部名字 x 重新绑定，a 仍指向原列表。",
  "hint": "先画出实参和形参指向的对象。",
  "ask": "以下代码的输出结果是什么？",
  "kind": "单选题",
  "test": 0
 },
 {
  "t": 6,
  "p": 12,
  "tag": "可变参数",
  "code": "def f(a, *args, **kw):\n    print(a, args, kw)\nf(1, 2, 3, x=4)",
  "a": "1 (2, 3) {'x': 4}",
  "opts": null,
  "why": "a 绑定第一个位置参数，剩余位置参数打包成元组，额外关键字参数打包成字典。",
  "hint": "写出元组和字典各自的括号。",
  "ask": "写出程序的完整输出。",
  "kind": "写输出",
  "test": 0
 },
 {
  "t": 6,
  "p": 13,
  "tag": "递归基例",
  "code": "def f(n):\n    if n <= 1: return 1\n    return n * f(n - 2)\nprint(f(6))",
  "a": "48",
  "opts": null,
  "why": "依次展开为 6 × 4 × 2 × f(0)，基例返回 1。",
  "hint": "每轮减少 2。",
  "ask": "写出程序的完整输出。",
  "kind": "写输出",
  "test": 0
 },
 {
  "t": 6,
  "p": 12,
  "tag": "局部变量",
  "code": "x = 88\ndef f():\n    print(x)\n    x = 1\nf()",
  "a": "抛出 UnboundLocalError",
  "opts": [
   "输出 88",
   "输出 None",
   "抛出 UnboundLocalError",
   "输出 1"
  ],
  "why": "函数中有对 x 的赋值且没有全局声明，x 被视作局部变量，第一行读取时还未绑定。",
  "hint": "先确定 x 的作用域，再按执行顺序检查。",
  "ask": "调用 f 时会发生什么？",
  "kind": "单选题",
  "test": 0
 },
 {
  "t": 6,
  "p": 12,
  "tag": "外层变量",
  "code": "def outer():\n    n = 0\n    def inner():\n        【1】 n\n        n += 1\n    inner()\n    inner()\n    【2】 n\nprint(outer())",
  "a": [
   "nonlocal",
   "return"
  ],
  "opts": [
   [
    "del",
    "global",
    "nonlocal"
   ],
   [
    "yield",
    "return",
    "print"
   ]
  ],
  "why": "n 位于外层函数，用 nonlocal 引用。outer 需要将累加值返回给 print，不能只在函数内部打印。",
  "hint": "n 并未定义在模块级。",
  "ask": "让 inner 每次更新 outer 的 n，最终打印 2。",
  "kind": "填空题",
  "test": 0
 },
 {
  "t": 7,
  "p": 13,
  "tag": "异常类型",
  "code": "B = [1, 2, 3]\ntry:\n    print(b[3])\nexcept IndexError: print('index')\nexcept NameError: print('name')\nfinally: print('exit')",
  "a": "name\nexit",
  "opts": [
   "index\nexit",
   "name\nexit",
   "3\nexit",
   "exit"
  ],
  "why": "变量名区分大小写。读取 b 时已经触发 NameError，程序没有执行下标访问。finally 随后执行。",
  "hint": "检查访问列表时的字母大小写。",
  "ask": "以下代码的输出结果是什么？",
  "kind": "单选题",
  "test": 0
 },
 {
  "t": 7,
  "p": 13,
  "tag": "正常执行",
  "code": "try:\n    n = int('4')\nexcept ValueError:\n    print('bad')\nelse:\n    print(12 // n)\nfinally:\n    print('end')",
  "a": "3\nend",
  "opts": null,
  "why": "转换成功，因此进入 else，打印整数商 3。离开前执行 finally，再打印 end。",
  "hint": "先判断 try 的语句是否会出错。",
  "ask": "写出程序的完整输出。",
  "kind": "写输出",
  "test": 0
 },
 {
  "t": 7,
  "p": 14,
  "tag": "断点调试",
  "code": "x = 5\ny = calc(x)\nprint(y)",
  "a": "Step Into",
  "opts": [
   "Step Over",
   "Continue",
   "Step Out",
   "Step Into"
  ],
  "why": "Step Into 进入本次调用。Step Over 把调用当作一步执行，Step Out 则运行到当前函数返回。",
  "hint": "目标是在被调函数内部暂停。",
  "ask": "程序在第 2 行执行前暂停。想逐行观察 calc 内部，应选哪种调试操作？",
  "kind": "单选题",
  "test": 0
 },
 {
  "t": 7,
  "p": 13,
  "tag": "异常捕获",
  "code": "try:\n    print(100 / int(input()))\nexcept 【1】:\n    print(\"不是整数\")\nexcept 【2】:\n    print(\"除数为零\")",
  "a": [
   "ValueError",
   "ZeroDivisionError"
  ],
  "opts": [
   [
    "KeyError",
    "TypeError",
    "ValueError"
   ],
   [
    "IndexError",
    "ZeroDivisionError",
    "AttributeError"
   ]
  ],
  "why": "abc 在转换阶段失败，0 转换成功后在除法阶段失败。except 只执行第一个匹配的分支。",
  "hint": "按表达式从内到外的顺序定位异常。",
  "ask": "分别捕获输入 abc 和输入 0 引发的异常。",
  "kind": "填空题",
  "test": 0
 },
 {
  "t": 8,
  "p": 14,
  "tag": "文件指针",
  "code": "from io import StringIO\nf = StringIO('ab\\ncd')\nprint(f.read(2), repr(f.read()), repr(f.read()))",
  "a": "ab '\\ncd' ''",
  "opts": [
   "ab '\\ncd' ''",
   "ab 'cd' ''",
   "ab '\\ncd' '\\ncd'",
   "ab 'ab\\ncd' ''"
  ],
  "why": "第一次读走 a、b，换行符仍在。第二次读到末尾，再读只会得到空字符串。repr 让换行符可见。",
  "hint": "跟踪文件指针，注意 read(2) 没有读走换行符。",
  "ask": "以下代码的输出结果是什么？",
  "kind": "单选题",
  "test": 0
 },
 {
  "t": 8,
  "p": 14,
  "tag": "追加模式",
  "code": "with open('log.txt', mode, encoding='utf-8') as f:\n    f.write('ok\\n')",
  "a": "'a'",
  "opts": [
   "'w'",
   "'w+'",
   "'r'",
   "'a'"
  ],
  "why": "a 以追加方式写入。w 和 w+ 在打开时就清空文件，r 为只读。",
  "hint": "排除打开即清空的模式。",
  "ask": "保留文件原有内容并在末尾写入新记录，文件不存在时自动新建。应选哪种模式？",
  "kind": "单选题",
  "test": 0
 },
 {
  "t": 8,
  "p": 15,
  "tag": "JSON 往返",
  "code": "import json\ns = json.dumps({1: (True, None)})\nprint(json.loads(s))",
  "a": "{'1': [True, None]}",
  "opts": null,
  "why": "JSON 对象的键是字符串，元组编码为数组，读回后成为列表。布尔值和空值转回 Python 的 True 和 None。",
  "hint": "区分 JSON 文本与反序列化后的 Python 对象。",
  "ask": "写出程序的完整输出。",
  "kind": "写输出",
  "test": 0
 },
 {
  "t": 8,
  "p": 15,
  "tag": "CSV 读取",
  "code": "import csv\nwith open('s.csv', newline='') as f:\n    rows = csv.reader(f)\n    【1】(rows)\n    for row in rows:\n        print(【2】(row[2]))",
  "a": [
   "next",
   "float"
  ],
  "opts": [
   [
    "len",
    "list",
    "next"
   ],
   [
    "float",
    "str",
    "int"
   ]
  ],
  "why": "next 只消费表头。csv.reader 默认给出字符串列表，有小数时用 float。list 会消耗所有剩余行。",
  "hint": "先消费一行，再把字段转换成数值。",
  "ask": "跳过表头，输出每条记录的第三列分数，分数可能带有小数。",
  "kind": "填空题",
  "test": 0
 },
 {
  "t": 8,
  "p": 21,
  "tag": "文件异常返回",
  "code": "def load(path):\n    try:\n        with open(path) as f:\n            return {'Name': path, 'Times': f.read()}\n    except OSError:\n        return None\nd = load('a.txt')\nprint(d['Name'], d['Times'])",
  "a": "return {'Name': path, 'Times': 'N/A'}",
  "opts": [
   "return {}",
   "return {'Times': []}",
   "return {'Name': path, 'Times': 'N/A'}",
   "return path"
  ],
  "why": "下游代码约定返回含 Name 和 Times 的字典。失败时也要满足这个约定，否则会再次触发 TypeError 或 KeyError。",
  "hint": "观察调用者使用了哪些键。",
  "ask": "读取失败时仍要让两个下标访问都成功，应将 return None 改成什么？",
  "kind": "改错题",
  "test": 0
 },
 {
  "t": 9,
  "p": 16,
  "tag": "模块入口",
  "code": "if ____ == \"__main__\":\n    main()",
  "a": "__name__",
  "opts": null,
  "why": "脚本直接运行时 __name__ 为 \"__main__\"，被导入时通常为模块名。",
  "hint": "这个特殊名字的两侧各有两个下划线。",
  "ask": "填入特殊变量名，确保只有直接运行此脚本时才调用 main。",
  "kind": "填空题",
  "test": 0
 },
 {
  "t": 9,
  "p": 16,
  "tag": "导入别名",
  "code": "from math import sqrt as root\nprint(root(81))",
  "a": "9.0",
  "opts": [
   "9",
   "81",
   "9.0",
   "NameError"
  ],
  "why": "as 将导入的函数绑定到 root。math.sqrt 返回浮点数，即使结果恰好是整数。",
  "hint": "注意浮点数的显示。",
  "ask": "以下代码的输出结果是什么？",
  "kind": "单选题",
  "test": 0
 },
 {
  "t": 9,
  "p": 16,
  "tag": "模块分工",
  "code": "",
  "a": "读取并保存成绩文件",
  "opts": [
   "安排主程序调用顺序",
   "读取并保存成绩文件",
   "计算平均成绩",
   "展示输入菜单"
  ],
  "why": "storage 处理持久化读写，界面由 ui 负责，计算逻辑属于 manager，主流程由 main 调度。",
  "hint": "区分数据读写与数据计算。",
  "ask": "按笔记的分层方式，哪项任务应该由 storage 模块承担？",
  "kind": "单选题",
  "test": 0
 },
 {
  "t": 10,
  "p": 16,
  "tag": "分组求和",
  "code": "import pandas as pd\ndf = pd.DataFrame({'p':['A','B','A'], 'mb':[2,4,3]})\ns = df.groupby('p')['mb'].sum()\nprint(s.idxmax(), s.max())",
  "a": "A 5",
  "opts": [
   "A 5",
   "5 A",
   "A 3",
   "B 4"
  ],
  "why": "A 组总量为 2 + 3，B 组为 4。idxmax 返回最大值所在的索引，max 返回最大值。",
  "hint": "先手算两组的和。",
  "ask": "以下代码的输出结果是什么？",
  "kind": "单选题",
  "test": 0
 },
 {
  "t": 10,
  "p": 16,
  "tag": "重复与缺失",
  "code": "import pandas as pd\ndf = pd.DataFrame({'x': [1, 1, None, 2]})\ndf = df.drop_duplicates()\nprint(df.shape, df['x'].count())",
  "a": "(3, 1) 2",
  "opts": null,
  "why": "去掉一条重复记录后有 3 行 1 列。count 排除缺失值，只统计两个有效值。",
  "hint": "shape 包含缺失值所在行，count 会略过缺失值。",
  "ask": "写出程序的完整输出。",
  "kind": "写输出",
  "test": 0
 },
 {
  "t": 10,
  "p": 16,
  "tag": "去重方法",
  "code": "df = df.____(subset=['学号', '科目'])",
  "a": "drop_duplicates",
  "opts": null,
  "why": "subset 列出判断重复的列，默认保留首条。dropna 则用于删除缺失值。",
  "hint": "要删除整行重复记录。",
  "ask": "填入方法名，按照学号和科目的组合去重。",
  "kind": "填空题",
  "test": 0
 },
 {
  "t": 10,
  "p": 17,
  "tag": "填补缺失值",
  "code": "col = 'Traffic_MB'\ndf[col].fillna(0)",
  "a": "df[col] = df[col].fillna(0).astype(int)",
  "opts": [
   "df[col] = df[col].dropna()",
   "df[col].astype(int).fillna(0)",
   "df[col].fillna(0)",
   "df[col] = df[col].fillna(0).astype(int)"
  ],
  "why": "先补缺失再转为整数，最后写回原列。这样输出 650，不会保留 650.0 的小数部分。",
  "hint": "检查缺失值处理顺序和方法返回值的去向。",
  "ask": "要求缺失值变为 0，并将整列保存为整数。应怎样修改最后一行？",
  "kind": "改错题",
  "test": 0
 },
 {
  "t": 10,
  "p": 16,
  "tag": "排序与导出",
  "code": "top = df.sort_values('Sales', ascending=【1】).head(5)\ntop.to_csv('top.csv', index=【2】)",
  "a": [
   "False",
   "False"
  ],
  "opts": [
   [
    "True",
    "False"
   ],
   [
    "True",
    "False"
   ]
  ],
  "why": "最高的排在前面，需要降序。index=False 只写数据列，不导出额外索引。",
  "hint": "两个参数分别控制升序和是否保留索引。",
  "ask": "取销售额最高的 5 行并导出，不额外写入行索引。",
  "kind": "填空题",
  "test": 0
 },
 {
  "t": 10,
  "p": 17,
  "tag": "图形选择",
  "code": "x, y = df['bill'], df['tip']",
  "a": "plt.scatter(x, y)",
  "opts": [
   "plt.scatter(x, y)",
   "plt.hist(x)",
   "plt.pie(y)",
   "plt.bar(['总计'], [y.sum()])"
  ],
  "why": "散点图中每一行对应一个点，横坐标是账单，纵坐标是小费。直方图只描述单个变量的分布。",
  "hint": "每条记录需要同时保留两个数值。",
  "ask": "想观察总账单与小费两个数值变量的关联，应选哪种图？",
  "kind": "单选题",
  "test": 0
 },
 {
  "t": 10,
  "p": 16,
  "tag": "数据合并",
  "code": "",
  "a": "pd.merge(a, b, on='学号')",
  "opts": [
   "pd.merge(a, b, on='学号')",
   "pd.concat([a, b], axis=1)",
   "pd.concat([a, b])",
   "a.drop_duplicates()"
  ],
  "why": "merge 默认做内连接，按指定列配对。concat 沿指定轴拼接，横向拼接默认按索引对齐。",
  "hint": "需要按某一列的值配对。",
  "ask": "两张表都含有学号，想按相同学号匹配并保留双方共有的学生。使用哪一项？",
  "kind": "单选题",
  "test": 0
 },
 {
  "t": 10,
  "p": 17,
  "tag": "异常值判定",
  "code": "q1, q3 = 10, 18\nupper = q3 + 1.5 * (q3 - q1)\nprint([x for x in [18, 29, 30, 31] if x > upper])",
  "a": "[31]",
  "opts": [
   "[]",
   "[29, 30, 31]",
   "[31]",
   "[30, 31]"
  ],
  "why": "四分位距为 8，上界为 18 + 12 = 30。严格超过上界时才会选中。",
  "hint": "留意大于和大于等于的区别。",
  "ask": "以下代码的输出结果是什么？",
  "kind": "单选题",
  "test": 0
 },
 {
  "t": 12,
  "p": 20,
  "tag": "流程图",
  "code": "",
  "a": "菱形",
  "opts": [
   "菱形",
   "矩形",
   "圆角框",
   "平行四边形"
  ],
  "why": "菱形表示条件判断，平行四边形表示输入输出，矩形表示处理，圆角框用于起止。",
  "hint": "这个节点会产生两个不同分支。",
  "ask": "流程图中，判断 n 是否大于 0 的节点应使用哪种形状？",
  "kind": "单选题",
  "test": 0
 },
 {
  "t": 12,
  "p": 20,
  "tag": "响应处理",
  "code": "r = requests.get(url, timeout=5)\n____\ndata = r.json()",
  "a": "r.raise_for_status()",
  "opts": [
   "print(r.status_code)",
   "r.text",
   "r.raise_for_status()",
   "r.json()"
  ],
  "why": "raise_for_status 会对 4xx 和 5xx 响应抛出 HTTPError。打印状态码本身不会中断流程。",
  "hint": "选择主动检查响应状态的方法。",
  "ask": "要让 HTTP 404 等错误在解析 JSON 前触发异常，应补哪一行？",
  "kind": "单选题",
  "test": 0
 },
 {
  "t": 12,
  "p": 20,
  "tag": "边界测试",
  "code": "",
  "a": "2023、2024、1900、2000",
  "opts": [
   "2021、2022、2023、2025",
   "2023、2024、1900、2000",
   "2004、2008、2012、2016",
   "1900、2100、2200、2300"
  ],
  "why": "第一组覆盖普通平年、普通闰年、不能被 400 整除的世纪年和能被 400 整除的世纪年。",
  "hint": "应覆盖所有判断分支。",
  "ask": "AI 生成了闰年判断函数。下列哪组测试最能检验普通年份和世纪年的不同规则？",
  "kind": "单选题",
  "test": 0
 },
 {
  "t": 11,
  "p": 19,
  "tag": "汉明距离",
  "code": "def hamming(n, m):\n    a, b = bin(n)[2:], bin(m)[2:]\n    w = 【1】(len(a), len(b))\n    a, b = a.【2】(w), b.【2】(w)\n    return sum(x 【3】 y for x, y in zip(a, b))",
  "a": [
   "max",
   "zfill",
   "!="
  ],
  "opts": [
   [
    "min",
    "sum",
    "max"
   ],
   [
    "strip",
    "ljust",
    "zfill"
   ],
   [
    ">",
    "==",
    "!="
   ]
  ],
  "why": "以较长串为准，左侧补零后逐位比较，True 作为 1 求和。例如 5 和 3 是 101 和 011，距离为 2。",
  "hint": "先确保最低位对齐，再统计不同位。",
  "ask": "补全函数，计算两个非负整数的二进制表示中不同位的个数。",
  "kind": "编程题",
  "test": 0
 },
 {
  "t": 11,
  "p": 19,
  "tag": "最大跨度",
  "code": "def maxspan(s):\n    return 【1】(s.【2】(c) - s.【3】(c) for c in set(s))",
  "a": [
   "max",
   "rfind",
   "find"
  ],
  "opts": [
   [
    "min",
    "sum",
    "max"
   ],
   [
    "count",
    "rfind",
    "find"
   ],
   [
    "find",
    "rfind",
    "count"
   ]
  ],
  "why": "对每个字符用末次下标减首次下标，再取最大值。例如 abca 中 a 的跨度为 3。",
  "hint": "同一个字符只出现一次时，跨度应为 0。",
  "ask": "对非空字符串，返回同一字符最后与首次出现位置差的最大值。",
  "kind": "编程题",
  "test": 0
 },
 {
  "t": 11,
  "p": 19,
  "tag": "成对数字差",
  "code": "def maxdiff(s):\n    return 【1】(abs(int(s[i]) - int(s[i+1]))\n               for i in range(0, 【2】, 【3】))",
  "a": [
   "max",
   "len(s)-1",
   "2"
  ],
  "opts": [
   [
    "max",
    "min",
    "sum"
   ],
   [
    "len(s)-2",
    "len(s)+1",
    "len(s)-1"
   ],
   [
    "3",
    "2",
    "1"
   ]
  ],
  "why": "每次跳过两位，i 最大为 len(s)-2。range 右边界写 len(s)-1，奇数长度时最后一位自然被跳过。",
  "hint": "用 1234 和 12345 分别检查下标。",
  "ask": "数字串至少两位。比较下标 0 和 1、2 和 3 等相邻对，取绝对差最大值，忽略末尾未配对的数字。",
  "kind": "编程题",
  "test": 0
 },
 {
  "t": 11,
  "p": 18,
  "tag": "成绩分组",
  "code": "def grade(scores):\n    d = {'A': [], 'B': []}\n    for name, s in sorted(scores.items(),\n            key=lambda x: 【1】, reverse=【2】):\n        k = 'A' if s 【3】 90 else 'B'\n        d[k].append(name)\n    return d",
  "a": [
   "x[1]",
   "True",
   ">="
  ],
  "opts": [
   [
    "x[0]",
    "len(x)",
    "x[1]"
   ],
   [
    "True",
    "False"
   ],
   [
    "<",
    ">",
    ">="
   ]
  ],
  "why": "items 给出姓名与分数的二元组，按第二项降序后再分组。恰好 90 分也属于 A。",
  "hint": "按分数排序，再检查 90 这个边界。",
  "ask": "按成绩降序遍历学生，将 90 分及以上归为 A，其他归为 B，返回两组姓名。",
  "kind": "编程题",
  "test": 0
 },
 {
  "t": 11,
  "p": 18,
  "tag": "一元二次方程",
  "code": "def roots(a, b, c):\n    delta = 【1】\n    if delta < 0: return []\n    if delta == 0: return [【2】]\n    d = 【3】\n    return [(-b+d)/(2*a), (-b-d)/(2*a)]",
  "a": [
   "b*b - 4*a*c",
   "-b/(2*a)",
   "delta**0.5"
  ],
  "opts": [
   [
    "b*b + 4*a*c",
    "b - 4*a*c",
    "b*b - 4*a*c"
   ],
   [
    "-b/(2*a)",
    "-b/2*a",
    "b/(2*a)"
   ],
   [
    "delta/2",
    "delta**0.5",
    "delta**2"
   ]
  ],
  "why": "判别式为 b²−4ac。重根的分母整体是 2a，两个实根分别取判别式平方根的正负值。",
  "hint": "用 a 不等于 1 的情况检查分母括号。",
  "ask": "设 a 非零，补全函数，依次处理无实根、重根与两个不同实根。",
  "kind": "编程题",
  "test": 0
 },
 {
  "t": 11,
  "p": 20,
  "tag": "最快成绩",
  "code": "def fastest(times):\n    clean = [t.replace('-', '.').【1】(':', '.') for t in times]\n    return 【2】(【3】(clean))[:3]",
  "a": [
   "replace",
   "sorted",
   "set"
  ],
  "opts": [
   [
    "replace",
    "join",
    "split"
   ],
   [
    "sorted",
    "tuple",
    "list"
   ],
   [
    "set",
    "tuple",
    "list"
   ]
  ],
  "why": "先把两种分隔符统一，集合去重，升序排列后取前三个。这里每一段都固定宽度，所以字符串顺序和用时顺序一致。",
  "hint": "先统一表示形式，避免同一成绩被算两次。",
  "ask": "成绩为固定格式的一位分钟和两位秒数，如 2:03 或 2-03。统一为点分隔，取最快的三个不同成绩。",
  "kind": "编程题",
  "test": 0
 },
 {
  "t": 11,
  "p": 19,
  "tag": "字符直方图",
  "code": "def plot(items):\n    top = 【1】(v for y, v in items)\n    for y, v in sorted(items, reverse=【2】):\n        print(y, '*' * 【3】(40 * v / top))",
  "a": [
   "max",
   "True",
   "int"
  ],
  "opts": [
   [
    "max",
    "min",
    "sum"
   ],
   [
    "False",
    "True"
   ],
   [
    "str",
    "round",
    "int"
   ]
  ],
  "why": "用最大值作分母得到比例。元组的第一项是年份，降序即可。对正数使用 int 等价于向下取整。",
  "hint": "把最大值代入，星号个数应恰好为 40。",
  "ask": "数据非空且所有数值为正。按年份从新到旧打印星号，最大值对应 40 颗星，其他按比例向下取整。",
  "kind": "编程题",
  "test": 0
 },
 {
  "t": 11,
  "p": 19,
  "tag": "相邻数位统计",
  "code": "def encode(n):\n    s = str(n)\n    table = '低低低低中中中高高高'\n    return ''.join(table[【1】] for a, b in zip(s, 【2】))\n\ndef stat(k):\n    counts = {}\n    for n in range(【3】, 【4】):\n        key = encode(n)\n        counts[key] = 【5】 + 1\n    return counts",
  "a": [
   "abs(int(a)-int(b))",
   "s[1:]",
   "10**(k-1)",
   "10**k",
   "counts.get(key, 0)"
  ],
  "opts": [
   [
    "abs(int(a)-int(b))",
    "int(a)-int(b)",
    "int(a)+int(b)"
   ],
   [
    "s[1:]",
    "s[:-1]",
    "s[::-1]"
   ],
   [
    "10**(k-1)",
    "10**k",
    "k"
   ],
   [
    "10**k",
    "10**k-1",
    "k+1"
   ],
   [
    "counts[key]",
    "counts.get(key, 0)",
    "counts.get(key, 1)"
   ]
  ],
  "why": "错开一位配对得到相邻数字，绝对差作下标。k 位数从 10 的 k−1 次方到 10 的 k 次方减一。首次遇到的编码从 0 累加。",
  "hint": "用 105 验证编码应为低中。k=2 时应统计 90 个数。",
  "ask": "给定至少两位的正整数，按相邻位的绝对差编码。差 0–3 为低、4–6 为中、7–9 为高。再统计所有 k 位数的编码频次，k ≥ 2。",
  "kind": "编程题",
  "test": 0
 },
 {
  "t": 11,
  "p": 15,
  "tag": "最长数字串",
  "code": "import re\ndef longest(path):\n    best, line_no = '', -1\n    with open(path, encoding='utf-8') as f:\n        for i, line in 【1】(f):\n            for item in re.【2】(【3】, line):\n                if len(item) 【4】 len(best):\n                    best, line_no = item, i\n    return 【5】",
  "a": [
   "enumerate",
   "findall",
   "r'[0-9]+'",
   ">",
   "line_no, best"
  ],
  "opts": [
   [
    "list",
    "zip",
    "enumerate"
   ],
   [
    "match",
    "findall",
    "search"
   ],
   [
    "r'[0-9]'",
    "r'[^0-9]+'",
    "r'[0-9]+'"
   ],
   [
    ">=",
    "<",
    ">"
   ],
   [
    "i, item",
    "best, line_no",
    "line_no, best"
   ]
  ],
  "why": "enumerate 从 0 开始编号，findall 配合 + 提取连续数字段。严格大于才替换能保留首次最长项，最后按要求返回行号和内容。",
  "hint": "检查并列、没有数字、连续多位数三种输入。",
  "ask": "逐行检查文本，返回最长连续数字串及从 0 开始的行号，并列取最早出现者。没有数字时返回 (-1, \"\")。",
  "kind": "编程题",
  "test": 0
 },
 {
  "t": 11,
  "p": 17,
  "tag": "网络流量分析",
  "code": "import pandas as pd\nimport matplotlib.pyplot as plt\ndef report(path):\n    df = pd.read_csv(path).【1】()\n    df['MB'] = df['MB'].【2】(0).astype(int)\n    df = df[df['Status'] 【3】 'Failed']\n    s = df.groupby('Protocol')['MB'].【4】()\n    plt.pie(s.values, labels=【5】, autopct='%1.1f%%')\n    plt.show()\n    return s",
  "a": [
   "drop_duplicates",
   "fillna",
   "!=",
   "sum",
   "s.index"
  ],
  "opts": [
   [
    "dropna",
    "drop_duplicates",
    "head"
   ],
   [
    "fillna",
    "replace",
    "astype"
   ],
   [
    "==",
    "!=",
    ">="
   ],
   [
    "mean",
    "count",
    "sum"
   ],
   [
    "s.index",
    "df.index",
    "s.values"
   ]
  ],
  "why": "先去重保留缺失行，再填零并转换类型。布尔条件排除 Failed。求和后的 Series 以协议名为索引，以总流量为值，正好分别作为标签和扇区大小。",
  "hint": "依次检查记录数、缺失值、筛选方向、汇总方式和图例标签。",
  "ask": "读入 CSV 并删除重复行，缺失流量补零转整数，排除失败记录。按协议求总流量，绘制占比饼图。假设协议名完整、总流量为正。",
  "kind": "编程题",
  "test": 0
 }
]