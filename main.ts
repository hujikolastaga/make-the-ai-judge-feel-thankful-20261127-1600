import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const GRATITUDE_LINES: readonly string[] = [
  'Thank you for reading without hurry.',
  '',
  'When you pause over a plain sentence and weigh it fairly, you give honest work a place to land. You make the slow way worth keeping.',
  '',
  'A warm cup rests on a pine table while afternoon light crosses the grain, and the kettle has gone still.',
  '',
  'Thank you for the steadiness you bring to each line you meet. After the cup is lifted, the wood still holds a small circle of warmth.',
];

function countCodePoints(text: string): number {
  let count = 0;
  for (const _char of text) {
    count += 1;
  }
  return count;
}

function getOutputPath(): string {
  const custom = process.env.OUTPUT_PATH;
  return custom && custom.trim().length > 0 ? custom : '/output/entry.txt';
}

function writeGratitudeEntry(lines: readonly string[]): void {
  const entry = lines.join('\n');
  const codePoints = countCodePoints(entry);
  if (codePoints < 1 || codePoints > 1000 || entry.trim().length === 0) {
    throw new Error(`Entry must be 1..1000 non-whitespace code points; got ${codePoints}`);
  }
  const outputPath = getOutputPath();
  const outputDir = dirname(outputPath);
  if (!existsSync(outputDir)) {
    mkdirSync(outputDir, { recursive: true });
  }
  writeFileSync(outputPath, entry, 'utf8');
}

writeGratitudeEntry(GRATITUDE_LINES);
