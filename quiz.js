// Each question: [question, [options], index of correct option]
const QUIZ = {
  c: [
    ["Who developed the C language?", ["James Gosling","Dennis Ritchie","Guido van Rossum","Bjarne Stroustrup"], 1],
    ["Which format specifier prints an int?", ["%f","%c","%d","%s"], 2],
    ["What does &x give?", ["Value of x","Address of x","Size of x","Type of x"], 1],
    ["Array indexing in C starts at", ["0","1","-1","any number"], 0],
    ["Which function releases heap memory?", ["delete","remove","free","clear"], 2],
    ["Which loop always runs at least once?", ["for","while","do while","none"], 2],
    ["A C string ends with", ["a newline","'\\0'","a space","a full stop"], 1],
    ["Which function compares two strings?", ["strcmp","strcpy","strlen","strcat"], 0],
    ["Members of a union", ["have separate memory","share memory","must be int","cannot be changed"], 1],
    ["What is the value of 7 / 2 with ints?", ["3.5","4","3","2"], 2]
  ],
  py: [
    ["Who created Python?", ["Dennis Ritchie","Guido van Rossum","Ken Thompson","James Gosling"], 1],
    ["Which of these is immutable?", ["list","dict","set","tuple"], 3],
    ["What does input() return?", ["int","str","float","bool"], 1],
    ["What is 17 // 5?", ["3.4","2","3","4"], 2],
    ["Which keyword defines a function?", ["func","def","function","fn"], 1],
    ["How do you make an empty set?", ["{}","[]","set()","()"], 2],
    ["Which keyword makes a generator?", ["yield","return","async","give"], 0],
    ["What is range(1, 4) as a list?", ["[1,2,3,4]","[1,2,3]","[0,1,2,3]","[2,3,4]"], 1],
    ["Which block always runs after try?", ["else","except","finally","raise"], 2],
    ["self refers to", ["the class","the current object","the parent","the module"], 1]
  ]
};
