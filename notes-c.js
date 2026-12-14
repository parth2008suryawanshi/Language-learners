const C_NOTES = [
 {
  "title": "Introduction to C",
  "blocks": [
   {
    "t": "p",
    "html": "C is a general purpose, procedural, compiled language created by Dennis Ritchie at Bell Labs in 1972. Operating systems, embedded devices, databases and many language interpreters are written in C."
   },
   {
    "t": "list",
    "items": [
     "Fast and close to hardware",
     "Portable: the same source can be compiled on many machines",
     "Small set of keywords and a rich operator set",
     "Base for C++, Java, C# style syntax"
    ]
   },
   {
    "t": "code",
    "code": "#include <stdio.h>\n\nint main(void) {\n    printf(\"Hello, World!\\n\");\n    return 0;\n}",
    "stdin": "",
    "args": [],
    "output": "Hello, World!"
   },
   {
    "t": "p",
    "html": "<code>#include &lt;stdio.h&gt;</code> adds the input/output declarations. <code>main</code> is where execution starts. <code>return 0</code> tells the operating system the program succeeded."
   }
  ]
 },
 {
  "title": "Compilation and program structure",
  "blocks": [
   {
    "t": "p",
    "html": "A C program passes through four stages before it runs."
   },
   {
    "t": "table",
    "rows": [
     [
      "Stage",
      "What happens",
      "Output"
     ],
     [
      "Preprocessing",
      "Handles #include and #define",
      "expanded source"
     ],
     [
      "Compilation",
      "Translates C to assembly",
      ".s file"
     ],
     [
      "Assembly",
      "Converts assembly to machine code",
      ".o object file"
     ],
     [
      "Linking",
      "Joins object files and libraries",
      "executable"
     ]
    ]
   },
   {
    "t": "p",
    "html": "Compile and run with GCC using <code>gcc program.c -o program</code> and then <code>./program</code> (on Windows, <code>program.exe</code>). Add <code>-Wall -Wextra</code> to see warnings."
   },
   {
    "t": "p",
    "html": "A typical file has: header includes, macros, global declarations, function prototypes, <code>main</code>, and function definitions. Comments are written as <code>// one line</code> or <code>/* many lines */</code>."
   }
  ]
 },
 {
  "title": "Variables and data types",
  "blocks": [
   {
    "t": "p",
    "html": "A variable is a named memory location. It must be declared with a type before use."
   },
   {
    "t": "table",
    "rows": [
     [
      "Type",
      "Typical size",
      "Format",
      "Example"
     ],
     [
      "char",
      "1 byte",
      "%c",
      "'A'"
     ],
     [
      "short",
      "2 bytes",
      "%hd",
      "120"
     ],
     [
      "int",
      "4 bytes",
      "%d",
      "42"
     ],
     [
      "long long",
      "8 bytes",
      "%lld",
      "9000000000"
     ],
     [
      "float",
      "4 bytes",
      "%f",
      "3.14f"
     ],
     [
      "double",
      "8 bytes",
      "%lf",
      "3.14159"
     ]
    ]
   },
   {
    "t": "p",
    "html": "Sizes depend on the compiler and machine, so use <code>sizeof</code> to check. <code>unsigned</code> types hold only zero and positive values."
   },
   {
    "t": "code",
    "code": "#include <stdio.h>\n\nint main(void) {\n    int age = 19;\n    float cgpa = 8.45f;\n    char grade = 'A';\n    printf(\"Age=%d CGPA=%.2f Grade=%c\\n\", age, cgpa, grade);\n    printf(\"int uses %zu bytes\\n\", sizeof(int));\n    return 0;\n}",
    "stdin": "",
    "args": [],
    "output": "Age=19 CGPA=8.45 Grade=A\nint uses 4 bytes"
   },
   {
    "t": "p",
    "html": "Identifier rules: letters, digits and underscore only; cannot start with a digit; case sensitive; cannot be a keyword such as <code>int</code> or <code>while</code>."
   }
  ]
 },
 {
  "title": "Constants and literals",
  "blocks": [
   {
    "t": "p",
    "html": "A constant cannot change after it is set. Use <code>const</code> or <code>#define</code>."
   },
   {
    "t": "code",
    "code": "#include <stdio.h>\n#define PI 3.14159\n\nint main(void) {\n    const int DAYS = 7;\n    printf(\"%.5f %d\\n\", PI, DAYS);\n    printf(\"%d %d %d\\n\", 10, 012, 0x1A);\n    return 0;\n}",
    "stdin": "",
    "args": [],
    "output": "3.14159 7\n10 10 26"
   },
   {
    "t": "p",
    "html": "A leading <code>0</code> means octal and <code>0x</code> means hexadecimal. Escape sequences: <code>\\n</code> new line, <code>\\t</code> tab, <code>\\\\</code> backslash, <code>\\0</code> null character."
   }
  ]
 },
 {
  "title": "Input and output",
  "blocks": [
   {
    "t": "p",
    "html": "<code>printf</code> prints formatted output and <code>scanf</code> reads formatted input. <code>scanf</code> needs the address of the variable, written with <code>&amp;</code>."
   },
   {
    "t": "code",
    "code": "#include <stdio.h>\n\nint main(void) {\n    int a, b;\n    if (scanf(\"%d %d\", &a, &b) != 2) {\n        printf(\"Invalid input\\n\");\n        return 1;\n    }\n    printf(\"Sum = %d\\n\", a + b);\n    return 0;\n}",
    "stdin": "12 30\n",
    "args": [],
    "output": "Sum = 42"
   },
   {
    "t": "p",
    "html": "<code>getchar</code> and <code>putchar</code> handle single characters. <code>fgets</code> reads a whole line safely. Never use <code>gets</code>, which was removed from the language because it can overflow the buffer."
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
      "+ - * / %"
     ],
     [
      "Relational",
      "== != &gt; &lt; &gt;= &lt;="
     ],
     [
      "Logical",
      "&amp;&amp; (and), || (or), !"
     ],
     [
      "Bitwise",
      "&amp; , | , ^ , ~ , &lt;&lt; , &gt;&gt;"
     ],
     [
      "Assignment",
      "= += -= *= /= %="
     ],
     [
      "Other",
      "++ -- ?: sizeof &amp; * . -&gt;"
     ]
    ]
   },
   {
    "t": "code",
    "code": "#include <stdio.h>\n\nint main(void) {\n    int a = 17, b = 5;\n    printf(\"%d %d %d\\n\", a + b, a / b, a % b);\n    int x = 5;\n    int p = x++;\n    int q = ++x;\n    printf(\"p=%d q=%d x=%d\\n\", p, q, x);\n    printf(\"%s\\n\", (a > b) ? \"a is bigger\" : \"b is bigger\");\n    return 0;\n}",
    "stdin": "",
    "args": [],
    "output": "22 3 2\np=5 q=7 x=7\na is bigger"
   },
   {
    "t": "p",
    "html": "Integer division drops the fraction. Precedence: <code>* / %</code> come before <code>+ -</code>, then relational, then logical, then assignment. Use brackets when unsure."
   }
  ]
 },
 {
  "title": "Type conversion",
  "blocks": [
   {
    "t": "p",
    "html": "Implicit conversion happens automatically (int becomes double in mixed arithmetic). Explicit conversion is called casting."
   },
   {
    "t": "code",
    "code": "#include <stdio.h>\n\nint main(void) {\n    int total = 17, count = 4;\n    printf(\"%d\\n\", total / count);\n    printf(\"%.2f\\n\", (double)total / count);\n    printf(\"%d %c\\n\", 'A', 'A' + 2);\n    return 0;\n}",
    "stdin": "",
    "args": [],
    "output": "4\n4.25\n65 C"
   }
  ]
 },
 {
  "title": "Conditional statements",
  "blocks": [
   {
    "t": "p",
    "html": "Use <code>if</code>, <code>else if</code>, <code>else</code> for ranges and <code>switch</code> for fixed values."
   },
   {
    "t": "code",
    "code": "#include <stdio.h>\n\nint main(void) {\n    int marks = 76;\n    if (marks >= 90)      printf(\"Grade O\\n\");\n    else if (marks >= 75) printf(\"Grade A\\n\");\n    else if (marks >= 40) printf(\"Pass\\n\");\n    else                  printf(\"Fail\\n\");\n\n    int day = 2;\n    switch (day) {\n        case 1: printf(\"Monday\\n\"); break;\n        case 2: printf(\"Tuesday\\n\"); break;\n        default: printf(\"Other\\n\");\n    }\n    return 0;\n}",
    "stdin": "",
    "args": [],
    "output": "Grade A\nTuesday"
   },
   {
    "t": "p",
    "html": "Without <code>break</code>, execution falls through into the next case. <code>switch</code> works only with integer and character constants."
   }
  ]
 },
 {
  "title": "Loops",
  "blocks": [
   {
    "t": "p",
    "html": "<code>for</code> is used when the count is known, <code>while</code> checks before each turn, and <code>do while</code> runs at least once."
   },
   {
    "t": "code",
    "code": "#include <stdio.h>\n\nint main(void) {\n    for (int i = 1; i <= 5; i++) printf(\"%d \", i);\n    printf(\"\\n\");\n\n    int n = 1234, sum = 0;\n    while (n > 0) {\n        sum += n % 10;\n        n /= 10;\n    }\n    printf(\"Digit sum = %d\\n\", sum);\n\n    int k = 10;\n    do { printf(\"runs once, k=%d\\n\", k); } while (k < 5);\n    return 0;\n}",
    "stdin": "",
    "args": [],
    "output": "1 2 3 4 5 \nDigit sum = 10\nruns once, k=10"
   },
   {
    "t": "p",
    "html": "Nested loops are used for patterns and matrices."
   }
  ]
 },
 {
  "title": "Jump statements",
  "blocks": [
   {
    "t": "p",
    "html": "<code>break</code> leaves the nearest loop or switch, <code>continue</code> skips to the next turn, <code>return</code> leaves a function and <code>goto</code> jumps to a label (avoid it in normal code)."
   },
   {
    "t": "code",
    "code": "#include <stdio.h>\n\nint main(void) {\n    for (int i = 1; i <= 10; i++) {\n        if (i % 2 == 0) continue;\n        if (i > 7) break;\n        printf(\"%d \", i);\n    }\n    printf(\"\\n\");\n    return 0;\n}",
    "stdin": "",
    "args": [],
    "output": "1 3 5 7"
   }
  ]
 },
 {
  "title": "Functions",
  "blocks": [
   {
    "t": "p",
    "html": "A function is a reusable block with a return type, name and parameters. Declare a prototype if it is defined after its use. C passes arguments by value, so the function gets a copy. Pass a pointer to change the original."
   },
   {
    "t": "code",
    "code": "#include <stdio.h>\n\nint square(int n);\nvoid swap(int *a, int *b);\n\nint main(void) {\n    int x = 3, y = 8;\n    swap(&x, &y);\n    printf(\"x=%d y=%d sq=%d\\n\", x, y, square(x));\n    return 0;\n}\n\nint square(int n) { return n * n; }\n\nvoid swap(int *a, int *b) {\n    int t = *a;\n    *a = *b;\n    *b = t;\n}",
    "stdin": "",
    "args": [],
    "output": "x=8 y=3 sq=64"
   }
  ]
 },
 {
  "title": "Recursion",
  "blocks": [
   {
    "t": "p",
    "html": "A recursive function calls itself. It needs a base case that stops it and a step that moves towards that case."
   },
   {
    "t": "code",
    "code": "#include <stdio.h>\n\nlong long fact(int n) { return n <= 1 ? 1 : n * fact(n - 1); }\nint fib(int n) { return n < 2 ? n : fib(n - 1) + fib(n - 2); }\n\nint main(void) {\n    printf(\"5! = %lld\\n\", fact(5));\n    for (int i = 0; i < 8; i++) printf(\"%d \", fib(i));\n    printf(\"\\n\");\n    return 0;\n}",
    "stdin": "",
    "args": [],
    "output": "5! = 120\n0 1 1 2 3 5 8 13"
   },
   {
    "t": "p",
    "html": "Each call uses stack memory, so very deep recursion causes a stack overflow."
   }
  ]
 },
 {
  "title": "Scope and storage classes",
  "blocks": [
   {
    "t": "table",
    "rows": [
     [
      "Class",
      "Lifetime",
      "Visibility"
     ],
     [
      "auto (default local)",
      "block",
      "block"
     ],
     [
      "register",
      "block",
      "block; a hint to keep in a CPU register"
     ],
     [
      "static local",
      "whole program",
      "block"
     ],
     [
      "static global",
      "whole program",
      "current file"
     ],
     [
      "extern",
      "whole program",
      "across files"
     ]
    ]
   },
   {
    "t": "code",
    "code": "#include <stdio.h>\n\nvoid visit(void) {\n    static int count = 0;\n    count++;\n    printf(\"visit %d\\n\", count);\n}\n\nint main(void) {\n    visit();\n    visit();\n    visit();\n    return 0;\n}",
    "stdin": "",
    "args": [],
    "output": "visit 1\nvisit 2\nvisit 3"
   }
  ]
 },
 {
  "title": "Arrays",
  "blocks": [
   {
    "t": "p",
    "html": "An array stores elements of one type in continuous memory. Indexing starts at 0. C does not check bounds, so reading outside the array is undefined behaviour."
   },
   {
    "t": "code",
    "code": "#include <stdio.h>\n\nint main(void) {\n    int a[] = {42, 7, 19, 3, 25};\n    int n = sizeof a / sizeof a[0];\n    for (int i = 0; i < n - 1; i++)          /* bubble sort */\n        for (int j = 0; j < n - 1 - i; j++)\n            if (a[j] > a[j + 1]) {\n                int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;\n            }\n    for (int i = 0; i < n; i++) printf(\"%d \", a[i]);\n    printf(\"\\n\");\n\n    int m[2][3] = {{1, 2, 3}, {4, 5, 6}};\n    printf(\"m[1][2] = %d\\n\", m[1][2]);\n    return 0;\n}",
    "stdin": "",
    "args": [],
    "output": "3 7 19 25 42 \nm[1][2] = 6"
   }
  ]
 },
 {
  "title": "Strings",
  "blocks": [
   {
    "t": "p",
    "html": "A C string is a <code>char</code> array ending with the null character <code>\\0</code>. Common functions from <code>string.h</code>: <code>strlen</code>, <code>strcpy</code>, <code>strcat</code>, <code>strcmp</code>, <code>strstr</code>."
   },
   {
    "t": "code",
    "code": "#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char name[30] = \"study\";\n    strcat(name, \" notes\");\n    printf(\"%s has %zu characters\\n\", name, strlen(name));\n    printf(\"%d\\n\", strcmp(\"abc\", \"abc\") == 0);\n\n    for (int i = (int)strlen(name) - 1; i >= 0; i--) putchar(name[i]);\n    putchar('\\n');\n    return 0;\n}",
    "stdin": "",
    "args": [],
    "output": "study notes has 11 characters\n1\nseton yduts"
   },
   {
    "t": "p",
    "html": "Compare strings with <code>strcmp</code>, not <code>==</code>. Make the destination large enough, including space for <code>\\0</code>."
   }
  ]
 },
 {
  "title": "Pointers",
  "blocks": [
   {
    "t": "p",
    "html": "A pointer stores the address of another variable. <code>&amp;x</code> gives the address of x and <code>*p</code> reads or writes the value at address p."
   },
   {
    "t": "code",
    "code": "#include <stdio.h>\n\nint main(void) {\n    int x = 10;\n    int *p = &x;\n    int **pp = &p;\n    *p = 25;\n    printf(\"x=%d *p=%d **pp=%d\\n\", x, *p, **pp);\n    int *q = NULL;\n    printf(\"%s\\n\", q == NULL ? \"q points nowhere\" : \"q is set\");\n    return 0;\n}",
    "stdin": "",
    "args": [],
    "output": "x=25 *p=25 **pp=25\nq points nowhere"
   },
   {
    "t": "p",
    "html": "Always initialise pointers. Dereferencing a NULL or freed pointer usually crashes the program."
   }
  ]
 },
 {
  "title": "Pointers and arrays",
  "blocks": [
   {
    "t": "p",
    "html": "An array name converts to a pointer to its first element, so <code>a[i]</code> means <code>*(a + i)</code>. Adding 1 to a pointer moves it by one element, not one byte. Function pointers let you pass behaviour as an argument."
   },
   {
    "t": "code",
    "code": "#include <stdio.h>\n\nint add(int a, int b) { return a + b; }\nint mul(int a, int b) { return a * b; }\nint apply(int (*f)(int, int), int a, int b) { return f(a, b); }\n\nint main(void) {\n    int a[] = {5, 10, 15};\n    for (int *p = a; p < a + 3; p++) printf(\"%d \", *p);\n    printf(\"\\n%d %d\\n\", apply(add, 4, 6), apply(mul, 4, 6));\n    return 0;\n}",
    "stdin": "",
    "args": [],
    "output": "5 10 15 \n10 24"
   }
  ]
 },
 {
  "title": "Dynamic memory",
  "blocks": [
   {
    "t": "p",
    "html": "Memory from the heap stays until you release it. These functions are in <code>stdlib.h</code>."
   },
   {
    "t": "table",
    "rows": [
     [
      "Function",
      "Purpose"
     ],
     [
      "malloc",
      "allocate, contents unset"
     ],
     [
      "calloc",
      "allocate and set to zero"
     ],
     [
      "realloc",
      "resize a block"
     ],
     [
      "free",
      "release a block"
     ]
    ]
   },
   {
    "t": "code",
    "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int n = 5;\n    int *a = malloc(n * sizeof *a);\n    if (a == NULL) return 1;\n    for (int i = 0; i < n; i++) a[i] = (i + 1) * 10;\n\n    int *bigger = realloc(a, 2 * n * sizeof *a);\n    if (bigger == NULL) { free(a); return 1; }\n    a = bigger;\n\n    for (int i = 0; i < n; i++) printf(\"%d \", a[i]);\n    printf(\"\\n\");\n    free(a);\n    return 0;\n}",
    "stdin": "",
    "args": [],
    "output": "10 20 30 40 50"
   },
   {
    "t": "p",
    "html": "Forgetting <code>free</code> causes a memory leak. Using memory after <code>free</code> is a serious bug."
   }
  ]
 },
 {
  "title": "Structures",
  "blocks": [
   {
    "t": "p",
    "html": "A structure groups related values of different types. Use <code>.</code> with a variable and <code>-&gt;</code> with a pointer."
   },
   {
    "t": "code",
    "code": "#include <stdio.h>\n\ntypedef struct {\n    int roll;\n    char name[20];\n    float marks;\n} Student;\n\nvoid show(const Student *s) {\n    printf(\"%d %s %.1f\\n\", s->roll, s->name, s->marks);\n}\n\nint main(void) {\n    Student list[2] = {{1, \"Asha\", 91.5f}, {2, \"Ravi\", 84.0f}};\n    for (int i = 0; i < 2; i++) show(&list[i]);\n    return 0;\n}",
    "stdin": "",
    "args": [],
    "output": "1 Asha 91.5\n2 Ravi 84.0"
   }
  ]
 },
 {
  "title": "Unions, enum and typedef",
  "blocks": [
   {
    "t": "p",
    "html": "Members of a union share the same memory, so only one holds a valid value at a time. An <code>enum</code> names integer constants. <code>typedef</code> creates a short alias for a type."
   },
   {
    "t": "code",
    "code": "#include <stdio.h>\n\nunion Value { int i; float f; };\nenum Color { RED, GREEN, BLUE };\ntypedef unsigned long ulong;\n\nint main(void) {\n    union Value v;\n    v.i = 7;\n    printf(\"%d\\n\", v.i);\n    v.f = 2.5f;\n    printf(\"%.1f\\n\", v.f);\n    enum Color c = BLUE;\n    ulong big = 100000UL;\n    printf(\"%d %lu\\n\", c, big);\n    return 0;\n}",
    "stdin": "",
    "args": [],
    "output": "7\n2.5\n2 100000"
   }
  ]
 },
 {
  "title": "File handling",
  "blocks": [
   {
    "t": "p",
    "html": "Open a file with <code>fopen</code>, check the result, use it, then call <code>fclose</code>."
   },
   {
    "t": "table",
    "rows": [
     [
      "Mode",
      "Meaning"
     ],
     [
      "r",
      "read an existing file"
     ],
     [
      "w",
      "write, erasing old content"
     ],
     [
      "a",
      "append at the end"
     ],
     [
      "r+ / w+ / a+",
      "read and write"
     ],
     [
      "rb / wb",
      "binary modes"
     ]
    ]
   },
   {
    "t": "code",
    "code": "#include <stdio.h>\n\nint main(void) {\n    FILE *f = fopen(\"notes.txt\", \"w\");\n    if (!f) return 1;\n    fprintf(f, \"C is fun\\nFiles are easy\\n\");\n    fclose(f);\n\n    char line[100];\n    f = fopen(\"notes.txt\", \"r\");\n    if (!f) return 1;\n    while (fgets(line, sizeof line, f)) printf(\"> %s\", line);\n    fclose(f);\n    return 0;\n}",
    "stdin": "",
    "args": [],
    "output": "> C is fun\n> Files are easy"
   },
   {
    "t": "p",
    "html": "For binary data use <code>fread</code> and <code>fwrite</code>. Use <code>fseek</code> and <code>ftell</code> to move around in a file."
   }
  ]
 },
 {
  "title": "Preprocessor",
  "blocks": [
   {
    "t": "p",
    "html": "Preprocessor lines start with <code>#</code> and run before compilation. Wrap macro parameters in brackets to avoid precedence surprises."
   },
   {
    "t": "code",
    "code": "#include <stdio.h>\n#define SQUARE(x) ((x) * (x))\n#define DEBUG 1\n\nint main(void) {\n    printf(\"%d\\n\", SQUARE(2 + 3));\n#if DEBUG\n    printf(\"debug mode\\n\");\n#endif\n    return 0;\n}",
    "stdin": "",
    "args": [],
    "output": "25\ndebug mode"
   },
   {
    "t": "p",
    "html": "Header guards (<code>#ifndef NAME_H</code>, <code>#define NAME_H</code>, <code>#endif</code>) stop a header being included twice."
   }
  ]
 },
 {
  "title": "Command line arguments",
  "blocks": [
   {
    "t": "p",
    "html": "<code>argc</code> is the number of arguments and <code>argv</code> holds them as strings. <code>argv[0]</code> is the program name."
   },
   {
    "t": "code",
    "code": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(int argc, char *argv[]) {\n    int sum = 0;\n    for (int i = 1; i < argc; i++) sum += atoi(argv[i]);\n    printf(\"%d numbers, sum %d\\n\", argc - 1, sum);\n    return 0;\n}",
    "stdin": "",
    "args": [
     "4",
     "5",
     "6"
    ],
    "output": "3 numbers, sum 15"
   }
  ]
 },
 {
  "title": "Bit manipulation",
  "blocks": [
   {
    "t": "p",
    "html": "Bitwise operators work on individual bits. They are used for flags, device registers and fast checks."
   },
   {
    "t": "code",
    "code": "#include <stdio.h>\n\nint main(void) {\n    unsigned n = 12;                 /* 1100 */\n    printf(\"%u %u\\n\", n << 1, n >> 2);\n    printf(\"even: %d\\n\", (n & 1) == 0);\n    n |= 1u << 0;                    /* set bit 0 */\n    n &= ~(1u << 3);                 /* clear bit 3 */\n    printf(\"%u\\n\", n);\n    return 0;\n}",
    "stdin": "",
    "args": [],
    "output": "24 3\neven: 1\n5"
   }
  ]
 },
 {
  "title": "Linked lists",
  "blocks": [
   {
    "t": "p",
    "html": "A linked list is a chain of nodes, where each node stores data and a pointer to the next node. It grows easily but has no direct indexing."
   },
   {
    "t": "code",
    "code": "#include <stdio.h>\n#include <stdlib.h>\n\nstruct Node { int data; struct Node *next; };\n\nstruct Node *push(struct Node *head, int value) {\n    struct Node *n = malloc(sizeof *n);\n    if (!n) exit(1);\n    n->data = value;\n    n->next = head;\n    return n;\n}\n\nint main(void) {\n    struct Node *head = NULL;\n    for (int i = 1; i <= 4; i++) head = push(head, i * 11);\n    while (head) {\n        struct Node *t = head;\n        printf(\"%d -> \", t->data);\n        head = t->next;\n        free(t);\n    }\n    printf(\"NULL\\n\");\n    return 0;\n}",
    "stdin": "",
    "args": [],
    "output": "44 -> 33 -> 22 -> 11 -> NULL"
   }
  ]
 },
 {
  "title": "Common errors and debugging",
  "blocks": [
   {
    "t": "table",
    "rows": [
     [
      "Error type",
      "Example"
     ],
     [
      "Syntax error",
      "missing semicolon or bracket"
     ],
     [
      "Linker error",
      "function declared but never defined"
     ],
     [
      "Runtime error",
      "divide by zero, segmentation fault"
     ],
     [
      "Logical error",
      "using = instead of =="
     ]
    ]
   },
   {
    "t": "list",
    "items": [
     "Read the first compiler message first",
     "Compile with -Wall -Wextra",
     "Print variable values to trace a bug",
     "Use gdb or -fsanitize=address for memory bugs"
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
      "Why is C called a middle level language?",
      "It offers high level structure with low level memory access."
     ],
     [
      "Difference between = and == ?",
      "= assigns, == compares."
     ],
     [
      "Call by value vs call by reference?",
      "C passes copies; pointers simulate reference."
     ],
     [
      "malloc vs calloc?",
      "calloc sets memory to zero, malloc does not."
     ],
     [
      "Struct vs union?",
      "Struct members have separate memory, union members share it."
     ],
     [
      "What is a dangling pointer?",
      "A pointer to memory that has been freed or gone out of scope."
     ],
     [
      "while vs do while?",
      "do while runs at least once."
     ]
    ]
   }
  ]
 }
];
