const PY_NOTES = [
 {
  "title": "Introduction to Python",
  "blocks": [
   {
    "t": "p",
    "html": "Python is a high level, interpreted, general purpose language created by Guido van Rossum and first released in 1991. It is used in web development, data science, automation, AI and scripting."
   },
   {
    "t": "list",
    "items": [
     "Readable syntax; indentation defines blocks",
     "Dynamically typed with automatic memory management",
     "Large standard library and many third party packages",
     "Supports procedural, object oriented and functional styles"
    ]
   },
   {
    "t": "code",
    "code": "print(\"Hello, World!\")",
    "stdin": "",
    "args": [],
    "output": "Hello, World!"
   },
   {
    "t": "p",
    "html": "Run a file with <code>python program.py</code> (or <code>python3</code>). Typing <code>python</code> alone opens the interactive shell. Comments start with <code>#</code>."
   }
  ]
 },
 {
  "title": "Variables and data types",
  "blocks": [
   {
    "t": "p",
    "html": "No type declaration is needed. A name refers to an object, and the object carries the type."
   },
   {
    "t": "table",
    "rows": [
     [
      "Type",
      "Example",
      "Mutable"
     ],
     [
      "int",
      "42",
      "No"
     ],
     [
      "float",
      "3.14",
      "No"
     ],
     [
      "bool",
      "True",
      "No"
     ],
     [
      "str",
      "\"hello\"",
      "No"
     ],
     [
      "list",
      "[1, 2]",
      "Yes"
     ],
     [
      "tuple",
      "(1, 2)",
      "No"
     ],
     [
      "set",
      "{1, 2}",
      "Yes"
     ],
     [
      "dict",
      "{\"a\": 1}",
      "Yes"
     ],
     [
      "NoneType",
      "None",
      "No"
     ]
    ]
   },
   {
    "t": "code",
    "code": "x = 10\nprice = 99.5\nname = \"Asha\"\nok = True\nprint(type(x).__name__, type(price).__name__, type(name).__name__, type(ok).__name__)\na, b = 1, 2\na, b = b, a\nprint(a, b)\nprint(int(\"25\") + 5, float(\"2.5\"), str(100) + \"!\")",
    "stdin": "",
    "args": [],
    "output": "int float str bool\n2 1\n30 2.5 100!"
   }
  ]
 },
 {
  "title": "Input and output",
  "blocks": [
   {
    "t": "p",
    "html": "<code>input()</code> always returns a string, so convert it when you need a number. f-strings put values inside text."
   },
   {
    "t": "code",
    "code": "name = input()\nage = int(input())\nprint(f\"{name} will be {age + 1} next year\")\nprint(\"a\", \"b\", \"c\", sep=\"-\", end=\".\\n\")\nprint(f\"{3.14159:.2f} | {42:05d} | {'hi':>6}\")",
    "stdin": "Ravi\n19\n",
    "args": [],
    "output": "Ravi will be 20 next year\na-b-c.\n3.14 | 00042 |     hi"
   }
  ]
 },
 {
  "title": "Operators",
  "blocks": [
   {
    "t": "table",
    "rows": [
     [
      "Group",
      "Operators"
     ],
     [
      "Arithmetic",
      "+ - * / // % **"
     ],
     [
      "Comparison",
      "== != &gt; &lt; &gt;= &lt;="
     ],
     [
      "Logical",
      "and, or, not"
     ],
     [
      "Membership",
      "in, not in"
     ],
     [
      "Identity",
      "is, is not"
     ],
     [
      "Assignment",
      "= += -= *= /= :="
     ]
    ]
   },
   {
    "t": "code",
    "code": "print(17 / 5, 17 // 5, 17 % 5, 2 ** 10)\nprint(1 < 5 < 10)\na = [1, 2]\nb = [1, 2]\nprint(a == b, a is b, 2 in a)\nif (n := len(\"python\")) > 3:\n    print(\"length\", n)",
    "stdin": "",
    "args": [],
    "output": "3.4 3 2 1024\nTrue\nTrue False True\nlength 6"
   },
   {
    "t": "p",
    "html": "<code>==</code> compares values while <code>is</code> checks whether two names refer to the same object."
   }
  ]
 },
 {
  "title": "Strings",
  "blocks": [
   {
    "t": "p",
    "html": "Strings are immutable sequences. Slicing is <code>s[start:stop:step]</code>."
   },
   {
    "t": "code",
    "code": "s = \"Programming\"\nprint(s[0], s[-1], s[0:4], s[::-1])\nprint(s.upper(), s.lower().count(\"m\"))\nwords = \"c,python,java\".split(\",\")\nprint(words, \" | \".join(words))\nprint(\"  trim me  \".strip(), \"abc\".replace(\"a\", \"A\"))",
    "stdin": "",
    "args": [],
    "output": "P g Prog gnimmargorP\nPROGRAMMING 2\n['c', 'python', 'java'] c | python | java\ntrim me Abc"
   }
  ]
 },
 {
  "title": "Conditional statements",
  "blocks": [
   {
    "t": "p",
    "html": "Python uses <code>if</code>, <code>elif</code>, <code>else</code>. Since 3.10 there is also <code>match</code>."
   },
   {
    "t": "code",
    "code": "marks = 76\nif marks >= 90:\n    print(\"Grade O\")\nelif marks >= 75:\n    print(\"Grade A\")\nelse:\n    print(\"Keep going\")\n\nprint(\"even\" if marks % 2 == 0 else \"odd\")\n\nmatch \"sat\":\n    case \"sat\" | \"sun\":\n        print(\"Weekend\")\n    case _:\n        print(\"Weekday\")",
    "stdin": "",
    "args": [],
    "output": "Grade A\neven\nWeekend"
   },
   {
    "t": "p",
    "html": "Zero, empty strings, empty collections and <code>None</code> count as false."
   }
  ]
 },
 {
  "title": "Loops",
  "blocks": [
   {
    "t": "p",
    "html": "<code>for</code> walks over any sequence. <code>range(start, stop, step)</code> produces numbers and stops before <code>stop</code>."
   },
   {
    "t": "code",
    "code": "for i in range(1, 6):\n    print(i, end=\" \")\nprint()\nfor index, fruit in enumerate([\"apple\", \"mango\"], start=1):\n    print(index, fruit)\nn = 1234\ntotal = 0\nwhile n:\n    total += n % 10\n    n //= 10\nprint(\"Digit sum =\", total)\nfor d in range(2, 7):\n    if 7 % d == 0:\n        print(\"not prime\")\n        break\nelse:\n    print(\"7 is prime\")",
    "stdin": "",
    "args": [],
    "output": "1 2 3 4 5 \n1 apple\n2 mango\nDigit sum = 10\n7 is prime"
   },
   {
    "t": "p",
    "html": "<code>break</code> exits, <code>continue</code> skips, <code>pass</code> does nothing. A loop's <code>else</code> runs only if the loop was not broken."
   }
  ]
 },
 {
  "title": "Lists",
  "blocks": [
   {
    "t": "p",
    "html": "A list is an ordered, changeable collection."
   },
   {
    "t": "code",
    "code": "nums = [5, 2, 9]\nnums.append(1)\nnums.insert(0, 7)\nnums.remove(9)\nprint(nums, len(nums))\nprint(sorted(nums), sum(nums), max(nums))\nprint(nums.pop(), nums[1:3])\ncopy = nums[:]\ncopy.reverse()\nprint(nums, copy)",
    "stdin": "",
    "args": [],
    "output": "[7, 5, 2, 1] 4\n[1, 2, 5, 7] 15 7\n1 [5, 2]\n[7, 5, 2] [2, 5, 7]"
   },
   {
    "t": "p",
    "html": "<code>b = a</code> does not copy a list; both names point to the same object. Use <code>a[:]</code> or <code>a.copy()</code>."
   }
  ]
 },
 {
  "title": "Tuples",
  "blocks": [
   {
    "t": "p",
    "html": "A tuple is ordered and cannot be changed. It is used for fixed records and for returning several values."
   },
   {
    "t": "code",
    "code": "point = (3, 4)\nx, y = point\nprint(x, y, point.count(3))\nsingle = (5,)\nfirst, *rest = (1, 2, 3, 4)\nprint(type(single).__name__, first, rest)",
    "stdin": "",
    "args": [],
    "output": "3 4 1\ntuple 1 [2, 3, 4]"
   }
  ]
 },
 {
  "title": "Sets",
  "blocks": [
   {
    "t": "p",
    "html": "A set holds unique values and supports mathematical set operations. Create an empty set with <code>set()</code>, since <code>{}</code> is a dictionary."
   },
   {
    "t": "code",
    "code": "a = {1, 2, 3, 3}\nb = {3, 4}\nprint(a)\nprint(a | b, a & b, a - b, a ^ b)",
    "stdin": "",
    "args": [],
    "output": "{1, 2, 3}\n{1, 2, 3, 4} {3} {1, 2} {1, 2, 4}"
   }
  ]
 },
 {
  "title": "Dictionaries",
  "blocks": [
   {
    "t": "p",
    "html": "A dictionary maps unique keys to values and keeps insertion order."
   },
   {
    "t": "code",
    "code": "marks = {\"Asha\": 91, \"Ravi\": 84}\nmarks[\"Meena\"] = 88\nprint(marks.get(\"Kiran\", \"absent\"))\nfor name, score in marks.items():\n    print(name, score)\nprint(max(marks, key=marks.get))",
    "stdin": "",
    "args": [],
    "output": "absent\nAsha 91\nRavi 84\nMeena 88\nAsha"
   }
  ]
 },
 {
  "title": "Comprehensions",
  "blocks": [
   {
    "t": "p",
    "html": "A comprehension builds a collection in one readable line."
   },
   {
    "t": "code",
    "code": "squares = [n * n for n in range(6)]\nevens = [n for n in range(10) if n % 2 == 0]\nlengths = {w: len(w) for w in [\"c\", \"python\"]}\nunique = {ch for ch in \"banana\"}\nprint(squares, evens)\nprint(lengths, sorted(unique))",
    "stdin": "",
    "args": [],
    "output": "[0, 1, 4, 9, 16, 25] [0, 2, 4, 6, 8]\n{'c': 1, 'python': 6} ['a', 'b', 'n']"
   }
  ]
 },
 {
  "title": "Functions",
  "blocks": [
   {
    "t": "p",
    "html": "Define with <code>def</code>. Parameters can have default values and arguments can be passed by name."
   },
   {
    "t": "code",
    "code": "def area(length, width=1):\n    \"\"\"Return the area of a rectangle.\"\"\"\n    return length * width\n\ndef stats(nums):\n    return min(nums), max(nums)\n\nprint(area(5), area(5, 3), area(width=2, length=4))\nlow, high = stats([4, 8, 1])\nprint(low, high)\nprint(area.__doc__)",
    "stdin": "",
    "args": [],
    "output": "5 15 8\n1 8\nReturn the area of a rectangle."
   },
   {
    "t": "p",
    "html": "Do not use a list or dictionary as a default value. It is created once and shared between calls; use <code>None</code> instead."
   }
  ]
 },
 {
  "title": "args, kwargs and lambda",
  "blocks": [
   {
    "t": "p",
    "html": "<code>*args</code> collects extra positional arguments as a tuple and <code>**kwargs</code> collects keyword arguments as a dictionary. A <code>lambda</code> is a small unnamed function."
   },
   {
    "t": "code",
    "code": "def show(*args, **kwargs):\n    print(args, kwargs)\n\nshow(1, 2, lang=\"Python\")\npeople = [(\"Asha\", 20), (\"Ravi\", 18)]\nprint(sorted(people, key=lambda p: p[1]))\nprint(list(map(lambda n: n * 2, [1, 2, 3])))\nprint(list(filter(lambda n: n > 1, [1, 2, 3])))",
    "stdin": "",
    "args": [],
    "output": "(1, 2) {'lang': 'Python'}\n[('Ravi', 18), ('Asha', 20)]\n[2, 4, 6]\n[2, 3]"
   }
  ]
 },
 {
  "title": "Scope",
  "blocks": [
   {
    "t": "p",
    "html": "Python looks up names in the order Local, Enclosing, Global, Built-in (LEGB)."
   },
   {
    "t": "code",
    "code": "count = 0\n\ndef add():\n    global count\n    count += 1\n\ndef counter():\n    total = 0\n    def step():\n        nonlocal total\n        total += 1\n        return total\n    return step\n\nadd()\ntick = counter()\ntick()\nprint(count, tick())",
    "stdin": "",
    "args": [],
    "output": "1 2"
   }
  ]
 },
 {
  "title": "Recursion",
  "blocks": [
   {
    "t": "p",
    "html": "A function that calls itself needs a base case. Python limits recursion depth (about 1000 by default)."
   },
   {
    "t": "code",
    "code": "def fact(n):\n    return 1 if n <= 1 else n * fact(n - 1)\n\ndef hanoi(n, a, b, c):\n    if n == 0:\n        return 0\n    return hanoi(n - 1, a, c, b) + 1 + hanoi(n - 1, c, b, a)\n\nprint(fact(5), hanoi(3, \"A\", \"B\", \"C\"))",
    "stdin": "",
    "args": [],
    "output": "120 7"
   }
  ]
 },
 {
  "title": "Modules and packages",
  "blocks": [
   {
    "t": "p",
    "html": "A module is a <code>.py</code> file and a package is a folder of modules. Install third party packages with <code>pip install name</code>, preferably inside a virtual environment (<code>python -m venv .venv</code>)."
   },
   {
    "t": "code",
    "code": "import math\nfrom datetime import date\nimport random as r\n\nprint(math.sqrt(144), math.ceil(4.2))\nprint(date(2026, 1, 26).strftime(\"%d %B %Y\"))\nr.seed(1)\nprint(r.choice([\"a\"]))\nif __name__ == \"__main__\":\n    print(\"run directly\")",
    "stdin": "",
    "args": [],
    "output": "12.0 5\n26 January 2026\na\nrun directly"
   }
  ]
 },
 {
  "title": "File handling",
  "blocks": [
   {
    "t": "p",
    "html": "Use <code>with</code> so the file closes automatically. Modes: <code>r</code> read, <code>w</code> write, <code>a</code> append, <code>b</code> binary."
   },
   {
    "t": "code",
    "code": "import json\n\nwith open(\"notes.txt\", \"w\") as f:\n    f.write(\"Python is fun\\nFiles are easy\\n\")\n\nwith open(\"notes.txt\") as f:\n    for line in f:\n        print(\">\", line.strip())\n\ndata = {\"name\": \"Asha\", \"marks\": 91}\ntext = json.dumps(data)\nprint(json.loads(text)[\"marks\"])",
    "stdin": "",
    "args": [],
    "output": "> Python is fun\n> Files are easy\n91"
   }
  ]
 },
 {
  "title": "Exception handling",
  "blocks": [
   {
    "t": "p",
    "html": "Errors raise exceptions. Catch the specific ones you expect. <code>else</code> runs when nothing failed and <code>finally</code> always runs."
   },
   {
    "t": "code",
    "code": "class LowBalance(Exception):\n    pass\n\ndef withdraw(balance, amount):\n    if amount > balance:\n        raise LowBalance(\"not enough money\")\n    return balance - amount\n\ntry:\n    withdraw(100, 500)\nexcept LowBalance as e:\n    print(\"Error:\", e)\nfinally:\n    print(\"done\")\n\ntry:\n    x = int(\"12\")\nexcept ValueError:\n    print(\"bad number\")\nelse:\n    print(x)",
    "stdin": "",
    "args": [],
    "output": "Error: not enough money\ndone\n12"
   }
  ]
 },
 {
  "title": "Classes and objects",
  "blocks": [
   {
    "t": "p",
    "html": "A class is a blueprint and an object is an instance of it. <code>__init__</code> sets up a new object and <code>self</code> refers to that object."
   },
   {
    "t": "code",
    "code": "class Student:\n    college = \"ABC\"\n\n    def __init__(self, name, marks):\n        self.name = name\n        self.marks = marks\n\n    def result(self):\n        return \"Pass\" if self.marks >= 40 else \"Fail\"\n\ns = Student(\"Asha\", 91)\nprint(s.name, s.result(), s.college)",
    "stdin": "",
    "args": [],
    "output": "Asha Pass ABC"
   }
  ]
 },
 {
  "title": "Inheritance and polymorphism",
  "blocks": [
   {
    "t": "p",
    "html": "A child class reuses and extends a parent. Different classes can respond to the same method name in their own way."
   },
   {
    "t": "code",
    "code": "class Animal:\n    def __init__(self, name):\n        self.name = name\n    def speak(self):\n        return \"...\"\n\nclass Dog(Animal):\n    def speak(self):\n        return \"Woof\"\n\nclass Cat(Animal):\n    def speak(self):\n        return \"Meow\"\n\nfor pet in (Dog(\"Bo\"), Cat(\"Mia\")):\n    print(pet.name, pet.speak(), isinstance(pet, Animal))",
    "stdin": "",
    "args": [],
    "output": "Bo Woof True\nMia Meow True"
   },
   {
    "t": "p",
    "html": "Use <code>super().__init__(...)</code> to call the parent's setup."
   }
  ]
 },
 {
  "title": "Encapsulation and special methods",
  "blocks": [
   {
    "t": "p",
    "html": "A leading underscore marks an attribute as internal. <code>@property</code> controls access. Special methods such as <code>__str__</code>, <code>__len__</code> and <code>__add__</code> let objects work with built-in operations."
   },
   {
    "t": "code",
    "code": "class Account:\n    def __init__(self):\n        self._balance = 0\n\n    @property\n    def balance(self):\n        return self._balance\n\n    def deposit(self, amt):\n        if amt <= 0:\n            raise ValueError(\"amount must be positive\")\n        self._balance += amt\n\n    def __str__(self):\n        return f\"Balance: {self._balance}\"\n\na = Account()\na.deposit(500)\nprint(a, a.balance)",
    "stdin": "",
    "args": [],
    "output": "Balance: 500 500"
   }
  ]
 },
 {
  "title": "Iterators and generators",
  "blocks": [
   {
    "t": "p",
    "html": "A generator uses <code>yield</code> to produce values one at a time, which saves memory."
   },
   {
    "t": "code",
    "code": "def countdown(n):\n    while n > 0:\n        yield n\n        n -= 1\n\nprint(list(countdown(3)))\nit = iter([10, 20])\nprint(next(it), next(it))\nprint(sum(x * x for x in range(100)))",
    "stdin": "",
    "args": [],
    "output": "[3, 2, 1]\n10 20\n328350"
   }
  ]
 },
 {
  "title": "Decorators",
  "blocks": [
   {
    "t": "p",
    "html": "A decorator wraps a function to add behaviour without editing it."
   },
   {
    "t": "code",
    "code": "from functools import wraps\n\ndef log(func):\n    @wraps(func)\n    def wrapper(*args):\n        print(\"calling\", func.__name__)\n        return func(*args)\n    return wrapper\n\n@log\ndef add(a, b):\n    return a + b\n\nprint(add(2, 3))",
    "stdin": "",
    "args": [],
    "output": "calling add\n5"
   }
  ]
 },
 {
  "title": "Useful standard library",
  "blocks": [
   {
    "t": "table",
    "rows": [
     [
      "Module",
      "Use"
     ],
     [
      "math, random",
      "mathematics and random values"
     ],
     [
      "datetime, time",
      "dates and timing"
     ],
     [
      "os, pathlib",
      "files and folders"
     ],
     [
      "json, csv",
      "data formats"
     ],
     [
      "collections",
      "Counter, deque, defaultdict"
     ],
     [
      "itertools",
      "efficient looping tools"
     ],
     [
      "re",
      "regular expressions"
     ],
     [
      "sqlite3",
      "small database"
     ]
    ]
   },
   {
    "t": "code",
    "code": "from collections import Counter, deque\nimport re\n\nprint(Counter(\"mississippi\").most_common(2))\nq = deque([1, 2, 3])\nq.popleft()\nprint(list(q))\nprint(re.findall(r\"\\d+\", \"Room 12, floor 3\"))",
    "stdin": "",
    "args": [],
    "output": "[('i', 4), ('s', 4)]\n[2, 3]\n['12', '3']"
   }
  ]
 },
 {
  "title": "Common mistakes",
  "blocks": [
   {
    "t": "table",
    "rows": [
     [
      "Mistake",
      "Fix"
     ],
     [
      "IndentationError",
      "use 4 spaces consistently"
     ],
     [
      "TypeError: str + int",
      "convert with int() or str()"
     ],
     [
      "IndexError",
      "check the list length"
     ],
     [
      "KeyError",
      "use dict.get()"
     ],
     [
      "Mutable default argument",
      "default to None"
     ],
     [
      "Naming a file random.py",
      "it hides the real module"
     ]
    ]
   }
  ]
 },
 {
  "title": "Viva questions",
  "blocks": [
   {
    "t": "table",
    "rows": [
     [
      "Question",
      "Short answer"
     ],
     [
      "Is Python compiled or interpreted?",
      "Source is compiled to bytecode, then run by the interpreter."
     ],
     [
      "List vs tuple?",
      "Lists are mutable, tuples are not."
     ],
     [
      "What is PEP 8?",
      "The official style guide for Python code."
     ],
     [
      "What is self?",
      "The current object, passed to instance methods."
     ],
     [
      "== vs is?",
      "== compares values, is compares identity."
     ],
     [
      "What is a generator?",
      "A function that yields values lazily."
     ],
     [
      "Shallow vs deep copy?",
      "Shallow copies the outer object; deep copies nested objects too."
     ]
    ]
   }
  ]
 }
];
