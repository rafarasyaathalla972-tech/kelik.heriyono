import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import { buildJsmManualPptx, JsmImageResolver } from '../src/utils/jsmManualExport';

const OUT_DIR = path.resolve('public/downloads');
const OUT_FILE = path.join(OUT_DIR, 'Manual_Book_PM_JSM_54X11320012_Cylinder_Mould.pptx');
const OPT_IMG_DIR = '/tmp/jsm_opt_img';

const resolveNodeImage: JsmImageResolver = (imageUrl) => {
  const rel = imageUrl.startsWith('/') ? imageUrl.slice(1) : imageUrl;
  const fullPath = path.resolve('public', rel);
  if (!fs.existsSync(fullPath)) {
    console.warn(`[WARN] Missing image: ${fullPath}`);
    return null;
  }

  fs.mkdirSync(OPT_IMG_DIR, { recursive: true });
  const optPath = path.join(OPT_IMG_DIR, path.basename(fullPath, path.extname(fullPath)) + '.jpg');
  if (!fs.existsSync(optPath)) {
    try {
      execFileSync('convert', [
        fullPath,
        '-background', 'white',
        '-alpha', 'remove',
        '-strip',
        '-resize', '1360x1360>',
        '-quality', '84',
        optPath,
      ]);
    } catch {
      // Fallback to original file
    }
  }

  const target = fs.existsSync(optPath) ? optPath : fullPath;
  const ext = path.extname(target).toLowerCase().replace('.', '') || 'jpeg';
  const b64 = fs.readFileSync(target).toString('base64');
  return `data:image/${ext === 'jpg' ? 'jpeg' : ext};base64,${b64}`;
};

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  console.log('Generating JSM 54X11320012 1/2 Cylinder Mould PowerPoint (.pptx)...');
  const pptx = await buildJsmManualPptx(resolveNodeImage);
  await pptx.writeFile({ fileName: OUT_FILE });
  const stats = fs.statSync(OUT_FILE);
  console.log(`Saved PPTX (${(stats.size / (1024 * 1024)).toFixed(2)} MB) at ${OUT_FILE}`);
}

main().catch((err) => {
  console.error('Failed to generate JSM PPTX:', err);
  process.exit(1);
});
