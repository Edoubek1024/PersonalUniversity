/**
 * A small MIPS32 assembler, encoder/decoder and simulator for teaching (the "simple MIPS" subset
 * used in UIUC CS 233 and Patterson & Hennessy), shared by the mips-* widgets.
 *
 * Conventions follow QtSpim/MARS with their default settings: .text at 0x00400000, .data at
 * 0x10010000, $sp = 0x7fffeffc, $gp = 0x10008000, little-endian memory, and **no branch delay
 * slot** (a branch or jump takes effect immediately and jal saves PC + 4). Execution starts at the
 * label main if there is one, otherwise at the first instruction. $ra starts at 0, so jr $ra from
 * main ends the program, as SPIM's start-up code would.
 *
 * Every instruction is encoded to its 32-bit word and the simulator executes the decoded word, so
 * encoding and behaviour cannot disagree.
 */

export const TEXT_BASE = 0x00400000;
export const DATA_BASE = 0x10010000;
export const SP_INIT = 0x7fffeffc;
export const GP_INIT = 0x10008000;

export const REG_NAMES = ['$zero', '$at', '$v0', '$v1', '$a0', '$a1', '$a2', '$a3', '$t0', '$t1', '$t2', '$t3', '$t4', '$t5', '$t6', '$t7', '$s0', '$s1', '$s2', '$s3', '$s4', '$s5', '$s6', '$s7', '$t8', '$t9', '$k0', '$k1', '$gp', '$sp', '$fp', '$ra'];
const REG_INDEX = new Map<string, number>(REG_NAMES.map((n, i) => [n, i]));
REG_INDEX.set('$s8', 30);
REG_INDEX.set('$0', 0);
for (let i = 0; i < 32; i++) REG_INDEX.set(`$${i}`, i);

const hex8 = (v: number) => '0x' + (v >>> 0).toString(16).padStart(8, '0');
export { hex8 };

// ---------------------------------------------------------------------------------------------
// Instruction tables

type RKind = 'rd,rs,rt' | 'rd,rt,sa' | 'rd,rt,rs' | 'rs' | 'rs,rt' | 'rd' | 'none' | 'jalr';
const R_OPS: Record<string, { funct: number; kind: RKind }> = {
  sll: { funct: 0x00, kind: 'rd,rt,sa' },
  srl: { funct: 0x02, kind: 'rd,rt,sa' },
  sra: { funct: 0x03, kind: 'rd,rt,sa' },
  sllv: { funct: 0x04, kind: 'rd,rt,rs' },
  srlv: { funct: 0x06, kind: 'rd,rt,rs' },
  srav: { funct: 0x07, kind: 'rd,rt,rs' },
  jr: { funct: 0x08, kind: 'rs' },
  jalr: { funct: 0x09, kind: 'jalr' },
  syscall: { funct: 0x0c, kind: 'none' },
  mfhi: { funct: 0x10, kind: 'rd' },
  mflo: { funct: 0x12, kind: 'rd' },
  mult: { funct: 0x18, kind: 'rs,rt' },
  multu: { funct: 0x19, kind: 'rs,rt' },
  div: { funct: 0x1a, kind: 'rs,rt' },
  divu: { funct: 0x1b, kind: 'rs,rt' },
  add: { funct: 0x20, kind: 'rd,rs,rt' },
  addu: { funct: 0x21, kind: 'rd,rs,rt' },
  sub: { funct: 0x22, kind: 'rd,rs,rt' },
  subu: { funct: 0x23, kind: 'rd,rs,rt' },
  and: { funct: 0x24, kind: 'rd,rs,rt' },
  or: { funct: 0x25, kind: 'rd,rs,rt' },
  xor: { funct: 0x26, kind: 'rd,rs,rt' },
  nor: { funct: 0x27, kind: 'rd,rs,rt' },
  slt: { funct: 0x2a, kind: 'rd,rs,rt' },
  sltu: { funct: 0x2b, kind: 'rd,rs,rt' },
};
const R_BY_FUNCT = new Map(Object.entries(R_OPS).map(([k, v]) => [v.funct, k]));

type IKind = 'rt,rs,imm' | 'rt,imm' | 'rs,rt,label' | 'rs,label' | 'mem';
const I_OPS: Record<string, { op: number; kind: IKind; signed: boolean }> = {
  beq: { op: 0x04, kind: 'rs,rt,label', signed: true },
  bne: { op: 0x05, kind: 'rs,rt,label', signed: true },
  blez: { op: 0x06, kind: 'rs,label', signed: true },
  bgtz: { op: 0x07, kind: 'rs,label', signed: true },
  addi: { op: 0x08, kind: 'rt,rs,imm', signed: true },
  addiu: { op: 0x09, kind: 'rt,rs,imm', signed: true },
  slti: { op: 0x0a, kind: 'rt,rs,imm', signed: true },
  sltiu: { op: 0x0b, kind: 'rt,rs,imm', signed: true },
  andi: { op: 0x0c, kind: 'rt,rs,imm', signed: false },
  ori: { op: 0x0d, kind: 'rt,rs,imm', signed: false },
  xori: { op: 0x0e, kind: 'rt,rs,imm', signed: false },
  lui: { op: 0x0f, kind: 'rt,imm', signed: false },
  lb: { op: 0x20, kind: 'mem', signed: true },
  lh: { op: 0x21, kind: 'mem', signed: true },
  lw: { op: 0x23, kind: 'mem', signed: true },
  lbu: { op: 0x24, kind: 'mem', signed: true },
  lhu: { op: 0x25, kind: 'mem', signed: true },
  sb: { op: 0x28, kind: 'mem', signed: true },
  sh: { op: 0x29, kind: 'mem', signed: true },
  sw: { op: 0x2b, kind: 'mem', signed: true },
};
const I_BY_OP = new Map(Object.entries(I_OPS).map(([k, v]) => [v.op, k]));
// REGIMM (opcode 1): bltz rt=0, bgez rt=1.
const REGIMM: Record<string, number> = { bltz: 0, bgez: 1 };
const J_OPS: Record<string, number> = { j: 0x02, jal: 0x03 };

export const PSEUDO = ['li', 'la', 'move', 'nop', 'not', 'neg', 'b', 'beqz', 'bnez', 'blt', 'bgt', 'ble', 'bge'];
export const SUPPORTED = [...Object.keys(R_OPS), 'mul', ...Object.keys(I_OPS), ...Object.keys(REGIMM), ...Object.keys(J_OPS)];

// ---------------------------------------------------------------------------------------------
// Encoding and decoding

export type Format = 'R' | 'I' | 'J';
export interface Fields {
  op: number;
  rs: number;
  rt: number;
  rd: number;
  shamt: number;
  funct: number;
  imm: number; // the raw 16-bit field, 0..65535
  target: number; // the raw 26-bit field
}

export function fieldsOf(word: number): Fields {
  const w = word >>> 0;
  return { op: w >>> 26, rs: (w >>> 21) & 31, rt: (w >>> 16) & 31, rd: (w >>> 11) & 31, shamt: (w >>> 6) & 31, funct: w & 63, imm: w & 0xffff, target: w & 0x3ffffff };
}

export const encR = (rs: number, rt: number, rd: number, shamt: number, funct: number, op = 0) => ((op << 26) | (rs << 21) | (rt << 16) | (rd << 11) | (shamt << 6) | funct) >>> 0;
export const encI = (op: number, rs: number, rt: number, imm: number) => ((op << 26) | (rs << 21) | (rt << 16) | (imm & 0xffff)) >>> 0;
export const encJ = (op: number, target: number) => ((op << 26) | (target & 0x3ffffff)) >>> 0;

const sx16 = (v: number) => (v & 0x8000 ? (v & 0xffff) - 0x10000 : v & 0xffff);

export interface Decoded {
  name: string;
  format: Format;
  f: Fields;
}

/** Decodes a word into its mnemonic, or throws for an encoding outside the subset. */
export function decode(word: number): Decoded {
  const f = fieldsOf(word);
  if (f.op === 0) {
    const name = R_BY_FUNCT.get(f.funct);
    if (!name) throw new Error(`unknown R-type funct 0x${f.funct.toString(16)}`);
    return { name, format: 'R', f };
  }
  if (f.op === 0x1c && f.funct === 2) return { name: 'mul', format: 'R', f };
  if (f.op === 1) {
    const name = Object.keys(REGIMM).find((k) => REGIMM[k] === f.rt);
    if (!name) throw new Error(`unknown REGIMM rt ${f.rt}`);
    return { name, format: 'I', f };
  }
  if (f.op === 2 || f.op === 3) return { name: f.op === 2 ? 'j' : 'jal', format: 'J', f };
  const name = I_BY_OP.get(f.op);
  if (!name) throw new Error(`unknown opcode 0x${f.op.toString(16)}`);
  return { name, format: 'I', f };
}

/** Disassembles a word at address pc into MIPS assembly (register names, numeric targets). */
export function disassemble(word: number, pc = TEXT_BASE): string {
  const { name, f } = decode(word);
  const r = (i: number) => REG_NAMES[i];
  if (word >>> 0 === 0) return 'nop';
  if (name === 'mul') return `mul ${r(f.rd)}, ${r(f.rs)}, ${r(f.rt)}`;
  if (f.op === 0) {
    switch (R_OPS[name].kind) {
      case 'rd,rs,rt':
        return `${name} ${r(f.rd)}, ${r(f.rs)}, ${r(f.rt)}`;
      case 'rd,rt,sa':
        return `${name} ${r(f.rd)}, ${r(f.rt)}, ${f.shamt}`;
      case 'rd,rt,rs':
        return `${name} ${r(f.rd)}, ${r(f.rt)}, ${r(f.rs)}`;
      case 'rs':
        return `${name} ${r(f.rs)}`;
      case 'jalr':
        return f.rd === 31 ? `jalr ${r(f.rs)}` : `jalr ${r(f.rd)}, ${r(f.rs)}`;
      case 'rs,rt':
        return `${name} ${r(f.rs)}, ${r(f.rt)}`;
      case 'rd':
        return `${name} ${r(f.rd)}`;
      case 'none':
        return name;
    }
  }
  if (f.op === 2 || f.op === 3) return `${name} ${hex8(((pc + 4) & 0xf0000000) | (f.target << 2))}`;
  const btarget = (pc + 4 + (sx16(f.imm) << 2)) >>> 0;
  if (f.op === 1) return `${name} ${r(f.rs)}, ${hex8(btarget)}`;
  const k = I_OPS[name];
  switch (k.kind) {
    case 'rs,rt,label':
      return `${name} ${r(f.rs)}, ${r(f.rt)}, ${hex8(btarget)}`;
    case 'rs,label':
      return `${name} ${r(f.rs)}, ${hex8(btarget)}`;
    case 'rt,rs,imm':
      return `${name} ${r(f.rt)}, ${r(f.rs)}, ${k.signed ? sx16(f.imm) : `0x${f.imm.toString(16)}`}`;
    case 'rt,imm':
      return `${name} ${r(f.rt)}, 0x${f.imm.toString(16)}`;
    case 'mem':
      return `${name} ${r(f.rt)}, ${sx16(f.imm)}(${r(f.rs)})`;
  }
}

// ---------------------------------------------------------------------------------------------
// Assembler

export interface Instr {
  addr: number;
  word: number;
  /** The basic (real) instruction, e.g. "addiu $t0, $zero, 5". */
  basic: string;
  /** The source text it came from (shared by every word of an expanded pseudo-instruction). */
  source: string;
  /** 1-based source line. */
  line: number;
  /** True for the first word of a source instruction. */
  first: boolean;
  /** True when this word is part of a pseudo-instruction's expansion. */
  pseudo: boolean;
}

export interface Program {
  text: Instr[];
  /** Initial data segment bytes, from DATA_BASE. */
  data: number[];
  labels: Record<string, number>;
  /** Labels in the data segment with their size in bytes (to the next label or the end). */
  dataLabels: { name: string; addr: number; size: number; kind: 'word' | 'half' | 'byte' | 'string' | 'space' }[];
  entry: number;
}

interface Stmt {
  op: string;
  args: string[];
  line: number;
  source: string;
  addr: number;
  size: number; // number of words
}

class AsmError extends Error {}
const fail = (line: number, msg: string): never => {
  throw new AsmError(`line ${line}: ${msg}`);
};

/** Strips a # comment, ignoring # inside string or character literals. */
function stripComment(s: string): string {
  let q: string | null = null;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (q) {
      if (c === '\\') i++;
      else if (c === q) q = null;
    } else if (c === '"' || c === "'") q = c;
    else if (c === '#') return s.slice(0, i);
  }
  return s;
}

/** Splits operands on commas outside quotes. */
function splitArgs(s: string): string[] {
  const out: string[] = [];
  let cur = '';
  let q: string | null = null;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (q) {
      cur += c;
      if (c === '\\' && i + 1 < s.length) cur += s[++i];
      else if (c === q) q = null;
    } else if (c === '"' || c === "'") {
      q = c;
      cur += c;
    } else if (c === ',') {
      out.push(cur.trim());
      cur = '';
    } else cur += c;
  }
  if (cur.trim() || out.length) out.push(cur.trim());
  return out;
}

const ESC: Record<string, number> = { n: 10, t: 9, r: 13, '0': 0, '\\': 92, '"': 34, "'": 39 };

function parseString(s: string, line: number): number[] {
  const m = /^"((?:[^"\\]|\\.)*)"$/.exec(s.trim());
  if (!m) fail(line, `expected a string in double quotes, got ${s}`);
  const out: number[] = [];
  const body = m![1];
  for (let i = 0; i < body.length; i++) {
    if (body[i] === '\\') {
      const e = ESC[body[++i]];
      if (e === undefined) fail(line, `unknown escape \\${body[i]}`);
      out.push(e);
    } else {
      const c = body.charCodeAt(i);
      if (c > 255) fail(line, 'only ASCII/Latin-1 characters are supported in strings');
      out.push(c);
    }
  }
  return out;
}

function parseNumber(s: string): number | null {
  const t = s.trim();
  if (/^-?\d+$/.test(t)) return Number(t);
  if (/^-?0x[0-9a-f]+$/i.test(t)) return t.startsWith('-') ? -parseInt(t.slice(1), 16) : parseInt(t, 16);
  const c = /^'(\\?.)'$/.exec(t);
  if (c) {
    if (c[1].length === 2) return ESC[c[1][1]] ?? null;
    return c[1].charCodeAt(0);
  }
  return null;
}

function reg(s: string, line: number): number {
  const t = s.trim();
  const r = REG_INDEX.get(t);
  if (r === undefined) fail(line, /^\$/.test(t) ? `"${t}" is not a register` : `expected a register such as $t0, got "${t}"`);
  return r!;
}

const isLabel = (s: string) => /^[A-Za-z_.][\w.]*$/.test(s.trim());

/** Words each source instruction expands to (pass 1 needs this before labels are known). */
function sizeOf(op: string, args: string[], line: number): number {
  switch (op) {
    case 'li': {
      const v = parseNumber(args[1] ?? '');
      if (v === null) fail(line, `li needs a number, got "${args[1] ?? ''}"`);
      return v! >= -32768 && v! <= 65535 ? 1 : 2;
    }
    case 'la':
      return 2;
    case 'blt':
    case 'bgt':
    case 'ble':
    case 'bge':
      return parseNumber(args[1] ?? '') === null ? 2 : 3;
    case 'beq':
    case 'bne':
      return parseNumber(args[1] ?? '') === null ? 1 : 2;
    default:
      // lw $t0, label (a label instead of offset($reg)) expands to lui $at + lw.
      return I_OPS[op]?.kind === 'mem' && isLabel(args[1] ?? '') ? 2 : 1;
  }
}

export function assemble(src: string): Program {
  const lines = src.replace(/\r/g, '').split('\n');
  const labels: Record<string, number> = {};
  const stmts: Stmt[] = [];
  const data: number[] = [];
  const dataMarks: { name: string; addr: number; kind: Program['dataLabels'][number]['kind'] | null }[] = [];
  let seg: 'text' | 'data' = 'text';
  let pc = TEXT_BASE;
  const define = (name: string, addr: number, line: number) => {
    if (name in labels) fail(line, `label "${name}" is defined twice`);
    if (REG_INDEX.has(name) || SUPPORTED.includes(name) || PSEUDO.includes(name)) fail(line, `"${name}" is an instruction name and cannot be a label`);
    labels[name] = addr;
  };
  const align = (n: number) => {
    while ((DATA_BASE + data.length) % n) data.push(0);
    // A label that has not been given any data yet takes the aligned address, as in SPIM.
    const last = dataMarks[dataMarks.length - 1];
    if (last && last.kind === null && last.addr !== DATA_BASE + data.length) {
      last.addr = DATA_BASE + data.length;
      labels[last.name] = last.addr;
    }
  };
  const pendingWords: { at: number; label: string; line: number }[] = [];

  lines.forEach((raw, i) => {
    const line = i + 1;
    let t = stripComment(raw).trim();
    // Labels (possibly several) at the start of the line.
    for (;;) {
      const m = /^([A-Za-z_][\w.]*)\s*:(.*)$/.exec(t);
      if (!m) break;
      if (seg === 'text') define(m[1], pc, line);
      else {
        define(m[1], DATA_BASE + data.length, line);
        dataMarks.push({ name: m[1], addr: DATA_BASE + data.length, kind: null });
      }
      t = m[2].trim();
    }
    if (!t) return;
    const m = /^(\.?[A-Za-z][\w.]*)\s*(.*)$/.exec(t);
    if (!m) fail(line, `cannot read "${t}"`);
    const op = m![1].toLowerCase();
    const rest = m![2].trim();
    if (op.startsWith('.')) {
      const args = rest ? splitArgs(rest) : [];
      const markKind = (k: 'word' | 'half' | 'byte' | 'string' | 'space') => {
        const last = dataMarks[dataMarks.length - 1];
        if (last && last.kind === null) last.kind = k;
      };
      switch (op) {
        case '.text':
          seg = 'text';
          return;
        case '.data':
          seg = 'data';
          return;
        case '.globl':
        case '.global':
        case '.ent':
        case '.end':
          return;
        case '.word':
        case '.half':
        case '.byte': {
          if (seg !== 'data') fail(line, `${op} belongs in the .data section`);
          const size = op === '.word' ? 4 : op === '.half' ? 2 : 1;
          align(size);
          markKind(op === '.word' ? 'word' : op === '.half' ? 'half' : 'byte');
          if (!args.length) fail(line, `${op} needs at least one value`);
          for (const a of args) {
            const rep = /^(.+):\s*(\d+)$/.exec(a);
            const valS = rep ? rep[1] : a;
            const count = rep ? +rep[2] : 1;
            if (count > 4096) fail(line, 'repeat count too large (max 4096)');
            let v = parseNumber(valS);
            if (v === null) {
              if (op === '.word' && isLabel(valS)) {
                pendingWords.push({ at: data.length, label: valS.trim(), line });
                v = 0;
              } else fail(line, `"${valS}" is not a number`);
            }
            const lim = size === 4 ? 2 ** 32 : 2 ** (8 * size);
            if (v! < -lim / 2 || v! >= lim) fail(line, `${v} does not fit in ${size * 8} bits`);
            for (let c = 0; c < count; c++) for (let b = 0; b < size; b++) data.push(Number((BigInt.asUintN(32, BigInt(v!)) >> BigInt(8 * b)) & 0xffn));
          }
          return;
        }
        case '.space': {
          const n = parseNumber(args[0] ?? '');
          if (n === null || n < 0 || n > 65536) fail(line, '.space needs a byte count (0..65536)');
          markKind('space');
          for (let k = 0; k < n!; k++) data.push(0);
          return;
        }
        case '.ascii':
        case '.asciiz': {
          if (seg !== 'data') fail(line, `${op} belongs in the .data section`);
          markKind('string');
          const bytes = parseString(rest, line);
          data.push(...bytes);
          if (op === '.asciiz') data.push(0);
          return;
        }
        case '.align': {
          const n = parseNumber(args[0] ?? '');
          if (n === null || n < 0 || n > 3) fail(line, '.align needs 0, 1, 2 or 3');
          align(2 ** n!);
          return;
        }
        default:
          fail(line, `unsupported directive ${op} (use .data, .text, .word, .half, .byte, .space, .ascii, .asciiz, .align)`);
      }
    }
    if (seg !== 'text') fail(line, `instruction "${op}" in the .data section (add .text before it)`);
    const args = rest ? splitArgs(rest) : [];
    if (!SUPPORTED.includes(op) && !PSEUDO.includes(op)) fail(line, `unknown instruction "${op}"`);
    const size = sizeOf(op, args, line);
    stmts.push({ op, args, line, source: t, addr: pc, size });
    pc += 4 * size;
  });
  if (data.length > 0x10000) throw new AsmError('data segment larger than 64 KB');
  for (const p of pendingWords) {
    const a = labels[p.label];
    if (a === undefined) fail(p.line, `undefined label "${p.label}"`);
    for (let b = 0; b < 4; b++) data[p.at + b] = (a! >>> (8 * b)) & 0xff;
  }

  const text: Instr[] = [];
  for (const s of stmts) {
    const words = expand(s, labels);
    if (words.length !== s.size) throw new Error(`internal: size mismatch for ${s.op}`);
    words.forEach((w, k) => text.push({ addr: s.addr + 4 * k, word: w.word, basic: w.basic, source: s.source, line: s.line, first: k === 0, pseudo: words.length > 1 || PSEUDO.includes(s.op) }));
  }
  if (text.length > 4096) throw new AsmError('program longer than 4096 instructions');

  const sorted = [...dataMarks].sort((a, b) => a.addr - b.addr);
  const dataLabels = sorted.map((d, k) => ({ name: d.name, addr: d.addr, size: (k + 1 < sorted.length ? sorted[k + 1].addr : DATA_BASE + data.length) - d.addr, kind: d.kind ?? 'byte' }));
  const entry = labels.main !== undefined && labels.main < DATA_BASE ? labels.main : TEXT_BASE;
  return { text, data, labels, dataLabels, entry };
}

/**
 * Encodes one source instruction (real or pseudo) placed at address pc, with branch and jump
 * labels taken from `labels`. Returns one entry per machine word. Throws on a mistake.
 */
export function encodeLine(text: string, pc = TEXT_BASE, labels: Record<string, number> = {}): { word: number; basic: string }[] {
  const t = stripComment(text).trim();
  const m = /^([A-Za-z][\w.]*)\s*(.*)$/.exec(t);
  if (!m) throw new AsmError('type one instruction, e.g. add $t0, $t1, $t2');
  const op = m[1].toLowerCase();
  if (!SUPPORTED.includes(op) && !PSEUDO.includes(op)) throw new AsmError(`unknown instruction "${op}"`);
  const args = m[2].trim() ? splitArgs(m[2].trim()) : [];
  const size = sizeOf(op, args, 1);
  const words = expand({ op, args, line: 1, source: t, addr: pc >>> 0, size }, labels);
  return words;
}

function expand(s: Stmt, labels: Record<string, number>): { word: number; basic: string }[] {
  const { op, args, line } = s;
  const need = (n: number, form: string) => {
    if (args.length !== n || args.some((a) => !a)) fail(line, `${op} takes ${form}`);
  };
  const imm = (a: string, lo: number, hi: number, what: string) => {
    const v = parseNumber(a);
    if (v === null) fail(line, `"${a}" is not a number${isLabel(a) ? ' (labels go in branches, jumps and la)' : ''}`);
    if (v! < lo || v! > hi) fail(line, `${what} ${v} is out of range ${lo}..${hi}${hi === 32767 ? ': put the constant in a register with li first' : ''}`);
    return v!;
  };
  const target = (a: string, pcAt: number) => {
    const t = a.trim();
    if (!isLabel(t)) fail(line, `expected a label, got "${t}"`);
    const addr = labels[t];
    if (addr === undefined) fail(line, `undefined label "${t}"`);
    if (addr! >= DATA_BASE) fail(line, `"${t}" is a data label; branches and jumps need a code label`);
    const off = (addr! - (pcAt + 4)) >> 2;
    if (off < -32768 || off > 32767) fail(line, 'branch target too far');
    return { addr: addr!, off };
  };
  const at = (k: number) => s.addr + 4 * k;
  const mk = (word: number, k: number) => ({ word, basic: disassemble(word, at(k)) });
  const mkB = (word: number, k: number, lbl: string) => ({ word, basic: disassemble(word, at(k)).replace(/0x[0-9a-f]{8}$/, lbl.trim()) });
  const mkJ = (word: number, lbl: string) => ({ word, basic: disassemble(word, at(0)).replace(/0x[0-9a-f]{8}$/, lbl.trim()) });

  // --- pseudo-instructions
  switch (op) {
    case 'nop':
      need(0, 'no operands');
      return [{ word: 0, basic: 'nop' }];
    case 'move':
      need(2, 'rd, rs');
      return [mk(encR(0, reg(args[1], line), reg(args[0], line), 0, R_OPS.addu.funct), 0)];
    case 'not':
      need(2, 'rd, rs');
      return [mk(encR(reg(args[1], line), 0, reg(args[0], line), 0, R_OPS.nor.funct), 0)];
    case 'neg':
      need(2, 'rd, rs');
      return [mk(encR(0, reg(args[1], line), reg(args[0], line), 0, R_OPS.sub.funct), 0)];
    case 'li': {
      need(2, 'rd, constant');
      const rd = reg(args[0], line);
      const v = imm(args[1], -(2 ** 31), 2 ** 32 - 1, 'constant');
      if (v >= -32768 && v <= 32767) return [mk(encI(I_OPS.addiu.op, 0, rd, v), 0)];
      if (v >= 0 && v <= 65535) return [mk(encI(I_OPS.ori.op, 0, rd, v), 0)];
      const u = v >>> 0;
      return [mk(encI(I_OPS.lui.op, 0, 1, u >>> 16), 0), mk(encI(I_OPS.ori.op, 1, rd, u & 0xffff), 1)];
    }
    case 'la': {
      need(2, 'rd, label');
      const rd = reg(args[0], line);
      const t = args[1].trim();
      if (!isLabel(t)) fail(line, `la needs a label, got "${t}"`);
      const a = labels[t];
      if (a === undefined) fail(line, `undefined label "${t}"`);
      return [mk(encI(I_OPS.lui.op, 0, 1, a! >>> 16), 0), mk(encI(I_OPS.ori.op, 1, rd, a! & 0xffff), 1)];
    }
    case 'b': {
      need(1, 'a label');
      return [mkB(encI(I_OPS.beq.op, 0, 0, target(args[0], at(0)).off), 0, args[0])];
    }
    case 'beqz':
    case 'bnez': {
      need(2, 'rs, label');
      return [mkB(encI(I_OPS[op === 'beqz' ? 'beq' : 'bne'].op, reg(args[0], line), 0, target(args[1], at(0)).off), 0, args[1])];
    }
    case 'blt':
    case 'bgt':
    case 'ble':
    case 'bge': {
      need(3, 'rs, rt, label (rt may be a constant)');
      const rs = reg(args[0], line);
      const out: { word: number; basic: string }[] = [];
      let rt: number;
      if (parseNumber(args[1]) !== null) {
        out.push(mk(encI(I_OPS.addi.op, 0, 1, imm(args[1], -32768, 32767, 'constant')), 0));
        rt = 1;
      } else rt = reg(args[1], line);
      // blt: rs < rt; bgt: rt < rs; ble: !(rt < rs); bge: !(rs < rt)
      const swap = op === 'bgt' || op === 'ble';
      const k = out.length;
      out.push(mk(encR(swap ? rt : rs, swap ? rs : rt, 1, 0, R_OPS.slt.funct), k));
      const br = op === 'blt' || op === 'bgt' ? 'bne' : 'beq';
      out.push(mkB(encI(I_OPS[br].op, 1, 0, target(args[2], at(k + 1)).off), k + 1, args[2]));
      return out;
    }
  }
  // beq/bne with a constant second operand (assembler-expanded, as in MARS)
  if ((op === 'beq' || op === 'bne') && args.length === 3 && parseNumber(args[1]) !== null) {
    const rs = reg(args[0], line);
    return [mk(encI(I_OPS.addi.op, 0, 1, imm(args[1], -32768, 32767, 'constant')), 0), mkB(encI(I_OPS[op].op, rs, 1, target(args[2], at(1)).off), 1, args[2])];
  }

  // --- real instructions
  if (op === 'mul') {
    need(3, 'rd, rs, rt');
    return [mk(encR(reg(args[1], line), reg(args[2], line), reg(args[0], line), 0, 2, 0x1c), 0)];
  }
  if (op in R_OPS) {
    const { funct, kind } = R_OPS[op];
    switch (kind) {
      case 'rd,rs,rt':
        need(3, 'rd, rs, rt (three registers; use the i-form such as addi for a constant)');
        return [mk(encR(reg(args[1], line), reg(args[2], line), reg(args[0], line), 0, funct), 0)];
      case 'rd,rt,sa':
        need(3, 'rd, rt, shift amount');
        return [mk(encR(0, reg(args[1], line), reg(args[0], line), imm(args[2], 0, 31, 'shift amount'), funct), 0)];
      case 'rd,rt,rs':
        need(3, 'rd, rt, rs');
        return [mk(encR(reg(args[2], line), reg(args[1], line), reg(args[0], line), 0, funct), 0)];
      case 'rs':
        need(1, 'one register');
        return [mk(encR(reg(args[0], line), 0, 0, 0, funct), 0)];
      case 'jalr':
        need(1, 'one register (the target address)');
        return [mk(encR(reg(args[0], line), 0, 31, 0, funct), 0)];
      case 'rs,rt':
        need(2, 'rs, rt');
        return [mk(encR(reg(args[0], line), reg(args[1], line), 0, 0, funct), 0)];
      case 'rd':
        need(1, 'one register');
        return [mk(encR(0, 0, reg(args[0], line), 0, funct), 0)];
      case 'none':
        need(0, 'no operands');
        return [mk(encR(0, 0, 0, 0, funct), 0)];
    }
  }
  if (op in REGIMM) {
    need(2, 'rs, label');
    return [mkB(encI(1, reg(args[0], line), REGIMM[op], target(args[1], at(0)).off), 0, args[1])];
  }
  if (op in J_OPS) {
    need(1, 'a label');
    const t = target(args[0], at(0));
    return [mkJ(encJ(J_OPS[op], t.addr >>> 2), args[0])];
  }
  const k = I_OPS[op];
  switch (k.kind) {
    case 'rt,rs,imm':
      need(3, 'rt, rs, constant');
      return [mk(encI(k.op, reg(args[1], line), reg(args[0], line), k.signed ? imm(args[2], -32768, 32767, 'immediate') : imm(args[2], 0, 65535, `${op} zero-extends its immediate, so the constant`)), 0)];
    case 'rt,imm':
      need(2, 'rt, constant');
      return [mk(encI(k.op, 0, reg(args[0], line), imm(args[1], 0, 65535, 'constant')), 0)];
    case 'rs,rt,label':
      need(3, 'rs, rt, label');
      return [mkB(encI(k.op, reg(args[0], line), reg(args[1], line), target(args[2], at(0)).off), 0, args[2])];
    case 'rs,label':
      need(2, 'rs, label');
      return [mkB(encI(k.op, reg(args[0], line), 0, target(args[1], at(0)).off), 0, args[1])];
    case 'mem': {
      need(2, 'rt, offset(base)');
      if (isLabel(args[1])) {
        // Pseudo form: lw $t0, label  ->  lui $at, %hi(label); lw $t0, %lo(label)($at)
        const t = args[1].trim();
        const a = labels[t];
        if (a === undefined) fail(line, `undefined label "${t}"`);
        const lo = sx16(a! & 0xffff);
        const hi = ((a! - lo) >>> 16) & 0xffff;
        return [mk(encI(I_OPS.lui.op, 0, 1, hi), 0), mk(encI(k.op, 1, reg(args[0], line), lo), 1)];
      }
      const mm = /^(.*?)\(\s*(\$\w+)\s*\)$/.exec(args[1].trim());
      if (!mm) fail(line, `${op} needs an address of the form offset($reg), e.g. 4($t0), or a data label`);
      const off = mm![1].trim() === '' ? 0 : imm(mm![1], -32768, 32767, 'offset');
      return [mk(encI(k.op, reg(mm![2], line), reg(args[0], line), off), 0)];
    }
  }
}

// ---------------------------------------------------------------------------------------------
// Simulator

export interface Cpu {
  regs: Int32Array; // 32 registers, signed view
  pc: number;
  hi: number;
  lo: number;
  mem: Map<number, number>; // byte address -> byte
  out: string;
  steps: number;
  /** Set when the program has stopped: a normal end or an exception. */
  halted: null | { kind: 'exit' | 'return' | 'end' | 'error'; message: string };
  input: number[];
}

export function freshCpu(p: Program, input: number[] = []): Cpu {
  const regs = new Int32Array(32);
  regs[28] = GP_INIT;
  regs[29] = SP_INIT;
  const mem = new Map<number, number>();
  p.data.forEach((b, i) => {
    if (b) mem.set(DATA_BASE + i, b);
  });
  return { regs, pc: p.entry, hi: 0, lo: 0, mem, out: '', steps: 0, halted: p.text.length ? null : { kind: 'end', message: 'The program has no instructions.' }, input: [...input] };
}

export function cloneCpu(c: Cpu): Cpu {
  return { ...c, regs: new Int32Array(c.regs), mem: new Map(c.mem), input: [...c.input], halted: c.halted && { ...c.halted } };
}

const validAddr = (a: number) => (a >= 0x10000000 && a < 0x10100000) || (a >= 0x7f000000 && a <= 0x7fffffff);

export interface StepInfo {
  /** Registers written (by index; 32 = HI, 33 = LO). */
  regs: number[];
  /** Memory written: address and size in bytes. */
  store: { addr: number; size: number } | null;
  /** Memory read. */
  load: { addr: number; size: number } | null;
  jumped: boolean;
}

export class MipsException extends Error {}

export function readMem(c: Cpu, addr: number, size: number): number {
  let v = 0;
  for (let b = size - 1; b >= 0; b--) v = v * 256 + (c.mem.get((addr + b) >>> 0) ?? 0);
  return v >>> 0;
}

function writeMem(c: Cpu, addr: number, size: number, v: number) {
  for (let b = 0; b < size; b++) {
    const byte = (v >>> (8 * b)) & 0xff;
    if (byte) c.mem.set((addr + b) >>> 0, byte);
    else c.mem.delete((addr + b) >>> 0);
  }
}

function readString(c: Cpu, addr: number): string {
  let s = '';
  for (let a = addr >>> 0; s.length < 10000; a++) {
    if (!validAddr(a)) throw new MipsException(`print_string: address ${hex8(a)} is outside memory`);
    const b = c.mem.get(a) ?? 0;
    if (!b) return s;
    s += String.fromCharCode(b);
  }
  return s;
}

/** Executes one instruction in place. Sets c.halted on exit or on an exception. */
export function step(p: Program, c: Cpu): StepInfo {
  const info: StepInfo = { regs: [], store: null, load: null, jumped: false };
  if (c.halted) return info;
  const idx = (c.pc - TEXT_BASE) / 4;
  const ins = p.text[idx];
  if (!ins || !Number.isInteger(idx)) {
    c.halted = idx === p.text.length ? { kind: 'end', message: 'Ran past the last instruction (no exit syscall): the program has ended.' } : { kind: 'error', message: `Bad PC ${hex8(c.pc)}: no instruction there.` };
    return info;
  }
  const r = c.regs;
  const set = (i: number, v: number) => {
    if (i !== 0) {
      r[i] = v | 0;
      info.regs.push(i);
    }
  };
  const pc = c.pc;
  let next = (pc + 4) >>> 0;
  const { name, f } = decode(ins.word);
  const simm = sx16(f.imm);
  const urs = r[f.rs] >>> 0;
  const urt = r[f.rt] >>> 0;
  try {
    const addrOf = () => (r[f.rs] + simm) >>> 0;
    const memCheck = (a: number, size: number, what: string) => {
      if (a % size) throw new MipsException(`Address error: ${what} at ${hex8(a)}, which is not a multiple of ${size} (unaligned access).`);
      if (!validAddr(a)) throw new MipsException(`Address error: ${what} at ${hex8(a)}, which is outside the data segment and stack${a < 0x1000 ? ' (a null or uninitialised pointer?)' : ''}.`);
    };
    switch (name) {
      case 'add':
      case 'addi': {
        const b = name === 'add' ? r[f.rt] : simm;
        const s = r[f.rs] + b;
        if (s > 2147483647 || s < -2147483648) throw new MipsException(`Arithmetic overflow: ${name} ${r[f.rs]} + ${b} does not fit in a signed 32-bit word (use ${name}u to wrap instead of trap).`);
        set(name === 'add' ? f.rd : f.rt, s);
        break;
      }
      case 'addu':
        set(f.rd, r[f.rs] + r[f.rt]);
        break;
      case 'addiu':
        set(f.rt, r[f.rs] + simm);
        break;
      case 'sub': {
        const s = r[f.rs] - r[f.rt];
        if (s > 2147483647 || s < -2147483648) throw new MipsException(`Arithmetic overflow: sub ${r[f.rs]} − ${r[f.rt]} does not fit in a signed 32-bit word (use subu to wrap instead of trap).`);
        set(f.rd, s);
        break;
      }
      case 'subu':
        set(f.rd, r[f.rs] - r[f.rt]);
        break;
      case 'and':
        set(f.rd, r[f.rs] & r[f.rt]);
        break;
      case 'or':
        set(f.rd, r[f.rs] | r[f.rt]);
        break;
      case 'xor':
        set(f.rd, r[f.rs] ^ r[f.rt]);
        break;
      case 'nor':
        set(f.rd, ~(r[f.rs] | r[f.rt]));
        break;
      case 'slt':
        set(f.rd, r[f.rs] < r[f.rt] ? 1 : 0);
        break;
      case 'sltu':
        set(f.rd, urs < urt ? 1 : 0);
        break;
      case 'andi':
        set(f.rt, r[f.rs] & f.imm);
        break;
      case 'ori':
        set(f.rt, r[f.rs] | f.imm);
        break;
      case 'xori':
        set(f.rt, r[f.rs] ^ f.imm);
        break;
      case 'slti':
        set(f.rt, r[f.rs] < simm ? 1 : 0);
        break;
      case 'sltiu':
        set(f.rt, urs < simm >>> 0 ? 1 : 0);
        break;
      case 'lui':
        set(f.rt, f.imm << 16);
        break;
      case 'sll':
        set(f.rd, r[f.rt] << f.shamt);
        break;
      case 'srl':
        set(f.rd, urt >>> f.shamt);
        break;
      case 'sra':
        set(f.rd, r[f.rt] >> f.shamt);
        break;
      case 'sllv':
        set(f.rd, r[f.rt] << (r[f.rs] & 31));
        break;
      case 'srlv':
        set(f.rd, urt >>> (r[f.rs] & 31));
        break;
      case 'srav':
        set(f.rd, r[f.rt] >> (r[f.rs] & 31));
        break;
      case 'mul':
        set(f.rd, Math.imul(r[f.rs], r[f.rt]));
        break;
      case 'mult':
      case 'multu': {
        const prod = name === 'mult' ? BigInt(r[f.rs]) * BigInt(r[f.rt]) : BigInt(urs) * BigInt(urt);
        c.hi = Number(BigInt.asIntN(32, prod >> 32n));
        c.lo = Number(BigInt.asIntN(32, prod));
        info.regs.push(32, 33);
        break;
      }
      case 'div':
      case 'divu': {
        if (r[f.rt] === 0) break; // MIPS does not trap; HI and LO are left unchanged here.
        if (name === 'div') {
          c.lo = Math.trunc(r[f.rs] / r[f.rt]) | 0;
          c.hi = r[f.rs] % r[f.rt] | 0;
        } else {
          c.lo = Math.trunc(urs / urt) | 0;
          c.hi = urs % urt | 0;
        }
        info.regs.push(32, 33);
        break;
      }
      case 'mfhi':
        set(f.rd, c.hi);
        break;
      case 'mflo':
        set(f.rd, c.lo);
        break;
      case 'lw':
      case 'lh':
      case 'lhu':
      case 'lb':
      case 'lbu': {
        const size = name === 'lw' ? 4 : name[1] === 'h' ? 2 : 1;
        const a = addrOf();
        memCheck(a, size, name);
        let v = readMem(c, a, size);
        if (name === 'lh') v = (v << 16) >> 16;
        if (name === 'lb') v = (v << 24) >> 24;
        set(f.rt, v);
        info.load = { addr: a, size };
        break;
      }
      case 'sw':
      case 'sh':
      case 'sb': {
        const size = name === 'sw' ? 4 : name === 'sh' ? 2 : 1;
        const a = addrOf();
        memCheck(a, size, name);
        writeMem(c, a, size, r[f.rt] >>> 0);
        info.store = { addr: a, size };
        break;
      }
      case 'beq':
      case 'bne':
      case 'blez':
      case 'bgtz':
      case 'bltz':
      case 'bgez': {
        const a = r[f.rs];
        const take = name === 'beq' ? a === r[f.rt] : name === 'bne' ? a !== r[f.rt] : name === 'blez' ? a <= 0 : name === 'bgtz' ? a > 0 : name === 'bltz' ? a < 0 : a >= 0;
        if (take) {
          next = (pc + 4 + (simm << 2)) >>> 0;
          info.jumped = true;
        }
        break;
      }
      case 'j':
      case 'jal':
        if (name === 'jal') set(31, pc + 4);
        next = (((pc + 4) & 0xf0000000) | (f.target << 2)) >>> 0;
        info.jumped = true;
        break;
      case 'jr':
        next = urs;
        info.jumped = true;
        break;
      case 'jalr':
        set(f.rd, pc + 4);
        next = urs;
        info.jumped = true;
        break;
      case 'syscall':
        syscall(c, info);
        break;
      default:
        throw new MipsException(`instruction ${name} is not simulated`);
    }
  } catch (e) {
    if (e instanceof MipsException) {
      c.halted = { kind: 'error', message: `${e.message} (at ${hex8(pc)}, line ${ins.line}: ${ins.source})` };
      c.steps++;
      return info;
    }
    throw e;
  }
  c.steps++;
  if (!c.halted) c.pc = next;
  if (!c.halted && c.pc === 0)
    c.halted =
      c.regs[29] >>> 0 === SP_INIT
        ? { kind: 'return', message: 'main returned (jr $ra with the initial $ra = 0): the program has ended, as SPIM’s start-up code would end it.' }
        : { kind: 'error', message: `Jumped to address 0x00000000 from ${hex8(pc)} with $sp not back at its starting value: a return address ($ra) that was never saved, or was overwritten?` };
  if (!c.halted && next % 4) c.halted = { kind: 'error', message: `Jump to ${hex8(next)}, which is not a multiple of 4.` };
  return info;
}

function syscall(c: Cpu, info: StepInfo) {
  const v0 = c.regs[2];
  switch (v0) {
    case 1:
      c.out += String(c.regs[4]);
      break;
    case 4:
      c.out += readString(c, c.regs[4] >>> 0);
      break;
    case 5: {
      if (!c.input.length) throw new MipsException('read_int (syscall 5): no more input values');
      c.regs[2] = c.input.shift()! | 0;
      info.regs.push(2);
      break;
    }
    case 10:
      c.halted = { kind: 'exit', message: 'exit (syscall 10).' };
      break;
    case 11:
      c.out += String.fromCharCode(c.regs[4] & 0xff);
      break;
    case 34:
      c.out += hex8(c.regs[4]);
      break;
    case 36:
      c.out += String(c.regs[4] >>> 0);
      break;
    default:
      throw new MipsException(`syscall ${v0} is not supported (use 1 print_int, 4 print_string, 5 read_int, 10 exit, 11 print_char, 34 print_hex, 36 print_unsigned)`);
  }
}

/** Runs to completion or until maxSteps; returns the CPU. */
export function run(p: Program, c: Cpu, maxSteps = 1_000_000): Cpu {
  while (!c.halted && c.steps < maxSteps) step(p, c);
  return c;
}

/** Field layout of a word for display: [name, width, value]. */
export function fieldLayout(word: number): { format: Format; fields: { name: string; bits: number; value: number }[] } {
  const d = decode(word);
  const f = d.f;
  if (d.format === 'R')
    return {
      format: 'R',
      fields: [
        { name: 'op', bits: 6, value: f.op },
        { name: 'rs', bits: 5, value: f.rs },
        { name: 'rt', bits: 5, value: f.rt },
        { name: 'rd', bits: 5, value: f.rd },
        { name: 'shamt', bits: 5, value: f.shamt },
        { name: 'funct', bits: 6, value: f.funct },
      ],
    };
  if (d.format === 'J')
    return {
      format: 'J',
      fields: [
        { name: 'op', bits: 6, value: f.op },
        { name: 'address', bits: 26, value: f.target },
      ],
    };
  return {
    format: 'I',
    fields: [
      { name: 'op', bits: 6, value: f.op },
      { name: 'rs', bits: 5, value: f.rs },
      { name: 'rt', bits: 5, value: f.rt },
      { name: 'immediate', bits: 16, value: f.imm },
    ],
  };
}

/** A one-line, plain-English account of what the instruction at the PC is about to do. */
export function explain(p: Program, c: Cpu): string {
  const ins = p.text[(c.pc - TEXT_BASE) / 4];
  if (!ins) return '';
  const { name, f } = decode(ins.word);
  const R = REG_NAMES;
  const r = c.regs;
  const v = (i: number) => `${R[i]} (${r[i]})`;
  const simm = sx16(f.imm);
  const ea = (r[f.rs] + simm) >>> 0;
  const ops: Record<string, string> = { add: '+', addu: '+', sub: '−', subu: '−', and: '&', or: '|', xor: '^', mul: '×' };
  if (ins.word === 0) return 'nop: does nothing.';
  switch (name) {
    case 'add':
    case 'addu':
    case 'sub':
    case 'subu':
    case 'and':
    case 'or':
    case 'xor':
    case 'mul':
      return `${R[f.rd]} ← ${v(f.rs)} ${ops[name]} ${v(f.rt)}${name === 'add' || name === 'sub' ? ', trapping on signed overflow' : ''}.`;
    case 'nor':
      return `${R[f.rd]} ← ~(${v(f.rs)} | ${v(f.rt)}).`;
    case 'slt':
    case 'sltu':
      return `${R[f.rd]} ← 1 if ${v(f.rs)} < ${v(f.rt)} as ${name === 'slt' ? 'signed' : 'unsigned'} numbers, else 0.`;
    case 'addi':
    case 'addiu':
      return `${R[f.rt]} ← ${v(f.rs)} + ${simm} (the 16-bit immediate, sign-extended)${name === 'addi' ? ', trapping on signed overflow' : ''}.`;
    case 'slti':
    case 'sltiu':
      return `${R[f.rt]} ← 1 if ${v(f.rs)} < ${simm} as ${name === 'slti' ? 'signed' : 'unsigned'} numbers, else 0.`;
    case 'andi':
    case 'ori':
    case 'xori':
      return `${R[f.rt]} ← ${v(f.rs)} ${name === 'andi' ? '&' : name === 'ori' ? '|' : '^'} 0x${f.imm.toString(16)} (immediate zero-extended).`;
    case 'lui':
      return `${R[f.rt]} ← 0x${f.imm.toString(16)} << 16 = ${hex8(f.imm << 16)} (upper half set, lower half zero).`;
    case 'sll':
    case 'srl':
    case 'sra':
      return `${R[f.rd]} ← ${v(f.rt)} ${name === 'sll' ? '<<' : name === 'srl' ? '>>> (logical)' : '>> (arithmetic)'} ${f.shamt}.`;
    case 'sllv':
    case 'srlv':
    case 'srav':
      return `${R[f.rd]} ← ${v(f.rt)} shifted by ${v(f.rs)} & 31.`;
    case 'mult':
    case 'multu':
      return `HI:LO ← ${v(f.rs)} × ${v(f.rt)} (${name === 'mult' ? 'signed' : 'unsigned'} 64-bit product).`;
    case 'div':
    case 'divu':
      return `LO ← ${v(f.rs)} / ${v(f.rt)}, HI ← remainder (${name === 'div' ? 'signed' : 'unsigned'}).`;
    case 'mfhi':
    case 'mflo':
      return `${R[f.rd]} ← ${name === 'mfhi' ? 'HI' : 'LO'} (${name === 'mfhi' ? c.hi : c.lo}).`;
    case 'lw':
    case 'lh':
    case 'lhu':
    case 'lb':
    case 'lbu': {
      const what = name === 'lw' ? 'the word' : name.startsWith('lh') ? 'the halfword' : 'the byte';
      const ext = name === 'lb' || name === 'lh' ? ', sign-extended' : name === 'lbu' || name === 'lhu' ? ', zero-extended' : '';
      return `${R[f.rt]} ← ${what} at ${simm}(${R[f.rs]}) = ${hex8(ea)}${ext}.`;
    }
    case 'sw':
    case 'sh':
    case 'sb': {
      const what = name === 'sw' ? 'word' : name === 'sh' ? 'low halfword' : 'low byte';
      return `Memory at ${simm}(${R[f.rs]}) = ${hex8(ea)} ← the ${what} of ${v(f.rt)}.`;
    }
    case 'beq':
    case 'bne': {
      const take = name === 'beq' ? r[f.rs] === r[f.rt] : r[f.rs] !== r[f.rt];
      return `Branch if ${v(f.rs)} ${name === 'beq' ? '=' : '≠'} ${v(f.rt)}: ${take ? 'taken' : 'not taken'}.`;
    }
    case 'blez':
    case 'bgtz':
    case 'bltz':
    case 'bgez': {
      const a = r[f.rs];
      const rel = { blez: '≤', bgtz: '>', bltz: '<', bgez: '≥' }[name];
      const take = name === 'blez' ? a <= 0 : name === 'bgtz' ? a > 0 : name === 'bltz' ? a < 0 : a >= 0;
      return `Branch if ${v(f.rs)} ${rel} 0: ${take ? 'taken' : 'not taken'}.`;
    }
    case 'j':
      return `Jump to ${hex8(((c.pc + 4) & 0xf0000000) | (f.target << 2))}.`;
    case 'jal':
      return `Jump to ${hex8(((c.pc + 4) & 0xf0000000) | (f.target << 2))} and save the return address ${hex8(c.pc + 4)} in $ra.`;
    case 'jr':
      return `Jump to the address in ${R[f.rs]} (${hex8(r[f.rs])}).`;
    case 'jalr':
      return `Jump to the address in ${R[f.rs]} and save ${hex8(c.pc + 4)} in ${R[f.rd]}.`;
    case 'syscall': {
      const names: Record<number, string> = { 1: `print_int: prints $a0 (${r[4]})`, 4: `print_string: prints the string at $a0 (${hex8(r[4])})`, 5: 'read_int: reads an integer into $v0', 10: 'exit', 11: `print_char: prints the character in $a0 (${r[4]})`, 34: 'print_hex: prints $a0 in hex', 36: 'print_unsigned: prints $a0 as unsigned' };
      return `syscall ${r[2]} (chosen by $v0): ${names[r[2]] ?? 'unsupported service'}.`;
    }
  }
  return name;
}
