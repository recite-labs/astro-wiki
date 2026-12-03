/**
 * Two-column diffs in the style of MediaWiki's DifferenceEngine: line diff, with word-level
 * highlighting inside changed lines.
 */
import { diffLines, diffWordsWithSpace } from 'diff';
import { escapeHtml } from './html';

export type DiffRow =
  | { type: 'lineno'; left: number; right: number }
  | { type: 'context'; left: string; right: string }
  | { type: 'change'; left: string | null; right: string | null };

const CONTEXT = 2;

function inlineDiff(a: string, b: string): [string, string] {
  let left = '';
  let right = '';
  for (const part of diffWordsWithSpace(a, b)) {
    const v = escapeHtml(part.value);
    if (part.added) right += `<ins class="diffchange diffchange-inline">${v}</ins>`;
    else if (part.removed) left += `<del class="diffchange diffchange-inline">${v}</del>`;
    else {
      left += v;
      right += v;
    }
  }
  return [left, right];
}

/** Rows hold HTML-escaped content. */
export function diffRows(oldText: string, newText: string): DiffRow[] {
  const parts = diffLines(oldText.replace(/\r\n?/g, '\n') + '\n', newText.replace(/\r\n?/g, '\n') + '\n');
  // Flatten into a list of ops per line.
  type Op = { kind: 'same' | 'del' | 'add'; line: string };
  const ops: Op[] = [];
  for (const p of parts) {
    const lines = p.value.replace(/\n$/, '').split('\n');
    for (const line of lines) ops.push({ kind: p.added ? 'add' : p.removed ? 'del' : 'same', line });
  }

  // Pair runs of deletions with following additions.
  const rows: { row: DiffRow; leftNo: number; rightNo: number }[] = [];
  let l = 1;
  let r = 1;
  for (let i = 0; i < ops.length; ) {
    if (ops[i].kind === 'same') {
      rows.push({ row: { type: 'context', left: escapeHtml(ops[i].line), right: escapeHtml(ops[i].line) }, leftNo: l++, rightNo: r++ });
      i++;
      continue;
    }
    const dels: string[] = [];
    const adds: string[] = [];
    while (i < ops.length && ops[i].kind === 'del') dels.push(ops[i++].line);
    while (i < ops.length && ops[i].kind === 'add') adds.push(ops[i++].line);
    const n = Math.max(dels.length, adds.length);
    for (let k = 0; k < n; k++) {
      const d = dels[k];
      const a = adds[k];
      if (d !== undefined && a !== undefined) {
        const [left, right] = inlineDiff(d, a);
        rows.push({ row: { type: 'change', left, right }, leftNo: l++, rightNo: r++ });
      } else if (d !== undefined) {
        rows.push({ row: { type: 'change', left: escapeHtml(d), right: null }, leftNo: l++, rightNo: r });
      } else {
        rows.push({ row: { type: 'change', left: null, right: escapeHtml(a!) }, leftNo: l, rightNo: r++ });
      }
    }
  }

  // Keep only changes plus a little context, with "Line N:" headers between hunks.
  const keep = rows.map(() => false);
  rows.forEach((x, idx) => {
    if (x.row.type === 'change') for (let k = Math.max(0, idx - CONTEXT); k <= Math.min(rows.length - 1, idx + CONTEXT); k++) keep[k] = true;
  });
  const out: DiffRow[] = [];
  let prevKept = false;
  rows.forEach((x, idx) => {
    if (!keep[idx]) {
      prevKept = false;
      return;
    }
    if (!prevKept) out.push({ type: 'lineno', left: x.leftNo, right: x.rightNo });
    out.push(x.row);
    prevKept = true;
  });
  return out;
}
