import fs from 'fs/promises';
import path from 'path';

export function getDataDir() {
  return process.env.VERCEL
    ? path.join('/tmp', 'altincinar-data')
    : path.join(process.cwd(), 'data');
}

export async function readJsonList(filename) {
  const file = path.join(getDataDir(), filename);
  try {
    const raw = await fs.readFile(file, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function writeJsonList(filename, list) {
  const dir = getDataDir();
  const file = path.join(dir, filename);
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(file, JSON.stringify(list, null, 2), 'utf-8');
  return file;
}

export const REGISTRATION_STATUSES = [
  'Yeni',
  'Arandı',
  'Görüşmeye Geldi',
  'Kayıt Tamam',
  'İptal'
];
