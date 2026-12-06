// Bold, dated, and checkable on-chain.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = 'In 2027, an AI agent will hold the keys to a Bitcoin treasury larger than 10,000 BTC—and its first public trade will be audited live on-chain.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${line}\n`, 'utf8');
