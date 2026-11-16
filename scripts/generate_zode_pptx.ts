import fs from 'fs';
import path from 'path';
import { buildZodeManualPptx, ImageResolver } from '../src/utils/zodeManualExport';

const OUT_DIR = path.resolve('public/downloads');
const OUT_FILE = path.join(OUT_DIR, 'Manual_Book_ZODE_V_Fold_Lengkap_Bahasa_Indonesia.pptx');

const resolveNodeImage: ImageResolver = (imageUrl) => {
  const rel = imageUrl.startsWith('/') ? imageUrl.slice(1) : imageUrl;
  const fullPath = path.resolve('public', rel);
  if (!fs.existsSync(fullPath)) {
    console.warn(`[WARN] Image missing: ${fullPath}`);
    return null;
  }
  const ext = path.extname(fullPath).toLowerCase().replace('.', '') || 'png';
  const b64 = fs.readFileSync(fullPath).toString('base64');
  return `data:image/${ext};base64,${b64}`;
};

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  console.log('Building complete Indonesian ZODE PowerPoint (.pptx)...');
  const pptx = await buildZodeManualPptx(resolveNodeImage);
  await pptx.writeFile({ fileName: OUT_FILE });
  const stats = fs.statSync(OUT_FILE);
  console.log(`Done! Saved PPTX (${(stats.size / (1024 * 1024)).toFixed(2)} MB) at ${OUT_FILE}`);
}

main().catch((err) => {
  console.error('Failed to generate PPTX:', err);
  process.exit(1);
});
