import fs from 'node:fs';
import path from 'node:path';

export function readJsonData<T>(relativePath: string): T {
  const absolutePath = path.resolve(process.cwd(), 'test-data', relativePath);
  return JSON.parse(fs.readFileSync(absolutePath, 'utf8')) as T;
}
