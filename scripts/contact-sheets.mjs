import sharp from 'sharp';
import { readdir } from 'node:fs/promises';

for (const device of ['desktop', 'mobile']) {
  const folder = 'artifacts/' + device;
  const files = (await readdir(folder)).filter(file => file.endsWith('.jpg') && !/^(home-|hero-)/.test(file));
  const columns = device === 'desktop' ? 5 : 8;
  const width = device === 'desktop' ? 298 : 175;
  const height = 417;
  const rows = Math.ceil(files.length / columns);
  const tiles = await Promise.all(files.map(async (file, index) => {
    const top = Math.floor(index / columns) * height;
    const left = index % columns * width;
    const input = await sharp(folder + '/' + file)
      .resize(width - 14, height - 27, { fit: 'inside' })
      .flatten({ background: '#101014' }).png().toBuffer();
    const label = Buffer.from('<svg width="' + width + '" height="24"><text x="7" y="16" fill="#f4f1ea" font-family="sans-serif" font-size="11">' + file.replace('.jpg', '') + '</text></svg>');
    return [{ input, left: left + 7, top: top + 24 }, { input: label, left, top }];
  }));
  await sharp({ create: { width: columns * width, height: rows * height, channels: 3, background: '#101014' } })
    .composite(tiles.flat()).jpeg({ quality: 88 }).toFile('artifacts/' + device + '-overview.jpg');
}
