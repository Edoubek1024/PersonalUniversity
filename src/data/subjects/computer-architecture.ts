import { defineSubject } from '../define';

export default defineSubject({
  id: 'computer-architecture',
  title: 'Computer Architecture: From NAND to Tetris',
  category: 'cs',
  tagline:
    'Build a working computer from a single NAND gate, then learn why real machines are fast: pipelines, caches and the bit-level representation of data.',
  description: `A computer is not magic. It is a few hundred thousand copies of one tiny gate, arranged with such care that a stream of bits becomes a running program. The best way to believe this is to build one yourself, and that is what this subject does. Following the *Nand to Tetris* course by Nisan and Schocken, you start with a NAND gate and, module by module, build logic gates, an ALU, registers and RAM, a CPU, and finally a complete general-purpose computer (the Hack platform) in a hardware description language. Alongside the Nand2Tetris HDL, the logic modules teach **Verilog**, the hardware description language of industry and of UIUC's CS 233, so you also describe gates, adders, registers, memories and state machines in Verilog and simulate them. You then write an assembler for Hack, so that programs you write in symbolic assembly run on hardware you designed.

Next to the Hack platform you learn a real instruction set, **MIPS**, as CS 233 and Patterson and Hennessy teach it: you write MIPS assembly with loops, arrays, memory and functions that follow the calling convention, run it in QtSpim, MARS or the simulator built into the lessons, encode it into machine code by hand, and follow it through the single-cycle MIPS datapath. Then you learn why industrial machines are different. Drawing on Patterson and Hennessy, MIT 6.004 and CMU's *Computer Systems: A Programmer's Perspective* (CS:APP), the later modules cover performance measurement, pipelining and hazards, the memory hierarchy and caches, and the exact rules by which integers and floating-point numbers are stored and manipulated, in C and in MIPS instructions, including the overflow and rounding surprises that bite working programmers.

Every lesson here is hands-on: you write and test HDL in the Nand2Tetris simulator and Verilog in a Verilog simulator, write Hack and MIPS assembly, implement the assembler in a language of your choice, run the CS:APP Data Lab and Cache Lab, and measure real hardware with small C programs. By the end you will be able to explain, at every level from transistor to C statement, what your computer does when it executes a line of code.`,
  difficulty: 'intermediate',
  estimatedHours: 116,
  prerequisites: ['programming-fundamentals'],
  recommendedBackground: [
    'Comfort writing small programs in any language (Python is fine for the assembler)',
    'Basic binary and hexadecimal notation',
    'Patience for debugging hardware tests one chip at a time',
  ],
  tags: ['hardware', 'digital-logic', 'Nand2Tetris', 'CS:APP', 'CPU', 'caches', 'floating-point', 'Verilog', 'MIPS'],
  core: true,
  modules: [
    {
      slug: 'boolean-logic-and-gates',
      title: 'Boolean Logic and Gates',
      description:
        'Boolean algebra, the NAND gate as a universal building block, the Hardware Description Language and simulator, and the elementary and multi-bit gates of Nand2Tetris Project 1. Verilog is introduced alongside: modules, wires, gate primitives, assign, and testbenches run with Icarus Verilog.',
      lessons: [
        {
          slug: 'boolean-algebra-and-nand',
          title: 'Boolean algebra and the universal NAND gate',
          summary:
            'Truth tables, Boolean expressions, canonical forms, and the proof that every Boolean function can be built from NAND alone.',
          estimatedMinutes: 90,
          objectives: [
            'Write the truth table of any Boolean expression and the expression of any truth table',
            'Simplify expressions using the laws of Boolean algebra (identity, De Morgan, distributivity)',
            'Prove that NAND is functionally complete by deriving NOT, AND and OR from it',
            'Explain why a hardware designer cares about gate count and gate depth',
          ],
          concepts: [
            'Boolean variables, AND, OR, NOT, XOR',
            'Truth table as the definition of a function',
            'Sum-of-products (canonical disjunctive normal form)',
            'De Morgan laws',
            'Functional completeness',
            'NAND and NOR as universal gates',
            'Gate count and propagation depth',
            'Abstraction: use a chip without knowing its insides',
          ],
          explanation: `Everything a computer does is a Boolean function: it maps some bits to some other bits. A **truth table** is the complete definition of such a function, one row per input combination, so a function of $n$ inputs has $2^n$ rows. A **Boolean expression** is a compact way to write the same thing using AND ($x \\cdot y$ or $xy$), OR ($x + y$) and NOT ($\\bar{x}$).

The central theorem of this lesson is that **any** truth table can be turned into an expression. Take every row whose output is 1, write the AND of its inputs (negating the ones that are 0), and OR those terms together. This *sum of products* is clumsy but always works. Boolean algebra lets you simplify it: the laws $x + \\bar{x} = 1$, $x(y+z) = xy + xz$ and De Morgan's $\\overline{xy} = \\bar{x} + \\bar{y}$ are the ones you will use constantly.

Then comes the surprise that makes the whole subject possible. NAND, defined as $\\overline{xy}$, is **functionally complete**: $\\text{NOT}(x) = \\text{NAND}(x, x)$, $\\text{AND}(x,y) = \\text{NOT}(\\text{NAND}(x,y))$, and by De Morgan $\\text{OR}(x,y) = \\text{NAND}(\\bar{x}, \\bar{y})$. Since AND, OR and NOT express every function, so does NAND alone. That is why Nand2Tetris gives you exactly one primitive and nothing else.

\`\`\`interactive
logic-circuit
{"title": "Everything from NAND", "circuit": "not-nand", "circuits": ["not-nand", "and-nand", "or-nand", "xor-nand"], "caption": "Click the input switches (or a truth-table row). NOT ties both NAND inputs together; AND is a NAND followed by that NOT; OR negates both inputs first and then NANDs them, which is De Morgan's law in hardware. XOR needs four NANDs: check its table against a ⊕ b, then count the gates on the longest path from an input to out (its depth) for each circuit."}
\`\`\`

Two things matter to a hardware designer beyond correctness. **Gate count** is cost and power. **Depth**, the longest path from an input to an output, is delay: a signal cannot leave a gate until it has settled, so a deep circuit is slow. Keep both in mind as you build; a Mux built with 4 NANDs beats one built with 7.

Read Nand2Tetris chapter 1 (free on the course site) and watch the Unit 1 videos. Work the truth-table exercises by hand before touching the simulator; the next lesson introduces HDL.`,
          resources: [
            {
              title: 'Nand2Tetris — Course home and Chapter 1 (Boolean Logic)',
              url: 'https://www.nand2tetris.org/course',
              type: 'course',
              cost: 'free',
              provider: 'Nand2Tetris',
              note: 'Chapter 1 PDF and lecture slides are linked from the course page.',
              primary: true,
            },
            {
              title: 'Build a Modern Computer from First Principles: From Nand to Tetris (Coursera, Part I)',
              url: 'https://www.coursera.org/learn/build-a-computer',
              type: 'course',
              cost: 'freemium',
              provider: 'Hebrew University of Jerusalem / Coursera',
              note: 'Week 1 videos. Audit for free; the certificate is paid.',
            },
            {
              title: 'MIT 6.004 Computation Structures (OCW, Spring 2017) — Digital abstraction and CMOS',
              url: 'https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/',
              type: 'course',
              cost: 'free',
              provider: 'MIT OpenCourseWare',
              note: 'Lectures 1-3 give the physical story (voltages, noise margins, CMOS) that Nand2Tetris abstracts away.',
            },
          ],
          exercises: [
            {
              slug: 'truth-table-to-expression',
              title: 'From truth tables to minimal expressions',
              prompt:
                'Write the truth tables for XOR, the 3-input majority function and the function "exactly one of a, b, c is 1". Derive the sum-of-products expression for each, then simplify it algebraically. Count the AND/OR/NOT gates in the unsimplified and simplified versions.',
              kind: 'problem',
              difficulty: 1,
            },
            {
              slug: 'nand-only-constructions',
              title: 'Build NOT, AND, OR and XOR from NAND',
              prompt:
                'Using only NAND gates, draw circuits for NOT, AND, OR and XOR. Minimise the number of NANDs (XOR can be done in 4). For each circuit write a truth table that proves it correct and state its depth in NAND delays.',
              kind: 'problem',
              difficulty: 2,
              hint: 'For XOR, start from a NAND of the two inputs and feed that result into two more NANDs, one with each original input.',
            },
            {
              slug: 'truth-table-checker',
              title: 'A truth-table checker in Python',
              prompt:
                'Write a Python function that takes two Boolean expressions as lambdas over (a, b, c) and reports whether they are equivalent by enumerating all 8 inputs, printing the first differing row if not. Use it to verify your simplifications from the first exercise and both De Morgan laws.',
              kind: 'coding',
              difficulty: 1,
            },
          ],
          selfAssessment: [
            {
              question: 'Why does the sum-of-products construction prove that AND, OR and NOT are enough for every Boolean function?',
              answerOutline:
                'Each 1-row of any truth table becomes an AND term that is true only on that row; OR-ing the terms reproduces the table exactly. Nothing beyond AND, OR, NOT was used.',
            },
            {
              question: 'Give NOT and OR in terms of NAND.',
              answerOutline:
                'NOT(x) = NAND(x,x). OR(x,y) = NAND(NOT x, NOT y) = NAND(NAND(x,x), NAND(y,y)) by De Morgan.',
            },
            {
              question: 'What is the difference between gate count and depth, and which one determines clock speed?',
              answerOutline:
                'Count is total gates (cost/power); depth is longest input-to-output path (delay). Depth bounds how fast the clock can tick.',
            },
          ],
        },
        {
          slug: 'hdl-and-the-hardware-simulator',
          title: 'HDL and the hardware simulator',
          summary:
            'The Nand2Tetris Hardware Description Language, the simulator and its test scripts, and the discipline of building and testing one chip at a time.',
          estimatedMinutes: 90,
          objectives: [
            'Write a chip in Nand2Tetris HDL with correct IN/OUT declarations and PARTS wiring',
            'Run a .tst script in the hardware simulator and read a .cmp comparison failure',
            'Explain how chip abstraction lets a built-in or previously built chip be reused',
            'Debug a chip by stepping the simulator and inspecting internal pins',
          ],
          concepts: [
            'HDL: a description of wiring, not a program',
            'CHIP, IN, OUT, PARTS',
            'Internal pins and fan-out',
            'Test script (.tst), output file (.out), compare file (.cmp)',
            'Built-in chips vs user-built chips',
            'Chip hierarchy and abstraction',
            'Sub-bus notation (in[0..7])',
          ],
          explanation: `A hardware description language looks like code but describes **wiring**. The statements inside a PARTS section are not executed in order; they all exist at once, like components soldered to a board. A line such as \`Nand(a=a, b=b, out=nandOut);\` places one NAND chip and connects its pins. The internal signal \`nandOut\` may feed any number of other parts (fan-out), but it can only be driven by one part. Writing HDL as if it were sequential code is the first mistake everyone makes.

The simulator loads your \`.hdl\` file, and a **test script** feeds inputs, evaluates the chip, and writes results to a \`.out\` file, which is compared line by line against a supplied \`.cmp\` file. When a comparison fails, the simulator tells you the line number; open both files side by side and find the input row that broke. Then set those inputs manually in the simulator GUI and watch the internal pins to locate the wrong wire.

Two features of the language carry the whole course. First, once you have built a chip, you can use it as a **part** in later chips without thinking about its internals; this is abstraction made physical. Second, if you have not built a chip (or yours is buggy), the simulator falls back to its **built-in** implementation, so you can always proceed. For the same reason, it is wise to remove your own broken chip from the working directory while testing a chip that depends on it.

Install the Nand2Tetris software suite (or use the web IDE, which needs no installation), read the HDL survival guide linked from the software page, and build the \`Not\` and \`And\` gates from Project 1 this lesson. Watch for the sub-bus notation (\`in[0..7]\`), which you will need for 16-bit chips.

The next lesson introduces **Verilog**, the hardware description language used in industry and in UIUC's CS 233. Everything here carries over: a CHIP becomes a \`module\`, IN and OUT become \`input\` and \`output\`, internal pins become wires, and each PARTS line becomes a gate or a module instance. From then on, try writing each chip in both languages.`,
          resources: [
            {
              title: 'Nand2Tetris Software (web IDE and desktop tools)',
              url: 'https://www.nand2tetris.org/software',
              type: 'tool',
              cost: 'free',
              provider: 'Nand2Tetris',
              note: 'Includes the hardware simulator, HDL survival guide and tutorial slides.',
              primary: true,
            },
            {
              title: 'Nand2Tetris Web IDE',
              url: 'https://nand2tetris.github.io/web-ide/',
              type: 'interactive',
              cost: 'free',
              provider: 'Nand2Tetris',
              note: 'Runs all projects in the browser; good for quick experiments.',
            },
            {
              title: 'Nand2Tetris Project 1: Boolean Logic',
              url: 'https://www.nand2tetris.org/project01',
              type: 'problem-set',
              cost: 'free',
              provider: 'Nand2Tetris',
              note: 'Downloads the .hdl stubs, .tst scripts and .cmp files.',
            },
          ],
          exercises: [
            {
              slug: 'build-not-and',
              title: 'Build and test Not and And',
              prompt:
                'Implement Not.hdl and And.hdl using only Nand. Run Not.tst and And.tst in the simulator and confirm the comparison succeeds. Then deliberately swap two pins in And.hdl, re-run the test, and write down exactly what the failure message says and how the .out file differs from the .cmp file.',
              kind: 'coding',
              difficulty: 1,
            },
            {
              slug: 'hdl-fan-out-experiment',
              title: 'One driver, many readers',
              prompt:
                'Write a chip with input a and two outputs, out1 = NOT a and out2 = a AND a, sharing the internal NAND result where possible. Then try to connect two different parts to the same internal pin as outputs and record the simulator error. Explain in two sentences why hardware forbids this.',
              kind: 'coding',
              difficulty: 1,
            },
            {
              slug: 'write-your-own-test',
              title: 'Write a test script from scratch',
              prompt:
                'Read the test-scripting section of the Nand2Tetris software documentation and write your own .tst and .cmp files for a 3-input majority chip. Build the chip and make your test pass. Your .cmp must list all 8 input rows.',
              kind: 'coding',
              difficulty: 2,
            },
          ],
          selfAssessment: [
            {
              question: 'Why does the order of statements in a PARTS section not matter?',
              answerOutline:
                'HDL describes connections among simultaneously existing parts; every statement is a wire, not an instruction. The simulator propagates signals until they settle.',
            },
            {
              question: 'What happens if you use a chip you have not yet implemented?',
              answerOutline:
                'The simulator uses its built-in version of that chip, so you can build and test out of order.',
            },
            {
              question: 'How do you find which input row made a test fail?',
              answerOutline:
                'The simulator reports the failing line of the .out vs .cmp comparison; read the inputs on that line and set them manually in the simulator to inspect internal pins.',
            },
          ],
        },
        {
          slug: 'verilog-modules-and-testbenches',
          title: 'Verilog: modules, wires and testbenches',
          summary:
            'The industrial hardware description language: modules and ports, wires, gate primitives and assign, structural vs dataflow style, and a testbench you can run with Icarus Verilog.',
          estimatedMinutes: 120,
          objectives: [
            'Translate a Nand2Tetris HDL chip into a Verilog module with ports, wires and gate primitives',
            'Write the same circuit in structural style (gates and instances) and in dataflow style (assign)',
            'Write a testbench with an `initial` block, `#` delays and `$display`, and predict its output',
            'Compile and run a design with iverilog and vvp (or EDA Playground) and view a waveform in GTKWave',
            'Explain what the values x and z mean and what usually causes them',
          ],
          concepts: [
            'module, endmodule, port list',
            'input, output, wire',
            'Gate primitives: output first (nand g(out, a, b))',
            'Structural vs dataflow style',
            'assign: a continuous assignment',
            'Instances and named port connections .a(p)',
            'Four-valued logic: 0, 1, x, z',
            'Testbench: `reg` drivers, `initial`, `#10`, `$display`, `$finish`',
            'iverilog, vvp, GTKWave, EDA Playground',
          ],
          explanation: `Nand2Tetris HDL was designed for teaching. Real hardware, and most university courses including UIUC's CS 233, is described in **Verilog** (or its relatives VHDL and SystemVerilog). You already know the main idea: Verilog describes wiring, not a sequence of steps. Here is the \`And\` chip again:

\`\`\`verilog
// and_gate.v: AND built from two NANDs
module and_gate(out, a, b);
  output out;
  input  a, b;
  wire   w;             // internal wire, like an internal pin in HDL
  nand n1(w, a, b);     // gate primitive: OUTPUT FIRST, then inputs
  nand n2(out, w, w);   // NOT w = NAND(w, w)
endmodule
\`\`\`

A **module** is a chip: the port list names its pins and \`input\`/\`output\` replace IN/OUT. A **wire** is a connection with exactly one driver and any number of readers. The built-in **gate primitives** (\`and\`, \`or\`, \`not\`, \`nand\`, \`nor\`, \`xor\`, \`xnor\`) always list the output first. Building from gates and module instances is the **structural** style. The **dataflow** style says the same with \`assign\` and the operators \`~\` (NOT), \`&\`, \`|\` and \`^\` (XOR): the whole module above could be \`assign out = a & b;\`. An \`assign\` is *continuous*: the left side always equals the expression, so, as in PARTS, the order of \`assign\` statements does not matter.

To use a module inside another, **instantiate** it, preferably connecting ports by name: \`and_gate g1(.out(y), .a(p), .b(q));\`. Every Verilog bit is 0, 1, \`x\` (unknown: two drivers disagree, or nothing has set it yet) or \`z\` (nothing drives it). An \`x\` or \`z\` in your output almost always means a wire you forgot to connect or drove twice.

You test a module with a **testbench**: a module with no ports that instantiates the design (the "device under test") and drives its inputs:

\`\`\`verilog
module and_gate_tb;
  reg  a, b;            // set by procedural code below, so reg
  wire out;             // driven by the module, so wire
  and_gate dut(out, a, b);
  initial begin         // runs once, from time 0
    $dumpfile("and.vcd"); $dumpvars(0, and_gate_tb);
    a = 0; b = 0; #10 $display("%b %b -> %b", a, b, out);
    a = 1; b = 0; #10 $display("%b %b -> %b", a, b, out);
    a = 1; b = 1; #10 $display("%b %b -> %b", a, b, out);
    $finish;
  end
endmodule
\`\`\`

Inside an \`initial\` block statements *do* run in order, like a program: this is simulation code that drives the hardware, not hardware itself. \`#10\` waits 10 time units so the gates can settle; \`$display\` prints with C-like formats (\`%b\` binary, \`%d\` decimal, \`%h\` hex); \`$monitor\` prints whenever a listed signal changes; \`$finish\` stops. Anything assigned in such a block must be declared \`reg\`, a word that here does *not* mean a hardware register. This testbench prints \`0 0 -> 0\`, \`1 0 -> 0\` and \`1 1 -> 1\`.

To run it, install Icarus Verilog (the Windows installer from bleyer.org includes GTKWave), then type \`iverilog -o and_sim and_gate.v and_gate_tb.v\` and \`vvp and_sim\`. Open \`and.vcd\` in GTKWave to see the waveforms. With nothing installed, paste both modules into EDA Playground and choose Icarus Verilog. Then write the rest of the Project 1 gates in Verilog in the exercises below; HDLBits has many more small problems, checked in the browser.`,
          resources: [
            {
              title: 'HDLBits: Verilog practice problems',
              url: 'https://hdlbits.01xz.net/wiki/Problem_sets',
              type: 'interactive',
              cost: 'free',
              provider: 'HDLBits',
              note: 'Do "Getting Started" and the "Basics", "Vectors" and "Modules: Hierarchy" parts of "Verilog Language". Each answer is simulated and checked in the browser.',
              primary: true,
            },
            {
              title: 'Icarus Verilog for Windows (installer, includes GTKWave)',
              url: 'https://bleyer.org/icarus/',
              type: 'tool',
              cost: 'free',
              provider: 'Icarus Verilog',
              note: 'On macOS use Homebrew (brew install icarus-verilog); on Linux or WSL, apt install iverilog gtkwave.',
            },
            {
              title: 'Icarus Verilog documentation (iverilog and vvp)',
              url: 'https://steveicarus.github.io/iverilog/',
              type: 'documentation',
              cost: 'free',
              provider: 'Icarus Verilog',
              note: '"Getting Started With Icarus Verilog" compiles and runs a first design; "Viewing Waveforms" covers GTKWave.',
            },
            {
              title: 'EDA Playground',
              url: 'https://www.edaplayground.com/',
              type: 'interactive',
              cost: 'free',
              provider: 'EDA Playground',
              note: 'Runs Icarus Verilog in the cloud with no installation; a free login is needed to run code.',
            },
          ],
          exercises: [
            {
              slug: 'verilog-project-1-gates',
              title: 'Project 1 gates in structural Verilog',
              prompt:
                'Write each gate as a Verilog module using only `nand` primitives and internal wires, with the output port first. Test each one with a testbench like the one in the lesson.',
              kind: 'coding',
              difficulty: 1,
              parts: [
                {
                  prompt: '`not_gate(out, in)`',
                  answer: '`nand n1(out, in, in);` (one NAND with both inputs tied together).',
                },
                {
                  prompt: '`or_gate(out, a, b)`, three NANDs',
                  answer: `De Morgan: a OR b = NAND(NOT a, NOT b).

\`\`\`verilog
wire na, nb;
nand n1(na, a, a);
nand n2(nb, b, b);
nand n3(out, na, nb);
\`\`\``,
                },
                {
                  prompt: '`xor_gate(out, a, b)`, four NANDs',
                  answer: `\`\`\`verilog
wire w, p, q;
nand n1(w, a, b);
nand n2(p, a, w);
nand n3(q, b, w);
nand n4(out, p, q);
\`\`\`
Depth 3 NAND delays; out is 1 exactly when a and b differ.`,
                },
                {
                  prompt: '`mux_gate(out, a, b, sel)` with out = b when sel = 1, else a; four NANDs',
                  answer: `\`\`\`verilog
wire ns, p, q;
nand n1(ns, sel, sel);   // ns = NOT sel
nand n2(p, a, ns);
nand n3(q, b, sel);
nand n4(out, p, q);      // out = (a & ~sel) | (b & sel)
\`\`\``,
                },
              ],
            },
            {
              slug: 'verilog-xor-testbench',
              title: 'An exhaustive testbench with a loop',
              prompt:
                'Write `xor_gate_tb`, which tests your `xor_gate` on all four input rows using an `integer i`, a `for` loop and the assignment `{a, b} = i;` (the braces glue a and b into a 2-bit value; the loop variable is truncated to its low two bits). Wait 10 time units before each `$display`. Write down the exact output you expect, then run it.',
              kind: 'coding',
              difficulty: 1,
              answer: `\`\`\`verilog
module xor_gate_tb;
  reg a, b;
  wire out;
  integer i;
  xor_gate dut(out, a, b);
  initial begin
    for (i = 0; i < 4; i = i + 1) begin
      {a, b} = i;          // a gets bit 1 of i, b gets bit 0
      #10 $display("%b %b -> %b", a, b, out);
    end
    $finish;
  end
endmodule
\`\`\`
Expected output, one line per row: \`0 0 -> 0\`, \`0 1 -> 1\`, \`1 0 -> 1\`, \`1 1 -> 0\`.`,
            },
            {
              slug: 'verilog-read-the-bugs',
              title: 'Predict what the simulator shows',
              prompt:
                'Each fragment has a bug. Say what Icarus Verilog reports or prints, and why.',
              kind: 'problem',
              difficulty: 2,
              parts: [
                {
                  prompt: 'A module contains both `assign out = a | b;` and `assign out = a & b;`. The testbench sets a = 1, b = 0 and prints out.',
                  answer: 'It prints `x`. Both statements drive the same wire, one with 1 and one with 0; Verilog resolves two equally strong drivers that disagree to the unknown value x. (With a = b = 1 both drive 1 and the bug hides, which is why exhaustive tests matter.)',
                },
                {
                  prompt: 'The lesson\'s `and_gate` is instantiated as `and_gate g1(.out(y), .a(p));` with port b left unconnected. What is y for p = 0 and for p = 1?',
                  answer: 'An unconnected input floats at `z`. For p = 0, NAND(0, z) = 1 because one 0 input forces a NAND high, so w = 1 and y = NAND(1, 1) = 0, which looks right. For p = 1, NAND(1, z) = x, so w = x and y = x. A floating input shows up only on some rows.',
                },
                {
                  prompt: 'A testbench declares `wire a;` and later, inside `initial`, writes `a = 0;`.',
                  answer: 'Compilation fails: a procedural assignment (inside `initial` or `always`) needs a variable declared `reg`; a wire can only be driven by `assign` or by a module output. Declare `reg a;`.',
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'Map the parts of a Nand2Tetris HDL chip (CHIP, IN, OUT, PARTS, internal pins) onto Verilog.',
              answerOutline:
                'CHIP becomes module ... endmodule with a port list; IN/OUT become input/output declarations; internal pins become wire declarations; each PARTS line becomes a gate primitive, a module instance or an assign.',
            },
            {
              question: 'What is the difference between the structural and the dataflow style, and does it change the hardware?',
              answerOutline:
                'Structural lists gates and instances and their wiring; dataflow writes assign with operators and lets the tools choose gates. Both describe combinational hardware; the function is the same, only the level of description differs.',
            },
            {
              question: 'Why can statements inside an initial block depend on their order, when assign statements cannot?',
              answerOutline:
                'An initial block is procedural simulation code executed top to bottom with delays (#10) between steps; assign statements are continuous connections that all hold at once, like hardware.',
            },
            {
              question: 'Your output shows x. Name two likely causes.',
              answerOutline:
                'A wire with two drivers that disagree; an input left unconnected (z) reaching a gate; or reading a signal before anything has assigned it.',
            },
          ],
          quiz: [
            {
              question: 'A module contains\n\n```verilog\nnand g1(w, a, b);\nnand g2(out, w, c);\n```\n\nWith a = 1, b = 0 and c = 1, what is out?',
              options: ['0', '1', '`x`', '`z`'],
              answer: 0,
              explanation: 'Primitives list the output first. w = NAND(1, 0) = 1, then out = NAND(w, c) = NAND(1, 1) = 0. Reading `g2` as if `out` were an input gives nonsense; both wires are driven, so neither x nor z appears.',
            },
            {
              question: 'In the lesson\'s testbench, why are `a` and `b` declared `reg` while `out` is a `wire`?',
              options: [
                '`a` and `b` become flip-flops in the synthesised circuit, while `out` is combinational',
                'Module inputs must always be `reg` and module outputs must always be `wire`',
                '`a` and `b` are assigned inside an `initial` block, which needs a variable type; `out` is driven continuously by the instantiated module',
                '`reg` signals start at 0 while wires start at `x`, so the inputs need `reg`',
              ],
              answer: 2,
              explanation: 'The rule is about *how* a signal is assigned: procedural code (`initial`, `always`) assigns `reg` variables; continuous drivers (module outputs, `assign`) drive wires. `reg` does not imply a flip-flop, and a `reg` starts at `x`, not 0.',
            },
            {
              question: 'A module contains `assign y = a | b;` and, a few lines later, `assign y = a & b;`. With a = 1 and b = 0, what does the simulation show for y?',
              options: [
                '1, because the first assign wins',
                '0, because the later assign overrides the earlier one, as in a program',
                '`z`, because the two drivers cancel out',
                '`x`, because two drivers disagree on the same wire',
              ],
              answer: 3,
              explanation: 'Continuous assignments are not executed in order: both drive y all the time, one with 1 and one with 0, and the conflict resolves to x. Thinking of `assign` as a statement that runs and then gets overwritten is the most common first mistake.',
            },
          ],
        },
        {
          slug: 'multiplexers-and-multi-bit-buses',
          title: 'Multiplexers, demultiplexers and 16-bit gates',
          summary:
            'Building the full Project 1 chip set: Or, Xor, Mux, DMux, their 16-bit versions, and the multi-way variants used to steer data around a CPU.',
          estimatedMinutes: 150,
          objectives: [
            'Derive and implement Mux and DMux from basic gates',
            'Build 16-bit gates by replication and understand bus notation',
            'Build multi-way chips (Or8Way, Mux4Way16, Mux8Way16, DMux4Way, DMux8Way) by composing 2-way chips',
            'Explain the role of select bits and relate a Mux to an if/else statement',
          ],
          concepts: [
            'Multiplexer (selector) and demultiplexer (router)',
            'Select bits and binary encoding of choices',
            'Bus: a bundle of wires treated as one value',
            'Bitwise replication of a 1-bit gate',
            'Tree composition of 2-way chips into n-way chips',
            'Or8Way as a reduction',
            'Chip interface vs implementation',
          ],
          explanation: `A **multiplexer** (Mux) chooses: with select bit $s$, $\\text{out} = s ? b : a$. Written in Boolean algebra, $\\text{out} = \\bar{s}a + sb$. It is the hardware version of \`if\`, and it appears everywhere in a CPU: choosing which value to load into a register, choosing whether the ALU's second operand comes from a register or memory, choosing between the next instruction address and a jump target. A **demultiplexer** (DMux) is the opposite: one input is routed to one of several outputs according to the select bits, the others are 0.

\`\`\`interactive
logic-circuit
{"title": "Mux and DMux at the gate level", "circuit": "mux", "circuits": ["mux", "mux-nand", "dmux"], "inputs": {"a": 1}, "caption": "With sel = 0 the lower AND gate is blocked, so out copies a; flip sel and out copies b instead, whatever a does. That is out = s̄a + sb. The 4-NAND version computes the same truth table with fewer gates (compare the two tables). In the DMux, the unselected output is forced to 0, the pitfall the paragraph below warns about."}
\`\`\`

Multi-bit chips are mostly bookkeeping. \`And16\` is sixteen \`And\` gates side by side, one per bit; in HDL you write sixteen lines (or use the bus syntax \`a[0..7]\` to split a bus). Multi-way chips are built as trees: \`Mux4Way16\` is three \`Mux16\`s, two selecting on \`sel[0]\` and a third selecting between their outputs on \`sel[1]\`. Get the select-bit ordering right: in Nand2Tetris, \`sel=00\` picks \`a\`, \`01\` picks \`b\`, \`10\` picks \`c\`, \`11\` picks \`d\`, so \`sel[0]\` is the least significant bit.

\`Or8Way\` is a different kind of chip: a *reduction* of a bus to a single bit. You will use it in the ALU to compute the "output is zero" flag. A tree of Or gates has depth $\\log_2 8 = 3$ rather than 7 for a chain; depth matters.

Pitfalls: forgetting that \`DMux\` outputs must be 0 when not selected, and mixing up select ordering in the 8-way chips. Test each chip immediately after building it; do not write all fifteen and then test. When Project 1 is complete, you will have built every combinational building block the rest of the computer needs.

**In Verilog** (introduced in the previous lesson) a 16-bit Mux is one line, \`assign out = sel ? b : a;\`, with the buses declared as \`input [15:0] a, b;\`: bit 15 is written first, the reverse of HDL's \`a[0..15]\`. A Mux4Way16 is the same tree of three 2-way muxes as in HDL:

\`\`\`verilog
module mux4way16(out, a, b, c, d, sel);
  output [15:0] out;
  input  [15:0] a, b, c, d;
  input  [1:0]  sel;
  wire   [15:0] ab = sel[0] ? b : a;   // first level: sel[0]
  wire   [15:0] cd = sel[0] ? d : c;
  assign out = sel[1] ? cd : ab;        // second level: sel[1]
endmodule
\`\`\`

The next module treats vectors and multi-way choices in Verilog properly.`,
          resources: [
            {
              title: 'Nand2Tetris Project 1: Boolean Logic',
              url: 'https://www.nand2tetris.org/project01',
              type: 'problem-set',
              cost: 'free',
              provider: 'Nand2Tetris',
              primary: true,
            },
            {
              title: 'Nand2Tetris Chapter 1 slides and lecture',
              url: 'https://www.nand2tetris.org/course',
              type: 'lecture',
              cost: 'free',
              provider: 'Nand2Tetris',
            },
            {
              title: 'CircuitVerse online digital circuit simulator',
              url: 'https://circuitverse.org/',
              type: 'interactive',
              cost: 'free',
              provider: 'CircuitVerse',
              note: 'Useful for drawing a Mux or DMux graphically and watching the signals before writing HDL.',
            },
          ],
          exercises: [
            {
              slug: 'complete-project-1',
              title: 'Complete Project 1',
              prompt:
                'Build all fifteen chips of Project 1 (Not, And, Or, Xor, Mux, DMux, Not16, And16, Or16, Mux16, Or8Way, Mux4Way16, Mux8Way16, DMux4Way, DMux8Way) and pass every supplied test. Record the NAND count of your Mux and Xor; try to get Mux to 4 NANDs.',
              kind: 'coding',
              difficulty: 2,
            },
            {
              slug: 'mux-gate-count',
              title: 'Count gates in the full chip set',
              prompt:
                'Write a script (or a spreadsheet) that, for each of your Project 1 chips, computes the total number of NAND gates it expands to, given the counts of the chips it uses. Report the total for Mux8Way16 and the depth in NAND delays of Or8Way built as a chain vs a tree.',
              kind: 'problem',
              difficulty: 2,
            },
            {
              slug: 'mux-in-python',
              title: 'Simulate Mux4Way16 in software',
              prompt:
                'Write a Python function mux4way16(a, b, c, d, sel) operating on 16-bit integers that mirrors your HDL tree exactly (three 2-way muxes). Test it against all four select values with random 16-bit inputs, 1000 trials, and assert it equals the obvious list-index implementation.',
              kind: 'coding',
              difficulty: 1,
            },
          ],
          selfAssessment: [
            {
              question: 'Write the Boolean expression for a 2-way Mux and explain each term.',
              answerOutline:
                'out = (NOT s AND a) OR (s AND b): the first term passes a when s=0, the second passes b when s=1; exactly one term is active.',
            },
            {
              question: 'How many Mux16 chips does a Mux8Way16 need, and why is the depth 3?',
              answerOutline:
                'Seven Mux16s arranged as a binary tree (4 + 2 + 1); each level uses one select bit, so three levels for three select bits.',
            },
            {
              question: 'What must the non-selected outputs of a DMux be, and why does the CPU care?',
              answerOutline:
                'Zero. Downstream chips (e.g. register load lines) must see a clean 0 so that they do not act when not addressed.',
            },
          ],
        },
      ],
    },
    {
      slug: 'arithmetic-and-alu',
      title: 'Arithmetic and the ALU',
      description:
        'Binary numbers and two\'s complement, half and full adders, a 16-bit adder and incrementer, and the elegant Hack ALU of Nand2Tetris Project 2. In Verilog: vectors, always @(*) and case, adders, and a parametrised MIPS-style ALU with a self-checking testbench.',
      lessons: [
        {
          slug: 'binary-arithmetic-and-twos-complement',
          title: "Binary arithmetic and two's complement",
          summary:
            'How integers are encoded in a fixed number of bits, why two\'s complement makes subtraction free, and what overflow really is.',
          estimatedMinutes: 90,
          objectives: [
            'Convert between decimal, binary and hexadecimal by hand',
            'Add and subtract fixed-width binary numbers and detect overflow',
            "Explain two's complement as arithmetic modulo 2^n and negate a number with the invert-and-add-one trick",
            'State the range of signed and unsigned n-bit integers',
          ],
          concepts: [
            'Positional notation, base 2 and base 16',
            'Fixed width and modular arithmetic',
            "Two's complement encoding",
            'Sign bit and the asymmetric range [-2^(n-1), 2^(n-1)-1]',
            'Negation: invert and add one',
            'Carry out vs signed overflow',
            'Sign extension',
          ],
          explanation: `In a 16-bit machine every number is sixteen bits, and arithmetic is done **modulo $2^{16}$**: when an addition would need a seventeenth bit, that bit is simply lost. Unsigned numbers use all sixteen bits for magnitude, giving the range $0$ to $65535$. To represent negatives we want a scheme where the *same adder* works for both; **two's complement** is that scheme.

In two's complement the most significant bit has weight $-2^{n-1}$ instead of $+2^{n-1}$. So for 4 bits, $1111 = -8 + 4 + 2 + 1 = -1$ and $1000 = -8$. The range is $-2^{n-1}$ to $2^{n-1}-1$: one more negative number than positive, because zero takes a slot on the positive side. The payoff: $x + (-x)$ must equal $2^n \\equiv 0$, so $-x = 2^n - x$. Since $2^n - 1$ is all ones, $-x = (\\text{all ones} - x) + 1 = \\bar{x} + 1$: **flip every bit and add one**. Subtraction $a - b$ is therefore $a + \\bar{b} + 1$, which an adder can do with a bit of extra wiring, and that is exactly how the Hack ALU will do it.

\`\`\`interactive
bit-lab
{"title": "Two's complement, one bit at a time", "width": 4, "widths": [4, 8, 16], "value": -8, "ops": ["neg"], "caption": "Click bits to build 1111 and 1000 and read them as −1 and −8: the top bit's place value is −8 instead of +8 (switch the place-value buttons to compare with the unsigned reading). The panel below negates a by inverting every bit and adding one. Try 0101 (5), then 1000: the most negative number is its own negative. Change the width to see sign extension keep the value."}
\`\`\`

**Overflow** is subtle. For unsigned numbers, overflow means a carry out of the top bit. For signed numbers, a carry out is normal (e.g. $-1 + 1$) and overflow means the result has the wrong sign: adding two positives and getting a negative, or two negatives and getting a positive. In hardware, signed overflow is detected when the carry *into* the sign bit differs from the carry *out* of it. In C, unsigned overflow wraps silently and signed overflow is undefined behaviour; the Data Representation module returns to this at length.

\`\`\`interactive
bit-lab
{"title": "Carries and the two overflow flags", "width": 8, "widths": [4, 8, 16], "value": 100, "b": 50, "ops": ["add", "sub"], "caption": "100 + 50 = 150 does not fit in 8 signed bits: the carry into the sign bit is 1 but the carry out is 0, so the signed-overflow flag fires while the unsigned sum is fine. Now set a = −1 and b = 1: a carry out with no signed overflow. Switch to a − b to watch subtraction become a + ~b + 1. Do the conversions exercise by hand first, then check your answers here at 16 bits."}
\`\`\`

Work through Nand2Tetris chapter 2's first sections and CS:APP section 2.2 (the book is paid; the lecture slides and labs on the CMU 15-213 site are free). Practise by hand until converting $-37$ to 8-bit hex is automatic.`,
          resources: [
            {
              title: 'Nand2Tetris Chapter 2: Boolean Arithmetic',
              url: 'https://www.nand2tetris.org/course',
              type: 'textbook',
              cost: 'free',
              provider: 'Nand2Tetris',
              primary: true,
            },
            {
              title: 'CMU 15-213 Introduction to Computer Systems — Lecture slides on bits, bytes and integers',
              url: 'https://www.cs.cmu.edu/~213/',
              type: 'lecture',
              cost: 'free',
              provider: 'Carnegie Mellon University',
              note: 'Schedule page links slides for "Bits, Bytes and Integers" (two lectures).',
            },
            {
              title: 'Computer Systems: A Programmer\'s Perspective, 3rd ed. (CS:APP) — book site',
              url: 'https://csapp.cs.cmu.edu/3e/home.html',
              type: 'textbook',
              cost: 'paid',
              provider: 'Bryant and O\'Hallaron',
              note: 'Chapter 2. The book is paid; the 15-213 slides and labs are the free alternative.',
            },
          ],
          exercises: [
            {
              slug: 'conversions-by-hand',
              title: 'Conversions by hand',
              prompt:
                "Without a calculator: write 2024, -2024, 255 and -1 as 16-bit two's complement in binary and hex; convert 0xBEEF and 0x7FFF to signed and unsigned decimal; compute 0x7FFF + 1 and 0x8000 - 1 in 16 bits and say whether each is a signed overflow, an unsigned overflow, both or neither. Check with Python afterwards.",
              kind: 'problem',
              difficulty: 1,
            },
            {
              slug: 'overflow-detector',
              title: 'Implement n-bit arithmetic with overflow flags',
              prompt:
                'Write a Python class Int(n) that stores an n-bit two\'s complement value and implements add and sub returning (result, carry_out, signed_overflow). Verify signed_overflow == (carry into sign bit != carry out of sign bit) exhaustively for n = 4 (all 256 pairs) and compare against Python\'s unbounded integers.',
              kind: 'coding',
              difficulty: 2,
            },
            {
              slug: 'negation-edge-case',
              title: 'The number that is its own negative',
              prompt:
                "Show by the invert-and-add-one rule that negating -32768 in 16 bits gives -32768. Explain why abs(INT_MIN) is undefined in C and what a 16-bit machine would actually print for it. Then find the C expression that safely tests whether negation would overflow.",
              kind: 'problem',
              difficulty: 2,
            },
          ],
          selfAssessment: [
            {
              question: 'Why does flipping all bits and adding one negate a number?',
              answerOutline:
                "Because all-ones = 2^n - 1, so NOT x = 2^n - 1 - x, and adding 1 gives 2^n - x, which is -x modulo 2^n.",
            },
            {
              question: 'How is signed overflow detected in hardware?',
              answerOutline:
                'Carry into the sign bit XOR carry out of the sign bit; equivalently, both operands have the same sign and the result has the opposite sign.',
            },
            {
              question: "What is the 8-bit two's complement range and why is it asymmetric?",
              answerOutline:
                '-128 to +127. There are 256 patterns; zero takes one of the 128 non-negative patterns, leaving 127 positives.',
            },
          ],
        },
        {
          slug: 'verilog-vectors-and-always-blocks',
          title: 'Verilog vectors, always @(*) and case',
          summary:
            'Buses in Verilog: widths and constants, slicing, concatenation, replication and reduction, then combinational always blocks with if and case for muxes and decoders.',
          estimatedMinutes: 120,
          objectives: [
            'Declare and slice vectors and write sized constants in binary, hex and decimal',
            'Predict the value and width of expressions using concatenation, replication and reduction operators',
            'Sign-extend a value and capture an adder\'s carry with concatenation',
            'Write a multiplexer and a decoder with `always @(*)` and `case`, assigning every output on every path',
            'Make a module generic with a parameter and override it when instantiating',
          ],
          concepts: [
            'Vector [15:0]: bit 15 is the most significant',
            'Sized constants: 8\'hA5, 4\'b1001, 16\'d7',
            'Truncation and zero-padding to the target width',
            'Concatenation {a, b} and replication {4{a}}',
            'Reduction operators &x, |x, ^x',
            'Bitwise (&, |) vs logical (&&, ||, !)',
            '`always @(*)` with blocking `=`',
            'case, default and complete assignment',
            'parameter and #(16) overrides',
          ],
          explanation: `So far every signal was one bit. Real designs move **vectors** (buses): \`wire [15:0] x;\` declares a 16-bit bus whose bit 15 is the most significant, so \`x[15]\` is the sign bit, \`x[3:0]\` the low four bits and \`x[15:8]\` the high byte. This is Nand2Tetris's \`x[0..7]\`, written high to low. Constants carry a width and a base: \`8'b1010_0101\`, \`8'hA5\`, \`4'd9\` (underscores are ignored). Widths matter: Verilog silently drops high bits that do not fit and pads short values with zeros, so \`wire [3:0] s = 4'd9 + 4'd8;\` gives 1 (17 mod 16).

Three operators reshape vectors. **Concatenation** \`{a, b}\` glues values side by side, the first one most significant, and it also works on the left of an assignment: \`assign {cout, sum} = a + b;\` with an 8-bit sum keeps the ninth bit that would otherwise be lost. **Replication** \`{4{a}}\` repeats a value, which makes sign extension one line: \`assign y = {{8{x[7]}}, x};\` turns an 8-bit signed x into a 16-bit y with the same value. **Reduction** operators combine all the bits of one vector into one bit: \`|x\` is Or8Way, \`&x\` is 1 only when every bit is 1, \`^x\` is the parity. Keep them apart from the bitwise \`x | y\` (a vector, bit by bit) and the logical \`x || y\` and \`!x\`, which treat a whole vector as true when any bit is 1 and give a single bit.

When a choice is easier to describe than to wire, use a **combinational always block**:

\`\`\`verilog
module mux4v(out, a, b, c, d, sel);
  output reg [15:0] out;     // assigned in an always block, so reg
  input  [15:0] a, b, c, d;
  input  [1:0]  sel;
  always @(*) begin          // re-evaluate whenever an input changes
    case (sel)
      2'b00:   out = a;
      2'b01:   out = b;
      2'b10:   out = c;
      default: out = d;
    endcase
  end
endmodule
\`\`\`

\`@(*)\` means "whenever anything read inside changes", so the block behaves as combinational logic. Inside, statements run in order and use the **blocking** assignment \`=\`; \`if\`/\`else\` and \`case\` are available. One rule matters above all: **every output must be assigned on every path** through the block. If some path leaves \`out\` unassigned, the circuit has to remember the old value and the tools build a latch you did not ask for. A \`default:\` branch, or a default assignment at the top of the block, prevents it.

The same tools give a **decoder**, which turns a k-bit number into a pattern with exactly one 1 (the heart of DMux8Way and of RAM addressing): \`assign y = 8'b0000_0001 << sel;\` sets bit \`sel\` of y. A **parameter** makes a module generic: declare \`parameter W = 32;\` and widths \`[W-1:0]\`, then \`mux2v #(16) m(...)\` builds a 16-bit copy. Practise on HDLBits' Vectors and Procedures problems before the adders.`,
          resources: [
            {
              title: 'HDLBits: Verilog Language (Vectors, Procedures)',
              url: 'https://hdlbits.01xz.net/wiki/Problem_sets',
              type: 'interactive',
              cost: 'free',
              provider: 'HDLBits',
              note: 'Vectors covers slicing, concatenation, replication and reduction; Procedures covers always blocks, if and case, including the latch trap.',
              primary: true,
            },
            {
              title: 'Digital Design and Computer Architecture, 2nd ed. (Harris and Harris)',
              url: 'https://shop.elsevier.com/books/digital-design-and-computer-architecture/harris/978-0-12-394424-5',
              type: 'textbook',
              cost: 'paid',
              provider: 'Morgan Kaufmann / Elsevier',
              note: 'Chapter 4 (Hardware Description Languages) shows each construct in this lesson with the hardware it produces. HDLBits is the free alternative.',
            },
            {
              title: 'EDA Playground',
              url: 'https://www.edaplayground.com/',
              type: 'interactive',
              cost: 'free',
              provider: 'EDA Playground',
              note: 'Run the exercises with Icarus Verilog without installing anything.',
            },
          ],
          exercises: [
            {
              slug: 'vector-operators-drill',
              title: 'Evaluate vector expressions',
              prompt:
                'Let `wire [7:0] x = 8\'b1011_0010;` (hex B2). Give the value and width of each expression.',
              kind: 'problem',
              difficulty: 1,
              parts: [
                { prompt: '`x[7:4]` and `{x[3:0], x[7:4]}`', answer: '`4\'b1011` (4 bits, hex B), and `8\'b0010_1011` = `8\'h2B` (the two halves swapped).' },
                { prompt: '`{4{x[1]}}`', answer: 'x[1] is 1 (bits from the right: 0, 1, 0, 0, ...), so `4\'b1111`.' },
                { prompt: '`&x`, `|x`, `^x`', answer: '`&x` = 0 (not all ones), `|x` = 1 (some bit is 1), `^x` = 0 (four 1 bits: even parity). Each is 1 bit wide.' },
                { prompt: '`{{8{x[7]}}, x}`', answer: '`16\'hFFB2`: x[7] = 1, so eight ones are prepended. Both x and the result mean -78 in two\'s complement.' },
                { prompt: '`x >> 2`, and `x + 8\'d100` assigned to an 8-bit wire', answer: '`8\'b0010_1100` = `8\'h2C` (zeros shift in from the left). 178 + 100 = 278, which keeps only its low 8 bits: 278 - 256 = 22 = `8\'h16`.' },
              ],
            },
            {
              slug: 'verilog-decoder-dmux',
              title: 'A decoder, and DMux8Way for free',
              prompt:
                'Write `decoder3to8(out, sel, en)`: when en = 1, out is an 8-bit vector with only bit `sel` set; when en = 0, out is all zeros.',
              kind: 'coding',
              difficulty: 2,
              parts: [
                {
                  prompt: 'Write it in dataflow style with a shift.',
                  answer: `\`\`\`verilog
module decoder3to8(out, sel, en);
  output [7:0] out;
  input  [2:0] sel;
  input  en;
  assign out = en ? (8'b0000_0001 << sel) : 8'b0;
endmodule
\`\`\`
For sel = 3'd5 and en = 1, out = 8'b0010_0000.`,
                },
                {
                  prompt: 'Write it again with `always @(*)` and `case`, making sure no latch can be inferred.',
                  answer: `\`\`\`verilog
output reg [7:0] out;   // reg, because it is assigned in always
always @(*) begin
  out = 8'b0;           // default first: every path assigns out
  if (en)
    case (sel)
      3'd0: out = 8'b0000_0001;  3'd1: out = 8'b0000_0010;
      3'd2: out = 8'b0000_0100;  3'd3: out = 8'b0000_1000;
      3'd4: out = 8'b0001_0000;  3'd5: out = 8'b0010_0000;
      3'd6: out = 8'b0100_0000;  3'd7: out = 8'b1000_0000;
    endcase
end
\`\`\``,
                },
                {
                  prompt: 'Explain how one `decoder3to8` instance acts as Nand2Tetris\'s DMux8Way (1-bit input `in`, outputs a to h).',
                  answer: 'Connect the data input to the enable: `decoder3to8 dec({h, g, f, e, d, c, b, a}, sel, in);`. When in = 1 the selected output is 1; when in = 0 all outputs are 0, which is exactly the DMux contract (unselected outputs are always 0).',
                },
              ],
            },
            {
              slug: 'verilog-adder-with-flags',
              title: 'An 8-bit adder with carry and overflow',
              prompt:
                'Write `add8(sum, cout, ovf, a, b)` in two lines of dataflow Verilog: use concatenation to capture the carry out, and compute signed overflow from the sign bits. Then give sum, cout and ovf for the three input pairs below.',
              kind: 'coding',
              difficulty: 2,
              parts: [
                {
                  prompt: 'The two assign statements.',
                  answer: `\`\`\`verilog
assign {cout, sum} = a + b;   // 9-bit result: the carry lands in cout
assign ovf = (a[7] == b[7]) && (sum[7] != a[7]);
\`\`\`
Overflow: both operands have the same sign and the result's sign differs.`,
                },
                { prompt: 'a = 8\'d100, b = 8\'d50', answer: 'sum = `8\'h96` (150, which reads as -106 signed), cout = 0, ovf = 1.' },
                { prompt: 'a = 8\'hFF, b = 8\'h01', answer: 'sum = `8\'h00`, cout = 1, ovf = 0: -1 + 1 = 0 is correct signed arithmetic; only the unsigned sum (255 + 1) overflowed.' },
                { prompt: 'a = 8\'h80, b = 8\'h80', answer: 'sum = `8\'h00`, cout = 1, ovf = 1: -128 + -128 = -256 does not fit in 8 signed bits either.' },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'What does `assign {cout, sum} = a + b;` do that `assign sum = a + b;` does not?',
              answerOutline:
                'The left side is 9 bits wide, so the addition is done in 9 bits and the carry out lands in cout; with an 8-bit target the ninth bit is silently dropped.',
            },
            {
              question: 'Distinguish `|x`, `x | y` and `x || y`.',
              answerOutline:
                '|x is a reduction (1 bit: is any bit of x set?); x | y is bitwise (a vector); x || y is logical (1 bit: is x nonzero or y nonzero?).',
            },
            {
              question: 'Why must an `always @(*)` block assign every output on every path?',
              answerOutline:
                'Otherwise on some input the output keeps its old value, which requires memory; the tools infer a latch and the block is no longer combinational. Use default assignments or a default case.',
            },
          ],
          quiz: [
            {
              question: 'Given `wire [7:0] x = 8\'hC5;`, what is `{x[3:0], x[7:4]}`?',
              options: ['`8\'hA3`', '`8\'h5C`', '`8\'hC5`', '`8\'h3A`'],
              answer: 1,
              explanation: 'C5 is 1100_0101. The low half 0101 goes first (most significant), then 1100: 0101_1100 = 5C. A3 is what you get by reversing all eight bits, which is a different operation.',
            },
            {
              question: 'Let `x = 4\'b1010` and `y = 4\'b0110`. What is `x && y`?',
              options: ['`4\'b0010`', '`4\'b1110`', '`1\'b0`', '`1\'b1`'],
              answer: 3,
              explanation: '`&&` is logical AND: each vector counts as true because it is nonzero, so the result is the single bit 1. `4\'b0010` is the bitwise `x & y`, and `1\'b0` would be the reduction `&x`.',
            },
            {
              question: 'Which expression sign-extends **any** 8-bit value x to a 16-bit value with the same two\'s complement meaning?',
              options: ['`{{8{x[7]}}, x}`', '`{8\'h00, x}`', '`{8\'hFF, x}`', '`{x, 8\'h00}`'],
              answer: 0,
              explanation: 'Sign extension copies the sign bit x[7] into all eight new bits. Padding with zeros is correct only for non-negative x, and padding with ones only for negative x; `{x, 8\'h00}` multiplies by 256.',
            },
          ],
        },
        {
          slug: 'adders',
          title: 'Half adders, full adders and the 16-bit adder',
          summary:
            'From the one-bit half adder to a ripple-carry Add16 and Inc16, and the first look at why carry propagation limits speed.',
          estimatedMinutes: 150,
          objectives: [
            'Build HalfAdder and FullAdder in HDL from Project 1 gates',
            'Chain full adders into a 16-bit ripple-carry adder and build Inc16',
            'Analyse the delay of a ripple-carry adder and explain carry-lookahead in outline',
            'Verify adders exhaustively in software and by test script in hardware',
          ],
          concepts: [
            'Half adder: sum = a XOR b, carry = a AND b',
            'Full adder: three inputs, sum and carry',
            'Ripple-carry adder',
            'Carry chain and worst-case delay O(n)',
            'Carry-lookahead (generate and propagate)',
            'Incrementer as a special case',
            'Ignoring the final carry out (modular arithmetic)',
          ],
          explanation: `Adding two bits gives a sum and a carry: that is a **half adder**, with $\\text{sum} = a \\oplus b$ and $\\text{carry} = ab$. Adding a column in the middle of a number needs three inputs, the two operand bits and the carry from the previous column; the **full adder** computes $\\text{sum} = a \\oplus b \\oplus c$ and $\\text{carry} = ab + c(a \\oplus b)$. A full adder can be made from two half adders and an Or; see whether you can do better in NAND count.

\`\`\`interactive
logic-circuit
{"title": "Half adder and full adder", "circuit": "half-adder", "circuits": ["half-adder", "full-adder"], "caption": "The half adder's two outputs are the two bits of a + b: try a = b = 1 to get carry 1, sum 0 (binary 10). Switch to the full adder: the first half adder adds a and b, the second adds the carry c to that partial sum, and the OR combines the two possible carries (they can never both be 1). Check that sum and carry always spell out a + b + c in binary."}
\`\`\`

A **ripple-carry adder** chains sixteen full adders, each column's carry out feeding the next column's carry in. The carry into bit 0 is 0 (or 1, if you want to subtract, as the next lesson exploits). The final carry out is discarded: the Hack computer does arithmetic modulo $2^{16}$. \`Inc16\` is an adder with the constant 1 as the second operand; you can build it from \`Add16\`, or more cheaply from a chain of half adders since one operand is known.

Now think about delay. Bit 15's sum is not correct until the carry has rippled through all fifteen lower columns, so the delay grows linearly with width. A 64-bit ripple adder would make a slow CPU. Real adders use **carry lookahead**: for each column compute *generate* $g_i = a_i b_i$ (this column produces a carry no matter what) and *propagate* $p_i = a_i \\oplus b_i$ (this column passes a carry along); then carries can be computed in parallel with $c_{i+1} = g_i + p_i c_i$ expanded out, trading gates for depth $O(\\log n)$. You do not have to build one, but you should be able to explain it.

\`\`\`interactive
logic-circuit
{"title": "A 4-bit ripple-carry adder", "circuit": "ripple-4", "a": 11, "b": 6, "caption": "Each FA box is the full adder above; bit 0 is on the right, as you write numbers. 11 + 6 = 17 overflows 4 bits, so the carry out is 1 and the result is 17 − 16 = 1. Turn on the carry delay view and press Play: the carry crawls one column per step. Set a = 1111 and b = 0001 for the worst case, a carry that ripples through every column and needs four adder delays; then try 0101 + 0101, where every column makes or kills its own carry and the sum is ready after two."}
\`\`\`

**In Verilog**, a full adder is two lines, \`assign sum = a ^ b ^ cin;\` and \`assign cout = (a & b) | (cin & (a ^ b));\`, and a ripple-carry adder is a chain of full-adder instances joined by carry wires. You will rarely write that chain in practice: \`assign {cout, sum} = a + b + cin;\` describes the same function, and the synthesis tool picks a ripple, lookahead or other adder that meets the clock period. Write the structural version once (the exercise below) and check it against the one-line version for every input.

Build HalfAdder, FullAdder, Add16 and Inc16 from Project 2 this lesson and test them. Then write a software model and check it exhaustively for 4 bits so that you trust the design before relying on it in the ALU.`,
          resources: [
            {
              title: 'Nand2Tetris Project 2: Boolean Arithmetic',
              url: 'https://www.nand2tetris.org/project02',
              type: 'problem-set',
              cost: 'free',
              provider: 'Nand2Tetris',
              primary: true,
            },
            {
              title: 'MIT 6.004 (OCW) — Combinational logic and arithmetic',
              url: 'https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/',
              type: 'lecture',
              cost: 'free',
              provider: 'MIT OpenCourseWare',
              note: 'The lectures on combinational logic and "Arithmetic circuits" cover carry-lookahead and timing.',
            },
            {
              title: 'Ben Eater — Building an 8-bit breadboard computer',
              url: 'https://eater.net/8bit',
              type: 'video',
              cost: 'free',
              provider: 'Ben Eater',
              note: 'The ALU videos show a real adder built from 74-series chips, including the subtraction trick.',
            },
          ],
          exercises: [
            {
              slug: 'build-adders',
              title: 'Build HalfAdder, FullAdder, Add16, Inc16',
              prompt:
                'Implement the four chips and pass their tests. Report the NAND count of your FullAdder. Then build a second FullAdder directly from the sum-of-products expressions and compare gate count and depth with the two-half-adder version.',
              kind: 'coding',
              difficulty: 2,
            },
            {
              slug: 'software-ripple-adder',
              title: 'Model the ripple-carry adder in software',
              prompt:
                'Write a Python ripple-carry adder that operates bit by bit on lists of 0/1 and returns the sum bits plus carry-out. Verify it exhaustively for 8 bits (65536 cases) against integer addition modulo 256. Then instrument it to report the number of columns the carry actually propagated through, and plot a histogram over all inputs: what is the average carry-chain length?',
              kind: 'coding',
              difficulty: 2,
            },
            {
              slug: 'carry-lookahead-4bit',
              title: 'Derive a 4-bit carry-lookahead',
              prompt:
                'Using generate g_i and propagate p_i, write c1, c2, c3 and c4 as expressions in g, p and c0 with no recursion. Count the AND and OR gates and the depth, and compare with a 4-bit ripple adder. Optionally implement it in HDL and test it against Add16\'s low 4 bits.',
              kind: 'derivation',
              difficulty: 3,
            },
            {
              slug: 'verilog-ripple-adder',
              title: 'A 4-bit ripple-carry adder in Verilog',
              prompt:
                'Write `full_adder(sum, cout, a, b, cin)` with two assign statements and `add4(sum, cout, a, b, cin)` from four instances. Then write a testbench that loops `i` from 0 to 511, sets `{cin, a, b} = i;`, waits 1 time unit and counts the cases where `{cout, sum} !== a + b + cin`.',
              kind: 'coding',
              difficulty: 2,
              answer: `\`\`\`verilog
module full_adder(output sum, cout, input a, b, cin);
  assign sum  = a ^ b ^ cin;
  assign cout = (a & b) | (cin & (a ^ b));
endmodule

module add4(output [3:0] sum, output cout, input [3:0] a, b, input cin);
  wire c1, c2, c3;
  full_adder fa0(sum[0], c1,   a[0], b[0], cin);
  full_adder fa1(sum[1], c2,   a[1], b[1], c1);
  full_adder fa2(sum[2], c3,   a[2], b[2], c2);
  full_adder fa3(sum[3], cout, a[3], b[3], c3);
endmodule

module add4_tb;
  reg  [3:0] a, b;
  reg  cin;
  wire [3:0] sum;
  wire cout;
  integer i, errors;
  add4 dut(sum, cout, a, b, cin);
  initial begin
    errors = 0;
    for (i = 0; i < 512; i = i + 1) begin
      {cin, a, b} = i;
      #1 if ({cout, sum} !== a + b + cin) errors = errors + 1;
    end
    $display("%0d errors", errors);
    $finish;
  end
endmodule
\`\`\`
It prints \`0 errors\`. The comparison is done at 5 bits, the wider side, so a + b + cin keeps its carry.`,
            },
          ],
          selfAssessment: [
            {
              question: 'Give the Boolean expressions for the full adder\'s sum and carry.',
              answerOutline:
                'sum = a XOR b XOR c; carry = ab + c(a XOR b) (equivalently ab + ac + bc).',
            },
            {
              question: 'Why is the ripple-carry adder slow and how does lookahead help?',
              answerOutline:
                'Each column waits for the previous carry, giving O(n) depth. Lookahead computes all carries from generate/propagate signals in parallel, giving O(log n) depth at the cost of more gates.',
            },
            {
              question: 'What happens to the carry out of bit 15 in Add16 and why is that acceptable?',
              answerOutline:
                'It is dropped; the machine does arithmetic modulo 2^16, which is exactly what two\'s complement needs.',
            },
          ],
        },
        {
          slug: 'the-hack-alu',
          title: 'The Hack ALU',
          summary:
            'Six control bits, eighteen functions: how a tiny set of preprocessing and postprocessing steps turns one adder into a complete arithmetic-logic unit.',
          estimatedMinutes: 150,
          objectives: [
            'Explain each of the six Hack ALU control bits (zx, nx, zy, ny, f, no) and the two output flags (zr, ng)',
            'Derive why the control-bit table yields subtraction, negation, increment and bitwise ops from one adder',
            'Implement the ALU in HDL using Mux16, Not16, And16, Add16 and Or8Way',
            'Test the ALU against the full truth table and reason about what it cannot do (multiply, shift)',
          ],
          concepts: [
            'ALU as a combinational function of two 16-bit inputs and control bits',
            'Preprocessing: zero and negate inputs',
            'Function select: add vs and',
            'Postprocessing: negate output',
            'Status flags zr (zero) and ng (negative)',
            'Instruction encoding foreshadowed: control bits come straight from the instruction',
            'Minimal hardware, rich behaviour',
          ],
          explanation: `The **ALU** is the computational heart of the CPU: give it two 16-bit values $x$ and $y$ and some control bits, and it produces a 16-bit result. The Hack ALU is a small masterpiece. It takes only six control bits and computes eighteen useful functions: $0, 1, -1, x, y, \\bar{x}, \\bar{y}, -x, -y, x+1, y+1, x-1, y-1, x+y, x-y, y-x, x \\& y, x | y$.

The trick is a pipeline of simple transformations. **zx**: if set, replace $x$ by 0. **nx**: if set, bitwise-negate $x$. The same for $y$ with **zy** and **ny**. **f**: if 1 compute $x + y$, if 0 compute $x \\& y$. **no**: if set, bitwise-negate the output. Every step is a \`Mux16\` choosing between a value and its transformed version, so the whole ALU is six Mux16s, a few Not16s, an And16 and an Add16.

Why does it work? Take $x - y$: the table says zx=0, nx=1, zy=0, ny=0, f=1, no=1. The ALU computes $\\overline{\\bar{x} + y}$. In two's complement, $\\bar{a} = -a - 1$, so $\\overline{\\bar{x} + y} = -(\\bar{x} + y) - 1 = -(-x - 1 + y) - 1 = x - y$. Work out a few others yourself; every line of the table follows from the identity $\\bar{a} = -a - 1$ and the fact that AND of all-ones with $a$ is $a$. The clever part is that **$x | y$** falls out of De Morgan: negate both inputs, AND them, negate the output.

\`\`\`interactive
hack-alu
{"title": "Inside the Hack ALU", "x": 17, "y": 5, "fn": "x-y", "caption": "The bits are set to x − y (nx = 1, f = 1, no = 1). Follow the stages: x is flipped to !x = −18, the adder gives !x + y = −13, and flipping the output gives 12 = 17 − 5, exactly the identity !a = −a − 1 at work. Click x|y and watch De Morgan happen in the stages: both inputs negated, ANDed, output negated. Set y to 17 to make out = 0 and see zr light up, then make out negative for ng. Toggle single bits to reach the combinations that are not in the table."}
\`\`\`

The two output flags are cheap: **zr** is 1 when the output is all zeros (an \`Or8Way\` on each half, then a \`Not\` of their Or), and **ng** is the output's bit 15, the sign. The CPU will use these for conditional jumps.

Build it and run the test, which exercises every function. Note what the ALU lacks: multiplication, division and shifts. Hack does these in software, which is a perfectly respectable choice for a teaching machine and was common in early real ones.`,
          resources: [
            {
              title: 'Nand2Tetris Project 2: Boolean Arithmetic (ALU)',
              url: 'https://www.nand2tetris.org/project02',
              type: 'problem-set',
              cost: 'free',
              provider: 'Nand2Tetris',
              primary: true,
            },
            {
              title: 'Nand2Tetris Chapter 2 lecture (ALU section)',
              url: 'https://www.nand2tetris.org/course',
              type: 'lecture',
              cost: 'free',
              provider: 'Nand2Tetris',
              note: 'The chapter contains the full control-bit truth table you must implement.',
            },
            {
              title: 'Coursera Nand to Tetris Part I — Week 2 (Boolean Arithmetic and the ALU)',
              url: 'https://www.coursera.org/learn/build-a-computer',
              type: 'course',
              cost: 'freemium',
              provider: 'Coursera',
            },
          ],
          exercises: [
            {
              slug: 'derive-alu-table',
              title: 'Derive every row of the ALU table',
              prompt:
                "For each of the 18 functions in the Hack ALU specification, write the algebraic justification using only the identity NOT a = -a - 1 and the behaviour of AND with 0 and all-ones. Present it as a table: function, control bits, derivation. Identify any two functions that could be computed by more than one control-bit setting.",
              kind: 'derivation',
              difficulty: 2,
            },
            {
              slug: 'build-alu',
              title: 'Build and test the ALU',
              prompt:
                'Implement ALU.hdl and pass ALU.tst. Then write a Python model with the same six control bits, run it over the same control settings with 10,000 random (x, y) pairs, and confirm every result, zr and ng matches the ALU specification. Report the depth of your ALU in terms of Mux16 and Add16 stages.',
              kind: 'coding',
              difficulty: 2,
            },
            {
              slug: 'alu-extension',
              title: 'Extend the ALU with a shift',
              prompt:
                'Design (on paper and optionally in HDL as ALUx.hdl) a seventh control bit that, when set, replaces the output with x shifted left by one bit (x*2). Explain what changes in the control table and estimate the added gate count. Why might a designer choose not to add it?',
              kind: 'problem',
              difficulty: 3,
            },
          ],
          selfAssessment: [
            {
              question: 'Explain how the Hack ALU computes x - y using only an adder.',
              answerOutline:
                'Set nx=1, f=1, no=1: output = NOT(NOT x + y). Using NOT a = -a - 1 this is -(-x - 1 + y) - 1 = x - y.',
            },
            {
              question: 'How is the zr flag computed and why does it matter?',
              answerOutline:
                'Or8Way on each half of the output, Or of the two, then Not. The CPU uses it (with ng) to implement conditional jumps such as JEQ.',
            },
            {
              question: 'Which common operations does the Hack ALU lack, and how does Hack perform them?',
              answerOutline:
                'Multiply, divide and shifts. They are done in software loops, as in many early and small CPUs.',
            },
          ],
        },
        {
          slug: 'alu-in-verilog',
          title: 'An ALU in Verilog',
          summary:
            'The Hack ALU in eight lines of Verilog, then a parametrised MIPS-style ALU with an operation code, overflow, zero and set-on-less-than, checked by a self-checking testbench.',
          estimatedMinutes: 120,
          objectives: [
            'Translate the Hack ALU into dataflow Verilog and relate each line to a chip from Projects 1-2',
            'Write a parametrised ALU that selects among parallel results with an operation code',
            'Compute signed overflow for addition and subtraction, and set-on-less-than that stays correct when the subtraction overflows',
            'Write a self-checking testbench with a task and the case-inequality operator !==',
          ],
          concepts: [
            'ANSI-style port declarations in the module header',
            'Net declaration with assignment: wire [15:0] x1 = ...',
            'Operation code (ALU op) vs orthogonal control bits',
            'Compute all results in parallel, select one with a mux',
            'Signed overflow from sign bits',
            'slt = sign of A - B XOR overflow',
            'parameter W and #(8) for exhaustive testing',
            'Self-checking testbench, task, !== vs !=',
          ],
          explanation: `The Hack ALU, translated into Verilog, takes eight lines, because every pre- and post-processing stage is a 2-way choice:

\`\`\`verilog
module hack_alu(output [15:0] out, output zr, ng,
                input  [15:0] x, y,
                input  zx, nx, zy, ny, f, no);
  wire [15:0] x1 = zx ? 16'd0 : x;
  wire [15:0] x2 = nx ? ~x1 : x1;
  wire [15:0] y1 = zy ? 16'd0 : y;
  wire [15:0] y2 = ny ? ~y1 : y1;
  wire [15:0] r  = f ? x2 + y2 : x2 & y2;
  assign out = no ? ~r : r;
  assign zr  = (out == 16'd0);
  assign ng  = out[15];
endmodule
\`\`\`

Two conveniences are new. The ports are declared inside the header (the Verilog-2001 "ANSI" style), and \`wire [15:0] x1 = ...;\` declares a wire and drives it in one line. Each \`?:\` is a Mux16, \`+\` is your Add16, and \`zr\` is the Or8Way tree written as a comparison.

The ALU of a MIPS processor, which CS 233 has you build and module 4 programs, is organised differently. Instead of six independent control bits it takes an **operation code**, computes the candidate results in parallel, and a multiplexer picks one. In Verilog that is a \`case\`:

\`\`\`verilog
module alu #(parameter W = 32) (
  output reg [W-1:0] out,
  output zero, overflow,
  input  [W-1:0] A, B,
  input  [2:0] op);
  wire [W-1:0] sum = A + B, diff = A - B;
  wire add_ovf = (A[W-1] == B[W-1]) && (sum[W-1]  != A[W-1]);
  wire sub_ovf = (A[W-1] != B[W-1]) && (diff[W-1] != A[W-1]);
  always @(*)
    case (op)
      3'd0: out = A & B;
      3'd1: out = A | B;
      3'd2: out = sum;
      3'd3: out = diff;
      3'd4: out = A ^ B;
      3'd5: out = ~(A | B);                              // nor
      3'd6: out = {{(W-1){1'b0}}, diff[W-1] ^ sub_ovf};  // slt
      default: out = {W{1'b0}};
    endcase
  assign zero = (out == {W{1'b0}});
  assign overflow = (op == 3'd2) ? add_ovf : (op == 3'd3) ? sub_ovf : 1'b0;
endmodule
\`\`\`

Signed overflow follows the rule from the two's complement lesson: adding two numbers of the same sign must not change the sign, and subtracting numbers of different signs must give the sign of A. **slt** (set on less than) outputs 1 when A < B as signed numbers. A < B exactly when A - B is negative, *unless* the subtraction overflowed, in which case the sign bit lies; so the answer is \`diff[W-1] ^ sub_ovf\`. With 8 bits, 127 - (-128) wraps to \`8'hFF\`, which looks negative, but the overflow flips it back to "not less".

The parameter pays off in testing: \`alu #(8) dut(...)\` is small enough to check every pair of inputs, and the same text then builds the 32-bit ALU. Make every testbench **self-checking**: compare each output with the expected value and print only failures. Compare with \`!==\`, not \`!=\`. If the output is \`x\` (a broken connection), \`out != 8'h05\` evaluates to \`x\`, \`if\` treats that as false, and the broken design passes in silence; \`!==\` compares x and z literally and reports it.`,
          resources: [
            {
              title: 'HDLBits: Circuits, Combinational Logic (Arithmetic Circuits)',
              url: 'https://hdlbits.01xz.net/wiki/Problem_sets',
              type: 'interactive',
              cost: 'free',
              provider: 'HDLBits',
              note: 'Adders, overflow detection and a 100-bit adder, checked in the browser.',
              primary: true,
            },
            {
              title: 'Digital Design and Computer Architecture, 2nd ed. (Harris and Harris)',
              url: 'https://shop.elsevier.com/books/digital-design-and-computer-architecture/harris/978-0-12-394424-5',
              type: 'textbook',
              cost: 'paid',
              provider: 'Morgan Kaufmann / Elsevier',
              note: 'Section 5.2 builds adders, subtractors, comparators and the ALU used by its MIPS processor.',
            },
            {
              title: 'Nand2Tetris Project 2: Boolean Arithmetic (ALU)',
              url: 'https://www.nand2tetris.org/project02',
              type: 'problem-set',
              cost: 'free',
              provider: 'Nand2Tetris',
              note: 'The ALU.cmp file gives test vectors you can reuse in a Verilog testbench for hack_alu.',
            },
          ],
          exercises: [
            {
              slug: 'hack-alu-verilog-trace',
              title: 'Trace hack_alu by hand',
              prompt:
                'With x = 17 and y = 5, give x2, y2, r, out (in hex and signed decimal) and the flags of `hack_alu` for each setting of the control bits (zx nx zy ny f no).',
              kind: 'problem',
              difficulty: 1,
              parts: [
                { prompt: '0 1 0 0 1 1 (x - y)', answer: 'x2 = ~17 = `16\'hFFEE`, y2 = 5, r = `16\'hFFF3`, out = ~r = `16\'h000C` = 12. zr = 0, ng = 0.' },
                { prompt: '0 1 0 1 0 1 (x | y)', answer: 'x2 = `16\'hFFEE`, y2 = ~5 = `16\'hFFFA`, r = x2 & y2 = `16\'hFFEA`, out = `16\'h0015` = 21 = 17 | 5. zr = 0, ng = 0.' },
                { prompt: '0 0 1 1 0 1 (!x)', answer: 'x2 = 17, y2 = ~0 = `16\'hFFFF`, r = 17 & FFFF = 17, out = ~17 = `16\'hFFEE` = -18. zr = 0, ng = 1.' },
              ],
            },
            {
              slug: 'verilog-alu-testbench',
              title: 'A self-checking testbench for the ALU',
              prompt:
                'Write `alu_tb`, which instantiates `alu #(8)` and checks these cases with a task `check(exp_out, exp_ovf)` that waits 1 time unit and compares with `!==`: add 8\'h70 + 8\'h30; sub 5 - 7; slt 5, 7; slt 8\'h7F, 8\'h80; nor 8\'h0F, 8\'hF0. Work out every expected value first and print the number of failures at the end.',
              kind: 'coding',
              difficulty: 2,
              answer: `Expected (out, overflow): add gives (A0, 1); sub gives (FE, 0); slt 5, 7 gives (01, 0); slt 7F, 80 gives (00, 0) because 127 > -128; nor gives (00, 0) with zero = 1.

\`\`\`verilog
module alu_tb;
  reg  [7:0] A, B;
  reg  [2:0] op;
  wire [7:0] out;
  wire zero, overflow;
  integer errors = 0;
  alu #(8) dut(out, zero, overflow, A, B, op);

  task check(input [7:0] exp_out, input exp_ovf);
    begin
      #1;
      if (out !== exp_out || overflow !== exp_ovf) begin
        $display("FAIL op=%d A=%h B=%h: out=%h ovf=%b", op, A, B, out, overflow);
        errors = errors + 1;
      end
    end
  endtask

  initial begin
    op = 3'd2; A = 8'h70; B = 8'h30; check(8'hA0, 1);
    op = 3'd3; A = 8'd5;  B = 8'd7;  check(8'hFE, 0);
    op = 3'd6; A = 8'd5;  B = 8'd7;  check(8'h01, 0);
    op = 3'd6; A = 8'h7F; B = 8'h80; check(8'h00, 0);
    op = 3'd5; A = 8'h0F; B = 8'hF0; check(8'h00, 0);
    $display("%0d errors", errors);
    $finish;
  end
endmodule
\`\`\`
A correct ALU prints only \`0 errors\`.`,
            },
            {
              slug: 'verilog-alu-sltu',
              title: 'Add unsigned set-on-less-than',
              prompt:
                'Add operation 3\'d7, sltu, which outputs 1 when A < B as unsigned numbers. Then compare slt and sltu on two input pairs (W = 8).',
              kind: 'coding',
              difficulty: 3,
              parts: [
                {
                  prompt: 'The new case line.',
                  answer: 'Vectors are unsigned in Verilog, so `3\'d7: out = {{(W-1){1\'b0}}, A < B};` works. The hardware view: compute `{1\'b0, A} - {1\'b0, B}` in W + 1 bits; its top bit is the borrow, which is 1 exactly when A < B unsigned.',
                },
                { prompt: 'A = 8\'h7F, B = 8\'h80', answer: 'slt = 0 (127 > -128), sltu = 1 (127 < 128).' },
                { prompt: 'A = 8\'hFF, B = 8\'h01', answer: 'slt = 1 (-1 < 1), sltu = 0 (255 > 1). The same bits compare differently depending on the interpretation, which is why MIPS has both instructions.' },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'Which chips from Projects 1 and 2 correspond to each line of hack_alu?',
              answerOutline:
                'Each ?: is a Mux16 (zx, nx, zy, ny, f, no stages), ~ is Not16, & is And16, + is Add16, out == 0 is the Or8Way tree plus Not, out[15] is the sign bit.',
            },
            {
              question: 'Why is slt computed as diff[W-1] XOR sub_ovf rather than just diff[W-1]?',
              answerOutline:
                'When A - B overflows, the computed sign is the opposite of the true sign; XOR with the overflow flag corrects it.',
            },
            {
              question: 'Why should a testbench compare with !== instead of !=?',
              answerOutline:
                '!= returns x when either side has x or z bits, and if treats x as false, so a broken output passes; !== compares all four values exactly and returns 0 or 1.',
            },
          ],
          quiz: [
            {
              question: 'For `alu #(8)` with op = 3\'d2 (add), A = 8\'h70 and B = 8\'h30, what are out and overflow?',
              options: [
                'out = `8\'hA0`, overflow = 0',
                'out = `8\'hA0`, overflow = 1',
                'out = `8\'h40`, overflow = 0',
                'out = `8\'h00`, overflow = 1',
              ],
              answer: 1,
              explanation: '112 + 48 = 160 = `8\'hA0`. Both operands are positive but the result\'s sign bit is 1 (it reads as -96), so signed overflow is 1. There is no carry out of bit 7, which is why "overflow = 0" is tempting if you confuse carry with overflow.',
            },
            {
              question: 'For `alu #(8)` with op = 3\'d6 (slt), A = 8\'h7F and B = 8\'h80, what is out?',
              options: [
                '1, because the sign bit of A - B is 1',
                '1, because `8\'h7F` is less than `8\'h80`',
                '0, because 127 is not less than -128; the subtraction overflowed, so its sign bit is wrong',
                '`x`, because the subtraction overflowed',
              ],
              answer: 2,
              explanation: 'A - B = 127 - (-128) = 255, which wraps to `8\'hFF` with sign bit 1, but the operands had different signs and the result\'s sign differs from A, so sub_ovf = 1 and slt = 1 XOR 1 = 0. "0x7F < 0x80" is the unsigned comparison, sltu.',
            },
            {
              question: 'A testbench checks `if (out != 8\'h05) $display("FAIL");`. Because of a missing connection, out is `8\'bxxxx_xxxx`. What happens?',
              options: [
                'FAIL is printed, since x is not 5',
                'Nothing is printed: the comparison evaluates to x, which `if` treats as false, so the broken design passes',
                'The simulator stops with an error at the comparison',
                'FAIL is printed only for the bits of out that are 1',
              ],
              answer: 1,
              explanation: 'Equality operators return x when an operand contains x or z, and `if (x)` takes the else path. Use `!==`, which compares x and z literally and gives 1 here.',
            },
          ],
        },
      ],
      project: {
        slug: 'alu-software-twin',
        title: 'Project: an ALU software twin and gate-level cost model',
        description: `Write a bit-accurate software model of your Project 2 chips (adders and ALU) that is driven by the same test scripts the hardware simulator uses, and extend it with a cost model that counts NAND gates and depth for each chip by walking the HDL hierarchy. Use it to compare design alternatives (ripple vs lookahead adder, Mux-based vs SOP full adder).`,
        deliverables: [
          'A parser that reads your .hdl files and computes NAND count and depth for every chip',
          'A Python ALU model that passes the official ALU.cmp vectors',
          'A short report comparing at least two adder designs on gates and depth',
        ],
        estimatedHours: 8,
        stretchGoals: ['Simulate your HDL directly in software and run all Project 1-2 tests from your own simulator'],
      },
    },
    {
      slug: 'sequential-logic-and-memory',
      title: 'Sequential Logic and Memory',
      description:
        'Time enters the picture: clocks, the data flip-flop, registers, RAM built as a hierarchy, and the program counter (Nand2Tetris Project 3). In Verilog: clocked always blocks and non-blocking assignment, registers, RAM and register files, counters and finite-state machines.',
      lessons: [
        {
          slug: 'clocks-flip-flops-and-state',
          title: 'Clocks, flip-flops and state',
          summary:
            'Why combinational logic cannot remember anything, how a clock discretises time, and the data flip-flop as the primitive of memory.',
          estimatedMinutes: 90,
          objectives: [
            'Distinguish combinational from sequential logic and explain why memory needs feedback',
            'Describe the clock cycle, and the rule that a DFF outputs its previous-cycle input',
            'Build a 1-bit register (Bit) with a load line from a DFF and a Mux',
            'Explain setup time, propagation delay and why the clock period must exceed the longest combinational path',
          ],
          concepts: [
            'Combinational vs sequential logic',
            'Clock, cycle, tick and tock',
            'Data flip-flop: out(t) = in(t-1)',
            'Latch vs edge-triggered flip-flop',
            'Feedback loops and stable state',
            'Load line and the 1-bit register',
            'Clock period, critical path, setup and hold time',
            'Synchronous design discipline',
          ],
          explanation: `Everything so far has been **combinational**: outputs are a function of current inputs and nothing else. Such a circuit cannot remember a value. To hold state you need feedback, a loop where an output feeds back to an input, and once you have loops you need discipline about *when* values are read, or the circuit may oscillate or settle unpredictably. That discipline is the **clock**.

A clock is a square wave alternating between two phases, *tick* and *tock*; one tick-tock is a **cycle**. Nand2Tetris provides a single sequential primitive, the **data flip-flop** (DFF), whose contract is $\\text{out}(t) = \\text{in}(t-1)$: whatever you present during cycle $t-1$ appears at the output during cycle $t$. Physically a DFF is built from gates with feedback (a pair of latches), and it is **edge-triggered**: it samples its input only at the clock edge, so the input can change freely during the rest of the cycle without disturbing the stored value.

\`\`\`interactive
logic-circuit
{"title": "Feedback makes memory: the NAND latch", "circuit": "sr-latch", "caption": "Two NANDs, each feeding the other: the simplest circuit that remembers. The inputs are active low, so S̄ = 0 sets Q to 1 and R̄ = 0 resets it. Set, then return S̄ to 1: Q stays 1, because the loop holds it. Reset and release the same way. Then pull both inputs to 0 (forbidden: Q and Q̄ both become 1) and release them together to see the race the sr-latch exercise asks about. A DFF wraps latches like this so that they only listen at the clock edge."}
\`\`\`

From a DFF and a Mux you build the **Bit**, a 1-bit register with a *load* line: if load is 1, the DFF's next value is the input; otherwise the Mux feeds the DFF's own output back into it, so the value persists. Sixteen Bits make a Register. This is the pattern of all synchronous hardware: a block of combinational logic sits between banks of flip-flops, and at every clock edge the flip-flops capture the logic's outputs and present them as the next inputs.

\`\`\`interactive
logic-circuit
{"title": "Bit: a DFF with a load line", "circuit": "bit", "inputs": {"in": 1, "load": 0}, "caption": "Press Clock tick with load = 0: out stays 0 however you set in, because the Mux feeds the DFF its own output. Set load = 1 and tick: out becomes 1 one cycle later. Set load back to 0, toggle in, and tick a few times: the bit is remembered. In the timing diagram, the out row is the DFF-in row shifted right by one cycle, which is out(t) = in(t − 1)."}
\`\`\`

The clock period is set by the **critical path**: the slowest combinational path between flip-flops plus the flip-flop's setup time. A 3 GHz CPU gets about 0.33 ns per cycle, which is roughly 10-20 gate delays; that is why pipelining (module 6) exists.

Read chapter 3 of Nand2Tetris and MIT 6.004's lecture on sequential logic, which explains setup and hold times properly. Then build Bit and Register from Project 3.`,
          resources: [
            {
              title: 'Nand2Tetris Chapter 3: Sequential Logic',
              url: 'https://www.nand2tetris.org/course',
              type: 'textbook',
              cost: 'free',
              provider: 'Nand2Tetris',
              primary: true,
            },
            {
              title: 'MIT 6.004 (OCW) — Sequential logic, flip-flops and timing',
              url: 'https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/',
              type: 'lecture',
              cost: 'free',
              provider: 'MIT OpenCourseWare',
              note: 'The "Sequential Logic" lecture covers latches, edge-triggered flip-flops, setup and hold time.',
            },
            {
              title: 'Nand2Tetris Project 3: Sequential Logic',
              url: 'https://www.nand2tetris.org/project03',
              type: 'problem-set',
              cost: 'free',
              provider: 'Nand2Tetris',
            },
          ],
          exercises: [
            {
              slug: 'build-bit-and-register',
              title: 'Build Bit and Register',
              prompt:
                'Implement Bit.hdl (DFF + Mux) and Register.hdl, pass both tests, and then run Bit.tst step by step in the simulator with the clock display visible. Write a timeline for the first six cycles showing in, load, the DFF input and out, and explain the one-cycle delay you observe.',
              kind: 'coding',
              difficulty: 1,
            },
            {
              slug: 'sr-latch-from-nand',
              title: 'Build an SR latch from two NANDs',
              prompt:
                'In CircuitVerse (or on paper), cross-couple two NAND gates to make an SR latch. Record the behaviour for S,R = 10, 01, 11 and 00, identify the forbidden/metastable input, and explain why adding a clock-gated front end (making a D latch) removes the problem. Relate this to why Nand2Tetris simply gives you the DFF as a primitive.',
              kind: 'simulation',
              difficulty: 2,
            },
            {
              slug: 'critical-path-estimate',
              title: 'Estimate a maximum clock frequency',
              prompt:
                'Suppose a NAND gate delay is 20 ps, a DFF has a clock-to-output delay of 50 ps and a setup time of 30 ps. Using the depth you computed for your Add16 and ALU in earlier lessons, estimate the minimum clock period and maximum frequency of a Hack CPU whose critical path is register -> ALU -> register. Then compute the same for a 64-bit ripple-carry ALU and comment.',
              kind: 'problem',
              difficulty: 2,
            },
          ],
          selfAssessment: [
            {
              question: 'State the DFF contract and explain why it is enough to build all memory.',
              answerOutline:
                'out(t) = in(t-1). With a Mux feeding back the output when load=0, a DFF holds a bit indefinitely; replicate for registers, address for RAM.',
            },
            {
              question: 'Why must flip-flops be edge-triggered rather than transparent latches in a synchronous CPU?',
              answerOutline:
                'A transparent latch passes changes through while the clock is high, so feedback loops would race within one cycle; edge-triggering samples once per cycle and makes timing predictable.',
            },
            {
              question: 'What determines the maximum clock frequency?',
              answerOutline:
                'The critical path: longest combinational delay between flip-flops plus clock-to-Q and setup time; the period must exceed it.',
            },
          ],
        },
        {
          slug: 'verilog-registers-and-nonblocking',
          title: 'Sequential Verilog: always @(posedge clk) and non-blocking assignment',
          summary:
            'Flip-flops, registers with enable and reset, counters and testbench clocks in Verilog, and the difference between blocking (=) and non-blocking (<=) assignment that every hardware designer must get right.',
          estimatedMinutes: 120,
          objectives: [
            'Write a D flip-flop, a register with enable and reset, and a counter with always @(posedge clk)',
            'Explain how non-blocking assignment models flip-flops that all sample at the same clock edge',
            'Trace a clocked always block edge by edge with <= and with =, and predict where they differ',
            'Distinguish synchronous from asynchronous reset',
            'Generate a clock in a testbench and change inputs away from the rising edge',
          ],
          concepts: [
            'always @(posedge clk)',
            'Non-blocking <=: sample all, then update all',
            'Blocking =: update immediately, in order',
            'Unassigned in a clocked block = keeps its value (enable)',
            'Synchronous vs asynchronous reset',
            'Counter: count <= count + 1',
            'Testbench clock: always #5 clk = ~clk',
            'Rule: `<=` in clocked blocks, `=` in `always @(*)`',
          ],
          explanation: `Sequential logic needs one more construct. Here is the DFF, the only sequential primitive Nand2Tetris gives you, in Verilog:

\`\`\`verilog
module dff(output reg q, input d, input clk);
  always @(posedge clk)
    q <= d;
endmodule
\`\`\`

\`always @(posedge clk)\` runs its body at every rising clock edge and at no other time, so q changes only at edges: out(t) = in(t-1). A register with an enable (the Bit chip's load) and a reset is the same block with an \`if\`:

\`\`\`verilog
module register #(parameter W = 16) (
  output reg [W-1:0] q,
  input  [W-1:0] d,
  input  clk, enable, reset);
  always @(posedge clk or posedge reset)
    if (reset)       q <= {W{1'b0}};
    else if (enable) q <= d;
endmodule
\`\`\`

There is no final \`else\`: in a clocked block a variable that is not assigned keeps its value, which is exactly a flip-flop with an enable (the Mux that feeds q back in your Bit chip). Listing \`posedge reset\` makes the reset **asynchronous**: q clears the moment reset rises. Writing \`always @(posedge clk)\` with the same \`if (reset)\` makes it **synchronous**: q clears at the next clock edge, and only if reset is still 1 then. A counter is one more line: \`else count <= count + 1;\`.

The arrow \`<=\` is the **non-blocking** assignment, and it is what makes this code describe hardware. At a clock edge every flip-flop samples its input at the same instant. Non-blocking assignment models that: the simulator first evaluates *all* the right-hand sides in the block using the old values, and only then updates all the left-hand sides. The **blocking** \`=\` you used in \`always @(*)\` updates at once, so a later statement sees the new value. Take a three-stage shift register:

\`\`\`verilog
always @(posedge clk) begin
  q1 <= d;
  q2 <= q1;    // the old q1
  q3 <= q2;    // the old q2
end
\`\`\`

With \`<=\`, a bit moves one stage per edge. Replace every \`<=\` by \`=\` and q2 receives the q1 that was just overwritten with d, then q3 receives that too: all three copy d at the same edge, and the "shift register" delays by one cycle instead of three. Try it:

\`\`\`interactive
verilog-nba
{"example": "shift", "caption": "Set d, press Rising clock edge, change d, repeat. On the left the 1 walks from q1 to q3 one edge at a time; on the right q1, q2 and q3 are always equal. Tick Reverse the statement order: the blocking version now shifts correctly (q3 = q2 runs before q2 is overwritten), while the non-blocking one is unaffected, because order never matters with <=. Then try Swap and Fibonacci."}
\`\`\`

The safe rules, from Cummings's well-known paper on the subject: use \`<=\` in clocked blocks and \`=\` in \`always @(*)\` blocks; never mix them in one block; assign each variable in only one always block.

A testbench needs a clock: \`initial clk = 0;\` and \`always #5 clk = ~clk;\` give a period of 10 time units with rising edges at 5, 15, 25 and so on. Change inputs away from the rising edge (wait with \`@(negedge clk)\`) so the testbench and the design never race to read and write the same signal at the same instant.`,
          resources: [
            {
              title: 'HDLBits: Circuits, Sequential Logic (Latches and Flip-Flops, Counters, Shift Registers)',
              url: 'https://hdlbits.01xz.net/wiki/Problem_sets',
              type: 'interactive',
              cost: 'free',
              provider: 'HDLBits',
              primary: true,
            },
            {
              title: 'Nandland: Blocking vs. Nonblocking in Verilog',
              url: 'https://nandland.com/blocking-vs-nonblocking-in-verilog/',
              type: 'article',
              cost: 'free',
              provider: 'Nandland',
              note: 'A short worked example of the same shift-register mistake, with the hardware each version produces.',
            },
            {
              title: 'Digital Design and Computer Architecture, 2nd ed. (Harris and Harris)',
              url: 'https://shop.elsevier.com/books/digital-design-and-computer-architecture/harris/978-0-12-394424-5',
              type: 'textbook',
              cost: 'paid',
              provider: 'Morgan Kaufmann / Elsevier',
              note: 'Chapter 4\'s sections on sequential logic and on blocking and nonblocking assignments.',
            },
          ],
          exercises: [
            {
              slug: 'nonblocking-trace',
              title: 'Trace clocked blocks edge by edge',
              prompt:
                'Trace each block by hand, then check yourself in the widget above.',
              kind: 'problem',
              difficulty: 1,
              parts: [
                {
                  prompt: '`x <= y; y <= x;` starting from x = 3, y = 7. Values after edges 1 and 2? Then the same with `=`.',
                  answer: 'With `<=`: (x, y) = (7, 3), then (3, 7): a swap every edge. With `=`: x = y gives x = 7, then y = x gives y = 7, so (7, 7) after edge 1 and forever after.',
                },
                {
                  prompt: 'The three-stage shift register with `<=`, all stages 0 at first, d = 1, 0, 1, 1 at edges 1 to 4. Give q1 q2 q3 after each edge.',
                  answer: '100, 010, 101, 110. Each bit appears in q3 three edges after it was presented at d.',
                },
                {
                  prompt: 'The same inputs with every `<=` replaced by `=`.',
                  answer: '111, 000, 111, 111: every stage copies d at each edge.',
                },
              ],
            },
            {
              slug: 'verilog-mod10-counter',
              title: 'A decade counter and its testbench',
              prompt:
                'Write `mod10_counter(count, clk, reset, enable)`: a 4-bit counter with synchronous reset that counts 0, 1, ..., 9, 0, ... while enable is 1. Write a testbench with a period-10 clock that holds reset for the first edge, then prints count at 12 falling edges using `$write("%0d ", count)`. Predict the printed line before running.',
              kind: 'coding',
              difficulty: 2,
              answer: `\`\`\`verilog
module mod10_counter(output reg [3:0] count, input clk, reset, enable);
  always @(posedge clk)
    if (reset)
      count <= 4'd0;
    else if (enable) begin
      if (count == 4'd9) count <= 4'd0;
      else               count <= count + 4'd1;
    end
endmodule

module mod10_tb;
  reg clk, reset, enable;
  wire [3:0] count;
  mod10_counter dut(count, clk, reset, enable);
  always #5 clk = ~clk;                    // rising edges at 5, 15, 25, ...
  initial begin
    clk = 0; reset = 1; enable = 1;
    @(negedge clk) reset = 0;              // the edge at t = 5 reset the counter
    repeat (12) @(negedge clk) $write("%0d ", count);
    $display("");
    $finish;
  end
endmodule
\`\`\`
Output: \`1 2 3 4 5 6 7 8 9 0 1 2\`. The edge at t = 5 resets count to 0, reset drops at t = 10, the edges at 15, 25, ... count up, and each falling edge (20, 30, ...) prints the value the preceding rising edge stored.`,
            },
            {
              slug: 'verilog-reset-timing',
              title: 'When does reset take effect?',
              prompt:
                'A 16-bit register holds 5 with enable = 0. The clock rises at t = 10, 20, 30. Reset is 1 only from t = 13 to t = 16. Give q over time for each version of the register.',
              kind: 'problem',
              difficulty: 2,
              parts: [
                { prompt: 'Asynchronous: `always @(posedge clk or posedge reset)`', answer: 'q becomes 0 at t = 13, when reset rises, and stays 0 (enable is 0).' },
                { prompt: 'Synchronous: `always @(posedge clk)` with the same `if (reset)`', answer: 'q stays 5. The block only runs at clock edges, and at t = 10, 20 and 30 reset is 0, so the short pulse is never seen. A synchronous reset must be held across a rising edge.' },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'Explain, in terms of how the simulator executes a block, why `q2 <= q1` uses the old q1.',
              answerOutline:
                'Non-blocking assignments evaluate all right-hand sides at the edge before any left-hand side is updated; updates are applied together afterwards, like flip-flops sampling simultaneously.',
            },
            {
              question: 'Why does `if (enable) q <= d;` with no else not create a latch, when a missing else in `always @(*)` does?',
              answerOutline:
                'In a clocked block the variable is a flip-flop anyway; not assigning it means hold, implemented as an enable or feedback mux. In `always @(*)` the block should be combinational, so holding a value needs an unintended latch.',
            },
            {
              question: 'What is the difference between synchronous and asynchronous reset in code and in behaviour?',
              answerOutline:
                'Asynchronous lists posedge reset in the sensitivity list and clears immediately; synchronous only tests reset inside a posedge clk block and clears at the next edge if reset is still 1.',
            },
          ],
          quiz: [
            {
              question: 'Starting from a = 1 and b = 1, this block sees three rising edges. What are a and b afterwards?\n\n```verilog\nalways @(posedge clk) begin\n  a <= b;\n  b <= a + b;\nend\n```',
              options: ['a = 4, b = 8', 'a = 2, b = 3', 'a = 5, b = 8', 'a = 3, b = 5'],
              answer: 3,
              explanation: 'Both right-hand sides use the values from before each edge: (1, 1) → (1, 2) → (2, 3) → (3, 5), the Fibonacci numbers. With blocking `=`, b would use the new a: (1, 2) → (2, 4) → (4, 8). (2, 3) is the state after only two edges.',
            },
            {
              question: 'In the three-stage shift register, every `<=` is replaced by `=`. What does the block now describe?',
              options: [
                'Flip-flops that all load d at the same edge, so q3 is delayed by one cycle, not three',
                'Three flip-flops in a chain, exactly as with `<=`',
                'Three latches, because blocking assignments infer latches',
                'Combinational wires: q3 follows d immediately, without waiting for an edge',
              ],
              answer: 0,
              explanation: 'The block still runs only at rising edges, so the outputs are flip-flops; but each statement sees the value just written by the one above, so all three receive d. Order the statements q3, q2, q1 and the blocking version happens to work, which is exactly why the rule is to always use `<=` in clocked blocks.',
            },
            {
              question: 'Inside `always @(posedge clk)`, the only statement is `if (enable) q <= d;`. What hardware is this?',
              options: [
                'A latch, because q is not assigned when enable is 0',
                'A compile error, because every path must assign q',
                'A flip-flop that loads d at a rising edge when enable is 1 and otherwise keeps its value',
                'A multiplexer with no storage',
              ],
              answer: 2,
              explanation: 'In a clocked block "not assigned" means "hold", which a flip-flop does naturally (with a feedback mux or enable). The latch warning applies to combinational `always @(*)` blocks, where holding a value is never intended.',
            },
          ],
        },
        {
          slug: 'registers-and-ram',
          title: 'Registers and RAM',
          summary:
            'Random-access memory as an addressable array of registers, built recursively from RAM8 to RAM16K with DMux and Mux trees.',
          estimatedMinutes: 150,
          objectives: [
            'Explain how an address selects one register out of 2^k using DMux (for load) and Mux (for output)',
            'Build RAM8, RAM64, RAM512, RAM4K and RAM16K recursively in HDL',
            'Describe how reading is combinational while writing takes effect in the next cycle',
            'Estimate the gate cost of a RAM and explain why real memories use different circuits',
          ],
          concepts: [
            'Register file and addressing',
            'Address decoding with DMux8Way',
            'Output selection with Mux8Way16',
            'Hierarchical (recursive) memory construction',
            'Address bit slicing: high bits select a bank, low bits select within it',
            'Read is immediate, write is clocked',
            'Cost scaling of flip-flop RAM vs DRAM/SRAM cells',
          ],
          explanation: `**RAM** is a block of $n$ registers where you can read or write any one of them by number. The **address** is a $k$-bit number with $n = 2^k$. A read is combinational: present an address and the selected register's value appears at the output within the same cycle. A write is sequential: present address, input and load=1, and the register's new value is visible from the next cycle.

The construction is a beautiful use of your Project 1 chips. For \`RAM8\`, take eight Registers. Route the *load* signal to exactly one of them with a \`DMux8Way\` driven by the address; the other seven registers see load=0 and keep their values. Collect all eight outputs into a \`Mux8Way16\`, again driven by the address, to select the output. That is the whole chip.

Larger memories are built **recursively**. \`RAM64\` is eight \`RAM8\`s: the top three address bits (\`address[3..5]\`) choose which \`RAM8\` to use, via a DMux8Way for load and a Mux8Way16 for output, and the low three bits (\`address[0..2]\`) are passed down as the address within that bank. \`RAM512\` is eight \`RAM64\`s, and so on up to \`RAM16K\` (which is four \`RAM4K\`s, needing a 4-way split). Which address bits go where is the only thing to get right; the tests will catch a slip.

Count the cost. A Bit is a DFF plus a Mux, around 5 NANDs plus the DFF; RAM16K has $16{,}384 \\times 16$ bits, so roughly $1.3$ million NAND-equivalents plus the mux trees. This is why real computers do not build main memory from flip-flops: DRAM stores a bit as charge on one transistor-capacitor pair, thousands of times denser but slower and in need of refresh, while SRAM (used in caches) uses six transistors per bit. The memory hierarchy module explains the consequences.

**In Verilog** you do not assemble RAM from registers by hand. An array of registers is declared directly, \`reg [15:0] mem [0:7];\` (eight words of 16 bits), and indexing it supplies the decoder and the output mux:

\`\`\`verilog
module ram8(output [15:0] out, input [15:0] in, input [2:0] address,
            input load, clk);
  reg [15:0] mem [0:7];
  assign out = mem[address];            // read: combinational
  always @(posedge clk)
    if (load) mem[address] <= in;       // write: at the clock edge
endmodule
\`\`\`

The same pattern with two read ports, and register 0 wired to read as zero, is the MIPS register file used in module 4 and built in CS 233. A testbench can fill a memory from a text file of hex words with \`$readmemh("data.hex", mem);\`, which is how an instruction memory gets its program.

Build the five RAM chips from Project 3 now. The simulator is slow on RAM16K; be patient or test it last.`,
          resources: [
            {
              title: 'Nand2Tetris Project 3: Sequential Logic (RAM chips)',
              url: 'https://www.nand2tetris.org/project03',
              type: 'problem-set',
              cost: 'free',
              provider: 'Nand2Tetris',
              primary: true,
            },
            {
              title: 'Nand2Tetris Chapter 3 lecture: memory hierarchy of RAM chips',
              url: 'https://www.nand2tetris.org/course',
              type: 'lecture',
              cost: 'free',
              provider: 'Nand2Tetris',
            },
            {
              title: 'Ben Eater — RAM module for the 8-bit computer',
              url: 'https://eater.net/8bit',
              type: 'video',
              cost: 'free',
              provider: 'Ben Eater',
              note: 'Shows address decoding and a real SRAM chip; compare with the flip-flop design you build.',
            },
          ],
          exercises: [
            {
              slug: 'build-ram-hierarchy',
              title: 'Build RAM8 through RAM16K',
              prompt:
                'Implement RAM8, RAM64, RAM512, RAM4K and RAM16K in HDL and pass every test. For RAM64 write down exactly which address bits select the bank and which are passed down, and confirm by writing to address 9 (binary 001001) and reading addresses 1, 8 and 9.',
              kind: 'coding',
              difficulty: 2,
            },
            {
              slug: 'ram-cost-model',
              title: 'Count the gates in RAM16K',
              prompt:
                'Using your gate-count script from the ALU project (or a hand calculation), compute the number of NAND gates and DFFs in RAM16K, separating storage from the decoding/selection mux trees. What fraction is overhead? How does it scale if you double the memory?',
              kind: 'problem',
              difficulty: 2,
            },
            {
              slug: 'ram-timing-trace',
              title: 'Trace read and write timing',
              prompt:
                'Write a Python model of RAM8 with explicit tick/tock semantics. Perform: write 5 to address 3 at cycle 1 while reading address 3 in the same cycle; read address 3 in cycle 2. Report what is read in each case and explain why the answer differs between the two cycles.',
              kind: 'coding',
              difficulty: 1,
            },
            {
              slug: 'verilog-register-file',
              title: 'A MIPS-style register file in Verilog',
              prompt:
                'Write `regfile(rdata1, rdata2, raddr1, raddr2, waddr, wdata, wen, clk)`: 32 registers of 32 bits, two combinational read ports, one write port that writes at the rising edge when wen = 1, and register 0 always reading as 0. Then answer the timing questions.',
              kind: 'coding',
              difficulty: 2,
              parts: [
                {
                  prompt: 'The module.',
                  answer: `\`\`\`verilog
module regfile(output [31:0] rdata1, rdata2,
               input  [4:0]  raddr1, raddr2, waddr,
               input  [31:0] wdata,
               input  wen, clk);
  reg [31:0] r [0:31];
  assign rdata1 = (raddr1 == 5'd0) ? 32'd0 : r[raddr1];
  assign rdata2 = (raddr2 == 5'd0) ? 32'd0 : r[raddr2];
  always @(posedge clk)
    if (wen) r[waddr] <= wdata;
endmodule
\`\`\``,
                },
                {
                  prompt: 'Before any write, the testbench sets waddr = 3, wdata = 7, wen = 1 and raddr1 = 3. What is rdata1 just before the next rising edge, and just after it?',
                  answer: 'Before the edge: `32\'hxxxxxxxx`, because register 3 has never been written (a real chip would hold garbage). After the edge: 7. Reads see a write only after the clock edge that performs it.',
                },
                {
                  prompt: 'Next it writes 9 to register 0 (waddr = 0). What does reading register 0 return?',
                  answer: '0. The write does store 9 in r[0], but the read ports never look at it: address 0 is wired to the constant 0, which is what MIPS requires of register `$zero`.',
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'How does RAM8 ensure only one register changes on a write?',
              answerOutline:
                'A DMux8Way routes the load signal to the register chosen by the address; all others receive load=0.',
            },
            {
              question: 'In RAM512 built from RAM64s, which address bits select the bank?',
              answerOutline:
                'The top three bits, address[6..8]; the low six bits are passed to the selected RAM64.',
            },
            {
              question: 'Why is reading combinational but writing takes a cycle?',
              answerOutline:
                'The mux tree is pure logic from the stored bits to the output; writing goes through the DFF, which only updates on the clock edge.',
            },
          ],
        },
        {
          slug: 'program-counter-and-timing',
          title: 'The program counter and sequential timing',
          summary:
            'The PC chip with reset, load and increment, the priority among its control inputs, and how to reason about sequential circuits cycle by cycle.',
          estimatedMinutes: 90,
          objectives: [
            'Build the PC chip from Register, Inc16 and Mux16 with the correct priority (reset > load > inc)',
            'Trace a sequential circuit over several cycles using a timing table',
            'Explain the role of the PC in fetching instructions and implementing jumps',
            'Recognise the general pattern of a finite-state machine: state register plus next-state logic',
          ],
          concepts: [
            'Program counter (PC)',
            'Control inputs: reset, load, inc and their priority',
            'Next-state logic',
            'Finite-state machine (FSM) view of sequential circuits',
            'Timing tables and cycle-accurate reasoning',
            'Unconditional and conditional jump as PC load',
            'Fetch-execute cycle foreshadowed',
          ],
          explanation: `The **program counter** holds the address of the next instruction. Each cycle it must do one of four things: stay put, add one, jump to a new address, or reset to zero. The Hack \`PC\` chip has three control inputs with a strict **priority**: if \`reset\` is 1, next value is 0; else if \`load\` is 1, next value is \`in\`; else if \`inc\` is 1, next value is \`out + 1\`; else next value is \`out\`. Everything is "next value", meaning it appears at the output in the following cycle, because the state lives in a Register.

The implementation is a chain of Mux16s that implement the priority in reverse order: start with the current output, mux in the incremented value if \`inc\`, then mux in \`in\` if \`load\`, then mux in zero if \`reset\`, and feed the result to a Register with load=1. The Register is the **state**; the muxes and Inc16 are the **next-state logic**. This state-plus-next-state-logic structure is the general form of every **finite-state machine**, from a traffic light to a CPU's control unit.

To get sequential circuits right you must reason **cycle by cycle**. Make a table with one row per clock cycle and columns for each input, each stored state and each output. Fill in state at cycle $t+1$ from inputs and state at cycle $t$. Doing this by hand for a handful of cycles will save hours of simulator confusion, especially when something seems "one cycle late": it is not late, it is a register.

In the CPU, the PC's \`inc\` is always on, \`load\` is driven by the jump logic (a function of the instruction's jump bits and the ALU's zr/ng flags), and \`reset\` comes from the outside world to restart the program. Build the PC now and finish Project 3; module 4 puts all the pieces together.

**In Verilog** the whole PC is one clocked block, and the priority is simply the order of the \`if\`/\`else\` chain:

\`\`\`verilog
always @(posedge clk)
  if (reset)     out <= 16'd0;
  else if (load) out <= in;
  else if (inc)  out <= out + 16'd1;
\`\`\`

No final \`else\` is needed: when no condition holds, \`out\` keeps its value. The lesson on finite-state machines in Verilog at the end of this module generalises this pattern.`,
          resources: [
            {
              title: 'Nand2Tetris Project 3: Sequential Logic (PC chip)',
              url: 'https://www.nand2tetris.org/project03',
              type: 'problem-set',
              cost: 'free',
              provider: 'Nand2Tetris',
              primary: true,
            },
            {
              title: 'MIT 6.004 (OCW) — Finite state machines',
              url: 'https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/',
              type: 'lecture',
              cost: 'free',
              provider: 'MIT OpenCourseWare',
              note: 'The FSM lecture generalises the state-register-plus-next-state-logic pattern.',
            },
            {
              title: 'Digital — an open-source digital logic simulator',
              url: 'https://github.com/hneemann/Digital',
              type: 'tool',
              cost: 'free',
              provider: 'Helmut Neemann',
              note: 'Good for drawing and stepping small FSMs with a visible clock.',
            },
          ],
          exercises: [
            {
              slug: 'build-pc',
              title: 'Build the PC chip',
              prompt:
                'Implement PC.hdl and pass PC.tst. Then write a timing table for the following sequence and predict out before running: cycle 1 inc=1; cycle 2 inc=1; cycle 3 load=1 in=100 inc=1; cycle 4 inc=1; cycle 5 reset=1 load=1 in=7. Confirm in the simulator.',
              kind: 'coding',
              difficulty: 1,
            },
            {
              slug: 'traffic-light-fsm',
              title: 'Design and build a small FSM',
              prompt:
                'Design a 2-bit counter that counts 0,1,2,3,0,... but skips 2 when input "fast" is 1. Draw the state diagram, derive the next-state truth table, implement it in HDL with a Register and gates, and write a .tst/.cmp pair that checks 8 cycles with fast toggling.',
              kind: 'coding',
              difficulty: 2,
            },
            {
              slug: 'software-cycle-simulator',
              title: 'A cycle-accurate simulator of the PC',
              prompt:
                'Write a Python class PC with a step(in_, load, inc, reset) method that updates state exactly as the hardware does (new state visible only after step returns). Generate 1000 random control sequences and compare to a reference implementation written directly from the priority rule.',
              kind: 'coding',
              difficulty: 1,
            },
          ],
          selfAssessment: [
            {
              question: 'What is the priority of reset, load and inc in the PC and how is it implemented?',
              answerOutline:
                'reset > load > inc. A Mux chain applied in the order inc, load, reset so the later (higher-priority) mux overrides earlier ones.',
            },
            {
              question: 'Describe the general structure of a finite-state machine in hardware.',
              answerOutline:
                'A state register clocked every cycle plus combinational next-state (and output) logic computed from current state and inputs.',
            },
            {
              question: 'When a value seems to appear "one cycle late", what is really happening?',
              answerOutline:
                'The value passed through a register, whose output reflects the input from the previous cycle by definition.',
            },
          ],
        },
        {
          slug: 'verilog-finite-state-machines',
          title: 'Finite-state machines in Verilog',
          summary:
            'The three-part FSM template (state register, next-state logic, output logic), Moore vs Mealy outputs, binary and one-hot state encoding, and the classic Verilog mistakes: inferred latches, mixed assignments and incomplete sensitivity lists.',
          estimatedMinutes: 120,
          objectives: [
            'Turn a state diagram into Verilog with a clocked state register, an `always @(*)` next-state block and output logic',
            'Distinguish Moore from Mealy outputs and predict when each one changes',
            'Derive one-hot next-state equations directly from a state diagram',
            'Trace an FSM over an input sequence and write a testbench that checks it',
            'Recognise and fix inferred latches, mixed = and <=, incomplete sensitivity lists and multiply-driven variables',
          ],
          concepts: [
            'FSM = state register + next-state logic + output logic',
            'localparam state names',
            'Moore output: function of state only',
            'Mealy output: function of state and input',
            'Binary vs one-hot encoding',
            'Overlapping sequence detection',
            'Inferred latch from an incomplete `always @(*)`',
            'Races from `=` in clocked blocks; `@(*)` vs a partial sensitivity list',
          ],
          explanation: `The PC, a counter and a whole CPU control unit are all **finite-state machines**: a state register, *next-state logic* that computes the new state from the current state and the inputs, and *output logic*. CS 233 uses FSMs constantly, and Verilog has a standard way to write them: one clocked block for the register, one \`always @(*)\` for the next state, and outputs computed from the state.

Example: output z = 1 when the last three values of input x were 1, 0, 1, with overlaps allowed (10101 contains two matches). The states record how much of the pattern has been seen: S0 (none), S1, S10, S101.

\`\`\`verilog
module detect101(output z, input x, clk, reset);
  localparam S0 = 2'd0, S1 = 2'd1, S10 = 2'd2, S101 = 2'd3;
  reg [1:0] state, next;

  always @(posedge clk)                 // 1. state register
    if (reset) state <= S0;
    else       state <= next;

  always @(*)                           // 2. next-state logic
    case (state)
      S0:      next = x ? S1   : S0;
      S1:      next = x ? S1   : S10;
      S10:     next = x ? S101 : S0;
      S101:    next = x ? S1   : S10;
      default: next = S0;
    endcase

  assign z = (state == S101);           // 3. output logic
endmodule
\`\`\`

\`localparam\` names constants, so each case line reads as one row of the state table. From S101 an input of 0 goes to S10, not S0, because the last two inputs, 1 then 0, already start the next match.

This is a **Moore** machine: z depends only on the state, so it changes only just after clock edges. A **Mealy** machine's outputs also depend on the inputs. With \`assign z = (state == S10) && x;\` the detector reports the match during the cycle in which the final 1 is on x, one cycle earlier, but z now changes whenever x does.

**State encoding.** Above, four states fit in two flip-flops (binary). **One-hot** encoding uses one flip-flop per state, with exactly one of them 1. The next-state equations then read straight off the diagram, because a state's bit is set when any arrow into it is taken: S101' = S10 · x and S1' = x · (S0 + S1 + S101). One-hot costs flip-flops but gives simple, fast logic, and CS 233 has you derive such equations by hand.

**Classic mistakes:**
- An \`always @(*)\` that leaves an output unassigned on some path (an \`if\` without \`else\`, a \`case\` without \`default\`) infers a **latch**: the "combinational" block now remembers. Put default assignments, such as \`next = state;\`, at the top.
- \`=\` in clocked blocks, or both \`=\` and \`<=\` in one block: when another block reads the variable at the same edge, the result depends on which block the simulator runs first.
- A partial sensitivity list such as \`always @(state)\` for a block that also reads x: simulation ignores changes in x, the real hardware does not. Write \`@(*)\`.
- Assigning one variable in two always blocks: two drivers, \`x\` in simulation, an error in synthesis.

Test an FSM by changing x at falling edges and printing state and z after each rising edge, against a table you worked out by hand first.`,
          resources: [
            {
              title: 'HDLBits: Circuits, Sequential Logic, Finite State Machines',
              url: 'https://hdlbits.01xz.net/wiki/Problem_sets',
              type: 'interactive',
              cost: 'free',
              provider: 'HDLBits',
              note: 'Dozens of FSMs, from simple Moore machines to one-hot next-state equations and sequence detectors.',
              primary: true,
            },
            {
              title: 'MIT 6.004 Computation Structures (OCW, Spring 2017) — Finite state machines',
              url: 'https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/',
              type: 'lecture',
              cost: 'free',
              provider: 'MIT OpenCourseWare',
              note: 'State diagrams, state tables, Moore vs Mealy and FSM equivalence.',
            },
            {
              title: 'Digital Design and Computer Architecture, 2nd ed. (Harris and Harris)',
              url: 'https://shop.elsevier.com/books/digital-design-and-computer-architecture/harris/978-0-12-394424-5',
              type: 'textbook',
              cost: 'paid',
              provider: 'Morgan Kaufmann / Elsevier',
              note: 'Section 3.4 designs FSMs by hand; Section 4.6 writes them in Verilog with the same three-part template.',
            },
          ],
          exercises: [
            {
              slug: 'fsm-trace-101',
              title: 'Trace the 101 detector',
              prompt:
                'The detector starts in S0 after reset. For each input sequence (one value of x per rising edge), give the state and z after each edge.',
              kind: 'problem',
              difficulty: 1,
              parts: [
                { prompt: 'x = 1, 1, 0, 1, 0, 1, 1', answer: 'S1/0, S1/0, S10/0, S101/1, S10/0, S101/1, S1/0. z is 1 after edges 4 and 6.' },
                { prompt: 'x = 1, 0, 1, 0, 1, 0, 0, 1. How many times is z = 1?', answer: 'States S1, S10, S101, S10, S101, S10, S0, S1: z = 1 after edges 3 and 5, twice. The second match reuses the 1 that ended the first, which is the S101 → S10 arrow at work.' },
              ],
            },
            {
              slug: 'fsm-one-hot',
              title: 'One-hot next-state equations',
              prompt:
                'Re-encode the 101 detector one-hot with `reg [3:0] s` (s[0] = S0, s[1] = S1, s[2] = S10, s[3] = S101). Derive the four next-state equations from the arrows into each state and write the whole machine with `assign` statements and one clocked block.',
              kind: 'derivation',
              difficulty: 2,
              answer: `S0' = ~x · (S0 + S10), S1' = x · (S0 + S1 + S101), S10' = ~x · (S1 + S101), S101' = x · S10.

\`\`\`verilog
reg  [3:0] s;
wire [3:0] n;
assign n[0] = ~x & (s[0] | s[2]);
assign n[1] =  x & (s[0] | s[1] | s[3]);
assign n[2] = ~x & (s[1] | s[3]);
assign n[3] =  x &  s[2];
always @(posedge clk)
  if (reset) s <= 4'b0001;    // reset into S0
  else       s <= n;
assign z = s[3];
\`\`\`
Check: from any state exactly one of the four equations is 1 for each value of x, so the state stays one-hot.`,
            },
            {
              slug: 'fsm-find-the-bugs',
              title: 'Find and fix the Verilog bugs',
              prompt:
                'Each fragment simulates, but it does not describe the intended hardware. Name the problem and give the fix.',
              kind: 'problem',
              difficulty: 2,
              parts: [
                {
                  prompt: '```verilog\nalways @(*)\n  case (state)\n    S0: if (go) next = S1;\n    S1: next = S0;\n  endcase\n```',
                  answer: 'In S0 with go = 0, and for any other state value, `next` is not assigned, so a latch is inferred to hold it. Fix: start the block with `next = state;` (stay put by default) or add the missing `else` and a `default`.',
                },
                {
                  prompt: '```verilog\nalways @(posedge clk) a = b;\nalways @(posedge clk) c = a;\n```',
                  answer: 'A race: if the first block runs first, c gets the new a (= b); otherwise the old a. Different simulators, or the same one after an edit, can disagree. Fix: use `<=` in both, which gives a two-stage pipeline (c gets the old a) whatever the order.',
                },
                {
                  prompt: '```verilog\nalways @(state)\n  case (state)\n    S0: next = x ? S1 : S0;\n    default: next = S0;\n  endcase\n```',
                  answer: 'The block reads x but is only re-run when state changes, so in simulation `next` ignores a change in x until the state moves; the synthesised hardware responds at once, and the two disagree. Fix: `always @(*)`.',
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'What are the three parts of the FSM template and which assignment operator does each use?',
              answerOutline:
                'State register: `always @(posedge clk)` with `<=`. Next-state logic: `always @(*)` with `=`, every path assigning next. Output logic: `assign` (or `always @(*)`) from state (Moore) or state and inputs (Mealy).',
            },
            {
              question: 'When does a Moore output change, compared with a Mealy output?',
              answerOutline:
                'Moore: only after a clock edge, when the state changes. Mealy: whenever the inputs change, so it can respond in the same cycle (one cycle earlier) but can glitch.',
            },
            {
              question: 'How do you read a one-hot next-state equation off a state diagram?',
              answerOutline:
                "A state's bit becomes 1 when any arrow into it is taken: OR over its predecessor states of (predecessor bit AND the arrow's input condition).",
            },
            {
              question: 'Why is an inferred latch a bug in a block meant to be combinational?',
              answerOutline:
                'The block was supposed to have no memory; a latch adds state, transparent while enabled, so timing and simulation-versus-hardware behaviour become unpredictable.',
            },
          ],
          quiz: [
            {
              question: 'The 101 detector starts in S0 and sees x = 1, 0, 1, 0, 1, 0, 0, 1 on successive rising edges. How many edges leave z = 1?',
              options: ['1', '2', '3', '4'],
              answer: 1,
              explanation: 'The states are S1, S10, S101, S10, S101, S10, S0, S1: z = 1 after edges 3 and 5. The answer 1 comes from a detector that does not allow overlaps (going from S101 to S0 on a 0); this one keeps the trailing 1, 0.',
            },
            {
              question: 'Which of these blocks infers a latch?',
              options: [
                '`always @(*) begin y = 0; if (en) y = a; end`',
                '`always @(*) if (en) y = a; else y = b;`',
                '`always @(*) case (s) 2\'b00: y = a; default: y = b; endcase`',
                '`always @(*) if (en) y = a;`',
              ],
              answer: 3,
              explanation: 'When en = 0 the last block assigns nothing, so y must keep its old value: a latch. The first block looks similar but assigns a default before the `if`, so every path assigns y.',
            },
            {
              question: 'The detector\'s output is changed to `assign z = (state == S10) && x;`. What is different?',
              options: [
                'Nothing: z still depends on the state alone',
                'It is now a Mealy output: z is 1 during the cycle in which the final 1 is on x, one cycle earlier, and it changes whenever x changes',
                'z is now registered, so it appears one cycle later than before',
                'It infers a latch, because z depends on an input',
              ],
              answer: 1,
              explanation: 'An output that reads an input directly is a Mealy output. It responds within the cycle (before the edge that would move to S101) but is no longer stable between edges. It is still combinational: `assign` never infers a latch.',
            },
          ],
        },
      ],
    },
    {
      slug: 'machine-language-and-cpu',
      title: 'Machine Language and the CPU',
      description:
        'The Hack instruction set, writing programs in Hack assembly, then building the CPU and the complete Hack computer with memory-mapped screen and keyboard (Projects 4 and 5). Then MIPS, the instruction set of Patterson and Hennessy and UIUC CS 233: registers and arithmetic, branches and loops, memory and arrays, and functions with the stack.',
      lessons: [
        {
          slug: 'hack-machine-language',
          title: 'The Hack machine language',
          summary:
            'A-instructions and C-instructions, the 16-bit encodings, the dest/comp/jump fields and how the registers A, D and M cooperate.',
          estimatedMinutes: 90,
          objectives: [
            'Decode any 16-bit Hack instruction into A- or C-instruction fields by hand',
            'Explain the roles of registers A, D and M, and why Hack has only two',
            'Write short Hack assembly sequences for load, store, add and branch',
            'Relate the comp field bits directly to the ALU control bits',
          ],
          concepts: [
            'Instruction = bits; instruction set architecture (ISA)',
            'A-instruction: @value, loads A',
            'C-instruction: dest = comp ; jump',
            'Registers A (address/data), D (data), M (memory at A)',
            'Harvard architecture: separate instruction and data memory',
            'Symbolic vs binary instructions',
            'Jump conditions and the ALU flags',
            'Predefined symbols: R0-R15, SCREEN, KBD',
          ],
          explanation: `A machine language is a contract between hardware and software: the hardware promises to interpret certain bit patterns in certain ways. The **Hack** language has only two instruction types, which makes it a wonderful first ISA.

The **A-instruction** \`@v\` is encoded as \`0vvv vvvv vvvv vvvv\`: a leading 0 followed by a 15-bit constant, which is loaded into register **A**. A does double duty: it holds a data value, and it holds an *address*, because the symbol **M** always means "the memory word at address A". So to read memory location 17 you write \`@17\` then use \`M\`.

The **C-instruction** \`dest = comp ; jump\` is encoded as \`111a cccc ccdd djjj\`. The seven **comp** bits select one of the ALU functions: the \`a\` bit decides whether the ALU's second input is A or M, and the six \`c\` bits are *literally* the ALU control bits zx, nx, zy, ny, f, no. The three **dest** bits say which of A, D and M receive the result (any combination; \`AMD=D+1\` is legal). The three **jump** bits say whether to jump to the address in A if the result is less than, equal to, or greater than zero, in any combination; \`JMP\` sets all three. Jumps are evaluated using the ALU's \`ng\` and \`zr\` flags.

\`\`\`interactive
hack-alu
{"title": "The comp field is the ALU's control bits", "hack": true, "x": 7, "y": 7, "fn": "x-y", "caption": "Here x is the D register and y is A (when the a bit is 0) or M (when a is 1), so the six c bits of D−A are 010011, the same as x − y in the ALU lesson. With D = A = 7 the result is 0 and zr = 1: an instruction D-A;JEQ would jump. Click D|A, A−1 or !D and compare each pattern with the comp table in chapter 4; in a C-instruction those six bits sit straight after the a bit."}
\`\`\`

Two consequences shape all Hack programs. First, because A is both the data pointer and the jump target, you must set A to a memory address, use M, then set A to the jump target before jumping. Second, **D** is the only pure data register, so most computations move things through D. Hack uses a **Harvard** architecture: instructions live in a separate ROM, so a program cannot overwrite itself and there is no way to execute data.

Read chapter 4 and decode the instruction table yourself. The next lesson has you write real programs.`,
          resources: [
            {
              title: 'Nand2Tetris Chapter 4: Machine Language',
              url: 'https://www.nand2tetris.org/course',
              type: 'textbook',
              cost: 'free',
              provider: 'Nand2Tetris',
              primary: true,
            },
            {
              title: 'Nand2Tetris Project 4: Machine Language Programming',
              url: 'https://www.nand2tetris.org/project04',
              type: 'problem-set',
              cost: 'free',
              provider: 'Nand2Tetris',
              note: 'Includes the CPU emulator and example programs.',
            },
            {
              title: 'Coursera Nand to Tetris Part I — Week 4 (Machine Language)',
              url: 'https://www.coursera.org/learn/build-a-computer',
              type: 'course',
              cost: 'freemium',
              provider: 'Coursera',
            },
          ],
          exercises: [
            {
              slug: 'decode-by-hand',
              title: 'Decode and encode Hack instructions by hand',
              prompt:
                'Decode the 16-bit words 0000000000010101, 1110110000010000, 1111000010001000 and 1110001100000001 into symbolic Hack. Then encode D=M-1;JLE, @SCREEN, AM=M+1 and 0;JMP into binary. Check each with the Nand2Tetris assembler.',
              kind: 'problem',
              difficulty: 1,
            },
            {
              slug: 'hack-disassembler',
              title: 'Write a Hack disassembler',
              prompt:
                'Write a program (Python or any language) that reads a .hack file of 16-bit binary strings and prints the symbolic instruction for each line, using the comp/dest/jump tables from chapter 4. Test it on the supplied Add.hack and Max.hack and confirm the output assembles back to the same binary.',
              kind: 'coding',
              difficulty: 2,
            },
            {
              slug: 'comp-bits-to-alu',
              title: 'Map the comp field onto the ALU',
              prompt:
                'For every row of the C-instruction comp table, write the ALU inputs (x = D, y = A or M) and show that the six c bits match the ALU control bits from the ALU lesson. Explain what the a bit does in hardware terms (which Mux it controls).',
              kind: 'problem',
              difficulty: 2,
            },
          ],
          selfAssessment: [
            {
              question: 'Why can an A-instruction only load 15-bit constants, and how do you load a 16-bit value like -1?',
              answerOutline:
                'The top bit is the opcode (0). To get -1 use a C-instruction such as D=-1 (the ALU can produce it), or compute it.',
            },
            {
              question: 'What does the a bit in a C-instruction control?',
              answerOutline:
                'Whether the ALU\'s second operand is the A register (a=0) or the memory word M addressed by A (a=1).',
            },
            {
              question: 'How is a conditional jump decided?',
              answerOutline:
                'The jump bits are combined with the ALU flags: jump if (j1 and ng) or (j2 and zr) or (j3 and not ng and not zr); the target is the address in A.',
            },
          ],
        },
        {
          slug: 'writing-hack-assembly-programs',
          title: 'Writing Hack assembly programs',
          summary:
            'Loops, pointers, arrays and memory-mapped I/O in Hack assembly: the Mult and Fill programs of Project 4, plus debugging in the CPU emulator.',
          estimatedMinutes: 150,
          objectives: [
            'Write loops with labels and conditional jumps, and use variables and pointers',
            'Implement multiplication by repeated addition (Mult.asm) and a screen-filling loop (Fill.asm)',
            'Use the CPU emulator to step, set breakpoints and inspect RAM',
            'Explain memory-mapped I/O: how writing to RAM changes the screen and how reading RAM reads the keyboard',
          ],
          concepts: [
            'Labels (LOOP) and symbols (i, sum) resolved by the assembler',
            'Loop idioms: counter, test, jump',
            'Pointer idiom: @addr, A=M, then M',
            'Memory map: RAM 0-16383, SCREEN at 16384, KBD at 24576',
            'Screen as 8192 words of 16 pixels each',
            'Polling the keyboard',
            'Debugging with breakpoints and watch points',
          ],
          explanation: `With two instruction types you can write anything, but you must think like the machine. A loop is a label, a test, and a jump:

\`\`\`
(LOOP)
  @i
  D=M      // D = i
  @n
  D=D-M    // D = i - n
  @END
  D;JGE    // if i >= n goto END
  ...body...
  @i
  M=M+1
  @LOOP
  0;JMP
(END)
\`\`\`

Variables such as \`i\` are symbols the assembler maps to free RAM addresses starting at 16; labels like \`(LOOP)\` are resolved to instruction addresses. Since Hack has no indirect addressing beyond M, a **pointer** dereference is a two-step idiom: \`@ptr\`, \`A=M\` (now A holds the address stored in ptr), then \`M\` is the target word. Arrays are pointer plus offset arithmetic done in D.

\`\`\`interactive
hack-cpu
{"title": "Stepping a Hack loop", "ram": {"0": 5}, "show": [0, 1], "caption": "This program sums 1 + 2 + … + R0 into R1 using the loop pattern above. Step through the first pass and watch A change with every @ instruction, so that M points at a different RAM word each time; the variable i was given address 16 by the assembler. Note how the jump D;JGT uses the flags of the value just computed. Press Run to end: R1 = 15 after 80 instructions. Then add the four lines @100, D=A, @R0, M=D at the top, predict the instruction count, and run it (1414). The same counting is asked of Mult in the exercise below."}
---
// R1 = 1 + 2 + ... + R0
  @i
  M=1      // i = 1
  @R1
  M=0      // sum = 0
(LOOP)
  @i
  D=M      // D = i
  @R0
  D=D-M    // D = i - n
  @END
  D;JGT    // if i > n goto END
  @i
  D=M
  @R1
  M=D+M    // sum = sum + i
  @i
  M=M+1    // i = i + 1
  @LOOP
  0;JMP
(END)
  @END
  0;JMP
\`\`\`

**Memory-mapped I/O** is the second big idea. The screen is 256 rows of 512 pixels, stored as 8192 words starting at address 16384 (symbol \`SCREEN\`): writing -1 (all ones) to \`SCREEN\` blackens the first sixteen pixels of row 0. The keyboard is one word at 24576 (\`KBD\`) holding the code of the currently pressed key, or 0. No special instructions are needed; the hardware wires those addresses to devices. The \`Fill\` program polls the keyboard forever and fills or clears the screen accordingly.

Debugging assembly is a skill. In the CPU emulator, run with the animation off for speed, set a breakpoint on the PC value of a label, and watch D, A and the RAM window. The classic bugs: forgetting that \`@LOOP\` changes A (so a pending M reference now points elsewhere), off-by-one loop bounds, and clobbering D between computing a value and using it.

Complete \`Mult.asm\` and \`Fill.asm\` from Project 4 and run their tests. Then try the extra exercises; writing a bit of real assembly before building the CPU makes the CPU design feel inevitable.`,
          resources: [
            {
              title: 'Nand2Tetris Project 4: Machine Language Programming',
              url: 'https://www.nand2tetris.org/project04',
              type: 'problem-set',
              cost: 'free',
              provider: 'Nand2Tetris',
              primary: true,
            },
            {
              title: 'Nand2Tetris Web IDE (CPU emulator)',
              url: 'https://nand2tetris.github.io/web-ide/',
              type: 'interactive',
              cost: 'free',
              provider: 'Nand2Tetris',
              note: 'Run .asm files directly; the screen and keyboard are emulated in the browser.',
            },
            {
              title: 'Nand2Tetris Chapter 4 lecture: programming the Hack computer',
              url: 'https://www.nand2tetris.org/course',
              type: 'lecture',
              cost: 'free',
              provider: 'Nand2Tetris',
            },
          ],
          exercises: [
            {
              slug: 'mult-and-fill',
              title: 'Mult.asm and Fill.asm',
              prompt:
                'Write Mult.asm computing R2 = R0 * R1 by repeated addition (inputs are non-negative and the product fits in 15 bits) and Fill.asm that blackens the whole screen while a key is held and clears it otherwise. Pass the Project 4 tests. Count the instructions executed by Mult for R0=3, R1=1000 and then rewrite the loop so it iterates over the smaller operand; measure again.',
              kind: 'coding',
              difficulty: 2,
            },
            {
              slug: 'array-sum',
              title: 'Sum an array with pointers',
              prompt:
                'Write Sum.asm: R0 holds the base address of an array and R1 its length; store the sum in R2. Test with an array of 10 values you place in RAM via the emulator, including a negative value. Write a .tst script that loads RAM, runs the program and compares R2.',
              kind: 'coding',
              difficulty: 2,
            },
            {
              slug: 'draw-a-rectangle',
              title: 'Draw a rectangle',
              prompt:
                'Write Rect.asm that draws a filled rectangle of width 16 pixels and height R0 rows at the top-left of the screen (the chapter 4 example), then generalise it so the left edge is at column 16*R1. Explain how you compute the word address of a pixel from its row and column.',
              kind: 'coding',
              difficulty: 2,
              hint: 'Word address = SCREEN + 32*row + column/16. Each row is 32 words.',
            },
          ],
          selfAssessment: [
            {
              question: 'Write the Hack idiom to store D into the word whose address is stored in variable ptr.',
              answerOutline:
                '@ptr, A=M, M=D. The first instruction sets A to the address of ptr; A=M loads the pointer value into A; M=D writes the target.',
            },
            {
              question: 'Which address turns the top-left 16 pixels black, and what value do you write?',
              answerOutline:
                'Address 16384 (SCREEN), value -1 (binary all ones).',
            },
            {
              question: 'Why does a stray @LABEL in the middle of a computation cause bugs?',
              answerOutline:
                'It overwrites A, so a subsequent M no longer refers to the intended memory word.',
            },
          ],
        },
        {
          slug: 'the-hack-cpu',
          title: 'Building the Hack CPU',
          summary:
            'Wiring the ALU, A and D registers, PC and control logic into a CPU that executes Hack instructions, following the chapter 5 diagram.',
          estimatedMinutes: 180,
          objectives: [
            'Draw the CPU datapath and name every control signal derived from the instruction bits',
            'Implement CPU.hdl and pass the CPU tests with and without external memory',
            'Explain how the jump decision is computed from the jump bits and the ALU flags',
            'Describe the fetch-execute cycle as it happens in the Hack CPU in a single clock cycle',
          ],
          concepts: [
            'Datapath vs control',
            'Instruction decoding: A- vs C-instruction by bit 15',
            'A register loaded from instruction or ALU output (Mux)',
            'D register loaded from ALU output under dest bit',
            'ALU y input: A or M via the a bit',
            'Outputs: outM, writeM, addressM, pc',
            'Jump logic: combining j bits with zr, ng',
            'Single-cycle execution',
          ],
          explanation: `The CPU is where everything meets. Its inputs are the current \`instruction\`, the memory word \`inM\` at the current address, and \`reset\`. Its outputs are \`outM\` and \`writeM\` (what to write to memory and whether to), \`addressM\` (which memory word to access, always the A register), and \`pc\` (the next instruction address). Inside are an **ALU**, two **Registers** (A and D), a **PC**, and control logic made of simple gates. Chapter 5 gives a diagram with the control signals marked by "c"; your job is to figure out what each c is.

Decoding starts with bit 15. If it is 0 this is an **A-instruction**: load A with the instruction itself (the top bit is 0 so the value is the 15-bit constant). If it is 1 this is a **C-instruction**: the ALU computes from \`x = D\` and \`y = \` (A or inM, selected by the a bit), using the six c bits as control. The dest bits decide whether A, D and M get the result: the A register's input is a Mux between the instruction (for A-instructions) and the ALU output (for C-instructions with the A dest bit), and its load is "is A-instruction OR (is C-instruction AND d1)". D loads only on C-instructions with d2. \`writeM\` is "is C-instruction AND d3"; \`outM\` is always the ALU output.

**Jumps** are the one piece of real logic. Compute \`lt = j1 AND ng\`, \`eq = j2 AND zr\`, \`gt = j3 AND NOT ng AND NOT zr\`; the PC's load is "is C-instruction AND (lt OR eq OR gt)", its \`in\` is A, and \`inc\` is always 1. The priority built into the PC chip ensures that reset wins.

Everything happens in one clock cycle: the instruction arrives, the ALU computes, the registers and PC capture results at the edge. There is no separate fetch phase because the instruction memory is separate (Harvard) and combinationally readable.

A common bug: using the dest bits on A-instructions. Mask every control signal with the instruction-type bit. Build, test with \`CPU.tst\` and \`CPU-external.tst\`, and keep the chapter diagram next to you.`,
          resources: [
            {
              title: 'Nand2Tetris Project 5: Computer Architecture',
              url: 'https://www.nand2tetris.org/project05',
              type: 'problem-set',
              cost: 'free',
              provider: 'Nand2Tetris',
              primary: true,
            },
            {
              title: 'Nand2Tetris Chapter 5: Computer Architecture',
              url: 'https://www.nand2tetris.org/course',
              type: 'textbook',
              cost: 'free',
              provider: 'Nand2Tetris',
              note: 'Figure 5.9 is the CPU diagram you are implementing.',
            },
            {
              title: 'MIT 6.004 (OCW) — Designing a single-cycle RISC-V processor',
              url: 'https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/',
              type: 'lecture',
              cost: 'free',
              provider: 'MIT OpenCourseWare',
              note: 'Compare the Hack CPU with a single-cycle RISC-V datapath; the structure is the same, the decoding is richer.',
            },
          ],
          exercises: [
            {
              slug: 'control-signal-table',
              title: 'Derive the control signal table',
              prompt:
                'Before writing HDL, produce a table listing every control signal in the chapter 5 CPU diagram (A-register load and input select, D load, ALU y select, six ALU bits, writeM, PC load) as a Boolean expression of instruction bits and ALU flags. Verify it against three instructions: @5, D=M+1, and D;JNE.',
              kind: 'problem',
              difficulty: 2,
            },
            {
              slug: 'build-cpu',
              title: 'Build the CPU',
              prompt:
                'Implement CPU.hdl and pass CPU.tst and CPU-external.tst. Then introduce a deliberate bug (do not mask the D load with the instruction-type bit) and find the first test line that fails; explain why that specific line catches it.',
              kind: 'coding',
              difficulty: 3,
            },
            {
              slug: 'cpu-in-python',
              title: 'A Python Hack CPU',
              prompt:
                'Write a cycle-accurate Hack CPU emulator in Python (registers A, D, PC; 32K instruction memory; RAM as a list) that executes .hack files. Run Mult.hack and Add.hack from Project 4 and compare RAM state with the official CPU emulator. Measure instructions per second and compare with the hardware simulator running CPU.tst.',
              kind: 'coding',
              difficulty: 2,
            },
          ],
          selfAssessment: [
            {
              question: 'How does the CPU decide what the A register loads?',
              answerOutline:
                'Mux: the instruction itself if bit 15 = 0 (A-instruction), the ALU output if a C-instruction with dest bit d1; load = NOT bit15 OR (bit15 AND d1).',
            },
            {
              question: 'Write the expression for the PC load signal.',
              answerOutline:
                'bit15 AND ((j1 AND ng) OR (j2 AND zr) OR (j3 AND NOT ng AND NOT zr)).',
            },
            {
              question: 'Why does the Hack CPU need no separate fetch stage?',
              answerOutline:
                'Instruction memory is separate (Harvard) and read combinationally from pc, so the instruction is available in the same cycle it executes.',
            },
          ],
        },
        {
          slug: 'the-hack-computer',
          title: 'Memory, I/O and the complete Hack computer',
          summary:
            'The Memory chip that maps RAM, screen and keyboard into one address space, and the three-chip Computer that runs real programs.',
          estimatedMinutes: 120,
          objectives: [
            'Build Memory.hdl that routes addresses to RAM16K, Screen and Keyboard',
            'Assemble CPU, ROM32K and Memory into Computer.hdl and run Pong',
            'Explain memory-mapped I/O at the hardware level and contrast it with port-mapped I/O',
            'Describe the fetch-execute loop of the whole machine and where the reset comes from',
          ],
          concepts: [
            'Address space and memory map',
            'Address decoding by top bits',
            'Built-in Screen and Keyboard chips',
            'Memory-mapped vs port-mapped I/O',
            'ROM32K instruction memory',
            'Computer = CPU + instruction memory + data memory',
            'Von Neumann vs Harvard architecture',
            'Reset and the boot process',
          ],
          explanation: `The Hack **Memory** chip presents a single address space of 24577 words to the CPU, but it is three devices. Addresses 0-16383 go to \`RAM16K\`; 16384-24575 go to the built-in \`Screen\` chip (8K words that the simulator renders as pixels); 24576 goes to the built-in \`Keyboard\` chip (read-only). Decoding is done by the top address bits: bit 14 distinguishes RAM from the devices, and bit 13 then distinguishes screen from keyboard. A DMux routes the load signal (so a write to the keyboard address is simply ignored) and a Mux selects the output. This is **memory-mapped I/O**: devices look like memory, so the CPU needs no special I/O instructions. The alternative, port-mapped I/O with dedicated \`in\`/\`out\` instructions, exists on x86 but is rare in modern designs; even x86 devices are now mostly memory-mapped.

The complete **Computer** chip is three parts: \`ROM32K\` (built in, loaded with a program), your \`CPU\`, and your \`Memory\`. The CPU's \`pc\` output addresses the ROM, whose output is the CPU's \`instruction\`. The CPU's \`addressM\` addresses Memory, Memory's output is \`inM\`, and \`outM\`/\`writeM\` go back to Memory. That is the whole wiring. A \`reset\` input forces the PC to 0 and starts the program. There is no operating system: the program at address 0 runs forever.

Hack is a **Harvard** machine (separate instruction and data memories). Most real machines are **von Neumann**: one memory holds both, which lets an OS load programs from disk into memory and execute them, at the cost of needing to distinguish fetch from data access and to protect code from accidental writes. The Operating Systems subject explains how modern CPUs handle this with modes and page tables.

Build Memory and Computer, run the supplied tests (\`ComputerAdd\`, \`ComputerMax\`, \`ComputerRect\`), then load \`Pong.hack\` into the ROM and play a game on hardware you designed from NAND gates. That moment is the point of the course.`,
          resources: [
            {
              title: 'Nand2Tetris Project 5: Computer Architecture (Memory and Computer)',
              url: 'https://www.nand2tetris.org/project05',
              type: 'problem-set',
              cost: 'free',
              provider: 'Nand2Tetris',
              primary: true,
            },
            {
              title: 'Nand2Tetris Chapter 5 lecture',
              url: 'https://www.nand2tetris.org/course',
              type: 'lecture',
              cost: 'free',
              provider: 'Nand2Tetris',
            },
            {
              title: 'Ben Eater — Making a computer from logic chips (programming and control logic videos)',
              url: 'https://eater.net/8bit',
              type: 'video',
              cost: 'free',
              provider: 'Ben Eater',
              note: 'A von Neumann machine with a microcoded control unit; compare its multi-cycle fetch/execute with the single-cycle Hack design.',
            },
          ],
          exercises: [
            {
              slug: 'build-memory-and-computer',
              title: 'Build Memory and Computer',
              prompt:
                'Implement Memory.hdl and Computer.hdl, pass all Project 5 tests, and run Pong.hack in the hardware simulator with the screen visible. Record which address bits you used for decoding and show, with three example addresses (100, 20000, 24576), which device each reaches.',
              kind: 'coding',
              difficulty: 2,
            },
            {
              slug: 'memory-map-doc',
              title: 'Document the Hack memory map and compare with a real MCU',
              prompt:
                'Write a one-page memory-map document for Hack (ranges, device, read/write behaviour, what happens on a write to KBD). Then find the memory map of a real microcontroller (the RP2040 datasheet section 2.2) and compare: where are peripherals, how big is the address space, and why do real chips leave gaps.',
              kind: 'writing',
              difficulty: 2,
            },
            {
              slug: 'von-neumann-hack',
              title: 'Sketch a von Neumann Hack',
              prompt:
                'Design on paper a modified Hack computer in which instructions and data share one RAM. Which new CPU outputs and multiplexers would be needed? How many cycles would an instruction take, and what new failure modes (self-modifying code, executing data) appear? Write one page with a block diagram.',
              kind: 'writing',
              difficulty: 3,
            },
          ],
          selfAssessment: [
            {
              question: 'Which address bits distinguish RAM, screen and keyboard in Hack Memory?',
              answerOutline:
                'Bit 14 = 0 selects RAM16K; bit 14 = 1 and bit 13 = 0 selects Screen; bits 14 and 13 both 1 selects Keyboard (address 24576).',
            },
            {
              question: 'What is memory-mapped I/O and what is its advantage?',
              answerOutline:
                'Devices occupy addresses in the normal memory space so ordinary load/store instructions talk to them; no special I/O instructions or buses are needed.',
            },
            {
              question: 'What is the key difference between Harvard and von Neumann architectures, and which does Hack use?',
              answerOutline:
                'Harvard keeps instruction and data memories separate (Hack does this); von Neumann stores both in one memory, enabling loading programs as data.',
            },
          ],
        },
        {
          slug: 'mips-registers-and-instructions',
          title: 'MIPS assembly: registers, arithmetic and your first program',
          summary:
            'From Hack to a real RISC instruction set: the 32 MIPS registers and their conventions, three-operand arithmetic, immediates, pseudo-instructions, the .data and .text sections, syscalls, and running programs in QtSpim or MARS.',
          estimatedMinutes: 120,
          objectives: [
            'Name the MIPS registers by number and convention (`$zero`, `$v0`, `$a0`-`$a3`, `$t0`-`$t9`, `$s0`-`$s7`, `$sp`, `$ra`) and say what each is for',
            'Write register-register instructions (`add`, `sub`, `and`, `or`, `slt`, `sll`) and immediate instructions (`addi`, `andi`, `ori`, `lui`)',
            'Load any 32-bit constant with `li`, or with `lui` and `ori` by hand, and say which constants need two instructions',
            'Lay out a program with `.data` and `.text` sections, labels and `main`, and print and exit with `syscall`',
            'Run and single-step a MIPS program in QtSpim or MARS',
          ],
          concepts: [
            'Load/store architecture: 32 registers of 32 bits',
            'Register conventions: `$zero`, `$at`, `$v`, `$a`, `$t`, `$s`, `$sp`, `$ra`',
            'R-type: `add rd, rs, rt`, destination first',
            'Immediates: 16 bits, sign- or zero-extended',
            '`lui` + `ori` build a 32-bit constant',
            'Pseudo-instructions: `li`, `la`, `move`',
            'Directives: `.data`, `.text`, `.word`, `.asciiz`',
            'syscall services chosen by `$v0`',
            'QtSpim and MARS simulators',
          ],
          explanation: `Hack gave you two registers and a 15-bit constant. **MIPS**, the RISC instruction set used by Patterson and Hennessy's textbook and by UIUC's CS 233, gives you 32 general-purpose registers of 32 bits, fixed 32-bit instructions and byte-addressed memory. It is a **load/store** machine: arithmetic works only on registers, and only loads and stores touch memory (two lessons from now).

Registers are numbered \`$0\` to \`$31\`, but you write their conventional names, which say what each is for:

| Name | Number | Use |
|---|---|---|
| \`$zero\` | 0 | always 0; writes are ignored |
| \`$at\` | 1 | reserved for the assembler |
| \`$v0\`, \`$v1\` | 2-3 | return values; \`$v0\` also selects the syscall |
| \`$a0\`-\`$a3\` | 4-7 | function arguments |
| \`$t0\`-\`$t9\` | 8-15, 24-25 | temporaries: a function call may overwrite them |
| \`$s0\`-\`$s7\` | 16-23 | saved: a function call must preserve them |
| \`$gp\`, \`$sp\`, \`$fp\`, \`$ra\` | 28-31 | global, stack and frame pointers, return address |

Apart from \`$zero\` (and \`$ra\`, which the call instruction writes), the hardware treats them all alike; the names are a software convention that the functions lesson depends on.

Arithmetic takes three operands, **destination first**: \`add $t0, $t1, $t2\` means \`$t0 = $t1 + $t2\`. The same shape gives \`sub\`, \`and\`, \`or\`, \`xor\`, \`nor\` and \`slt\` ("set on less than": 1 if \`$t1 < $t2\`, else 0). Shifts take a constant amount: \`sll $t0, $t1, 2\` is \`$t0 = $t1 << 2\`, a multiplication by 4. An **immediate** form replaces the last register by a 16-bit constant inside the instruction: \`addi $t0, $t0, 1\` increments. That constant is **sign-extended** for \`addi\` and \`slti\` (so \`-1\` works) and **zero-extended** for \`andi\`, \`ori\` and \`xori\`. There is no \`subi\`: write \`addi $t0, $t0, -5\`.

A 32-bit constant cannot fit inside a 32-bit instruction, so it takes two: \`lui $t0, 0x1234\` ("load upper immediate") sets the upper half and clears the lower half, then \`ori $t0, $t0, 0x5678\` fills in the lower half. You rarely write this yourself: \`li $t0, 0x12345678\` is a **pseudo-instruction** that the assembler expands to exactly that pair, using \`$at\` as scratch. A small \`li\` becomes a single \`addiu\`, \`move $t0, $t1\` becomes \`addu $t0, $zero, $t1\`, and \`la $a0, msg\` loads the address of a label.

A program has a \`.data\` section for variables and strings and a \`.text\` section for code, which starts at the label \`main\`. To print or stop, you ask the simulator's tiny operating system with \`syscall\`: put the service number in \`$v0\` and the argument in \`$a0\`. Service 1 prints the integer in \`$a0\`, 4 prints the string whose address is in \`$a0\`, 11 prints a character, and 10 exits. Comments start with \`#\`.

\`\`\`interactive
mips-sim
{"title": "Your first MIPS program", "caption": "Step through it and watch each register change. The text segment shows the machine code at every address: li $t0, 7 became one addiu, while la became lui then ori (watch $at). Change b to 100000 and the li needs two instructions, because 100000 does not fit in 16 bits. Then replace add with sub and with slt and predict $t2 before you step."}
---
        .data
msg:    .asciiz "a + b = "
        .text
main:   li   $t0, 7          # a
        li   $t1, 35         # b
        add  $t2, $t0, $t1   # $t2 = a + b
        li   $v0, 4          # print_string(msg)
        la   $a0, msg
        syscall
        li   $v0, 1          # print_int($t2)
        move $a0, $t2
        syscall
        li   $v0, 10         # exit
        syscall
\`\`\`

To run MIPS outside this page, install **QtSpim** (the simulator CS 233 uses) or **MARS** (a Java IDE), load your \`.s\` file, and single-step with the register panel open. Both support these syscalls and pseudo-instructions, and MARS places \`.data\` at 0x10010000 just as this page does. Keep \`main\` as the first instruction of \`.text\` (MARS starts at the top by default; QtSpim calls \`main\`), and the programs in these lessons run unchanged. Appendix A of Patterson and Hennessy, free from the SPIM page, is the reference for every instruction and syscall.`,
          resources: [
            {
              title: 'Assemblers, Linkers, and the SPIM Simulator (Patterson and Hennessy, Appendix A, by James Larus)',
              url: 'https://pages.cs.wisc.edu/~larus/HP_AppA.pdf',
              type: 'textbook',
              cost: 'free',
              provider: 'James Larus / Morgan Kaufmann',
              note: 'Section A.9 covers SPIM and its syscall table; A.10 is the reference for every MIPS instruction and pseudo-instruction.',
              primary: true,
            },
            {
              title: 'SPIM and QtSpim: a MIPS32 simulator',
              url: 'https://pages.cs.wisc.edu/~larus/spim.html',
              type: 'tool',
              cost: 'free',
              provider: 'James Larus',
              note: 'Download QtSpim for Windows, macOS or Linux from the link on this page.',
            },
            {
              title: 'MARS: MIPS Assembler and Runtime Simulator',
              url: 'https://dpetersanderson.github.io/',
              type: 'tool',
              cost: 'free',
              provider: 'Missouri State University',
              note: 'A Java IDE with an editor, single-stepping, and a help tab listing every instruction and syscall.',
            },
            {
              title: 'Computer Organization and Design, MIPS Edition (Patterson and Hennessy)',
              url: 'https://shop.elsevier.com/books/computer-organization-and-design-mips-edition/patterson/978-0-12-820109-1',
              type: 'textbook',
              cost: 'paid',
              provider: 'Elsevier',
              note: 'Chapter 2 (sections 2.1-2.6) is this lesson; the free Appendix A above covers the same instructions as a reference.',
            },
          ],
          exercises: [
            {
              slug: 'mips-trace-arithmetic',
              title: 'Trace register values',
              prompt:
                'Start with `$t0 = 12` and `$t1 = -3`. Give the value each instruction leaves in its destination register, in decimal (and in hex where it helps).',
              kind: 'problem',
              difficulty: 1,
              parts: [
                { prompt: '`add $t2, $t0, $t1`', answer: '9.' },
                { prompt: '`sub $t3, $t1, $t0`', answer: '-15 (that is -3 - 12; the order of the source operands matters).' },
                { prompt: '`sll $t4, $t0, 3`', answer: '96: a left shift by 3 multiplies by 8.' },
                { prompt: '`slt $t5, $t1, $t0`', answer: '1, because -3 < 12.' },
                { prompt: '`andi $t6, $t1, 0xff`', answer: '253. -3 is 0xFFFFFFFD; `andi` zero-extends 0xff to 0x000000FF, so the result is 0x000000FD = 253.' },
                { prompt: '`lui $t7, 0xffff`', answer: '0xFFFF0000, which is -65536 as a signed number: the upper half is set and the lower half cleared.' },
              ],
            },
            {
              slug: 'mips-expression-program',
              title: 'Compute an expression without multiply',
              prompt:
                'Write a program that computes `5*a + 3*b - 12` for `a = 9` and `b = -4` using only `add`, `sll` and `addi` (no `mul`), then prints `result = ` followed by the value. Run it in this page\'s simulator (edit the program above) or in QtSpim.',
              kind: 'coding',
              difficulty: 1,
              answer: `It prints \`result = 21\` (45 - 12 - 12). One solution:

\`\`\`
        .data
msg:    .asciiz "result = "
        .text
main:   li   $t0, 9          # a
        li   $t1, -4         # b
        sll  $t2, $t0, 2     # 4a
        add  $t2, $t2, $t0   # 5a = 45
        sll  $t3, $t1, 1     # 2b
        add  $t3, $t3, $t1   # 3b = -12
        add  $t4, $t2, $t3   # 33
        addi $t4, $t4, -12   # 21
        li   $v0, 4
        la   $a0, msg
        syscall
        li   $v0, 1
        move $a0, $t4
        syscall
        li   $v0, 10
        syscall
\`\`\`

\`sll\` by 1 doubles even a negative number here: -4 << 1 = -8.`,
            },
            {
              slug: 'li-expansions',
              title: 'What does li become?',
              prompt:
                'Write the real instruction or instructions that the assembler produces for each `li`. Check your answers in the simulator\'s text segment.',
              kind: 'problem',
              difficulty: 2,
              parts: [
                { prompt: '`li $t0, 100`', answer: '`addiu $t0, $zero, 100`: one instruction, since 100 fits in a signed 16-bit immediate.' },
                { prompt: '`li $t0, -1`', answer: '`addiu $t0, $zero, -1`: the immediate 0xFFFF is sign-extended to 0xFFFFFFFF.' },
                { prompt: '`li $t0, 0xABCD`', answer: '`ori $t0, $zero, 0xabcd`. As a signed 16-bit value 0xABCD would be negative, so `addiu` cannot be used, but `ori` zero-extends and gives 43981.' },
                { prompt: '`li $t0, 0x00120034`', answer: '`lui $at, 0x12` then `ori $t0, $at, 0x34`. The upper half goes in with `lui` and the lower half with `ori`, using `$at` as scratch.' },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'Why does MIPS need `lui` to build a 32-bit constant, while Hack needed a C-instruction to make -1?',
              answerOutline:
                'Every MIPS instruction is 32 bits, and opcode and register fields leave room for only a 16-bit immediate, so a full constant takes two instructions: `lui` for the upper half, `ori` for the lower. Hack\'s A-instruction has a 15-bit field for the same reason.',
            },
            {
              question: 'Which immediates are sign-extended and which zero-extended, and why does it matter?',
              answerOutline:
                '`addi`, `addiu`, `slti` and memory offsets are sign-extended, so negative constants work. `andi`, `ori` and `xori` are zero-extended, so masks like 0xFFFF keep the upper half clear.',
            },
            {
              question: 'What do you put in `$v0` and `$a0` to print the integer 42, and to exit?',
              answerOutline: 'Print: `$v0 = 1`, `$a0 = 42`, then `syscall`. Exit: `$v0 = 10`, then `syscall`.',
            },
            {
              question: 'What is a pseudo-instruction? Give two examples and their expansions.',
              answerOutline:
                'An instruction the assembler accepts but the hardware does not have; it is replaced by real instructions. `move $t0, $t1` becomes `addu $t0, $zero, $t1`; `li` with a large constant becomes `lui` + `ori`; `la` becomes `lui` + `ori`.',
            },
          ],
          quiz: [
            {
              question: 'What value is in `$t1` after these three instructions?\n\n```\nli   $t0, 0x7f\nsll  $t1, $t0, 4\nori  $t1, $t1, 0x8\n```',
              options: ['2032', '2040', '1016', '135'],
              answer: 1,
              explanation:
                '0x7F << 4 = 0x7F0 = 2032, and OR-ing in 0x8 sets bit 3, giving 0x7F8 = 2040. 2032 forgets the `ori`; 1016 shifts by 3 instead of 4.',
            },
            {
              question: 'What do `addi $t0, $zero, -1` and `ori $t1, $zero, 0xFFFF` leave in `$t0` and `$t1`?',
              options: [
                'Both registers hold -1 (0xFFFFFFFF)',
                'Both registers hold 65535 (0x0000FFFF)',
                '`$t0` = 65535 and `$t1` = -1',
                '`$t0` = -1 (0xFFFFFFFF) and `$t1` = 65535 (0x0000FFFF)',
              ],
              answer: 3,
              explanation:
                'Both immediates are the 16 bits 0xFFFF. `addi` sign-extends them to 0xFFFFFFFF = -1; `ori` zero-extends them to 0x0000FFFF = 65535. That is why `li` uses `ori` for constants from 32768 to 65535.',
            },
          ],
        },
        {
          slug: 'mips-branches-and-loops',
          title: 'Control flow in MIPS: branches, jumps and loops',
          summary:
            'Conditional branches, `slt` and the branch pseudo-instructions, jumps, and the patterns for if/else, while and for loops, compared with the same loop in Hack.',
          estimatedMinutes: 120,
          objectives: [
            'Use `beq`, `bne` and `j` with labels, and build every comparison from `slt` plus a branch',
            'Expand the pseudo-instructions `blt`, `bgt`, `ble` and `bge` into real instructions',
            'Translate C `if`/`else`, `while` and `for` statements into MIPS by inverting the condition',
            'Count the instructions a loop executes and compare it with the Hack version',
          ],
          concepts: [
            '`beq`/`bne`: compare two registers, branch to a label',
            '`j label`: unconditional jump',
            '`slt` + `beq`/`bne` for less-than tests',
            'Branch pseudo-instructions use `$at`',
            'Branch on the inverted condition to skip the then-part',
            'Loop = label, test, body, jump back',
            'Dynamic instruction count',
          ],
          explanation: `MIPS has only two conditional branches that compare registers: \`beq $s, $t, L\` jumps to label \`L\` if the registers are equal, \`bne\` if they differ. Otherwise execution continues with the next instruction. \`j L\` always jumps. There is no "branch if less than" in hardware; instead \`slt $at, $s, $t\` computes the comparison as 0 or 1, and a \`bne $at, $zero, L\` branches on it. The assembler offers the pseudo-instructions \`blt\`, \`bgt\`, \`ble\` and \`bge\`, which expand to exactly such a pair (that is what \`$at\` is reserved for), and \`beqz\`/\`bnez\`, which compare with \`$zero\`. Comparisons against zero also have real instructions: \`bltz\`, \`blez\`, \`bgtz\`, \`bgez\`.

The trick for an **if** is to branch on the *opposite* condition, around the then-part:

\`\`\`
# if (a < b) max = b; else max = a;
        slt  $t2, $t0, $t1     # $t2 = (a < b)
        beq  $t2, $zero, else  # not (a < b): go to else
        move $t3, $t1          # max = b
        j    endif
else:   move $t3, $t0          # max = a
endif:
\`\`\`

A **while** loop is a label, a test that leaves the loop, the body, and a jump back. Here is the loop that summed 1 + 2 + ... + n in the Hack lesson:

\`\`\`interactive
mips-sim
{"title": "while (i <= n) sum += i", "caption": "bgt is a pseudo-instruction: the text segment shows it as slt into $at followed by beq. Step one pass of the loop, then Run to end: the program prints 15 after 35 instructions, where Hack needed 80, because MIPS keeps i, n and sum in registers instead of RAM. Change n to 100 and predict the count before you run it (3 + 5 × 100 + 2 + 5 = 510)."}
---
        .text
main:   li   $t0, 5          # n
        li   $t1, 1          # i = 1
        li   $t2, 0          # sum = 0
loop:   bgt  $t1, $t0, done  # while (i <= n)
        add  $t2, $t2, $t1   #   sum = sum + i
        addi $t1, $t1, 1     #   i = i + 1
        j    loop
done:   li   $v0, 1          # print_int(sum)
        move $a0, $t2
        syscall
        li   $v0, 10         # exit
        syscall
\`\`\`

A C \`for (i = 0; i < n; i++)\` loop is the same shape: initialise before the label, test with \`bge\` at the top, increment just before \`j\`. Compilers often move the test to the bottom (a do-while guarded by one test at entry), which saves the \`j\` on every iteration; you will see that form in compiler output.

Labels are just names for instruction addresses, resolved by the assembler as in Hack. Two habits prevent most bugs: write the C (or pseudocode) as a comment beside each block, and trace the first and last iteration by hand before you run. When a loop runs forever in QtSpim, single-step it and watch the loop variable; usually the test compares the wrong register or the increment sits after the \`j\`.`,
          resources: [
            {
              title: 'Assemblers, Linkers, and the SPIM Simulator (Patterson and Hennessy, Appendix A)',
              url: 'https://pages.cs.wisc.edu/~larus/HP_AppA.pdf',
              type: 'textbook',
              cost: 'free',
              provider: 'James Larus / Morgan Kaufmann',
              note: 'Section A.10, "Comparison", "Branch" and "Jump" instructions, lists every branch and its pseudo-instruction expansion.',
              primary: true,
            },
            {
              title: 'MARS: MIPS Assembler and Runtime Simulator',
              url: 'https://dpetersanderson.github.io/',
              type: 'tool',
              cost: 'free',
              provider: 'Missouri State University',
              note: 'Its execute view shows each pseudo-instruction next to the real instructions it became.',
            },
            {
              title: 'Computer Organization and Design, MIPS Edition (Patterson and Hennessy)',
              url: 'https://shop.elsevier.com/books/computer-organization-and-design-mips-edition/patterson/978-0-12-820109-1',
              type: 'textbook',
              cost: 'paid',
              provider: 'Elsevier',
              note: 'Section 2.7, "Instructions for making decisions". Free alternative: Appendix A above.',
            },
          ],
          exercises: [
            {
              slug: 'translate-conditionals',
              title: 'Translate C conditionals to MIPS',
              prompt:
                'Translate each statement into MIPS. Keep `x` in `$s0`, `y` in `$s1` and `z` in `$s2`. Use real branches (`beq`, `bne`, `slt`) or the branch pseudo-instructions.',
              kind: 'problem',
              difficulty: 1,
              parts: [
                {
                  prompt: '`if (x == y) z = 1; else z = 2;`',
                  answer: 'Branch on the opposite condition: `bne $s0, $s1, else`, `li $s2, 1`, `j endif`, `else: li $s2, 2`, `endif:`. With x = 3 and y = 4 it sets z = 2.',
                },
                {
                  prompt: '`if (x < 0) x = -x;`',
                  answer: '`bge $s0, $zero, skip` (or `bgez $s0, skip`), `sub $s0, $zero, $s0`, `skip:`. With x = -5 it leaves 5.',
                },
                {
                  prompt: '`while (x != 0) { z = z + y; x = x - 1; }`',
                  answer: '`loop: beq $s0, $zero, done`, `add $s2, $s2, $s1`, `addi $s0, $s0, -1`, `j loop`, `done:`. It computes z = z + x*y by repeated addition.',
                },
              ],
            },
            {
              slug: 'collatz-steps',
              title: 'Count Collatz steps',
              prompt:
                'Starting from n = 27, repeat "if n is even, n = n/2, else n = 3n + 1" until n = 1, counting the steps, and print the count. Use `andi` to test for odd and `sra` to halve; compute 3n + 1 with a shift and two adds. Test with n = 6 first (8 steps).',
              kind: 'coding',
              difficulty: 2,
              answer: `It prints 111. One solution:

\`\`\`
main:   li   $t0, 27         # n
        li   $t1, 0          # steps
        li   $t3, 1
loop:   beq  $t0, $t3, done  # while (n != 1)
        andi $t2, $t0, 1     #   odd?
        beq  $t2, $zero, even
        sll  $t2, $t0, 1     #   n = 3n + 1
        add  $t0, $t0, $t2
        addi $t0, $t0, 1
        j    next
even:   sra  $t0, $t0, 1     #   n = n / 2
next:   addi $t1, $t1, 1     #   steps++
        j    loop
done:   li   $v0, 1
        move $a0, $t1
        syscall
        li   $v0, 10
        syscall
\`\`\`

In this page's simulator it executes 798 instructions. The largest value reached is 9232, well within 32 bits.`,
            },
            {
              slug: 'branch-pseudo-expansion',
              title: 'Expand the branch pseudo-instructions',
              prompt: 'Write the real instructions each pseudo-instruction becomes (the assembler uses `$at`). Check them in the simulator\'s text segment.',
              kind: 'problem',
              difficulty: 2,
              parts: [
                { prompt: '`blt $t0, $t1, L`', answer: '`slt $at, $t0, $t1` then `bne $at, $zero, L`.' },
                { prompt: '`bge $t0, $t1, L`', answer: '`slt $at, $t0, $t1` then `beq $at, $zero, L`: branch when t0 < t1 is false.' },
                { prompt: '`ble $t0, $t1, L`', answer: '`slt $at, $t1, $t0` then `beq $at, $zero, L`: t0 <= t1 is the same as not (t1 < t0), so the operands swap.' },
                { prompt: '`bgt $t0, 10, L`', answer: '`addi $at, $zero, 10`, `slt $at, $at, $t0`, `bne $at, $zero, L`: the constant goes into `$at` first, so it takes three instructions.' },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'Why does MIPS have no hardware "branch if less than" between two registers?',
              answerOutline:
                'Keeping branches to an equality test (or a test against zero) keeps them simple and fast to resolve; `slt` computes any less-than into a register, and the assembler hides the pair behind `blt` and friends.',
            },
            {
              question: 'Why do you usually branch on the opposite of the C condition when translating an if?',
              answerOutline:
                'The then-part follows the branch in memory, so you jump around it when the condition is false and fall into it when true.',
            },
            {
              question: 'How many instructions does `while (i <= n)` execute per iteration in the sum program above, and where do they come from?',
              answerOutline: 'Five: two for `bgt` (`slt` + `beq`), the `add`, the `addi` and the `j`.',
            },
          ],
          quiz: [
            {
              question: 'How many times does the `addi $t2, $t2, 1` line run?\n\n```\n      li   $t0, 0\n      li   $t1, 10\n      li   $t2, 0\nloop: addi $t2, $t2, 1\n      addi $t0, $t0, 3\n      blt  $t0, $t1, loop\n```',
              options: ['3', '10', '4', '5'],
              answer: 2,
              explanation:
                'The body runs before the test (a do-while). `$t0` goes 3, 6, 9, 12; the branch is taken after 3, 6 and 9 and falls through after 12, so the body runs 4 times. 3 forgets that the first pass happens before any test.',
            },
            {
              question: 'With `a` in `$t0` and `b` in `$t1`, which pair branches to `L` exactly when `a >= b`?',
              options: [
                '`slt $at, $t0, $t1` then `bne $at, $zero, L`',
                '`slt $at, $t0, $t1` then `beq $at, $zero, L`',
                '`slt $at, $t1, $t0` then `bne $at, $zero, L`',
                '`slt $at, $t1, $t0` then `beq $at, $zero, L`',
              ],
              answer: 1,
              explanation:
                '`a >= b` is "not (a < b)": compute `a < b` with `slt $at, $t0, $t1` and branch when it is 0. The first option is `a < b`, the third `a > b`, and the last `a <= b`.',
            },
          ],
        },
        {
          slug: 'mips-memory-and-arrays',
          title: 'Memory in MIPS: lw, sw, arrays, bytes and alignment',
          summary:
            'Byte-addressed memory, base-plus-offset loads and stores, indexing arrays, walking strings byte by byte with `lb` and `lbu`, global variables in `.data`, and why word accesses must be aligned.',
          estimatedMinutes: 150,
          objectives: [
            'Load and store words with `lw` and `sw` using base-plus-offset addressing',
            'Compute the address of `A[i]` for word and byte arrays and access it in a loop',
            'Choose between `lb` and `lbu`, and process a null-terminated string',
            'Explain word alignment and predict when a load raises an address error',
            'Lay out global data with `.word`, `.byte`, `.space` and `.asciiz` and reach it with `la`',
          ],
          concepts: [
            'Byte-addressed memory; a word is 4 bytes',
            '`lw $t, off($s)`: address = `$s` + sign-extended offset',
            'Array element address = base + index × element size',
            '`sll` by 2 to scale an index for words',
            '`lb` sign-extends, `lbu` zero-extends; `sb` stores a byte',
            'Strings: bytes ending in 0 (`.asciiz`)',
            'Alignment: word addresses are multiples of 4',
            'Little-endian byte order in SPIM and MARS',
          ],
          explanation: `MIPS memory is an array of 2^32 **bytes**. A **word** is 4 consecutive bytes, and its address is the address of its first byte. Registers cannot be loaded from memory by naming a variable; you give an address as **base register plus constant offset**: \`lw $t0, 8($s0)\` loads the word at address \`$s0 + 8\`, and \`sw $t0, 8($s0)\` stores \`$t0\` there. The offset is a signed 16-bit constant, so one base register reaches 32 KB either side of it. Global variables live in \`.data\`; \`la $s0, array\` puts an address in a register, and \`lw $t0, n\` is a pseudo-instruction that loads the word at label \`n\`.

An **array** of words is laid out with element \`i\` at \`base + 4*i\`. With a constant index, fold it into the offset: \`A[3]\` is \`lw $t0, 12($s0)\`. With an index in a register, scale it and add: \`sll $t1, $t0, 2\` then \`add $t1, $s0, $t1\` gives the address of \`A[i]\`. Forgetting the scaling, and so reading byte \`i\` instead of word \`i\`, is the classic first bug.

\`\`\`interactive
mips-sim
{"title": "Double every element of an array", "caption": "Watch the data segment: each row is one word, its four bytes shown in address order, so 5 is 05 00 00 00 (little-endian: the low byte has the lowest address). Each sw lights up the word it writes; −2 (fe ff ff ff) becomes −4 (fc ff ff ff). The program prints 32. Now change 0($t1) in the lw to 2($t1) and run: lw at an address that is not a multiple of 4 raises an address error."}
---
        .data
array:  .word 5, -2, 9, 4
n:      .word 4
        .text
main:   la   $s0, array      # $s0 = address of array[0]
        lw   $s1, n          # $s1 = n
        li   $t0, 0          # i = 0
        li   $t3, 0          # sum = 0
loop:   bge  $t0, $s1, done
        sll  $t1, $t0, 2     # $t1 = 4 * i, the byte offset
        add  $t1, $s0, $t1   # $t1 = address of array[i]
        lw   $t2, 0($t1)     # $t2 = array[i]
        add  $t2, $t2, $t2   # double it
        sw   $t2, 0($t1)     # array[i] = $t2
        add  $t3, $t3, $t2   # sum = sum + array[i]
        addi $t0, $t0, 1     # i = i + 1
        j    loop
done:   li   $v0, 1
        move $a0, $t3
        syscall              # prints 32
        li   $v0, 10
        syscall
\`\`\`

**Bytes** have their own loads. \`lb\` loads one byte and **sign-extends** it to 32 bits, so the byte 0xE9 becomes -23; \`lbu\` **zero-extends**, giving 233. Characters are bytes, so string code uses \`lbu\` and steps the pointer by 1, not 4. A C string (\`.asciiz\`) ends with a 0 byte, so "walk until you load 0" is the universal string loop. \`sb\` stores the low byte of a register. Halfwords have \`lh\`, \`lhu\` and \`sh\`.

**Alignment.** A word access must use an address divisible by 4 (a halfword access, by 2). The hardware fetches aligned words in one access, and MIPS simply refuses the unaligned case with an *address error* exception. The assembler aligns \`.word\` data automatically; the bugs come from pointer arithmetic, such as adding \`i\` instead of \`4*i\` and then using \`lw\`.

**Byte order.** When a word is stored, which byte goes first? MIPS hardware can be built either way; QtSpim and MARS on a PC are little-endian: the least significant byte at the lowest address. That is why \`lbu\` from the address of the word 5 gives 5. The data-representation module returns to byte order in C.`,
          resources: [
            {
              title: 'Assemblers, Linkers, and the SPIM Simulator (Patterson and Hennessy, Appendix A)',
              url: 'https://pages.cs.wisc.edu/~larus/HP_AppA.pdf',
              type: 'textbook',
              cost: 'free',
              provider: 'James Larus / Morgan Kaufmann',
              note: 'Section A.10, "Load instructions" and "Store instructions", and A.5 on the memory layout used by SPIM.',
              primary: true,
            },
            {
              title: 'Computer Organization and Design, MIPS Edition (Patterson and Hennessy)',
              url: 'https://shop.elsevier.com/books/computer-organization-and-design-mips-edition/patterson/978-0-12-820109-1',
              type: 'textbook',
              cost: 'paid',
              provider: 'Elsevier',
              note: 'Sections 2.3 (operands of the computer hardware: memory and arrays) and 2.9 (bytes and strings).',
            },
            {
              title: 'QtSpim (SPIM simulator)',
              url: 'https://pages.cs.wisc.edu/~larus/spim.html',
              type: 'tool',
              cost: 'free',
              provider: 'James Larus',
              note: 'Its data-segment window shows memory as words; compare it with the byte view in this lesson.',
            },
          ],
          exercises: [
            {
              slug: 'array-address-arithmetic',
              title: 'Array addresses and offsets',
              prompt:
                'An array `A` of 32-bit ints starts at address 0x10010000, and `$s0` holds that address.',
              kind: 'problem',
              difficulty: 1,
              parts: [
                { prompt: 'What is the address of `A[5]`?', answer: '0x10010000 + 4 × 5 = 0x10010014.' },
                { prompt: 'Write one instruction that loads `A[5]` into `$t0`.', answer: '`lw $t0, 20($s0)`.' },
                { prompt: 'The index `i` is in `$t1`. Write three instructions that load `A[i]` into `$t0`.', answer: '`sll $t2, $t1, 2`, `add $t2, $t2, $s0`, `lw $t0, 0($t2)`.' },
                {
                  prompt: 'Translate `A[12] = h + A[8];` with `h` in `$s2`.',
                  answer: '`lw $t0, 32($s0)`, `add $t0, $s2, $t0`, `sw $t0, 48($s0)`. The offsets are 4 × 8 and 4 × 12 bytes.',
                },
              ],
            },
            {
              slug: 'mips-strlen',
              title: 'String length',
              prompt:
                'Write a program that computes the length of the string "Hello, CS 233" stored with `.asciiz` by walking a pointer until it loads a 0 byte, and prints the length. Which load instruction should you use, and by how much does the pointer advance?',
              kind: 'coding',
              difficulty: 1,
              answer: `It prints 13. Use \`lbu\` (or \`lb\`; the test against 0 works with either, but \`lbu\` is right for characters) and advance the pointer by 1:

\`\`\`
        .data
str:    .asciiz "Hello, CS 233"
        .text
main:   la   $t0, str        # p = str
        li   $t1, 0          # len = 0
loop:   lbu  $t2, 0($t0)     # c = *p
        beq  $t2, $zero, done
        addi $t1, $t1, 1     # len++
        addi $t0, $t0, 1     # p++ (one byte)
        j    loop
done:   li   $v0, 1
        move $a0, $t1
        syscall
        li   $v0, 10
        syscall
\`\`\``,
            },
            {
              slug: 'array-max-and-index',
              title: 'Maximum of an array and where it is',
              prompt:
                'Given `A: .word 3, -7, 12, 0, 12, -1` and `n: .word 6`, write a program that finds the largest element and the index of its first occurrence and prints them as `12 at 2`. Make sure a later equal value does not replace the first one.',
              kind: 'coding',
              difficulty: 2,
              answer: `It prints \`12 at 2\`. Start with \`max = A[0]\` and replace it only when an element is strictly larger (\`ble\` skips equal values):

\`\`\`
        .data
A:      .word 3, -7, 12, 0, 12, -1
n:      .word 6
sep:    .asciiz " at "
        .text
main:   la   $s0, A
        lw   $s1, n
        lw   $t0, 0($s0)     # max = A[0]
        li   $t1, 0          # best = 0
        li   $t2, 1          # i = 1
loop:   bge  $t2, $s1, done
        sll  $t3, $t2, 2
        add  $t3, $t3, $s0
        lw   $t4, 0($t3)     # A[i]
        ble  $t4, $t0, next
        move $t0, $t4
        move $t1, $t2
next:   addi $t2, $t2, 1
        j    loop
done:   li   $v0, 1
        move $a0, $t0
        syscall
        li   $v0, 4
        la   $a0, sep
        syscall
        li   $v0, 1
        move $a0, $t1
        syscall
        li   $v0, 10
        syscall
\`\`\``,
            },
          ],
          selfAssessment: [
            {
              question: 'Why must an array index be multiplied by 4 before it is added to the base address of an int array?',
              answerOutline: 'Memory is byte-addressed and each int is 4 bytes, so element i starts 4i bytes after the base.',
            },
            {
              question: 'When do you use `lb` and when `lbu`?',
              answerOutline:
                '`lb` when the byte is a signed 8-bit number (it sign-extends); `lbu` for characters and unsigned bytes (it zero-extends). They differ only for bytes 0x80-0xFF.',
            },
            {
              question: 'What happens if you execute `lw $t0, 2($s0)` when `$s0` is a multiple of 4?',
              answerOutline: 'The address is not a multiple of 4, so the CPU raises an address error exception instead of loading.',
            },
            {
              question: 'How is the word 5 stored in the four bytes at its address in QtSpim on a PC?',
              answerOutline: '05 00 00 00: little-endian, least significant byte at the lowest address.',
            },
          ],
          quiz: [
            {
              question: '`$s0` holds the address of `A: .word 10, 20, 30, 40`. What is in `$t1` after these instructions?\n\n```\nli   $t0, 2\nsll  $t0, $t0, 2\nadd  $t0, $t0, $s0\nlw   $t1, 4($t0)\n```',
              options: ['20', '30', 'An address error is raised', '40'],
              answer: 3,
              explanation:
                '`$t0` becomes the address of `A[2]` (base + 8), and the offset 4 moves one more word, to `A[3]` = 40. 30 ignores the offset; the address is base + 12, a multiple of 4, so there is no error.',
            },
            {
              question: 'The byte at the address in `$t0` is 0xF0. What do `lb $t1, 0($t0)` and `lbu $t2, 0($t0)` load?',
              options: [
                '`$t1` = -16 and `$t2` = 240',
                'Both load 240',
                '`$t1` = 240 and `$t2` = -16',
                'Both load -16',
              ],
              answer: 0,
              explanation:
                '`lb` sign-extends: 0xF0 has its top bit set, so it becomes 0xFFFFFFF0 = -16. `lbu` zero-extends to 0x000000F0 = 240. The "u" means the byte is treated as unsigned.',
            },
            {
              question: '`$s0` = 0x10010000, the start of an array of words. What does `lw $t0, 6($s0)` do?',
              options: [
                'Loads the word at 0x10010004',
                'Loads the four bytes at 0x10010006-0x10010009 as one word',
                'Raises an address error exception',
                'Loads the word at 0x10010008',
              ],
              answer: 2,
              explanation:
                'The effective address 0x10010006 is not a multiple of 4, and MIPS does not round or split unaligned word accesses: it raises an address error. (x86 would load the four bytes, slowly.)',
            },
          ],
        },
        {
          slug: 'mips-functions-and-the-stack',
          title: 'Functions in MIPS: jal, jr, the stack and the calling convention',
          summary:
            'Calling and returning with `jal` and `jr $ra`, passing arguments and results in registers, saving registers in a stack frame, caller-saved and callee-saved registers, and recursion.',
          estimatedMinutes: 150,
          objectives: [
            'Call a function with `jal` and return with `jr $ra`, passing arguments in `$a0`-`$a3` and results in `$v0`',
            'Push and pop a stack frame with `$sp`, and say which registers a function must save',
            'Apply the caller-saved (`$t`) and callee-saved (`$s`) rules when writing and calling functions',
            'Write a recursive function and trace its stack frames',
            'Diagnose the classic bugs: an unsaved `$ra`, a `$t` register used across a call, an unbalanced stack',
          ],
          concepts: [
            '`jal label`: `$ra` = return address, then jump',
            '`jr $ra`: return',
            'Arguments `$a0`-`$a3`, results `$v0`-`$v1`',
            'The stack grows down; `$sp` points at the top word',
            'Prologue and epilogue: push and pop a frame',
            'Caller-saved `$t` vs callee-saved `$s` registers',
            'Leaf functions need no frame',
            'Recursion = a new frame per call',
          ],
          explanation: `A function call needs three things: jump to the function, remember where to come back, and agree where arguments and results go. \`jal fact\` ("jump and link") stores the address of the next instruction in \`$ra\` and jumps; the function ends with \`jr $ra\`, which jumps to the address in \`$ra\`. Hack had no such instruction, which is why Nand2Tetris needs a whole VM layer for calls.

The **calling convention** is the contract that lets separately written functions work together:

- Arguments go in \`$a0\`-\`$a3\` (more go on the stack); results come back in \`$v0\` (and \`$v1\`).
- \`$s0\`-\`$s7\`, \`$sp\` and \`$ra\` are **callee-saved**: a function may use them only if it restores their old values before returning.
- \`$t0\`-\`$t9\`, \`$a\` and \`$v\` are **caller-saved**: any call may overwrite them, so a value you need after a \`jal\` must not live in a \`$t\` register (or you save it yourself).

Saved values go on the **stack**, a region at the top of memory that grows *down*. \`$sp\` holds the address of the last word in use. A function's **prologue** makes room and saves what it will overwrite; its **epilogue** restores and frees exactly the same amount:

\`\`\`
addi $sp, $sp, -8    # prologue: a frame of two words
sw   $ra, 4($sp)
sw   $s0, 0($sp)
...                  # body: may use $s0 and call other functions
lw   $s0, 0($sp)     # epilogue: restore in reverse
lw   $ra, 4($sp)
addi $sp, $sp, 8
jr   $ra
\`\`\`

A function that calls another must save \`$ra\`, because its own \`jal\` overwrites it. A **leaf** function, which calls nothing and uses only \`$t\`, \`$a\` and \`$v\` registers, needs no frame at all. **Recursion** is no special case: each call pushes its own frame, so each activation has its own saved \`n\` and return address.

\`\`\`interactive
mips-sim
{"title": "Recursive factorial", "regs": ["$sp", "$ra"], "caption": "Step through and watch the stack panel: each call to fact pushes a frame holding its $ra and the caller's $s0, until five frames are live at n = 1. Then the calls return in reverse, each mul using the n it saved. The program prints 120. Delete the sw $ra line and run: the epilogue now reloads $ra from a stack word that was never written, so the first return jumps to address 0 and the program crashes. Restore it, then delete the lw $s0 line instead and predict the output before running (it prints 1: why?)."}
---
        .text
main:   li   $a0, 5
        jal  fact            # $v0 = fact(5)
        move $a0, $v0
        li   $v0, 1
        syscall              # prints 120
        li   $v0, 10
        syscall

# int fact(int n) { return n <= 1 ? 1 : n * fact(n - 1); }
fact:   addi $sp, $sp, -8    # push a two-word frame
        sw   $ra, 4($sp)     # save the return address
        sw   $s0, 0($sp)     # save the caller's $s0
        move $s0, $a0        # n lives in $s0 across the call
        li   $v0, 1
        ble  $s0, 1, return  # base case: n <= 1
        addi $a0, $s0, -1
        jal  fact            # $v0 = fact(n - 1)
        mul  $v0, $s0, $v0   # $v0 = n * fact(n - 1)
return: lw   $s0, 0($sp)     # restore and pop the frame
        lw   $ra, 4($sp)
        addi $sp, $sp, 8
        jr   $ra
\`\`\`

Follow the rules even when your own \`main\` would not notice: a test harness, or a caller written by someone else, can fill the \`$s\` registers with known values before calling your function and check them afterwards. (\`mul\` writes the low 32 bits of the product to a register; the older \`mult\` puts the 64-bit product in the special registers HI and LO, read with \`mfhi\` and \`mflo\`.)`,
          resources: [
            {
              title: 'Assemblers, Linkers, and the SPIM Simulator (Patterson and Hennessy, Appendix A)',
              url: 'https://pages.cs.wisc.edu/~larus/HP_AppA.pdf',
              type: 'textbook',
              cost: 'free',
              provider: 'James Larus / Morgan Kaufmann',
              note: 'Section A.6, "Procedure call convention", with a worked recursive example and the stack frame layout.',
              primary: true,
            },
            {
              title: 'Computer Organization and Design, MIPS Edition (Patterson and Hennessy)',
              url: 'https://shop.elsevier.com/books/computer-organization-and-design-mips-edition/patterson/978-0-12-820109-1',
              type: 'textbook',
              cost: 'paid',
              provider: 'Elsevier',
              note: 'Section 2.8, "Supporting procedures in computer hardware", including the recursive factorial.',
            },
            {
              title: 'MARS: MIPS Assembler and Runtime Simulator',
              url: 'https://dpetersanderson.github.io/',
              type: 'tool',
              cost: 'free',
              provider: 'Missouri State University',
              note: 'Watch the stack in its data-segment view by selecting "current $sp".',
            },
          ],
          exercises: [
            {
              slug: 'calling-convention-bugs',
              title: 'Find the calling-convention bug',
              prompt: 'Each fragment breaks the convention. Say what goes wrong and how to fix it.',
              kind: 'problem',
              difficulty: 2,
              parts: [
                {
                  prompt: 'A function `f` calls `jal g` and later ends with `jr $ra`, but never saves `$ra`.',
                  answer: '`jal g` overwrote `$ra` with the address after that call, so `jr $ra` jumps back into `f` instead of to `f`\'s caller (often an endless loop). Save `$ra` in the prologue and restore it before `jr $ra`.',
                },
                {
                  prompt: '`main` computes a total in `$t0`, calls `jal print_line`, then adds to `$t0` again.',
                  answer: '`$t` registers are caller-saved: `print_line` may overwrite `$t0`. Keep the total in an `$s` register (which the callee must preserve), or save `$t0` on the stack around the call.',
                },
                {
                  prompt: 'A function uses `$s1` as a loop counter and returns without saving it.',
                  answer: '`$s` registers are callee-saved, so the caller\'s value of `$s1` is destroyed. Push `$s1` in the prologue and pop it in the epilogue.',
                },
                {
                  prompt: 'The prologue is `addi $sp, $sp, -12` and the epilogue is `addi $sp, $sp, 8`.',
                  answer: 'The stack is unbalanced: each call leaks 4 bytes, so the caller\'s saved values are read from the wrong addresses after it returns. Free exactly what you allocated (`addi $sp, $sp, 12`).',
                },
              ],
            },
            {
              slug: 'recursive-fibonacci',
              title: 'Recursive Fibonacci with a call counter',
              prompt:
                'Write `fib(n)` recursively (`fib(n) = n` for n < 2, else `fib(n-1) + fib(n-2)`), following the calling convention. Also count the calls in a global variable `calls` in `.data`. Print `fib(10)` and the number of calls. Which value must survive the second recursive call, and where do you keep it?',
              kind: 'coding',
              difficulty: 2,
              answer: `It prints \`55 177\`. The result of \`fib(n-1)\` must survive the call to \`fib(n-2)\`, so keep it in an \`$s\` register that the function saves:

\`\`\`
        .data
calls:  .word 0
space:  .asciiz " "
        .text
main:   li   $a0, 10
        jal  fib
        move $a0, $v0
        li   $v0, 1
        syscall              # 55
        li   $v0, 4
        la   $a0, space
        syscall
        lw   $a0, calls
        li   $v0, 1
        syscall              # 177
        li   $v0, 10
        syscall

fib:    la   $t0, calls      # count this call
        lw   $t1, 0($t0)
        addi $t1, $t1, 1
        sw   $t1, 0($t0)
        move $v0, $a0
        blt  $a0, 2, fibret  # n < 2: return n
        addi $sp, $sp, -12
        sw   $ra, 8($sp)
        sw   $s0, 4($sp)
        sw   $s1, 0($sp)
        move $s0, $a0        # n
        addi $a0, $s0, -1
        jal  fib
        move $s1, $v0        # fib(n - 1)
        addi $a0, $s0, -2
        jal  fib
        add  $v0, $s1, $v0
        lw   $s1, 0($sp)
        lw   $s0, 4($sp)
        lw   $ra, 8($sp)
        addi $sp, $sp, 12
fibret: jr   $ra
\`\`\`

The call count satisfies calls(n) = 1 + calls(n-1) + calls(n-2), which gives 177 for n = 10.`,
            },
            {
              slug: 'array-sum-function',
              title: 'A leaf function over an array',
              prompt:
                'Write `int sum(int *a, int n)` as a leaf function (no stack frame) that takes the array address in `$a0` and the length in `$a1`. Call it from `main` on `A: .word 1, 2, 3, 4` and on `B: .word -5, 7, -8`, and print both results separated by a space.',
              kind: 'coding',
              difficulty: 1,
              answer: `It prints \`10 -6\`. A leaf that uses only \`$t\`, \`$a\` and \`$v\` registers needs no frame:

\`\`\`
sum:    li   $v0, 0
loop:   blez $a1, done
        lw   $t0, 0($a0)
        add  $v0, $v0, $t0
        addi $a0, $a0, 4     # next element
        addi $a1, $a1, -1
        j    loop
done:   jr   $ra
\`\`\`

\`main\` does \`la $a0, A\`, \`li $a1, 4\`, \`jal sum\`, prints \`$v0\`, prints the space, then repeats with \`B\` and 3. Note that \`sum\` changes \`$a0\` and \`$a1\`: arguments are caller-saved too.`,
            },
          ],
          selfAssessment: [
            {
              question: 'What exactly does `jal fact` do, and why must a non-leaf function save `$ra`?',
              answerOutline:
                'It sets `$ra` to the address of the instruction after the `jal` and jumps to `fact`. A function that itself executes `jal` overwrites `$ra`, so it must save its own return address first.',
            },
            {
              question: 'State the caller-saved and callee-saved rules.',
              answerOutline:
                'Callee-saved (`$s0`-`$s7`, `$sp`, `$ra` for the caller): the called function restores them. Caller-saved (`$t`, `$a`, `$v`): any call may change them, so the caller keeps needed values elsewhere or saves them.',
            },
            {
              question: 'Draw the stack after `main` calls `fact(3)` and the recursion reaches `fact(1)`.',
              answerOutline:
                'Three frames of 8 bytes below the initial `$sp`, each holding a saved `$ra` and `$s0`: the outermost frame holds main\'s return address, the inner two hold the address after the recursive `jal`; `$sp` is 24 bytes below its starting value.',
            },
          ],
          quiz: [
            {
              question: 'At a call from `main`, `$sp` = 0x7fffeffc. Function `f` starts with `addi $sp, $sp, -12` and then calls `g`, which starts with `addi $sp, $sp, -8`. What is `$sp` inside `g` after its prologue?',
              options: ['0x7fffeff0', '0x7fffefe8', '0x7fffefe4', '0x7ffff010'],
              answer: 1,
              explanation:
                'The stack grows down: 0x7fffeffc - 12 - 8 = 0x7fffeffc - 0x14 = 0x7fffefe8. 0x7fffeff0 is only f\'s frame; 0x7ffff010 adds instead of subtracting.',
            },
            {
              question: 'A function keeps a value in `$t0`, executes `jal helper`, and then uses `$t0` again. `helper` follows the calling convention. What can it rely on?',
              options: [
                '`$t0` is unchanged, because `helper` must restore every register it uses',
                '`$t0` is unchanged, because `jal` saves the registers on the stack',
                'Nothing: `helper` may have overwritten `$t0`; the value should be in an `$s` register or saved on the stack around the call',
                'Only `$ra` can change across a call, so `$t0` is safe',
              ],
              answer: 2,
              explanation:
                '`$t` registers are caller-saved. The callee restores only `$s` registers, `$sp` and the return address; `jal` saves nothing except writing `$ra`.',
            },
          ],
        },
      ],
      project: {
        slug: 'hack-game',
        title: 'Project: a game in Hack assembly',
        description: `Write a complete interactive program in Hack assembly that runs on your Computer chip: for example a bouncing ball controlled by the arrow keys, a simple snake, or a reaction-time game. It must use the screen (drawing and erasing shapes), poll the keyboard, maintain state in RAM, and run at a playable speed in the CPU emulator. Measure its instruction count per frame and optimise the inner loop.`,
        deliverables: [
          'The .asm source with comments explaining the register usage and memory layout',
          'A test script that checks a known state after a fixed number of cycles',
          'A short write-up with the per-frame instruction count before and after optimisation',
        ],
        estimatedHours: 8,
        stretchGoals: ['Add a score display by writing a bitmap font routine'],
      },
    },
    {
      slug: 'assembler',
      title: 'The Assembler',
      description:
        'Crossing from hardware to software: the design of a two-pass assembler with a symbol table, its implementation in a language of your choice, and testing it against the reference (Project 6). Then MIPS machine code: the R, I and J formats, branch and jump encoding, pseudo-instructions and how a MIPS assembler resolves labels.',
      lessons: [
        {
          slug: 'assembler-design-and-symbols',
          title: 'Assembler design: parsing, encoding and the symbol table',
          summary:
            'What an assembler does, why symbols need two passes, and the module structure (parser, code, symbol table) that makes it a two-hour program instead of a two-day one.',
          estimatedMinutes: 90,
          objectives: [
            'Describe the translation from symbolic Hack to binary as a pipeline of parse, resolve, encode',
            'Explain why forward references to labels require a first pass',
            'Specify the Parser, Code and SymbolTable modules with their APIs',
            'Handle predefined symbols, labels and variables with the correct allocation rules',
          ],
          concepts: [
            'Assembler as translator (symbolic text to binary)',
            'Lexical conventions: whitespace, comments, labels',
            'Instruction encoding tables (comp, dest, jump)',
            'Symbol table: predefined, label, variable symbols',
            'Forward references and the two-pass algorithm',
            'Label addresses count instructions, not lines',
            'Variables allocated from RAM address 16',
            'Separation of concerns in a translator',
          ],
          explanation: `An **assembler** is the first piece of software in the stack, and it is simpler than it sounds: read a text file, strip comments and whitespace, turn each instruction into a 16-bit word, write the words out. Two things make it interesting: encoding tables and symbols.

**Encoding** is a lookup. The comp, dest and jump mnemonics map to fixed bit patterns given in chapter 4; a \`Code\` module with three functions, \`dest(mnemonic)\`, \`comp(mnemonic)\` and \`jump(mnemonic)\`, returning bit strings is all you need. A \`Parser\` module reads lines, classifies them as A-instruction, C-instruction or label pseudo-instruction, and exposes the fields (\`symbol\`, \`dest\`, \`comp\`, \`jump\`).

**Symbols** are where care is needed. There are three kinds. *Predefined* symbols (\`R0\`-\`R15\`, \`SCREEN\`, \`KBD\`, \`SP\`, \`LCL\`, \`ARG\`, \`THIS\`, \`THAT\`) have fixed addresses. *Labels* such as \`(LOOP)\` stand for the address of the *next instruction*; labels generate no code, so you must count instructions, not lines. *Variables* are any other symbol appearing in an A-instruction; the first time one is seen it is allocated the next free RAM address, starting at 16.

The problem is **forward references**: \`@END\` may appear before \`(END)\` is defined. The solution is **two passes**. Pass 1 only tracks the instruction counter and adds every label to the symbol table. Pass 2 translates, looking up labels, allocating variables on first use, and emitting binary. A single pass with backpatching is possible but harder; two passes are the idiomatic answer and the one you will meet again in linkers.

The MIPS assembler at the end of this module runs the same two passes. Its extra wrinkle is that one source line may expand into several machine instructions, so pass 1 must count words, not lines.

Design before coding. Write down the API of each module, the exact rules for symbol allocation, and three tricky test inputs (a label used before definition; a variable that looks like a label; a comment on the same line as an instruction). The next lesson implements it.`,
          resources: [
            {
              title: 'Nand2Tetris Chapter 6: Assembler',
              url: 'https://www.nand2tetris.org/course',
              type: 'textbook',
              cost: 'free',
              provider: 'Nand2Tetris',
              note: 'The chapter specifies the Parser, Code and SymbolTable APIs; follow them.',
              primary: true,
            },
            {
              title: 'Nand2Tetris Project 6: Assembler',
              url: 'https://www.nand2tetris.org/project06',
              type: 'problem-set',
              cost: 'free',
              provider: 'Nand2Tetris',
              note: 'Supplies test programs (Add, Max, Rect, Pong) in symbolic and symbol-less form.',
            },
            {
              title: 'Coursera Nand to Tetris Part I — Week 6 (Assembler)',
              url: 'https://www.coursera.org/learn/build-a-computer',
              type: 'course',
              cost: 'freemium',
              provider: 'Coursera',
            },
          ],
          exercises: [
            {
              slug: 'assemble-by-hand',
              title: 'Two-pass assembly by hand',
              prompt:
                'Take Max.asm from Project 6. Perform pass 1 by hand: list every label with its instruction address. Then perform pass 2 for the first ten instructions, listing symbol lookups and variable allocations. Compare your binary with Max.hack.',
              kind: 'problem',
              difficulty: 1,
            },
            {
              slug: 'assembler-design-doc',
              title: 'Write the design document',
              prompt:
                'Write a one-page design for your assembler: module APIs, the symbol-table rules, error handling (what happens on an unknown mnemonic?), and ten test cases with expected binary output, including one with a forward reference and one with a variable named like a label but never defined as one.',
              kind: 'writing',
              difficulty: 1,
            },
            {
              slug: 'symbol-table-edge-cases',
              title: 'Symbol table edge cases',
              prompt:
                'Decide and justify: what should your assembler do with @16 vs @x when x is the first variable; with a label defined twice; with @R16 (not predefined); with a label (3abc) that starts with a digit. Write a tiny test program for each and state the expected behaviour (binary output or error).',
              kind: 'problem',
              difficulty: 2,
            },
          ],
          selfAssessment: [
            {
              question: 'Why does the assembler need two passes?',
              answerOutline:
                'A jump may reference a label defined later in the file; pass 1 records label addresses so pass 2 can resolve forward references.',
            },
            {
              question: 'What address does a label get, and what is the common off-by-one mistake?',
              answerOutline:
                'The address of the next real instruction. Counting file lines (including comments, blanks and the label line itself) instead of instructions gives wrong addresses.',
            },
            {
              question: 'How are variables allocated?',
              answerOutline:
                'Any unseen symbol in an A-instruction that is not a label or predefined symbol gets the next free RAM address starting at 16, in order of first appearance.',
            },
          ],
        },
        {
          slug: 'building-the-assembler',
          title: 'Building the assembler',
          summary:
            'Implementing the Hack assembler in a language of your choice, module by module, first without symbols and then with the full symbol table.',
          estimatedMinutes: 180,
          objectives: [
            'Implement the Parser, Code and SymbolTable modules and the two-pass driver',
            'Produce byte-identical .hack output to the reference assembler for all supplied programs',
            'Structure the program so each module is unit-testable',
            'Give useful error messages with line numbers for malformed input',
          ],
          concepts: [
            'Incremental development: symbol-less version first',
            'Unit tests for the Code tables',
            'String cleaning: comments, whitespace, blank lines',
            'Instruction counter vs line counter',
            'Formatting 16-bit binary strings (zero padding)',
            'Error reporting with line numbers',
            'Diffing output against a reference',
          ],
          explanation: `Build the assembler in two stages, exactly as chapter 6 recommends. **Stage 1** handles programs without symbols (the \`*L.asm\` files in Project 6, where labels and variables have been replaced by numbers). This exercises the Parser and Code modules and the output formatting without the symbol table. **Stage 2** adds the SymbolTable and the first pass.

Keep the modules honest. \`Parser\` should expose something like \`has_more_lines()\`, \`advance()\`, \`instruction_type()\`, \`symbol()\`, \`dest()\`, \`comp()\`, \`jump()\`. \`Code\` is three dictionaries. \`SymbolTable\` is a dictionary with \`add_entry\`, \`contains\` and \`get_address\`, pre-populated with the predefined symbols. The driver runs pass 1 (count instructions, record labels), rewinds, and runs pass 2 (translate, allocate variables, write output). Write unit tests for \`Code\` first: a wrong bit in the comp table is the most common bug and the hardest to spot by eye.

**Details that bite.** Comments can appear after an instruction on the same line (\`D=M // load\`); strip from \`//\` onward before anything else. A-instruction values must be formatted as 15-bit zero-padded binary with a leading 0. The dest field can be empty (\`0;JMP\`) and so can the jump field (\`D=M\`); the Code tables must map the empty mnemonic to \`000\`. A label line does not advance the instruction counter. An instruction like \`M=M+1;JGT\` is legal.

Test by **diffing**: run your assembler on each supplied \`.asm\`, diff against the supplied \`.hack\`, and demand zero differences. Pong.asm has over 28,000 lines and will find any residual bug. Finally add error handling: an unknown mnemonic or an undefined behaviour should print the line number and the offending text, not a stack trace.

When this works, you have written the first translator of the software hierarchy. The Compilers subject continues from here with a VM translator and a compiler for a Java-like language that targets this very assembler.`,
          resources: [
            {
              title: 'Nand2Tetris Project 6: Assembler',
              url: 'https://www.nand2tetris.org/project06',
              type: 'problem-set',
              cost: 'free',
              provider: 'Nand2Tetris',
              primary: true,
            },
            {
              title: 'Nand2Tetris Software — reference assembler',
              url: 'https://www.nand2tetris.org/software',
              type: 'tool',
              cost: 'free',
              provider: 'Nand2Tetris',
              note: 'Use the supplied assembler to generate reference .hack files for your own test programs.',
            },
            {
              title: 'Nand2Tetris Chapter 6: Assembler',
              url: 'https://www.nand2tetris.org/course',
              type: 'textbook',
              cost: 'free',
              provider: 'Nand2Tetris',
            },
          ],
          exercises: [
            {
              slug: 'stage-1-assembler',
              title: 'Symbol-less assembler',
              prompt:
                'Implement the Parser and Code modules and a driver that assembles AddL.asm, MaxL.asm, RectL.asm and PongL.asm. Diff your output against the supplied .hack files; all four must match exactly. Include unit tests that check every entry of the comp, dest and jump tables.',
              kind: 'coding',
              difficulty: 2,
            },
            {
              slug: 'stage-2-assembler',
              title: 'Full assembler with symbols',
              prompt:
                'Add the SymbolTable and the two-pass driver. Assemble Add.asm, Max.asm, Rect.asm and Pong.asm and diff against the .hack files. Then assemble your own Project 4 programs and your module-project game, run the output in the CPU emulator, and confirm identical behaviour to the reference assembler\'s output.',
              kind: 'coding',
              difficulty: 2,
            },
            {
              slug: 'assembler-error-messages',
              title: 'Error handling and a fuzz test',
              prompt:
                'Write five malformed programs (unknown comp mnemonic, missing closing parenthesis, @ followed by nothing, dest with an illegal letter, constant larger than 32767) and make your assembler report each with the line number. Then write a fuzzer that randomly mutates one character of Pong.asm 200 times and confirm your assembler never crashes with an unhandled exception.',
              kind: 'coding',
              difficulty: 3,
            },
          ],
          selfAssessment: [
            {
              question: 'Why implement the symbol-less version first?',
              answerOutline:
                'It isolates parsing and encoding bugs from symbol-resolution bugs; supplied *L.asm files give exact references to diff against.',
            },
            {
              question: 'Which table is most error-prone and how do you test it?',
              answerOutline:
                'The comp table (28 entries, 7 bits each). Unit-test every entry against the chapter 4 specification, and diff Pong.hack which uses nearly all of them.',
            },
            {
              question: 'What must the Code module return for an empty dest or jump field?',
              answerOutline:
                '000 in each case; the fields are optional in C-instructions.',
            },
          ],
        },
        {
          slug: 'testing-and-the-hack-toolchain',
          title: 'Testing, the Hack toolchain and what comes next',
          summary:
            'Closing the loop: assembling your own programs, running them on your own CPU, and seeing how VM translators, compilers and operating systems stack on top.',
          estimatedMinutes: 90,
          objectives: [
            'Run a program through assembler, CPU emulator and your HDL Computer and verify identical results',
            'Write end-to-end tests that automate the assemble-run-compare cycle',
            'Describe the layers above the assembler in the Nand2Tetris stack (VM, compiler, OS) and in a real system',
            'Explain how a linker and loader generalise the assembler\'s symbol table',
          ],
          concepts: [
            'End-to-end test: source, binary, expected RAM state',
            'Golden files and regression tests',
            'Toolchain: assembler, VM translator, compiler',
            'Virtual machine abstraction (stack machine)',
            'Linker: symbol resolution across files',
            'Loader: placing a binary in memory',
            'Relocation and why real binaries are not fixed-address',
          ],
          explanation: `You now own every layer from NAND to a running program. Before moving on, make the pipeline reproducible. An **end-to-end test** takes a \`.asm\` file, assembles it with your assembler, runs the binary in the CPU emulator (or in your HDL Computer via a \`.tst\` script that loads the ROM), and compares selected RAM words against expected values. Automate this with a script and keep the expected outputs as **golden files**; when you later optimise the assembler or change the CPU, the tests tell you instantly whether you broke anything. This is exactly how real toolchains are tested.

Now look up. Nand2Tetris Part II builds a **VM translator** that turns stack-machine code into Hack assembly, then a **compiler** from the Jack language to VM code, then an operating system written in Jack. Each layer is a translator whose output is the previous layer's input, and each exists to make the layer above simpler: nobody wants to write Pong in assembly. The Compilers subject covers these in depth.

In real systems the assembler's symbol table grows into the **linker**. A program is compiled as several object files, each with its own symbols; the linker merges them, resolves references across files (the forward-reference problem again, now across files), and lays everything out in memory. Because the final address is not known at assembly time, object code is **relocatable**: it carries a list of places that must be patched once the address is chosen. The **loader** (part of the OS) copies the result into memory and jumps to its entry point. Hack has none of this because programs are fixed at ROM address 0, but the systems-programming toolchain module covers linking in detail.

MIPS makes relocation visible. \`la $a0, msg\` assembles to \`lui\` and \`ori\`, whose immediates are the upper and lower halves of msg's address; in an object file those two fields are left as relocations, \`%hi(msg)\` and \`%lo(msg)\`, which the linker fills in once it has placed the data. The last lesson of this module encodes MIPS instructions by hand.

Finish Part I of the Coursera course if you have been following it, then move on: module 6 asks why real CPUs are a thousand times faster than the one you just built.`,
          resources: [
            {
              title: 'Nand2Tetris Part II (Coursera): From Nand to Tetris, VM translator to OS',
              url: 'https://www.coursera.org/learn/nand2tetris2',
              type: 'course',
              cost: 'freemium',
              provider: 'Coursera',
              note: 'The software half of the course; a preview of what the Compilers subject does.',
            },
            {
              title: 'Nand2Tetris Project 7: Virtual Machine I (Stack Arithmetic)',
              url: 'https://www.nand2tetris.org/project07',
              type: 'problem-set',
              cost: 'free',
              provider: 'Nand2Tetris',
              note: 'Read the overview to see what the layer above the assembler looks like.',
              primary: true,
            },
            {
              title: 'Linkers and Loaders (John R. Levine) — free online edition',
              url: 'https://www.iecc.com/linker/',
              type: 'textbook',
              cost: 'free',
              provider: 'John R. Levine',
              note: 'Chapter 1 explains relocation and symbol resolution in a few pages.',
            },
          ],
          exercises: [
            {
              slug: 'end-to-end-test-harness',
              title: 'An end-to-end test harness',
              prompt:
                'Write a script that, for every .asm in a tests directory, assembles it with your assembler, runs the resulting .hack in the Nand2Tetris CPU emulator in batch mode via a generated .tst script, and compares RAM[0..15] to a golden JSON file. Include at least six programs. Make one test fail on purpose and confirm the script reports it.',
              kind: 'coding',
              difficulty: 2,
            },
            {
              slug: 'run-on-hdl-computer',
              title: 'Run your program on your HDL computer',
              prompt:
                'Load one of your own assembled programs into ROM32K in the hardware simulator via a .tst script, run it for enough cycles to finish, and check the output in RAM. Measure how long the hardware simulator takes vs the CPU emulator for the same program and explain the difference in terms of what each tool simulates.',
              kind: 'coding',
              difficulty: 2,
            },
            {
              slug: 'relocation-thought-experiment',
              title: 'Relocatable Hack',
              prompt:
                'Suppose two Hack programs, each with labels and variables, must be concatenated into one ROM image and share RAM. List every kind of address that must change when the second program is placed after the first, propose a format for a relocatable .hack file that records those places, and write a small "linker" that combines two of your assembler\'s outputs correctly.',
              kind: 'coding',
              difficulty: 3,
            },
          ],
          selfAssessment: [
            {
              question: 'What is a golden-file regression test and why is it valuable for a toolchain?',
              answerOutline:
                'A stored expected output compared against current output on every change; it catches unintended behaviour changes immediately and cheaply.',
            },
            {
              question: 'How does a linker generalise the assembler\'s symbol table?',
              answerOutline:
                'It resolves symbols across multiple object files, merging their symbol tables and patching references once final addresses are assigned.',
            },
            {
              question: 'Why is object code relocatable in real systems but not in Hack?',
              answerOutline:
                'Hack programs always start at ROM address 0; real programs are placed at addresses chosen at link or load time, so absolute addresses must be patched.',
            },
          ],
        },
        {
          slug: 'mips-machine-code-and-assembler',
          title: 'MIPS machine code: R, I and J formats and the MIPS assembler',
          summary:
            'How every MIPS instruction becomes one 32-bit word in one of three formats, how branch and jump targets are encoded, and what a MIPS assembler adds to the two-pass design you built for Hack: pseudo-instruction expansion and address halves.',
          estimatedMinutes: 120,
          objectives: [
            'Encode and decode R-, I- and J-format MIPS instructions by hand, in binary and hex',
            'Compute PC-relative branch offsets and pseudo-direct jump fields from label addresses',
            'Explain why the register fields sit in the same bits in every format',
            'Describe the two passes of a MIPS assembler, including how pass 1 sizes pseudo-instructions',
          ],
          concepts: [
            'R-format: op rs rt rd shamt funct',
            'I-format: op rs rt immediate',
            'J-format: op and a 26-bit address',
            'opcode 0 + funct selects R-type operations',
            'Assembly operand order vs field order',
            'Branch offset = (target − (PC + 4)) / 4',
            'Jump field = target bits 27-2',
            'Pseudo-instructions expand to 1-3 words',
            'Relocation: %hi and %lo of an address',
          ],
          explanation: `Every MIPS instruction is one 32-bit word, and the 6-bit **opcode** in bits 31-26 says which of three formats the rest uses:

| Format | Fields (width in bits) | Used by |
|---|---|---|
| R | op (6), rs (5), rt (5), rd (5), shamt (5), funct (6) | register-register ALU operations, shifts, \`jr\`, \`syscall\` |
| I | op (6), rs (5), rt (5), immediate (16) | immediates, loads and stores, \`beq\`/\`bne\`, \`lui\` |
| J | op (6), address (26) | \`j\`, \`jal\` |

All R-type instructions have opcode 0 and are told apart by **funct** (\`add\` is 0x20, \`sub\` 0x22, \`and\` 0x24, \`or\` 0x25, \`slt\` 0x2a, \`sll\` 0x00, \`jr\` 0x08). Watch the order: assembly writes the destination first, but the word holds rs, rt, rd. So \`add $t0, $s1, $s2\` has rs = 17 (\`$s1\`), rt = 18 (\`$s2\`), rd = 8 (\`$t0\`):

$$\\underbrace{000000}_{\\text{op}}\\,\\underbrace{10001}_{\\text{rs}}\\,\\underbrace{10010}_{\\text{rt}}\\,\\underbrace{01000}_{\\text{rd}}\\,\\underbrace{00000}_{\\text{shamt}}\\,\\underbrace{100000}_{\\text{funct}} = \\texttt{0x02324020}$$

In the I-format, **rt** is the destination of loads and immediates but a *source* for stores and \`beq\`: \`lw $t0, 32($s3)\` is op 0x23, rs = 19, rt = 8, immediate 32, giving 0x8E680020. The register fields sit in the same bits in every format, so the hardware can start reading the register file before it has finished decoding the opcode; the datapath lesson in module 6 relies on this. Hack, with two formats told apart by bit 15, made the same kind of choice.

**Branch targets** are PC-relative and counted in words: if taken, the next PC is $\\text{PC} + 4 + 4 \\times \\text{imm}$, with the immediate sign-extended. A \`beq\` at 0x00400008 that targets 0x00400020 stores $(\\texttt{0x20} - \\texttt{0x0C}) / 4 = 5$; a loop branching backwards stores a negative number. **Jumps** store bits 27-2 of the target in the 26-bit field; the top four bits come from PC + 4 and the low two are 00, because instructions are word-aligned. So \`jal\` to 0x00400040 stores 0x0100010 and encodes as 0x0C100010.

\`\`\`interactive
mips-encode
{"title": "Encode and decode MIPS instructions", "value": "add $t0, $s1, $s2", "pc": 4194320, "labels": {"loop": 4194304, "done": 4194336}, "presets": ["add $t0, $s1, $s2", "lw $t0, 32($s3)", "addi $t0, $t0, -1", "beq $t0, $zero, done", "bne $t1, $zero, loop", "j loop", "sll $t1, $t2, 4", "li $t0, 0x12345678", "0x8E680020"], "caption": "The instruction sits at 0x00400010. beq to done (0x00400020) stores 3, since (0x20 − 0x14) / 4 = 3, while bne back to loop stores −5 (0xfffb). addi with −1 shows the 16-bit two's complement 0xffff. li with a large constant is a pseudo-instruction: two words, lui then ori through $at. Type 0x8E680020 to decode a word, then encode sw $ra, 4($sp) and check your answer to the exercise."}
\`\`\`

The **MIPS assembler** is your Hack assembler with two additions. Pass 1 walks the source, assigns every label its address, and lays out \`.data\` from 0x10010000 (aligning each \`.word\` to a multiple of 4). Because pseudo-instructions expand to one, two or three real instructions, pass 1 must already know each expansion's size: \`la\` is always two words, while \`li\` is one or two depending on the constant. Pass 2 encodes: register names become numbers, branch labels become offsets from PC + 4, jump labels become 26-bit fields, and \`la $a0, msg\` becomes \`lui $at, hi\` and \`ori $a0, $at, lo\` with the two halves of msg's address. In a real toolchain those halves are not known until link time, so the assembler emits **relocations** (\`%hi(msg)\`, \`%lo(msg)\`) that the linker patches, the same idea as the relocatable Hack exercise in the previous lesson.

MARS can dump the machine code of any program (File, Dump Memory), which gives you reference output to diff against, exactly as you diffed \`.hack\` files.`,
          resources: [
            {
              title: 'Assemblers, Linkers, and the SPIM Simulator (Patterson and Hennessy, Appendix A)',
              url: 'https://pages.cs.wisc.edu/~larus/HP_AppA.pdf',
              type: 'textbook',
              cost: 'free',
              provider: 'James Larus / Morgan Kaufmann',
              note: 'Sections A.1-A.4 on assemblers, two passes and relocation; A.10 gives the opcode and funct of every instruction.',
              primary: true,
            },
            {
              title: 'MARS: MIPS Assembler and Runtime Simulator',
              url: 'https://dpetersanderson.github.io/',
              type: 'tool',
              cost: 'free',
              provider: 'Missouri State University',
              note: 'The execute view lists the machine code of every instruction; File, Dump Memory writes it out in hex.',
            },
            {
              title: 'Computer Organization and Design, MIPS Edition (Patterson and Hennessy)',
              url: 'https://shop.elsevier.com/books/computer-organization-and-design-mips-edition/patterson/978-0-12-820109-1',
              type: 'textbook',
              cost: 'paid',
              provider: 'Elsevier',
              note: 'Sections 2.5 (representing instructions) and 2.10 (addressing for 32-bit immediates and branch targets). Free alternative: Appendix A above.',
            },
          ],
          exercises: [
            {
              slug: 'encode-mips-by-hand',
              title: 'Encode MIPS instructions by hand',
              prompt: 'Encode each instruction as a 32-bit word in hex. Write out the fields first. Check your answers with the encoder above.',
              kind: 'problem',
              difficulty: 1,
              parts: [
                { prompt: '`sub $s0, $t1, $t2`', answer: 'R-type: op 0, rs 9, rt 10, rd 16, shamt 0, funct 0x22, giving 0x012A8022.' },
                { prompt: '`addi $sp, $sp, -8`', answer: 'I-type: op 8, rs 29, rt 29, immediate 0xFFF8 (-8 in 16 bits), giving 0x23BDFFF8.' },
                { prompt: '`sw $ra, 4($sp)`', answer: 'I-type: op 0x2B, rs 29 (the base), rt 31 (the value stored), immediate 4, giving 0xAFBF0004.' },
                { prompt: '`beq $t0, $t1, L`, with the `beq` at 0x00400008 and `L` at 0x00400020', answer: 'Offset (0x00400020 - 0x0040000C) / 4 = 5. op 4, rs 8, rt 9, immediate 5, giving 0x11090005.' },
                { prompt: '`jal f`, with `f` at 0x00400040', answer: 'J-type: op 3, address field 0x00400040 >> 2 = 0x0100010, giving 0x0C100010.' },
              ],
            },
            {
              slug: 'decode-mips-by-hand',
              title: 'Decode machine words',
              prompt: 'Decode each word into MIPS assembly. Split it into fields by the opcode first.',
              kind: 'problem',
              difficulty: 2,
              parts: [
                { prompt: '0x8D090004', answer: 'op 0x23 = `lw`, rs 8, rt 9, immediate 4: `lw $t1, 4($t0)`.' },
                { prompt: '0x00084880', answer: 'op 0, funct 0 = `sll`, rt 8, rd 9, shamt 2: `sll $t1, $t0, 2`.' },
                { prompt: '0x1500FFFD, at address 0x0040000C', answer: 'op 5 = `bne`, rs 8, rt 0, immediate -3: `bne $t0, $zero, 0x00400004`, since 0x00400010 - 12 = 0x00400004.' },
                { prompt: '0x3C011001', answer: 'op 0x0F = `lui`, rt 1, immediate 0x1001: `lui $at, 0x1001`, the first half of an `la` for an address in 0x1001xxxx.' },
              ],
            },
            {
              slug: 'mini-mips-assembler',
              title: 'A two-pass assembler for a MIPS subset',
              prompt:
                'Adapt your Hack assembler into an assembler for `add`, `sub`, `and`, `or`, `slt`, `addi`, `lw`, `sw`, `beq`, `bne` and `j`, with labels and `#` comments, that writes one hex word per line with `.text` at 0x00400000. Test it on this program and compare with MARS or the encoder above:\n\n```\nmain:   addi $t0, $zero, 5\nloop:   add  $t1, $t1, $t0\n        addi $t0, $t0, -1\n        bne  $t0, $zero, loop\n        sw   $t1, 0($gp)\nend:    j    end\n```',
              kind: 'coding',
              difficulty: 3,
              answer: `Expected output:

\`\`\`
20080005
01284820
2108ffff
1500fffd
af890000
08100005
\`\`\`

Pass 1 gives \`loop\` = 0x00400004 and \`end\` = 0x00400014. The \`bne\` at 0x0040000C stores (0x00400004 - 0x00400010) / 4 = -3 = 0xFFFD; \`j end\` stores 0x00400014 >> 2 = 0x0100005. Build each word with shifts and ORs, for example \`(op << 26) | (rs << 21) | (rt << 16) | (imm & 0xFFFF)\`, and mask negative immediates to 16 bits.`,
            },
          ],
          selfAssessment: [
            {
              question: 'In which field is the destination register of `add` and of `lw`, and why do they differ?',
              answerOutline:
                '`add` writes rd (R-format); `lw` writes rt, because the I-format has no rd field. The datapath needs a multiplexer (RegDst) to choose between them.',
            },
            {
              question: 'How far can a `beq` reach, and how far can a `j`?',
              answerOutline:
                'A 16-bit signed word offset reaches about ±32K instructions (±128 KB) from PC + 4. `j` reaches any word address in the same 256 MB region, since the top 4 bits come from PC + 4.',
            },
            {
              question: 'Why must pass 1 of a MIPS assembler know the size of every pseudo-instruction?',
              answerOutline: 'Labels after a pseudo-instruction get addresses that depend on how many real words it expands to; `li` with a large constant is two words, with a small one only one.',
            },
          ],
          quiz: [
            {
              question: 'A `beq` at address 0x00400100 has the immediate field 0xFFFC. If the branch is taken, where does execution continue?',
              options: ['0x004000F0', '0x00400104', '0x004000F4', '0x0041000C'],
              answer: 2,
              explanation:
                '0xFFFC is -4 when sign-extended, and offsets count words: 0x00400104 + (-4 × 4) = 0x004000F4. 0x004000F0 measures from the branch itself instead of PC + 4; 0x0041000C treats the field as unsigned.',
            },
            {
              question: '`la $a0, msg` expands to `lui $at, hi` followed by `ori $a0, $at, lo`. Why `ori` and not `addi` for the low half?',
              options: [
                '`addi` sign-extends its immediate, so a low half of 0x8000 or more would subtract from the upper half; `ori` zero-extends and just fills in the low 16 bits',
                '`ori` executes faster than `addi`',
                '`addi` cannot use `$at` as a source register',
                '`lui` leaves garbage in the low half, which only `ori` can overwrite',
              ],
              answer: 0,
              explanation:
                '`lui` clears the low half, so OR-ing in a zero-extended 16-bit value builds the address exactly. With `addi`, a low half such as 0x8004 would be sign-extended to 0xFFFF8004 and the sum would be 0x10000 too small, unless the assembler adjusted the upper half.',
            },
            {
              question: 'In the machine word for `lw $t0, 8($sp)`, which field holds the number of `$t0`?',
              options: ['rd', 'rt', 'rs', 'immediate'],
              answer: 1,
              explanation:
                'I-format instructions have no rd field. For a load, rs holds the base register (`$sp`) and rt the destination (`$t0`); for `sw`, rt is the register whose value is stored.',
            },
          ],
        },
      ],
    },
    {
      slug: 'performance-pipelining-caches',
      title: 'Performance, Pipelining and Caches',
      description:
        'Why real processors are fast: measuring performance, RISC instruction sets, the single-cycle MIPS datapath, pipelining and its hazards in MIPS and RISC-V terms, the memory hierarchy and cache design, and a look at multicore and GPUs (Patterson and Hennessy chapter 4, MIT 6.004 and CS:APP chapters 4-6).',
      lessons: [
        {
          slug: 'measuring-performance',
          title: 'Measuring performance: the iron law and Amdahl',
          summary:
            'Execution time as instructions times CPI times cycle time, benchmarks, Amdahl\'s law, and how to measure real programs honestly.',
          estimatedMinutes: 90,
          objectives: [
            'State the iron law of processor performance and use it to compare design changes',
            'Apply Amdahl\'s law to predict the speedup from improving part of a workload',
            'Measure execution time and cycle counts of a C program with hardware counters',
            'Explain why MHz and MIPS alone are misleading and what benchmarks like SPEC do',
          ],
          concepts: [
            'Execution time = instructions x CPI x clock period',
            'CPI (cycles per instruction) and IPC',
            'Clock frequency vs work per cycle',
            'Amdahl\'s law: speedup limited by the unimproved fraction',
            'Benchmarks (SPEC CPU) and the danger of microbenchmarks',
            'Latency vs throughput',
            'Hardware performance counters (perf stat)',
            'Measurement noise and repeatability',
          ],
          explanation: `A computer architect has one objective function: **execution time**. The **iron law** factors it:

$$T = N_{\\text{instr}} \\times \\text{CPI} \\times t_{\\text{cycle}}$$

Instruction count depends on the ISA and the compiler; CPI on the microarchitecture (pipelining, caches, branch prediction); cycle time on the circuit design and technology. Every design decision moves these three against each other. A RISC ISA raises $N$ but lowers CPI and cycle time; a complex instruction lowers $N$ but may raise CPI. Your Hack CPU has CPI = 1 by construction and a long cycle time because the ALU and memory are on the critical path; real CPUs run at CPI well below 1 (several instructions per cycle) with a cycle time of tens of gate delays.

**Amdahl's law** governs any optimisation. If a fraction $f$ of execution time is sped up by a factor $s$, the overall speedup is

$$S = \\frac{1}{(1-f) + f/s}$$

With $f = 0.9$ and infinitely fast improvement, you gain at most $10\\times$. This is why making the common case fast is the architect's mantra, and why measuring *before* optimising is not optional.

\`\`\`interactive
function-explorer
{"title": "Amdahl's law: speedup S against the improvement factor s", "f": ["1/((1-f)+f/x)", "1/(1-f)"], "sliders": {"f": [0.9, 0, 1, 0.01]}, "view": [1, 40, 0, 20], "caption": "The horizontal axis is s, how much faster the improved fraction f of the run becomes; the solid curve is the overall speedup S and the second line is its ceiling 1/(1 − f). With f = 0.9 the curve flattens long before s = 40 and can never pass 10. Slide f to 0.6 for exercise (c) and read S at s = 4; then find how large f must be for S to reach 10 at s = 16 (exercise (d))."}
\`\`\`

**Measurement** is harder than it looks. Clock frequency says nothing about work per cycle, and MIPS compares instruction counts across incompatible ISAs. Standard benchmark suites (SPEC CPU) run real programs and report geometric means. On your own machine, use \`perf stat\` on Linux to read hardware counters: cycles, instructions (so IPC), cache misses, branch mispredictions. Run each measurement several times, report the median and spread, pin the CPU frequency if you can, and be suspicious of any result that differs by less than the noise.

Read the first part of CS:APP chapter 5 (or the 15-213 slides on program optimisation) and MIT 6.004's lecture on performance, then do the measurement exercise: it is the baseline for everything in this module.`,
          resources: [
            {
              title: 'MIT 6.004 (OCW) — Lecture notes on performance measures and pipelining',
              url: 'https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/',
              type: 'lecture',
              cost: 'free',
              provider: 'MIT OpenCourseWare',
              note: 'See the "Pipelining the Beta/RISC-V" lectures for latency vs throughput and the iron law.',
              primary: true,
            },
            {
              title: 'CMU 15-213 — Code optimisation lecture slides',
              url: 'https://www.cs.cmu.edu/~213/',
              type: 'lecture',
              cost: 'free',
              provider: 'Carnegie Mellon University',
              note: 'Covers CPE (cycles per element) measurement methodology used in the exercises.',
            },
            {
              title: 'perf: Linux profiling with performance counters (kernel wiki)',
              url: 'https://perf.wiki.kernel.org/index.php/Main_Page',
              type: 'documentation',
              cost: 'free',
              provider: 'kernel.org',
              note: 'The perf stat section; use it to read cycles, instructions, cache-misses and branch-misses.',
            },
            {
              title: 'Computer Organization and Design, RISC-V Edition (Patterson and Hennessy)',
              url: 'https://shop.elsevier.com/books/computer-organization-and-design-risc-v-edition/patterson/978-0-12-820331-6',
              type: 'textbook',
              cost: 'paid',
              provider: 'Elsevier',
              note: 'Chapter 1.6 on performance. Paid; the MIT 6.004 lectures are the free alternative for this module.',
            },
          ],
          exercises: [
            {
              slug: 'iron-law-problems',
              title: 'Iron law and Amdahl problems',
              prompt:
                'A program runs 2 billion instructions at CPI 1.5 on a 3 GHz CPU. (a) Execution time? (b) A new compiler cuts instructions by 20% but raises CPI to 1.7: faster or slower? (c) 60% of time is in a loop that a SIMD rewrite speeds up 4x: overall speedup? (d) What fraction must be parallelisable for 16 cores to give 10x? Show working.',
              kind: 'problem',
              difficulty: 1,
            },
            {
              slug: 'perf-stat-baseline',
              title: 'Measure a real program with hardware counters',
              prompt:
                'Write a C program that sums a 100-million-element int array, compile with -O0 and -O2, and run each five times under perf stat -e cycles,instructions,cache-misses,branch-misses (or the equivalent on your platform). Report median cycles, instructions, IPC and the run-to-run spread. Explain the change in instruction count and in IPC between -O0 and -O2 using the iron law.',
              kind: 'coding',
              difficulty: 2,
              hint: 'On macOS use Instruments or clang -O2 with time; on Windows use WSL2 for perf.',
            },
            {
              slug: 'hack-cpu-performance',
              title: 'Apply the iron law to your Hack CPU',
              prompt:
                'Using the instruction count of your Mult program (from module 4), CPI = 1, and the clock-period estimate from the sequential-logic lesson, compute the execution time of Mult for R0=100, R1=200. Then estimate how a hardware multiply instruction (1 instruction, but say 4 cycles) would change N, CPI and T.',
              kind: 'problem',
              difficulty: 2,
            },
          ],
          selfAssessment: [
            {
              question: 'State the iron law and say which design layer controls each factor.',
              answerOutline:
                'T = instructions x CPI x cycle time. ISA/compiler control instruction count; microarchitecture controls CPI; circuits/technology control cycle time.',
            },
            {
              question: 'If 80% of a program can be sped up 10x, what is the maximum overall speedup?',
              answerOutline:
                '1 / (0.2 + 0.8/10) = 1 / 0.28 = 3.57x.',
            },
            {
              question: 'Why is clock frequency alone a poor measure of performance?',
              answerOutline:
                'It ignores work per cycle (IPC) and instruction count; a slower clock with higher IPC or fewer instructions can be faster.',
            },
          ],
        },
        {
          slug: 'instruction-set-design-and-risc-v',
          title: 'Instruction set design and RISC-V',
          summary:
            'From Hack to a real ISA: registers, addressing modes, instruction formats, calling conventions, and the RISC philosophy as embodied by RISC-V.',
          estimatedMinutes: 120,
          objectives: [
            'Read and write simple RISC-V assembly (RV32I) including loads, stores, branches and calls',
            'Explain the RISC design principles and contrast them with CISC',
            'Decode a RISC-V instruction into its format fields (R, I, S, B, U, J)',
            'Describe the register calling convention and why it exists',
          ],
          concepts: [
            'General-purpose register file (32 registers)',
            'Load/store architecture',
            'Instruction formats and fixed-width encoding',
            'Immediate values and sign extension',
            'Addressing modes (register + offset)',
            'Calling convention: caller/callee-saved, a0-a7, ra, sp',
            'RISC vs CISC',
            'Pseudo-instructions and the assembler',
          ],
          explanation: `Hack has two registers and two instruction types; a real ISA has to serve compilers, operating systems and performance. **RISC-V** is the ideal second ISA: open, clean, and used in both MIT 6.004 and modern textbooks.

The **RISC** idea is to keep instructions simple and regular so that hardware can execute them in a pipeline at one per cycle. RV32I has 32 registers of 32 bits (\`x0\` is hardwired to zero, a trick that eliminates many special cases), fixed 32-bit instructions, and a strict **load/store** rule: only \`lw\`/\`sw\` and friends touch memory; arithmetic works on registers. Compare x86, where \`add [rax], rbx\` reads and writes memory in one instruction. The RISC trade-off is more instructions (higher $N$) for lower CPI and cycle time; decoding is trivial, and the pipeline (next lesson) is uniform.

Instructions come in six **formats** (R, I, S, B, U, J) that put the register fields in the same bit positions wherever they appear, so the decoder can start fetching register operands before it knows the opcode. Immediates are scattered across the word in ways that look bizarre but keep the sign bit in position 31 for every format, so sign-extension needs no decoding. Study the encoding table until you can explain why.

A **calling convention** is a social contract on top of the ISA: arguments in \`a0\`-\`a7\`, return value in \`a0\`, return address in \`ra\`, stack pointer \`sp\`; \`s\` registers are callee-saved, \`t\` registers caller-saved. The compiler and every library agree on it, which is what makes separately compiled code link. Writing a recursive function in assembly, with a proper stack frame, teaches more about function calls than any amount of C.

If you learned MIPS in module 4, RISC-V will feel familiar: it is a close cousin, and Patterson and Hennessy have written their textbook for both. The registers are renamed (\`$zero\`, \`$t0\`, \`$a0\`, \`$sp\`, \`$ra\` become \`x0\`, \`t0\`, \`a0\`, \`sp\`, \`ra\`), and three MIPS features are gone: the branch delay slot (next lesson), the HI and LO registers (RISC-V's \`mul\` and \`div\` write ordinary registers), and the trapping \`add\`. RISC-V also has real \`blt\` and \`bge\` instructions, so the \`slt\`-plus-branch pairs disappear, and its instruction formats split the immediate differently, as described above.

Use the RISC-V ISA manual as reference and Ripes, a visual simulator, to run code and watch registers. Compare your experience of Hack assembly: notice how much easier address arithmetic becomes with 31 usable registers.`,
          resources: [
            {
              title: 'The RISC-V Instruction Set Manual, Volume I: Unprivileged ISA',
              url: 'https://github.com/riscv/riscv-isa-manual',
              type: 'documentation',
              cost: 'free',
              provider: 'RISC-V International',
              note: 'Chapter 2 (RV32I base integer ISA) and the instruction encoding tables.',
              primary: true,
            },
            {
              title: 'Ripes — visual RISC-V simulator with pipeline and cache views',
              url: 'https://github.com/mortbopet/Ripes',
              type: 'tool',
              cost: 'free',
              provider: 'Morten Borup Petersen',
              note: 'Write RV32I assembly, step it, and later watch the 5-stage pipeline and cache simulations.',
            },
            {
              title: 'MIT 6.004 (OCW) — Instruction set architecture lectures',
              url: 'https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/',
              type: 'lecture',
              cost: 'free',
              provider: 'MIT OpenCourseWare',
              note: 'Lectures on the RISC-V ISA, assembly and compiling procedures.',
            },
            {
              title: 'Compiler Explorer',
              url: 'https://godbolt.org/',
              type: 'interactive',
              cost: 'free',
              provider: 'Matt Godbolt',
              note: 'Compile C to RISC-V (rv32gc) or x86-64 assembly and compare instruction counts.',
            },
          ],
          exercises: [
            {
              slug: 'riscv-decode',
              title: 'Decode RISC-V instructions by hand',
              prompt:
                'Decode the 32-bit words 0x00A50533, 0xFF010113, 0x00812E23 and 0xFE0718E3 into RV32I assembly, identifying the format and every field. Then encode add x5, x6, x7; lw x10, 8(x2); and beq x1, x0, -16. Check with Ripes or an online assembler.',
              kind: 'problem',
              difficulty: 2,
            },
            {
              slug: 'recursive-factorial-riscv',
              title: 'Recursive factorial with a proper stack frame',
              prompt:
                'Write fact(n) in RV32I assembly as a recursive function that follows the calling convention (saves ra and the argument on the stack, restores them, returns in a0). Run fact(10) in Ripes and verify 3628800. Then compile the same function in C with Compiler Explorer at -O1 and compare instruction counts and stack usage.',
              kind: 'coding',
              difficulty: 2,
            },
            {
              slug: 'risc-vs-cisc-count',
              title: 'Count instructions: RISC-V vs x86-64',
              prompt:
                'Take a 20-line C function (string copy, or a dot product) and compile it in Compiler Explorer for rv32gc and x86-64 at -O2. Count static instructions and estimate dynamic instructions for an input of length 1000. Explain two specific places where x86 uses one instruction and RISC-V uses several, and one where the reverse holds.',
              kind: 'data-analysis',
              difficulty: 2,
            },
          ],
          selfAssessment: [
            {
              question: 'What does "load/store architecture" mean and why does it help pipelining?',
              answerOutline:
                'Only load/store instructions access memory; ALU ops use registers only. Every instruction then has a uniform, predictable path through the pipeline.',
            },
            {
              question: 'Why is x0 hardwired to zero?',
              answerOutline:
                'Many operations (move, negate, compare with zero, nop, discard result) become ordinary instructions with x0 as an operand, simplifying the ISA.',
            },
            {
              question: 'What is the difference between caller-saved and callee-saved registers?',
              answerOutline:
                'Caller-saved (t registers) may be clobbered by a call, so the caller saves them if needed; callee-saved (s registers) must be preserved by the called function.',
            },
          ],
        },
        {
          slug: 'mips-single-cycle-datapath',
          title: 'The MIPS single-cycle datapath and its control',
          summary:
            'The datapath that executes MIPS `add`, `lw`, `sw`, `beq` and `j` in one clock cycle, the control unit that decodes the opcode into multiplexer selects and write enables, a comparison with the Hack CPU, and why the slowest instruction sets the clock.',
          estimatedMinutes: 120,
          objectives: [
            'Trace R-type, `lw`, `sw`, `beq` and `j` instructions through the single-cycle MIPS datapath',
            'Give the value of every main control signal (RegDst, ALUSrc, MemtoReg, RegWrite, MemRead, MemWrite, Branch, ALUOp) for an instruction',
            'Contrast MIPS decoding (opcode to control unit, funct to ALU control) with the Hack CPU, whose instruction bits are the control bits',
            'Compute the clock period of a single-cycle design from component latencies and explain why it motivates pipelining',
          ],
          concepts: [
            'Datapath elements: PC, instruction memory, register file, ALU, data memory',
            'Register file: two read ports (rs, rt), one write port',
            'Sign extension of the 16-bit immediate',
            'Branch target = PC + 4 + (imm << 2)',
            'Multiplexers chosen by control signals',
            'Main control decodes the opcode; ALU control decodes funct',
            'Don\'t-care (X) control values',
            'Critical path: the load instruction',
          ],
          explanation: `Your Hack CPU executed every instruction in one clock cycle, with its control bits read almost directly from the instruction. The **single-cycle MIPS datapath** of Patterson and Hennessy (and the one UIUC's CS 233 has you build in Verilog) is the same idea with a richer instruction set. Its parts are a **PC**; an **instruction memory**; a **register file** with two read ports, addressed by the rs and rt fields, and one write port; a **sign-extender** for the 16-bit immediate; an **ALU**; a **data memory**; two adders for PC + 4 and the branch target; and multiplexers that choose between paths.

Follow each kind of instruction through it:

- **R-type** (\`add $t0, $s1, $s2\`): read rs and rt, the ALU combines them, the result is written to rd.
- **\`lw\`**: read rs, the ALU adds the sign-extended offset, data memory is read at that address, and the value is written to **rt**.
- **\`sw\`**: read rs and rt, the ALU computes the address, and rt's value is written to data memory. No register is written.
- **\`beq\`**: read rs and rt, the ALU subtracts, and if its Zero output is 1 the next PC is PC + 4 + (imm << 2).
- **\`j\`**: the next PC is the top four bits of PC + 4, then the 26-bit field, then 00.

A **control unit** turns the 6-bit opcode into the signals that steer this data:

| Signal | R-type | \`lw\` | \`sw\` | \`beq\` |
|---|---|---|---|---|
| RegDst | 1 | 0 | X | X |
| ALUSrc | 0 | 1 | 1 | 0 |
| MemtoReg | 0 | 1 | X | X |
| RegWrite | 1 | 1 | 0 | 0 |
| MemRead | 0 | 1 | 0 | 0 |
| MemWrite | 0 | 0 | 1 | 0 |
| Branch | 0 | 0 | 0 | 1 |
| ALUOp | 10 | 00 | 00 | 01 |

**RegDst** chooses the register written (rd for R-type, rt for \`lw\`), **ALUSrc** the ALU's second input (register rt or the immediate), and **MemtoReg** the value written back (ALU result or memory data). **ALUOp** tells a second, small **ALU control** unit to add (loads and stores), subtract (\`beq\`), or decode the funct field (R-type). An X is a *don't care*: for \`sw\`, RegWrite is 0, so whatever RegDst and MemtoReg select is thrown away. Choosing X lets the designer simplify the control logic.

Compare Hack. There the comp bits *are* the ALU control and the dest bits *are* the write enables, so the instruction needs almost no decoding. MIPS adds a decoding step, and in return the instruction format is regular and the same datapath serves dozens of instructions. A table like the one above is a truth table, so the control unit is combinational logic you could build from the gates of module 1, or write in Verilog as a \`case\` on the opcode.

**Timing.** Every instruction gets one clock period, so the period must cover the slowest instruction, \`lw\`: instruction memory, register read, ALU, data memory, register write. With Patterson and Hennessy's example latencies of 200, 100, 200, 200 and 100 ps, \`lw\` needs 800 ps, while an R-type needs only 600 and a \`beq\` 500, yet every instruction waits the full 800 ps. The next lesson cuts this path into five stages with registers between them, so that a new instruction can start every 200 ps.`,
          resources: [
            {
              title: 'Computer Organization and Design, MIPS Edition (Patterson and Hennessy)',
              url: 'https://shop.elsevier.com/books/computer-organization-and-design-mips-edition/patterson/978-0-12-820109-1',
              type: 'textbook',
              cost: 'paid',
              provider: 'Elsevier',
              note: 'Sections 4.1-4.4: building the datapath and the simple implementation scheme with its control table. The MIT lectures below are the free alternative.',
              primary: true,
            },
            {
              title: 'Digital Design and Computer Architecture, 2nd edition (Harris and Harris): slides, HDL examples and labs',
              url: 'https://pages.hmc.edu/harris/ddca/ddca2e/',
              type: 'textbook',
              cost: 'freemium',
              provider: 'David Harris and Sarah Harris',
              note: 'Free downloads for the MIPS edition of the book (lecture slides, HDL companion, labs). The book itself is paid; its chapter 7 builds this single-cycle MIPS processor and describes it in Verilog.',
            },
            {
              title: 'MIT 6.004 (OCW) — Designing a single-cycle processor',
              url: 'https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/',
              type: 'lecture',
              cost: 'free',
              provider: 'MIT OpenCourseWare',
              note: 'The same datapath and control design for a RISC ISA, with free lecture videos.',
            },
          ],
          exercises: [
            {
              slug: 'datapath-control-values',
              title: 'Control signals instruction by instruction',
              prompt: 'Give the main control signals (and what the ALU does) for each instruction in the single-cycle datapath. `addi` is not in the table above: work it out.',
              kind: 'problem',
              difficulty: 2,
              parts: [
                {
                  prompt: '`addi $t0, $t1, 5`',
                  answer: 'RegDst 0 (write rt), ALUSrc 1 (immediate), MemtoReg 0, RegWrite 1, MemRead 0, MemWrite 0, Branch 0; the ALU adds (ALUOp 00, as for loads).',
                },
                {
                  prompt: '`or $t0, $t1, $t2`',
                  answer: 'The R-type row: RegDst 1, ALUSrc 0, MemtoReg 0, RegWrite 1, no memory access, Branch 0, ALUOp 10. The ALU control sees funct 0x25 and selects OR.',
                },
                {
                  prompt: '`sw $t0, 8($s0)`',
                  answer: 'RegDst X, ALUSrc 1, MemtoReg X, RegWrite 0, MemRead 0, MemWrite 1, Branch 0, ALUOp 00: the ALU adds `$s0` + 8 to form the address.',
                },
                {
                  prompt: '`beq $t0, $t1, L` when `$t0` = `$t1`',
                  answer: 'RegWrite 0, MemWrite 0, ALUSrc 0, Branch 1, ALUOp 01: the ALU subtracts, Zero = 1, so Branch AND Zero selects PC + 4 + (imm << 2) as the next PC.',
                },
              ],
            },
            {
              slug: 'single-cycle-timing',
              title: 'Single-cycle clock period',
              prompt:
                'Assume instruction memory 200 ps, register read 100 ps, ALU 150 ps, data memory 200 ps and register write 50 ps; ignore multiplexers, adders and wires.',
              kind: 'problem',
              difficulty: 2,
              parts: [
                { prompt: 'How long does each class need: R-type, `lw`, `sw`, `beq`?', answer: 'R-type 200 + 100 + 150 + 50 = 500 ps; `lw` 200 + 100 + 150 + 200 + 50 = 700 ps; `sw` 200 + 100 + 150 + 200 = 650 ps; `beq` 200 + 100 + 150 = 450 ps.' },
                { prompt: 'What are the clock period and frequency of the single-cycle design?', answer: '700 ps, set by `lw`, which is about 1.43 GHz.' },
                {
                  prompt: 'For a mix of 25% `lw`, 10% `sw`, 45% R-type and 20% `beq`, what would the average time per instruction be if each could take only the time it needs?',
                  answer: '0.25 × 700 + 0.10 × 650 + 0.45 × 500 + 0.20 × 450 = 555 ps, so the fixed 700 ps clock wastes about 21%.',
                },
                {
                  prompt: 'A five-stage pipeline uses the slowest stage, 200 ps, as its clock. Ignoring hazards and pipeline-register overhead, what is the throughput gain over the single-cycle design?',
                  answer: '700 / 200 = 3.5 times as many instructions per second. Each instruction still takes 5 × 200 = 1000 ps from start to finish.',
                },
              ],
            },
            {
              slug: 'hack-vs-mips-cpu',
              title: 'Hack CPU versus MIPS datapath',
              prompt:
                'Write half a page comparing your Hack CPU (module 4) with the single-cycle MIPS datapath: how each decodes an instruction, where the operands come from, how memory is addressed, how the next PC is chosen, and which needs more control logic. End with one thing Hack does more simply and one thing MIPS does better.',
              kind: 'writing',
              difficulty: 2,
              answer:
                'Key points: Hack uses bit 15 to choose A- or C-instruction and uses the comp and dest bits directly as ALU control and write enables; MIPS decodes a 6-bit opcode in a control unit plus funct in an ALU control. Hack\'s operands are D and A or M; MIPS reads two of 32 registers. Hack addresses memory only through A; MIPS computes base + offset in the ALU. Hack jumps to A on a flag condition; MIPS chooses among PC + 4, a PC-relative branch target and a pseudo-direct jump. Hack is simpler to decode; MIPS has many registers and a regular format that serves many instructions with one datapath.',
            },
          ],
          selfAssessment: [
            {
              question: 'Why does the register file need two read ports but only one write port?',
              answerOutline: 'R-type and `beq` read two registers (rs, rt) in the same cycle; no MIPS instruction writes more than one register.',
            },
            {
              question: 'What does MemtoReg select, and why is it a don\'t-care for `sw` and `beq`?',
              answerOutline: 'Whether the register file is written with the ALU result (0) or the memory data (1). `sw` and `beq` have RegWrite = 0, so nothing is written.',
            },
            {
              question: 'Why is the single-cycle design wasteful, and what fixes it?',
              answerOutline: 'The clock must fit the slowest instruction (`lw`), so faster instructions idle for the rest of the cycle. Pipelining splits the path into stages so instructions overlap.',
            },
          ],
          quiz: [
            {
              question: 'With instruction memory 250 ps, register read 150 ps, ALU 200 ps, data memory 300 ps and register write 100 ps, what is the clock period of a single-cycle MIPS processor?',
              options: ['700 ps', '300 ps', '1200 ps', '1000 ps'],
              answer: 3,
              explanation:
                'The period must fit `lw`, which uses everything: 250 + 150 + 200 + 300 + 100 = 1000 ps. 700 ps is the R-type path (no data memory); 300 ps is the slowest single stage, which is the pipelined clock.',
            },
            {
              question: 'In the single-cycle datapath, what does ALUSrc = 1 select?',
              options: [
                'The sign-extended immediate as the ALU\'s second operand',
                'The data memory output as the value written to the register file',
                'rd rather than rt as the register to write',
                'The branch target as the next PC',
              ],
              answer: 0,
              explanation:
                'ALUSrc chooses between register rt (0) and the immediate (1), so it is 1 for `lw`, `sw` and `addi`. The second option is MemtoReg, the third RegDst, the fourth the branch select (Branch AND Zero).',
            },
          ],
        },
        {
          slug: 'pipelining-and-hazards',
          title: 'Pipelining and hazards',
          summary:
            'The five-stage pipeline, data and control hazards, forwarding, stalls and branch prediction: how a CPU executes nearly one instruction every cycle.',
          estimatedMinutes: 150,
          objectives: [
            'Explain the classic five-stage pipeline and why it raises throughput without lowering latency',
            'Identify data, control and structural hazards in an instruction sequence',
            'Describe forwarding (bypassing) and the load-use stall',
            'Explain static and dynamic branch prediction and compute the cost of a misprediction',
          ],
          concepts: [
            'Pipeline stages: IF, ID, EX, MEM, WB',
            'Latency vs throughput of a pipeline',
            'Pipeline registers',
            'Data hazard (RAW) and forwarding',
            'Load-use hazard and the one-cycle stall',
            'Control hazard and branch penalty',
            'Branch prediction: static, 2-bit counters, BTB',
            'Superscalar and out-of-order execution (overview)',
          ],
          explanation: `Your Hack CPU does everything in one long cycle. **Pipelining** splits instruction execution into stages separated by registers, so that while one instruction is executing, the next is being decoded and the one after is being fetched. The classic five stages are **IF** (fetch), **ID** (decode, read registers), **EX** (ALU), **MEM** (data memory), **WB** (write register). Each instruction still takes five cycles of *latency*, but the *throughput* approaches one instruction per cycle, and the cycle time is set by the slowest stage rather than the whole path. This is the single most important reason real CPUs are fast.

The catch is **hazards**: situations where the next instruction cannot proceed. A **data hazard** arises when an instruction needs a register that a previous instruction has not yet written back. The fix is **forwarding**: route the ALU result directly from the EX/MEM pipeline register to the next instruction's ALU input instead of waiting for WB. One case cannot be forwarded in time: a load followed immediately by a use of its result (**load-use**), which needs a one-cycle **stall** (a bubble); compilers schedule an independent instruction in between when they can.

\`\`\`interactive
pipeline-diagram
{"title": "Hazards, stalls and forwarding", "forwarding": true, "caption": "Each row is an instruction and each column a clock cycle. With forwarding on, the add right after the load still waits one cycle (the load-use stall): the loaded value only exists after MEM. Turn forwarding off: every dependent instruction now waits until its producer's WB, and the run grows from 10 to 14 cycles. Then, with forwarding on, move the independent addi line up between the lw and the add: the stall disappears and the run takes the minimum n + 4 = 9 cycles, which is exactly what a scheduling compiler does."}
---
lw   x1, 0(x10)
add  x2, x1, x3
sub  x4, x2, x5
addi x6, x7, 4
sw   x4, 8(x10)
\`\`\`

These five stages are exactly the pipelined MIPS of Patterson and Hennessy, cut at the boundaries you can see in the single-cycle datapath of the previous lesson: IF ends after the instruction memory, ID after the register read, EX after the ALU, MEM after the data memory, and WB writes the register file. The diagram accepts MIPS code too; here is the body of the array-doubling loop from module 4:

\`\`\`interactive
pipeline-diagram
{"title": "The MIPS array loop in the pipeline", "forwarding": true, "caption": "With forwarding the only stall is the load-use between lw and the add that doubles $t2, so 6 instructions take 11 cycles. The addi only updates the loop index, so move it up between the lw and that add: the stall disappears and the body takes the minimum n + 4 = 10 cycles. Then turn forwarding off and count how many cycles the bypass paths were saving."}
---
sll  $t1, $t0, 2
add  $t1, $s0, $t1
lw   $t2, 0($t1)
add  $t2, $t2, $t2
sw   $t2, 0($t1)
addi $t0, $t0, 1
\`\`\`

A **control hazard** arises because a branch outcome is not known until EX, yet two more instructions have already been fetched. Either stall (costly), or **predict**. Static prediction (backward branches taken) is decent; dynamic prediction with a table of 2-bit saturating counters indexed by the branch address, plus a branch target buffer, achieves well over 90% accuracy on typical code. A misprediction flushes the wrongly fetched instructions, costing the number of stages between fetch and resolve, which on deep modern pipelines is 15-20 cycles. That is why unpredictable branches in a hot loop are expensive and why \`perf\` reports branch-misses.

Classic MIPS dealt with the control hazard in its own way. Its pipeline resolves \`beq\` early, in ID, which leaves just one instruction fetched after the branch, and the architecture declares that this instruction always executes: the **branch delay slot**. The compiler or assembler fills the slot with an instruction from before the branch that the branch does not depend on, or with a \`nop\`, so the hardware never stalls or flushes for a branch. QtSpim and MARS hide the delay slot unless you enable it in their settings (the simulator in these lessons hides it too), which is why your module 4 programs never needed \`nop\`s. The trick stopped paying off once pipelines became deeper and issued several instructions per cycle, and RISC-V left it out.

Beyond the five-stage model, modern cores are **superscalar** (several instructions per cycle) and **out-of-order** (executing independent instructions while a stalled one waits). Treat these as refinements of the same idea: find independent work. Use Ripes's pipeline view to watch hazards happen; the exercises depend on it.`,
          resources: [
            {
              title: 'MIT 6.004 (OCW) — Pipelining lectures',
              url: 'https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/',
              type: 'lecture',
              cost: 'free',
              provider: 'MIT OpenCourseWare',
              note: 'Lectures on pipelined processors, hazards, and bypassing.',
              primary: true,
            },
            {
              title: 'Ripes — 5-stage pipeline visualisation',
              url: 'https://github.com/mortbopet/Ripes',
              type: 'tool',
              cost: 'free',
              provider: 'Morten Borup Petersen',
              note: 'Select the 5-stage processor with and without forwarding and step through code to see stalls and flushes.',
            },
            {
              title: 'CMU 15-213 — Processor architecture (CS:APP chapter 4) slides',
              url: 'https://www.cs.cmu.edu/~213/',
              type: 'lecture',
              cost: 'free',
              provider: 'Carnegie Mellon University',
              note: 'The Y86-64 pipelined implementation PIPE; the Architecture Lab (free) is based on it.',
            },
            {
              title: 'CS:APP Labs — Architecture Lab',
              url: 'http://csapp.cs.cmu.edu/3e/labs.html',
              type: 'problem-set',
              cost: 'free',
              provider: 'Carnegie Mellon University',
              note: 'Optional: modify a pipelined Y86-64 simulator to add an instruction and optimise a loop.',
            },
          ],
          exercises: [
            {
              slug: 'hazard-identification',
              title: 'Find the hazards',
              prompt:
                'For the sequence: lw x1,0(x2); add x3,x1,x4; sub x5,x3,x1; beq x5,x0,L; sw x3,4(x2): list every data hazard (which registers, between which instructions), say which are resolved by forwarding and which need a stall, and draw the pipeline diagram (cycles vs stages) with and without forwarding. Count total cycles for each.',
              kind: 'problem',
              difficulty: 2,
            },
            {
              slug: 'ripes-pipeline-experiment',
              title: 'Measure stalls in Ripes',
              prompt:
                'Write a loop in RV32I that sums an array of 100 words. Run it in Ripes on the 5-stage processor with forwarding and record cycles and instructions (CPI). Reorder the loop body to remove the load-use stall and measure again. Then unroll by 4 and measure a third time. Explain each change in CPI.',
              kind: 'simulation',
              difficulty: 2,
            },
            {
              slug: 'branch-misprediction-cost',
              title: 'Measure branch misprediction on real hardware',
              prompt:
                'Write a C program that counts elements above 128 in a 10-million-byte random array, once with the array sorted and once unsorted. Time both and read branch-misses with perf stat. Then rewrite the condition branch-free (using arithmetic on the comparison result) and measure again. Explain all three results in terms of prediction.',
              kind: 'coding',
              difficulty: 2,
              hint: 'The sorted version is predictable: a long run of not-taken followed by a long run of taken.',
            },
          ],
          selfAssessment: [
            {
              question: 'Why does pipelining improve throughput but not latency?',
              answerOutline:
                'Each instruction still passes through all stages (same or slightly more latency), but stages overlap so one instruction completes per cycle in steady state.',
            },
            {
              question: 'What is the load-use hazard and why can forwarding not fix it?',
              answerOutline:
                'A load\'s data is only available after MEM, but the next instruction needs it in EX one cycle earlier; one stall cycle is required (or an instruction reordered in between).',
            },
            {
              question: 'What is the cost of a branch misprediction and what determines it?',
              answerOutline:
                'The instructions fetched down the wrong path are flushed; the penalty equals the number of pipeline stages between fetch and branch resolution.',
            },
          ],
        },
        {
          slug: 'memory-hierarchy-and-caches',
          title: 'The memory hierarchy and caches',
          summary:
            'Why memory is the bottleneck, locality, cache organisation (direct-mapped to set-associative), hit/miss analysis, AMAT and writing cache-friendly code.',
          estimatedMinutes: 180,
          objectives: [
            'Explain the memory hierarchy and the latency/capacity trade-off at each level',
            'Decompose an address into tag, set index and block offset for a given cache geometry',
            'Simulate hits and misses for a loop by hand and classify misses (compulsory, capacity, conflict)',
            'Compute average memory access time and restructure code to improve locality',
          ],
          concepts: [
            'Registers, L1/L2/L3 caches, DRAM, SSD: latency and size',
            'Temporal and spatial locality',
            'Cache block (line), tag, set index, offset',
            'Direct-mapped, set-associative, fully associative',
            'Replacement policy (LRU) and write policy (write-back, write-allocate)',
            'Miss classification: compulsory, capacity, conflict',
            'AMAT = hit time + miss rate x miss penalty',
            'Loop interchange, blocking and stride',
          ],
          explanation: `A modern CPU can execute an instruction in a third of a nanosecond, but DRAM takes about 100 ns to respond. Without help, the processor would spend 99% of its time waiting. The help is the **memory hierarchy**: a few kilobytes of registers, tens of KB of L1 cache (about 1 ns), hundreds of KB of L2 (a few ns), megabytes of L3 (10-20 ns), gigabytes of DRAM, terabytes of SSD. It works because programs exhibit **locality**: recently used data is likely to be used again (temporal) and nearby data is likely to be used soon (spatial).

A **cache** stores recently used **blocks** (typically 64 bytes) of memory. An address of $m$ bits splits into a **block offset** ($b$ bits, $2^b$ = block size), a **set index** ($s$ bits, $2^s$ sets) and a **tag** (the rest). A **direct-mapped** cache has one block per set, so a block can live in exactly one place; an $E$-way **set-associative** cache has $E$ blocks per set and picks a victim with LRU; a fully associative cache has one set. Higher associativity reduces **conflict misses** (two hot blocks mapping to the same set) at the cost of slower, more power-hungry lookup. Misses are also classified as **compulsory** (first touch) and **capacity** (working set bigger than the cache).

\`\`\`interactive
cache-sim
{"title": "Tag, set, offset and conflict misses", "size": 64, "block": 16, "assoc": 1, "trace": "conflict", "traces": ["conflict", "exercise", "sequential", "strided", "custom"], "caption": "A 64-byte direct-mapped cache with 16-byte blocks: 4 offset bits, 2 set bits, the rest tag. The trace reads x[i] then y[i], and y sits exactly one cache size after x, so both map to the same set and evict each other on every access: all conflict misses. Switch to 2-way and run it again: the same capacity now gives 75% hits. For the address-decomposition exercise, work it by hand first, then pick the exercise trace with 4 KB and 64 B blocks, direct-mapped and then 2-way (this simulator uses 16-bit addresses, so its tags are 16 bits narrower than the exercise's)."}
\`\`\`

The performance model is **AMAT**:

$$\\text{AMAT} = t_{\\text{hit}} + r_{\\text{miss}} \\times t_{\\text{penalty}}$$

With a 1 ns hit, 100 ns penalty, a miss rate of 2% versus 5% is the difference between 3 ns and 6 ns per access, which is why small changes to loop order can double a program's speed. Iterating a 2-D array row-major (stride 1) uses every byte of each fetched block; iterating column-major (stride = row length) wastes 15 of 16 ints per block. **Blocking** (tiling) restructures matrix code so that a sub-block stays in cache while it is reused.

\`\`\`interactive
cache-sim
{"title": "Row-major versus column-major", "size": 64, "block": 16, "assoc": 1, "trace": "row-major", "traces": ["row-major", "col-major"], "caption": "An 8×8 int matrix (256 bytes) walked through a 64-byte cache with 16-byte blocks. Row-major order misses once per block and then hits the next three ints: 75% hits. Column-major order jumps 32 bytes each time, so a column touches 8 different blocks, more than the 4 lines the cache has: by the time it comes back for the next column every block is gone, and every access is a miss. Try fully associative: column-major is no better, because these are capacity misses. Then make the cache 256 B to fit the whole matrix."}
\`\`\`

Seen from MIPS, the data cache only ever sees the addresses of \`lw\` and \`sw\` (a separate instruction cache sees the PC of every fetch). The array-doubling loop of module 4 loads and then stores each element: 0x10010000 twice, then 0x10010004 twice, and so on.

\`\`\`interactive
cache-sim
{"title": "The address stream of a MIPS array loop", "size": 64, "block": 16, "assoc": 1, "addrBits": 32, "trace": "custom", "traces": ["custom"], "addresses": ["0x10010000", "0x10010000", "0x10010004", "0x10010004", "0x10010008", "0x10010008", "0x1001000C", "0x1001000C", "0x10010010", "0x10010010", "0x10010014", "0x10010014", "0x10010018", "0x10010018", "0x1001001C", "0x1001001C"], "caption": "Eight ints, each read by lw and written back by sw. A 16-byte block holds four ints, so only the first lw in each block misses (compulsory) and the other seven accesses to that block hit: 14 hits out of 16. The sw always hits because its lw has just brought the block in. Set the block size to 4 bytes and every lw misses, because spatial locality no longer helps."}
\`\`\`

Work through CS:APP chapter 6 via the 15-213 slides, then do the **Cache Lab**: part A is a cache simulator that replays memory traces, part B is optimising matrix transpose for a specific cache. It is the best exercise on this topic anywhere. Then read the Drepper paper's sections on caches for how real hardware behaves.`,
          resources: [
            {
              title: 'CMU 15-213 — The Memory Hierarchy and Cache Memories (slides and videos)',
              url: 'https://www.cs.cmu.edu/~213/',
              type: 'lecture',
              cost: 'free',
              provider: 'Carnegie Mellon University',
              note: 'Two lectures covering CS:APP chapter 6; the memory-mountain demo is worth reproducing.',
              primary: true,
            },
            {
              title: 'CS:APP Labs — Cache Lab',
              url: 'http://csapp.cs.cmu.edu/3e/labs.html',
              type: 'problem-set',
              cost: 'free',
              provider: 'Carnegie Mellon University',
              note: 'Write a cache simulator, then optimise matrix transpose for a 32-set, 1KB direct-mapped cache.',
            },
            {
              title: 'What Every Programmer Should Know About Memory (Ulrich Drepper)',
              url: 'https://people.freebsd.org/~lstewart/articles/cpumemory.pdf',
              type: 'article',
              cost: 'free',
              provider: 'Ulrich Drepper / Red Hat',
              note: 'Sections 3 (CPU caches) and 6 (what programmers can do). Long; read selectively.',
            },
            {
              title: 'MIT 6.004 (OCW) — Caches and the memory hierarchy',
              url: 'https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/',
              type: 'lecture',
              cost: 'free',
              provider: 'MIT OpenCourseWare',
            },
          ],
          exercises: [
            {
              slug: 'address-decomposition',
              title: 'Address decomposition and hit/miss traces',
              prompt:
                'A 4 KB direct-mapped cache with 64-byte blocks and 32-bit addresses: how many bits of tag, set index and offset? Trace the accesses 0x0000, 0x0040, 0x1000, 0x0044, 0x1040, 0x0000 and mark each hit or miss with the miss type. Repeat for a 2-way set-associative cache of the same size with LRU.',
              kind: 'problem',
              difficulty: 2,
            },
            {
              slug: 'cache-lab',
              title: 'CS:APP Cache Lab',
              prompt:
                'Complete Cache Lab part A: a cache simulator in C taking (s, E, b) and a valgrind memory trace, reporting hits, misses and evictions, matching the reference simulator on all supplied traces. Then part B: optimise transpose for 32x32, 64x64 and 61x67 matrices and report your miss counts against the targets (under 300, 1300 and 2000).',
              kind: 'coding',
              difficulty: 3,
            },
            {
              slug: 'loop-order-and-blocking',
              title: 'Measure loop order and blocking',
              prompt:
                'Implement matrix multiply for 1024x1024 doubles in C with loop orders ijk, ikj and jik, then a blocked version with block size 32. Time each and read L1 cache-misses with perf stat. Compute the measured speedup of blocking and compare with an AMAT estimate using 1 ns hit and 80 ns miss penalty.',
              kind: 'coding',
              difficulty: 2,
            },
          ],
          selfAssessment: [
            {
              question: 'Given a cache with S sets, E ways and B-byte blocks, how is an address split?',
              answerOutline:
                'Low log2(B) bits = block offset; next log2(S) bits = set index; remaining high bits = tag. E does not affect the split.',
            },
            {
              question: 'Why can increasing associativity reduce misses, and what does it cost?',
              answerOutline:
                'Blocks that collide in one set can coexist, removing conflict misses; the cost is comparing more tags in parallel (slower, more power) and a more complex replacement policy.',
            },
            {
              question: 'Compute AMAT for hit time 2 ns, miss rate 4%, miss penalty 100 ns.',
              answerOutline:
                '2 + 0.04 x 100 = 6 ns.',
            },
          ],
          relatedLessons: [
            'operating-systems/memory-virtualization/paging-and-tlbs',
            'systems-programming/performance-and-undefined-behaviour/cache-friendly-code-and-optimization',
          ],
        },
        {
          slug: 'parallelism-multicore-and-gpus',
          title: 'Parallelism: multicore, SIMD and GPUs',
          summary:
            'Why clock speeds stopped rising, the forms of parallelism (instruction-level, data-level, thread-level), cache coherence and the GPU model.',
          estimatedMinutes: 120,
          objectives: [
            'Explain the end of Dennard scaling and why multicore replaced faster clocks',
            'Distinguish ILP, SIMD/vector and thread-level parallelism with examples',
            'Describe cache coherence (MESI) and the false-sharing pitfall',
            'Explain the GPU execution model (SIMT) and when it beats a CPU',
          ],
          concepts: [
            'Moore\'s law vs Dennard scaling and the power wall',
            'Instruction-level parallelism and its limits',
            'SIMD / vector instructions (AVX, RISC-V V)',
            'Multicore and shared memory',
            'Cache coherence protocols (MESI)',
            'False sharing',
            'Memory consistency (overview)',
            'GPU: thousands of threads, SIMT, memory bandwidth',
          ],
          explanation: `Until about 2005, each new chip generation ran at a higher clock because transistors shrank and used proportionally less power (**Dennard scaling**). That stopped: leakage current and heat capped clocks near 3-5 GHz, while **Moore's law** kept delivering more transistors. The only way to use them was **parallelism**, which means the burden moved from the hardware to the programmer.

Three kinds of parallelism matter. **Instruction-level** parallelism is what pipelining, superscalar and out-of-order execution extract automatically; it is limited by dependences and branches, and modern cores already harvest most of it. **Data-level** parallelism applies one instruction to many data elements: **SIMD** units (AVX-512 handles sixteen floats per instruction; RISC-V has a vector extension) and compilers can auto-vectorise simple loops if you write them plainly. **Thread-level** parallelism runs independent instruction streams on multiple cores sharing memory. How much it can buy is capped by Amdahl's law from the measuring-performance lesson: with $n$ cores and a parallel fraction $f$, the speedup is $1/((1-f) + f/n)$.

\`\`\`interactive
function-explorer
{"title": "Speedup against the number of cores", "f": ["1/((1-f)+f/x)", "x"], "sliders": {"f": [0.95, 0, 1, 0.01]}, "view": [1, 64, 0, 32], "caption": "The horizontal axis is the number of cores n; the straight line is perfect linear speedup and the curve is Amdahl's prediction for parallel fraction f. Even at f = 0.95, 64 cores give only about 15×. Drag f towards 1 and watch how much of the serial part has to disappear before extra cores pay off; this is the curve you fit in the amdahl-multicore exercise."}
\`\`\`

Shared memory brings **cache coherence**. Each core has private L1/L2 caches, so when core A writes a variable that core B has cached, B's copy must be invalidated. The **MESI** protocol tracks each cache line as Modified, Exclusive, Shared or Invalid and sends messages over the interconnect to keep every core's view consistent. Coherence is invisible to correct programs but visible in performance: if two cores write different variables that share a 64-byte line, the line ping-pongs between caches (**false sharing**) and a parallel program can run slower than a serial one. Memory consistency, the question of what order writes become visible across cores, is subtler still and is why locks and atomics exist; the Operating Systems concurrency module covers it.

A **GPU** takes data parallelism to the extreme: thousands of simple cores running the same program on different data (**SIMT**), with enormous memory bandwidth and little cache. It wins when work is regular and abundant (matrix multiply, image processing, neural networks) and loses on branchy, pointer-chasing code. Read the MIT 6.004 parallel-processing lecture and the CS:APP multicore section, then measure false sharing yourself; it is the most convincing demonstration in this module.`,
          resources: [
            {
              title: 'MIT 6.004 (OCW) — Parallel processing and cache coherence lectures',
              url: 'https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/',
              type: 'lecture',
              cost: 'free',
              provider: 'MIT OpenCourseWare',
              primary: true,
            },
            {
              title: 'CMU 15-213 — Synchronization and multicore lecture slides',
              url: 'https://www.cs.cmu.edu/~213/',
              type: 'lecture',
              cost: 'free',
              provider: 'Carnegie Mellon University',
              note: 'The "Thread-level parallelism" lecture includes the memory-consistency and false-sharing examples.',
            },
            {
              title: 'What Every Programmer Should Know About Memory — section 3.3.4 (multi-processor support) and 6.4',
              url: 'https://people.freebsd.org/~lstewart/articles/cpumemory.pdf',
              type: 'article',
              cost: 'free',
              provider: 'Ulrich Drepper',
            },
            {
              title: 'Agner Fog — Optimizing software in C++ and instruction tables',
              url: 'https://www.agner.org/optimize/',
              type: 'documentation',
              cost: 'free',
              provider: 'Agner Fog',
              note: 'Microarchitecture manual and instruction latency tables for x86; the definitive free reference on real-CPU behaviour.',
            },
          ],
          exercises: [
            {
              slug: 'false-sharing-measurement',
              title: 'Measure false sharing',
              prompt:
                'Write a C program with 4 threads (pthreads) each incrementing its own counter 100 million times. Version A: counters in adjacent array elements. Version B: each counter padded to its own 64-byte line. Time both and report the speedup of B over A, and over a single-threaded run. Explain with MESI.',
              kind: 'coding',
              difficulty: 2,
            },
            {
              slug: 'auto-vectorisation',
              title: 'See the compiler vectorise',
              prompt:
                'Write a loop that computes y[i] = a*x[i] + y[i] over 10 million floats. Compile with -O2 and -O3 -march=native, inspect the assembly in Compiler Explorer for SIMD instructions (e.g. vfmadd, vmulps), and measure the speedup. Then add a data-dependent branch inside the loop and show the vectorisation disappear.',
              kind: 'coding',
              difficulty: 2,
            },
            {
              slug: 'amdahl-multicore',
              title: 'Amdahl on a real machine',
              prompt:
                'Parallelise the matrix multiply from the cache lesson over 1, 2, 4 and 8 threads (or as many cores as you have). Plot speedup vs threads, fit the serial fraction using Amdahl\'s law, and discuss why the measured curve flattens (memory bandwidth, hyperthreading, coherence traffic).',
              kind: 'data-analysis',
              difficulty: 3,
            },
          ],
          selfAssessment: [
            {
              question: 'Why did processor clock speeds stop rising around 2005?',
              answerOutline:
                'Dennard scaling ended: shrinking transistors no longer reduced power per transistor, so higher clocks meant unmanageable heat (the power wall).',
            },
            {
              question: 'What is false sharing and how do you fix it?',
              answerOutline:
                'Two cores writing distinct variables in the same cache line cause the line to bounce between caches under MESI. Fix by padding/aligning each variable to its own line.',
            },
            {
              question: 'When does a GPU outperform a CPU?',
              answerOutline:
                'On regular, abundant data parallelism with few branches and high arithmetic intensity; CPUs win on serial, branchy, latency-sensitive code.',
            },
          ],
          relatedLessons: ['operating-systems/concurrency/threads-and-races'],
        },
      ],
      project: {
        slug: 'cache-simulator-and-memory-mountain',
        title: 'Project: cache simulator and memory mountain',
        description: `Extend your Cache Lab simulator into a configurable multi-level cache model (L1 + L2, write-back, LRU) that replays traces captured with valgrind's lackey tool from real programs, and reproduce the CS:APP "memory mountain" on your own machine: read throughput as a function of working-set size and stride. Compare the measured mountain with what your simulator predicts for your CPU's published cache geometry.`,
        deliverables: [
          'A two-level cache simulator with tests against hand-computed traces',
          'A memory-mountain measurement program and a plot (throughput vs size and stride)',
          'A report identifying your CPU\'s L1/L2/L3 sizes and line size from the measurements, compared with the datasheet values',
        ],
        estimatedHours: 10,
        stretchGoals: ['Add a hardware prefetcher model and show its effect on stride-1 vs stride-16 traces'],
      },
    },
    {
      slug: 'data-representation',
      title: 'Data Representation',
      description:
        'The bit-level truth about data in C and in MIPS: integers and bit manipulation, overflow and the rules of signed/unsigned arithmetic, how MIPS instructions choose a signed or unsigned reading, IEEE 754 floating point, endianness and memory layout (CS:APP chapter 2 and the Data Lab).',
      lessons: [
        {
          slug: 'bits-bytes-and-bit-manipulation',
          title: 'Bits, bytes and bit manipulation',
          summary:
            'Bytes, hex, word sizes, bitwise and logical operators, shifts, and the bit tricks every systems programmer should know.',
          estimatedMinutes: 120,
          objectives: [
            'Convert fluently between binary, hex and decimal and explain word size and addressability',
            'Use &, |, ^, ~ and shifts to set, clear, test, toggle and extract bit fields',
            'Distinguish bitwise from logical operators and logical from arithmetic right shift',
            'Solve Data-Lab-style puzzles under operator restrictions',
          ],
          concepts: [
            'Byte-addressable memory and word size',
            'Hexadecimal as shorthand for 4-bit groups',
            'Bitwise AND, OR, XOR, NOT',
            'Logical vs arithmetic shift',
            'Masks and bit fields',
            'XOR tricks (swap, parity, toggling)',
            'Population count and finding the lowest set bit',
            'Undefined shifts (by negative or >= width)',
          ],
          explanation: `Memory is an array of **bytes**, each 8 bits, each with an address. Larger values occupy several consecutive bytes: a 32-bit \`int\` is four bytes, a pointer on a 64-bit machine is eight. **Hexadecimal** is just a compact way to write bit patterns: each hex digit is four bits, so \`0xFF\` is eight ones and \`0x80000000\` is a 32-bit word with only the top bit set. Learn to see the bits through the hex.

C's **bitwise operators** work on each bit position independently: \`&\` (AND), \`|\` (OR), \`^\` (XOR), \`~\` (NOT). They are different from the **logical** operators \`&&\`, \`||\`, \`!\`, which treat any non-zero value as true and return 0 or 1; \`0x40 & 0x08\` is 0 while \`0x40 && 0x08\` is 1. Confusing them is a classic bug that compiles silently.

**Shifts** multiply or divide by powers of two. \`x << k\` is $x \\cdot 2^k$ with the top bits lost. \`x >> k\` on an unsigned value shifts zeros in (**logical** shift); on a signed value almost every compiler shifts copies of the sign bit in (**arithmetic** shift), so $-8 \\gg 1 = -4$. The C standard leaves signed right shift implementation-defined and makes shifting by a negative amount or by the full width undefined; in practice x86 masks the shift count to 5 or 6 bits, giving nonsense rather than zero.

\`\`\`interactive
bit-lab
{"title": "Logical and arithmetic shifts", "width": 8, "widths": [8, 16, 32], "value": -8, "ops": ["shift"], "caption": "a = −8 is 1111 1000. An arithmetic right shift by 1 copies the sign bit in and gives −4; switch to the logical shift and the same bits become 124, because a zero came in at the top. Shift left and watch bits fall off the top: a << k is a × 2^k only until a significant bit is lost. Try a = −7: the arithmetic shift rounds toward −∞ (−4), not toward zero like C's −7 / 2."}
\`\`\`

The idioms are worth memorising. Set bit $k$: \`x | (1u << k)\`. Clear it: \`x & ~(1u << k)\`. Test it: \`(x >> k) & 1\`. Extract a field of width $w$ at position $p$: \`(x >> p) & ((1u << w) - 1)\`. Lowest set bit: \`x & -x\`. Clear lowest set bit: \`x & (x - 1)\`, which is the basis of a fast population count. Swap without a temporary: three XORs.

\`\`\`interactive
bit-lab
{"title": "Masks: set, clear, toggle, extract", "width": 8, "widths": [8, 16, 32], "value": 180, "signed": false, "ops": ["mask"], "b": "0x0F", "caption": "a = 180 = 1011 0100. With m = 0x0F, a & m extracts the low four bits (0100); switch to | to set them and ^ to toggle them. Now set the mask to 179, which is a − 1: a & (a − 1) = 176 clears exactly the lowest set bit. Try a mask with a single 1 (such as 0x20, i.e. 1 << 5) to set, clear or flip one bit."}
\`\`\`

In MIPS each of these operators is a single instruction: \`and\`, \`or\`, \`xor\` and \`nor\` on registers, \`andi\`, \`ori\` and \`xori\` with a zero-extended 16-bit mask, \`sll\` for \`<<\`, and \`srl\` or \`sra\` for the logical or arithmetic \`>>\`. There is no NOT instruction: the assembler turns \`not $t0, $t1\` into \`nor $t0, $t1, $zero\`.

The CS:APP **Data Lab** asks you to implement functions like \`bitXor\`, \`isTmax\` and \`logicalNeg\` using a restricted set of operators and no conditionals. It is tedious and brilliant; do at least the integer half. The 15-213 slides on bits and bytes are the lecture companion.`,
          resources: [
            {
              title: 'CMU 15-213 — Bits, Bytes and Integers (lecture slides)',
              url: 'https://www.cs.cmu.edu/~213/',
              type: 'lecture',
              cost: 'free',
              provider: 'Carnegie Mellon University',
              primary: true,
            },
            {
              title: 'CS:APP Labs — Data Lab',
              url: 'http://csapp.cs.cmu.edu/3e/labs.html',
              type: 'problem-set',
              cost: 'free',
              provider: 'Carnegie Mellon University',
              note: 'Bit puzzles with a checker (btest) and an operator-count tool (dlc).',
            },
            {
              title: 'Modern C (Jens Gustedt) — free PDF',
              url: 'https://gustedt.gitlabpages.inria.fr/modern-c/',
              type: 'textbook',
              cost: 'free',
              provider: 'Jens Gustedt',
              note: 'Section on bit operations and the exact C rules for shifts and integer promotion.',
            },
          ],
          exercises: [
            {
              slug: 'bit-idioms-library',
              title: 'A tested bit-idiom library',
              prompt:
                'Write C functions set_bit, clear_bit, test_bit, extract_field, insert_field, lowest_set_bit, popcount (via x & (x-1)) and is_power_of_two, each on uint32_t. Write a test program that checks them against straightforward loop implementations for 100,000 random inputs and all edge cases (0, 1, 0x80000000, 0xFFFFFFFF).',
              kind: 'coding',
              difficulty: 1,
            },
            {
              slug: 'data-lab-integers',
              title: 'Data Lab: integer puzzles',
              prompt:
                'Complete the integer puzzles of the CS:APP Data Lab (bitXor, tmin, isTmax, allOddBits, negate, isAsciiDigit, conditional, isLessOrEqual, logicalNeg, howManyBits) within the operator limits, passing btest and dlc. For each puzzle write one sentence explaining the trick.',
              kind: 'coding',
              difficulty: 3,
            },
            {
              slug: 'shift-experiments',
              title: 'Shift semantics on your machine',
              prompt:
                'Write a C program that prints -8 >> 1, (unsigned)-8 >> 1, 1 << 31, 1u << 31, and (carefully, with the compiler\'s warnings on) 1 << 32 and 1 << -1. Explain each output, identify which are undefined behaviour, and show what gcc -O2 does differently from -O0 for the undefined ones.',
              kind: 'coding',
              difficulty: 2,
            },
          ],
          selfAssessment: [
            {
              question: 'What is the difference between x & y and x && y?',
              answerOutline:
                'Bitwise AND operates on every bit and returns a number; logical AND returns 0 or 1 depending on whether both operands are non-zero, and short-circuits.',
            },
            {
              question: 'What does x & (x - 1) do, and why?',
              answerOutline:
                'Clears the lowest set bit: subtracting 1 flips that bit and all lower bits, so ANDing clears exactly it.',
            },
            {
              question: 'Why is -8 >> 1 equal to -4 on most machines but not guaranteed by the C standard?',
              answerOutline:
                'Arithmetic shift copies the sign bit, which is what x86/ARM compilers do; the standard says right shift of a negative value is implementation-defined.',
            },
          ],
          relatedLessons: ['systems-programming/c-fundamentals/types-operators-and-control-flow'],
        },
        {
          slug: 'integer-arithmetic-and-overflow',
          title: 'Integer arithmetic, conversions and overflow in C',
          summary:
            'Signed/unsigned conversion rules, implicit promotions, multiplication and division by constants, and the security consequences of overflow.',
          estimatedMinutes: 120,
          objectives: [
            'Apply the C conversion rules between signed and unsigned and predict comparison results',
            'Explain how unsigned arithmetic wraps and why signed overflow is undefined behaviour',
            'Show how compilers turn multiplication and division by constants into shifts and adds',
            'Recognise integer-overflow vulnerabilities and write overflow-safe checks',
          ],
          concepts: [
            'Casting between signed and unsigned: bits unchanged, interpretation changed',
            'Usual arithmetic conversions: signed promoted to unsigned',
            'Integer promotion to int',
            'Truncation when narrowing',
            'Sign extension when widening',
            'Unsigned wraparound vs signed UB',
            'Multiply/divide by powers of two; rounding toward zero',
            'Overflow checks and size_t pitfalls',
          ],
          explanation: `C integer arithmetic is a minefield because the language mixes signed and unsigned types with rules that are precise but unintuitive. The first rule: **casting between signed and unsigned does not change the bits**, only their interpretation. \`(unsigned)-1\` is \`0xFFFFFFFF\` = 4294967295, and \`(int)4294967295u\` is $-1$.

The second rule, the **usual arithmetic conversions**: when a signed and an unsigned operand of the same size meet, the signed one is converted to unsigned. So \`-1 < 0u\` is **false** (since $-1$ becomes $2^{32}-1$), and \`if (len - 1 > 0)\` loops forever when \`len\` is an unsigned 0. Also, operands narrower than \`int\` are first **promoted** to \`int\`, so \`unsigned char\` arithmetic happens in signed \`int\`; this is why \`~c\` on a byte gives a surprising negative number.

When **widening**, signed values are sign-extended (the sign bit is replicated) and unsigned values zero-extended; the result preserves the value. When **narrowing**, the high bits are simply dropped: \`(short)0x12345\` is \`0x2345\`. **Unsigned overflow wraps** modulo $2^w$ by definition; **signed overflow is undefined behaviour**, and compilers exploit this: given \`x + 1 > x\`, gcc at -O2 assumes it is always true and deletes the check. Never test for signed overflow after the fact; test before (\`if (x > INT_MAX - y)\`) or use \`__builtin_add_overflow\`.

\`\`\`interactive
bit-lab
{"title": "Same bits, two readings", "width": 32, "widths": [8, 16, 32], "value": -1, "ops": ["add", "sub"], "b": 1, "caption": "The 32 ones of −1 read as 4294967295 unsigned: a cast changes only the reading, never the bits. Change the width to 8 and back to 32: widening sign-extends, so −1 stays −1 (switch the place-value buttons to unsigned to see zero extension instead). Type 2147483647 (INT_MAX) and add 1: the signed-overflow flag fires and the result reads as −2147483648, the wrap that C calls undefined behaviour. With a = 0 and a − b, the borrow shows why (size_t)0 − 1 is huge."}
\`\`\`

Compilers optimise multiplication by constants into shifts and adds ($x \\cdot 14 = (x \\ll 4) - (x \\ll 1)$) and division by powers of two into shifts, but signed division must round **toward zero**, so \`x / 4\` for negative \`x\` becomes \`(x + 3) >> 2\`; look for this pattern in the assembly.

\`\`\`interactive
bit-lab
{"title": "Division by shifting needs a bias", "width": 8, "widths": [8, 16, 32], "value": -7, "ops": ["shift", "add"], "b": 3, "caption": "Shift −7 right arithmetically by 2: the result is −2, the floor of −7/4, but C's −7 / 4 is −1. Now switch to a + b with b = 3 (the bias 2^k − 1), press Use the result as a to get −4, and shift that by 2: −1, the C answer. For non-negative x the bias never changes the result; try x = 7."}
\`\`\`

The consequences are real: many security holes are an \`int\` size overflowing before a \`malloc\`, or a signed length compared with a \`size_t\`. Read CS:APP 2.2-2.3 (via the 15-213 slides), do the exercises, and the next time you write a loop over a \`size_t\` counting down, you will stop before you hit the bug.`,
          resources: [
            {
              title: 'CMU 15-213 — Bits, Bytes and Integers, part 2 (lecture slides)',
              url: 'https://www.cs.cmu.edu/~213/',
              type: 'lecture',
              cost: 'free',
              provider: 'Carnegie Mellon University',
              primary: true,
            },
            {
              title: 'Modern C (Jens Gustedt) — chapter on integer types and arithmetic',
              url: 'https://gustedt.gitlabpages.inria.fr/modern-c/',
              type: 'textbook',
              cost: 'free',
              provider: 'Jens Gustedt',
            },
            {
              title: 'Compiler Explorer',
              url: 'https://godbolt.org/',
              type: 'interactive',
              cost: 'free',
              provider: 'Matt Godbolt',
              note: 'Watch what the compiler does with multiplication by constants and with signed-overflow checks.',
            },
            {
              title: 'C11 standard draft N1570',
              url: 'https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf',
              type: 'documentation',
              cost: 'free',
              provider: 'ISO/IEC JTC1/SC22/WG14',
              note: 'Section 6.3.1 (conversions) and 6.5 (expressions); the actual rules.',
            },
          ],
          exercises: [
            {
              slug: 'conversion-predictions',
              title: 'Predict, then run',
              prompt:
                'Predict the result (true/false or value) of: -1 < 0u; (int)0x80000000 < 0; (unsigned char)200 + (unsigned char)100; (short)-32768 == -(short)-32768; -7 / 2 and -7 % 2; (size_t)0 - 1; 2147483647 + 1 (at -O0 and -O2). Then write the C program, run it with -Wall -Wextra -fsanitize=undefined, and explain every mismatch with your prediction.',
              kind: 'coding',
              difficulty: 2,
            },
            {
              slug: 'overflow-safe-allocation',
              title: 'Find and fix an overflow bug',
              prompt:
                'Given a function that allocates n * sizeof(struct record) bytes with int n from user input, construct an input that makes the multiplication overflow so a too-small buffer is allocated, and demonstrate memory corruption under AddressSanitizer. Then fix it with an overflow check (or __builtin_mul_overflow) and with calloc, and explain which is better.',
              kind: 'coding',
              difficulty: 2,
            },
            {
              slug: 'multiply-by-constant-asm',
              title: 'Read the compiler\'s arithmetic',
              prompt:
                'In Compiler Explorer compile int f(int x){return x*14;}, int g(int x){return x/8;}, unsigned h(unsigned x){return x/8;} and int k(int x){return x%16;} at -O2 for x86-64. For each, explain the instruction sequence and why signed division needs the extra bias instructions.',
              kind: 'data-analysis',
              difficulty: 2,
            },
          ],
          selfAssessment: [
            {
              question: 'Why is -1 < 0u false in C?',
              answerOutline:
                'The usual arithmetic conversions convert the signed -1 to unsigned (0xFFFFFFFF), which is the largest unsigned value, so it is not less than 0.',
            },
            {
              question: 'What may a compiler do with the test if (x + 1 < x) for signed int x?',
              answerOutline:
                'Because signed overflow is undefined, it may assume the condition is always false and remove the check entirely.',
            },
            {
              question: 'How do you widen a signed 16-bit value to 32 bits while preserving its value?',
              answerOutline:
                'Sign-extend: replicate the sign bit into the new high bits (the compiler does this automatically for signed conversions).',
            },
          ],
        },
        {
          slug: 'signed-and-unsigned-in-mips',
          title: 'Signed and unsigned arithmetic in MIPS',
          summary:
            'How MIPS picks a signed or unsigned reading of the same 32 bits instruction by instruction: `add` versus `addu` and overflow traps, `slt` versus `sltu`, `lb` versus `lbu`, which immediates are sign-extended, and how to detect a carry.',
          estimatedMinutes: 90,
          objectives: [
            'Predict when `add`, `addi` and `sub` raise an overflow exception and when `addu`, `addiu` and `subu` silently wrap',
            'Choose between `slt` and `sltu`, `lb` and `lbu`, `lh` and `lhu`, `srl` and `sra`, `mult` and `multu`',
            'State which instructions sign-extend their 16-bit immediate and which zero-extend it',
            'Detect unsigned carry and signed overflow in software with `sltu` and sign tests',
          ],
          concepts: [
            'A register has no type; the instruction chooses the reading',
            '`add`/`addi`/`sub` trap on signed overflow',
            'The u in `addu`/`addiu` means "no trap", not "unsigned"',
            '`slt` signed vs `sltu` unsigned comparison',
            '`lb`/`lh` sign-extend, `lbu`/`lhu` zero-extend',
            'Sign-extended vs zero-extended immediates',
            '`sra` vs `srl`; `mult`/`div` vs `multu`/`divu`',
            'Carry out = (sum < operand), unsigned',
          ],
          explanation: `A MIPS register holds 32 bits and nothing else: no type, no sign. Exactly as in C, where a cast changes only the reading, each MIPS instruction decides how to read the bits, and the C rules from the previous lesson map straight onto these choices.

**Overflow: \`add\` versus \`addu\`.** \`add\`, \`addi\` and \`sub\` treat their operands as signed and raise an **arithmetic overflow exception** when the true result does not fit in 32 bits, such as 0x7FFFFFFF + 1; the destination is not written. \`addu\`, \`addiu\` and \`subu\` produce the same bits but never trap. The "u" is a historical misnomer: it means "no overflow trap", not "unsigned". \`addiu $t0, $t0, -1\` still sign-extends its immediate and subtracts 1. Because C defines unsigned arithmetic to wrap and leaves signed overflow undefined, C compilers emit \`addu\` and \`addiu\` almost everywhere; the trapping forms exist for languages that want overflow checked.

**Comparison: \`slt\` versus \`sltu\`.** With \`$t0\` = -1 (0xFFFFFFFF) and \`$t1\` = 1, \`slt\` says \`$t0 < $t1\` (1), while \`sltu\` compares 4294967295 with 1 and says no (0). This is the hardware behind C's \`-1 < 0u\` being false: the compiler picks \`sltu\` when the operands have been converted to unsigned.

**Loads: \`lb\` versus \`lbu\`.** A byte or halfword entering a 32-bit register must be extended. \`lb\` and \`lh\` copy the sign bit into the upper bits; \`lbu\` and \`lhu\` fill them with zeros. A C \`char\` that is signed compiles to \`lb\`, an \`unsigned char\` to \`lbu\`. Stores (\`sb\`, \`sh\`) simply write the low bits, so they need no signed version.

**Immediates.** The 16-bit immediate is sign-extended for \`addi\`, \`addiu\`, \`slti\` and \`sltiu\` (yes, \`sltiu\` sign-extends and then compares unsigned), for load and store offsets and for branch offsets. It is zero-extended for \`andi\`, \`ori\` and \`xori\`, so masks behave. \`lui\` puts it in the upper half.

**Shifts, multiply and divide.** \`srl\` shifts zeros in (unsigned division by a power of two); \`sra\` copies the sign bit (signed, rounding toward minus infinity, as in the C lesson). \`mult\` and \`multu\` form a signed or unsigned 64-bit product in HI and LO; \`div\` and \`divu\` put the quotient in LO and the remainder in HI. Division by zero does not trap on MIPS (the result is unpredictable), so compilers insert a check.

\`\`\`interactive
mips-sim
{"title": "One set of bits, many readings", "hex": true, "caption": "Step through. The byte 0xE9 loads as −23 with lb and 233 with lbu (switch hex off to see the decimal values). lw reads all four bytes as one little-endian word, 0x807FE941. slt and sltu disagree about −1 < 1. addiu with −1 really subtracts. addu wraps INT_MAX + 1 to INT_MIN (0x80000000) silently, and the next add, on the same operands, raises an overflow exception and leaves $s2 unwritten. Change that add to addu and run again."}
---
        .data
bytes:  .byte 0x41, 0xE9, 0x7F, 0x80
        .text
main:   la    $t0, bytes
        lb    $t1, 1($t0)      # 0xE9 sign-extended: -23
        lbu   $t2, 1($t0)      # 0xE9 zero-extended: 233
        lw    $t3, 0($t0)      # all four bytes as one little-endian word
        li    $t4, -1
        li    $t5, 1
        slt   $t6, $t4, $t5    # signed: -1 < 1, so 1
        sltu  $t7, $t4, $t5    # unsigned: 0xFFFFFFFF < 1 is false, so 0
        addiu $t8, $zero, -1   # the u does not mean unsigned: still -1
        li    $s0, 0x7FFFFFFF  # INT_MAX
        addu  $s1, $s0, $t5    # wraps to INT_MIN, no trap
        add   $s2, $s0, $t5    # signed overflow: exception
        li    $v0, 10
        syscall
\`\`\`

**Detecting overflow yourself.** For unsigned addition, a carry out happened exactly when the sum is smaller than an operand: \`addu $t2, $t0, $t1\` then \`sltu $t3, $t2, $t0\` leaves the carry in \`$t3\`, which is how multi-word arithmetic is built. For signed addition, overflow happened when both operands have the same sign and the sum's sign differs. QtSpim and MARS both report the trap from \`add\` as an arithmetic overflow exception; when you see one in code that was meant to wrap, you wanted \`addu\`.`,
          resources: [
            {
              title: 'Assemblers, Linkers, and the SPIM Simulator (Patterson and Hennessy, Appendix A)',
              url: 'https://pages.cs.wisc.edu/~larus/HP_AppA.pdf',
              type: 'textbook',
              cost: 'free',
              provider: 'James Larus / Morgan Kaufmann',
              note: 'Section A.10 states, for every arithmetic instruction, whether it sign-extends and whether it traps on overflow.',
              primary: true,
            },
            {
              title: 'Computer Organization and Design, MIPS Edition (Patterson and Hennessy)',
              url: 'https://shop.elsevier.com/books/computer-organization-and-design-mips-edition/patterson/978-0-12-820109-1',
              type: 'textbook',
              cost: 'paid',
              provider: 'Elsevier',
              note: 'Sections 2.4 (signed and unsigned numbers) and 3.2 (addition, subtraction and overflow in MIPS).',
            },
            {
              title: 'CMU 15-213 — Bits, Bytes and Integers (lecture slides)',
              url: 'https://www.cs.cmu.edu/~213/',
              type: 'lecture',
              cost: 'free',
              provider: 'Carnegie Mellon University',
              note: 'The C side of the same rules: casting, sign extension and overflow.',
            },
          ],
          exercises: [
            {
              slug: 'predict-signed-unsigned',
              title: 'Predict the register',
              prompt: 'Give the value each instruction leaves in its destination register, in decimal. Check them by stepping through a program in the simulator above.',
              kind: 'problem',
              difficulty: 1,
              parts: [
                { prompt: '`lb` and `lbu` of the byte 0x80', answer: '`lb` gives -128 (0xFFFFFF80); `lbu` gives 128.' },
                { prompt: '`lh` and `lhu` of the halfword 0xFFFE', answer: '`lh` gives -2; `lhu` gives 65534.' },
                { prompt: '`sltu $t4, $zero, $t9` with `$t9` = -5', answer: '1: unsigned, 0 is less than 0xFFFFFFFB. (This is the idiom for "`$t9` is not zero".)' },
                { prompt: '`sltiu $t5, $t8, -1` with `$t8` = 7', answer: '1: the immediate is sign-extended to 0xFFFFFFFF, and 7 < 4294967295 as unsigned numbers.' },
                { prompt: '`sra` and `srl` of -16 by 2', answer: '`sra` gives -4; `srl` gives 0x3FFFFFFC = 1073741820.' },
              ],
            },
            {
              slug: 'trap-or-wrap',
              title: 'Trap or wrap?',
              prompt: 'For each instruction, say whether it raises an overflow exception; if not, give the result.',
              kind: 'problem',
              difficulty: 2,
              parts: [
                { prompt: '`addi $t0, $t1, 1` with `$t1` = 0x7FFFFFFF', answer: 'Traps: INT_MAX + 1 is signed overflow, and `$t0` is not written.' },
                { prompt: '`addiu $t0, $t1, 1` with `$t1` = 0x7FFFFFFF', answer: 'No trap: 0x80000000 = -2147483648.' },
                { prompt: '`sub $t0, $t1, $t2` with `$t1` = -2147483648 and `$t2` = 1', answer: 'Traps: INT_MIN - 1 does not fit.' },
                { prompt: '`add $t0, $t1, $t2` with `$t1` = -1 and `$t2` = 1', answer: 'No trap: the result is 0. There is an unsigned carry out (0xFFFFFFFF + 1), but no signed overflow, and `add` checks only signed overflow.' },
              ],
            },
            {
              slug: 'add64-with-carry',
              title: '64-bit addition from 32-bit registers',
              prompt:
                'Represent 64-bit numbers as (high word, low word) register pairs. Add a = 0x00000001_FFFFFFFF and b = 0x00000000_00000001 using only `addu` and `sltu`, and print the high and low words of the sum in decimal, separated by a space.',
              kind: 'coding',
              difficulty: 2,
              answer: `It prints \`2 0\` (the sum is 0x00000002_00000000). The carry out of the low words is \`sum < operand\` as unsigned numbers:

\`\`\`
        .data
sp:     .asciiz " "
        .text
main:   li   $t0, 1          # a: high, low
        li   $t1, 0xFFFFFFFF
        li   $t2, 0          # b: high, low
        li   $t3, 1
        addu $t5, $t1, $t3   # low words: wraps to 0
        sltu $t6, $t5, $t1   # carry = (sum < an operand)
        addu $t4, $t0, $t2   # high words
        addu $t4, $t4, $t6   # plus the carry
        li   $v0, 1
        move $a0, $t4
        syscall
        li   $v0, 4
        la   $a0, sp
        syscall
        li   $v0, 1
        move $a0, $t5
        syscall
        li   $v0, 10
        syscall
\`\`\`

Using \`add\` for the low words would not trap here (-1 + 1 is fine as signed), but it would trap for other inputs such as 0x7FFFFFFF + 1, so multi-word code always uses \`addu\`.`,
            },
          ],
          selfAssessment: [
            {
              question: 'What does the "u" in `addiu` mean, and does `addiu` sign-extend its immediate?',
              answerOutline: 'It means the instruction does not trap on overflow. The immediate is still sign-extended, so `addiu $t0, $t0, -1` subtracts 1.',
            },
            {
              question: 'Why do C compilers almost always use `addu` rather than `add`?',
              answerOutline: 'Unsigned arithmetic must wrap, and signed overflow is undefined behaviour, so no C program may rely on a trap; `addu` gives the wrapped bits without an exception.',
            },
            {
              question: 'Which loads and immediates are sign-extended?',
              answerOutline: '`lb` and `lh`; the immediates of `addi`, `addiu`, `slti`, `sltiu`, load and store offsets and branch offsets. Zero-extended: `lbu`, `lhu`, and the immediates of `andi`, `ori`, `xori`.',
            },
          ],
          quiz: [
            {
              question: 'The byte at the address in `$s0` is 0x9C. After `lb $t0, 0($s0)`, `lbu $t1, 0($s0)` and `sub $a0, $t1, $t0`, what is in `$a0`?',
              options: ['0', '-256', '56', '256'],
              answer: 3,
              explanation:
                '`lb` gives 0x9C - 256 = -100 and `lbu` gives 156, so 156 - (-100) = 256. Whenever the top bit of the byte is set, the two readings differ by exactly 256.',
            },
            {
              question: 'Which statement about `addiu $t0, $t1, -1` is true?',
              options: [
                'It subtracts 1 from `$t1` and never raises an overflow exception',
                'The assembler rejects it, because unsigned instructions cannot take negative immediates',
                'It adds 65535, because the immediate of an unsigned instruction is zero-extended',
                'It traps when `$t1` is 0, because the result would be negative',
              ],
              answer: 0,
              explanation:
                'The "u" only removes the overflow trap. The immediate 0xFFFF is sign-extended to 0xFFFFFFFF, so the instruction adds -1. Zero extension applies to `andi`, `ori` and `xori`, not to `addiu`.',
            },
            {
              question: 'With `$t0` = -1 and `$t1` = 1, what do `slt $t2, $t0, $t1` and `sltu $t3, $t0, $t1` produce?',
              options: ['Both 1', 'Both 0', '`$t2` = 1 and `$t3` = 0', '`$t2` = 0 and `$t3` = 1'],
              answer: 2,
              explanation:
                'Signed, -1 < 1, so `slt` gives 1. Unsigned, -1 is 0xFFFFFFFF = 4294967295, which is not less than 1, so `sltu` gives 0.',
            },
          ],
          relatedLessons: ['computer-architecture/machine-language-and-cpu/mips-memory-and-arrays'],
        },
        {
          slug: 'floating-point-ieee-754',
          title: 'Floating point: IEEE 754',
          summary:
            'Sign, exponent and fraction; normalised, denormalised and special values; rounding; and why 0.1 + 0.2 is not 0.3.',
          estimatedMinutes: 150,
          objectives: [
            'Decode a 32-bit or 64-bit float into sign, exponent and fraction and compute its value',
            'Explain normalised vs denormalised numbers, infinities and NaN, and why the encoding orders like integers',
            'Apply round-to-nearest-even and predict when a + b = a',
            'Identify numerically dangerous operations (cancellation, accumulation) and mitigate them',
          ],
          concepts: [
            'Sign, biased exponent, fraction (significand)',
            'Value = (-1)^s x 1.f x 2^(e-bias)',
            'Normalised and denormalised (subnormal) numbers',
            'Infinity and NaN; quiet vs signalling',
            'Machine epsilon and ULP',
            'Rounding modes; round-to-nearest-even',
            'Catastrophic cancellation',
            'Float to int conversion and casts',
          ],
          explanation: `A floating-point number is scientific notation in binary. IEEE 754 single precision packs 32 bits as **1 sign bit**, **8 exponent bits** and **23 fraction bits**; double precision uses 1, 11 and 52. For a **normalised** number the value is

$$v = (-1)^s \\times 1.f \\times 2^{E - \\text{bias}}$$

with bias 127 (single) or 1023 (double). The leading 1 is implicit, buying one free bit of precision. So \`0x3F800000\` has $s=0$, $E=127$, $f=0$: the value $1.0$. And $0.1$ has no finite binary expansion, so it is stored as the nearest representable value, roughly $0.100000001490116$ in single precision; that is why $0.1 + 0.2 \\neq 0.3$.

The exponent field's extremes are special. $E = 0$ denotes **denormalised** numbers: value $0.f \\times 2^{1 - \\text{bias}}$, filling the gap between zero and the smallest normalised number uniformly (gradual underflow); $E = 0$, $f = 0$ is zero (and there is a negative zero). $E$ all ones with $f = 0$ is $\\pm\\infty$; with $f \\neq 0$ it is **NaN**, which compares unequal even to itself. A lovely consequence of the layout: for positive floats, the bit patterns sort in the same order as the values, so hardware can compare floats as integers.

\`\`\`interactive
bit-lab
{"title": "IEEE 754 bit by bit", "mode": "float", "format": "binary32", "formats": ["binary32", "binary64", "binary16"], "value": "0.1", "caption": "0.1 is stored as 0x3DCCCCCD, whose exact value is 0.100000001490116119384765625: the fraction field is the repeating pattern 1100 cut off and rounded up. Click bits to see the formula update. Use the presets to visit −0, the smallest subnormal (E = 0, no implicit 1), the smallest normal number, infinity and NaN (E all ones). Type 6.5 or −0.15625 to check the encoding exercise, and switch to binary64 to see how much closer double precision gets to 0.1."}
\`\`\`

Precision is relative: adjacent doubles differ by one **ULP**, about $2^{-52} \\approx 2.2 \\times 10^{-16}$ relative. Every operation computes the exact result and then **rounds**, by default to nearest with ties to even. If $b$ is less than half an ULP of $a$, then $a + b = a$: summing a million small values into a large accumulator loses them. Subtracting nearly equal numbers (**catastrophic cancellation**) throws away leading digits and leaves rounding noise; the quadratic formula and finite differences are the classic victims. Floating-point addition is not associative, so compilers cannot reorder it without \`-ffast-math\`, which trades correctness for speed.

\`\`\`interactive
bit-lab
{"title": "Spacing and rounding: the ulp", "mode": "float", "format": "binary32", "formats": ["binary32", "binary64"], "value": "16777217", "caption": "16777217 = 2^24 + 1 needs 25 significant bits, one more than binary32 has, so it lies exactly halfway between 16777216 and 16777218; ties-to-even picks 16777216 (even fraction). Read the gaps beside the next ▶ button: above 16777216 the gap is 2 (below it, 1, because 2^24 is a power of two), so adding 1 to 16777216.0f changes nothing. Press the preset 1, then next ▶: the gap above 1 is 2^−23 (2^−52 in binary64), the machine epsilon. Note how the gap doubles every time you cross a power of two."}
\`\`\`

Casting a float to int truncates toward zero and is undefined if out of range. Work the 15-213 floating-point lecture, play with float.exposed until you can predict the bits, and do the float half of the Data Lab (\`floatScale2\`, \`floatFloat2Int\`, \`floatPower2\`).`,
          resources: [
            {
              title: 'CMU 15-213 — Floating Point (lecture slides)',
              url: 'https://www.cs.cmu.edu/~213/',
              type: 'lecture',
              cost: 'free',
              provider: 'Carnegie Mellon University',
              primary: true,
            },
            {
              title: 'Float Exposed — interactive IEEE 754 explorer',
              url: 'https://float.exposed/',
              type: 'interactive',
              cost: 'free',
              provider: 'Bartosz Ciechanowski',
              note: 'Toggle bits and watch the value, exponent and neighbouring representable numbers change.',
            },
            {
              title: 'IEEE-754 Floating Point Converter',
              url: 'https://www.h-schmidt.net/FloatConverter/IEEE754.html',
              type: 'interactive',
              cost: 'free',
              provider: 'Harald Schmidt',
            },
            {
              title: 'CS:APP Labs — Data Lab (floating-point puzzles)',
              url: 'http://csapp.cs.cmu.edu/3e/labs.html',
              type: 'problem-set',
              cost: 'free',
              provider: 'Carnegie Mellon University',
            },
          ],
          exercises: [
            {
              slug: 'decode-floats-by-hand',
              title: 'Decode and encode floats by hand',
              prompt:
                'Decode 0x40490FDB, 0xC0000000, 0x00000001, 0x7F800000 and 0x7FC00000 as single-precision floats. Encode 6.5, -0.15625, 2^-130 and 1e10 (nearest representable) to hex. Check with float.exposed. For 1e10, compute the rounding error in ULPs.',
              kind: 'problem',
              difficulty: 2,
            },
            {
              slug: 'float-properties-program',
              title: 'Demonstrate floating-point surprises',
              prompt:
                'Write a C program that (a) prints 0.1+0.2 == 0.3; (b) finds machine epsilon for float and double by halving until 1+eps == 1; (c) sums 1e-8 one hundred million times in float and in double, comparing with the exact 1.0, then repeats with Kahan summation; (d) shows that (a+b)+c != a+(b+c) for a=1e16, b=-1e16, c=1. Explain each result.',
              kind: 'coding',
              difficulty: 2,
            },
            {
              slug: 'data-lab-floats',
              title: 'Data Lab: floating-point puzzles',
              prompt:
                'Implement floatScale2 (multiply by 2 by bit manipulation, handling denormals, infinity and NaN), floatFloat2Int (with correct truncation and the out-of-range sentinel 0x80000000) and floatPower2. Pass btest. Document which cases needed special handling.',
              kind: 'coding',
              difficulty: 3,
            },
          ],
          selfAssessment: [
            {
              question: 'Why does the exponent use a bias rather than two\'s complement?',
              answerOutline:
                'With a biased unsigned exponent, the bit pattern of positive floats increases monotonically with value, so comparisons and sorting can use integer logic.',
            },
            {
              question: 'What are denormalised numbers for?',
              answerOutline:
                'They fill the gap between 0 and the smallest normalised number with evenly spaced values (gradual underflow), so x - y == 0 implies x == y.',
            },
            {
              question: 'Why is floating-point addition not associative, and what practical consequence follows?',
              answerOutline:
                'Each operation rounds, so the order changes which rounding errors occur (e.g. 1e16 + (-1e16) + 1 vs 1e16 + (-1e16 + 1)). Compilers may not reorder float ops, and parallel reductions give slightly different answers.',
            },
          ],
        },
        {
          slug: 'endianness-and-memory-layout',
          title: 'Endianness, alignment and data in memory',
          summary:
            'Byte order, how structs and arrays are laid out, alignment and padding, and reading raw bytes with C and a hex dump.',
          estimatedMinutes: 120,
          objectives: [
            'Explain little- and big-endian byte order and determine a machine\'s endianness with a program',
            'Predict the memory layout, size and alignment of C structs and arrays',
            'Explain why alignment matters for hardware and how padding is inserted',
            'Serialise data portably across machines of different endianness and word size',
          ],
          concepts: [
            'Byte order: little-endian vs big-endian',
            'Network byte order and htonl/ntohl',
            'Array layout and row-major order',
            'Struct layout, padding and alignment rules',
            'sizeof and offsetof',
            'Unaligned access: slow or fatal',
            'Type punning via unsigned char*',
            'Serialisation and portability',
          ],
          explanation: `A multi-byte value lives in consecutive bytes, but in which order? **Little-endian** machines (x86, most ARM configurations, RISC-V) put the least significant byte at the lowest address: the 32-bit value \`0x01234567\` at address 100 is stored as bytes \`67 45 23 01\` at addresses 100-103. **Big-endian** (network protocols, some older architectures, and many MIPS systems, which can be built either way) stores \`01 23 45 67\`. Neither is better, but mixing them silently is a classic portability bug. Network protocols fix **network byte order** as big-endian, and \`htonl\`/\`ntohl\` convert. The only safe way to inspect bytes is through a pointer of type \`unsigned char *\`: write a \`show_bytes\` function and use it on ints, floats and pointers as CS:APP does.

\`\`\`interactive
bit-lab
{"title": "Byte order in memory", "mode": "endian", "value": "0x01234567", "endianWidth": 32, "base": 100, "caption": "The value 0x01234567 at address 100: little-endian puts 67 (the least significant byte) at address 100, big-endian puts 01 there. Each byte keeps its colour so you can follow it. Try the 1.0f preset (the bytes show_bytes prints on x86 are 00 00 80 3F), −1 (every byte FF, so byte order cannot matter), and a 16-bit value, then read the warning line to see what a machine with the other byte order would load."}
\`\`\`

**Arrays** are contiguous, and a 2-D array in C is **row-major**: \`a[i][j]\` lives at \`base + (i * cols + j) * sizeof(elem)\`, which is why iterating \`j\` in the inner loop is cache-friendly (see the memory-hierarchy lesson). **Structs** are laid out in declaration order, but with **padding**: each field is placed at an address that is a multiple of its **alignment** (usually its size for primitive types), and the whole struct is padded to a multiple of its largest alignment so arrays of structs stay aligned. So \`struct { char c; int i; char d; }\` occupies 12 bytes, while reordering to \`{ int i; char c; char d; }\` occupies 8. \`sizeof\` and \`offsetof\` reveal the layout.

Alignment is a hardware concern. Some CPUs fault on unaligned loads (MIPS raises an address error, as the module 4 memory lesson showed); x86 allows them but they are slower and non-atomic across a cache-line boundary, which matters for lock-free code. Compilers may also assume alignment when vectorising.

Finally, **serialisation**: never write a struct to a file or socket with a single \`fwrite\` and expect another machine to read it; byte order, padding, word size and float format all vary. Define the byte format explicitly and pack each field, or use a library. Read CS:APP 2.1 (via the 15-213 slides) and chapter 3's section on structures, then do the exercises with a hex dump tool open.`,
          resources: [
            {
              title: 'CMU 15-213 — Bits, Bytes and Integers (byte ordering) and Machine-Level Programming IV (structs, alignment)',
              url: 'https://www.cs.cmu.edu/~213/',
              type: 'lecture',
              cost: 'free',
              provider: 'Carnegie Mellon University',
              primary: true,
            },
            {
              title: 'Modern C (Jens Gustedt) — objects, representations and alignment',
              url: 'https://gustedt.gitlabpages.inria.fr/modern-c/',
              type: 'textbook',
              cost: 'free',
              provider: 'Jens Gustedt',
            },
            {
              title: 'man 3 htonl — byte-order conversion',
              url: 'https://man7.org/linux/man-pages/man3/byteorder.3.html',
              type: 'documentation',
              cost: 'free',
              provider: 'man7.org',
            },
          ],
          exercises: [
            {
              slug: 'show-bytes',
              title: 'show_bytes and endianness detection',
              prompt:
                'Write show_bytes(const void *p, size_t n) printing hex bytes in address order. Use it on int 0x01234567, float 1.0f, double 1.0, the int -1, and a pointer. Determine your machine\'s endianness from the output and confirm with a second method (a union of int and char[4]). Explain what the float bytes mean using the previous lesson.',
              kind: 'coding',
              difficulty: 1,
            },
            {
              slug: 'struct-layout-puzzle',
              title: 'Predict struct sizes and offsets',
              prompt:
                'For five structs of your own design mixing char, short, int, double and pointers, predict sizeof and each field\'s offsetof on x86-64 before compiling, then verify. Reorder fields in each to minimise size and report the savings. Then compile one with __attribute__((packed)) and measure the cost of unaligned access in a loop over an array of 10 million of them.',
              kind: 'coding',
              difficulty: 2,
            },
            {
              slug: 'portable-serialisation',
              title: 'Portable serialisation of a record',
              prompt:
                'Define a record {uint32_t id; int16_t temp_centi; float lat, lon; char name[16];}. Write encode() that packs it into a fixed 30-byte big-endian buffer byte by byte and decode() that reverses it. Round-trip 1000 random records, dump one buffer with xxd, and verify the byte layout by hand. Explain why fwrite(&rec) would not be portable.',
              kind: 'coding',
              difficulty: 2,
            },
          ],
          selfAssessment: [
            {
              question: 'How is 0x0A0B0C0D stored at address 0x100 on a little-endian machine?',
              answerOutline:
                '0x100: 0D, 0x101: 0C, 0x102: 0B, 0x103: 0A (least significant byte first).',
            },
            {
              question: 'Why is sizeof(struct {char c; int i;}) 8 and not 5?',
              answerOutline:
                'int must be 4-byte aligned, so 3 padding bytes follow c; the struct size is rounded to a multiple of its largest alignment (4).',
            },
            {
              question: 'Give two reasons writing a struct directly to a network socket is unsafe.',
              answerOutline:
                'Byte order differs between machines; padding, type sizes and float formats are compiler/platform dependent.',
            },
          ],
          relatedLessons: ['systems-programming/pointers-and-memory/memory-layout-of-a-process'],
        },
      ],
    },
  ],
  capstone: {
    slug: 'full-hack-computer',
    title: 'Capstone: the complete Hack computer running your own program',
    description: `Bring every module together. Deliver the complete Hack platform built from NAND in HDL (Projects 1-3 and 5), your own assembler (Project 6) with a test suite, and an original program of your design that you wrote in Hack assembly, assembled with your assembler, and ran on your Computer chip in the hardware simulator. The program must use loops, pointers, the screen and the keyboard.

Then evaluate the machine as an architect would. Compute the NAND count and critical-path depth of your CPU and derive an estimated maximum clock frequency under stated gate delays. Measure the instruction count of your program and compute its cycles per frame. Write a report that proposes two architectural improvements (for example a hardware multiplier, a larger register file, a two-stage pipeline, or a tiny instruction cache) with estimated cost and benefit, using the performance and memory-hierarchy ideas from module 6 and the data-representation rules from module 7 to justify every number.`,
    deliverables: [
      'All HDL chips for Projects 1, 2, 3 and 5 passing the official tests',
      'An assembler (Project 6) with symbol support and a test suite that compares against the official assembler on at least six programs',
      'An original Hack assembly program of at least 150 instructions, assembled with your assembler, running on your Computer chip',
      'A 4-8 page architecture report: gate counts, critical path, frequency estimate, instruction counts, and two proposed improvements with cost/benefit',
    ],
    estimatedHours: 25,
    stretchGoals: [
      'Implement a hardware multiply instruction (new comp code) in the ALU and CPU, extend the assembler, and show the speedup on Mult',
      'Build a 2-stage pipelined Hack CPU (fetch/execute) in HDL and demonstrate the branch hazard with a test',
      'Port your Hack CPU to a real FPGA using Verilog and run it on a development board',
    ],
  },
  masteryChecklist: [
    'I can build any Boolean function from NAND gates and reason about gate count and depth',
    'I can explain two\'s complement arithmetic, detect overflow, and implement an adder and an ALU in HDL',
    'I can build registers, RAM and a program counter and reason cycle by cycle about sequential circuits',
    'I can decode and write Hack machine language and explain how a CPU datapath executes it',
    'I have built a complete working computer in HDL and an assembler for it, both passing official tests',
    'I can write MIPS assembly with loops, arrays and functions that follow the calling convention, and encode and decode MIPS instructions by hand',
    'I can apply the iron law of performance and Amdahl\'s law to predict the effect of a change',
    'I can explain pipelining, hazards and branch prediction, and identify a pipeline stall in a code sequence',
    'I can predict cache hits and misses for a loop, compute AMAT, and restructure code to improve locality',
    'I can explain the bit-level representation of integers and IEEE 754 floats and predict overflow and rounding behaviour in C',
  ],
});
