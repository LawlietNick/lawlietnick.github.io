import { readFileSync } from "node:fs";
import { join } from "node:path";

// Real pixel size of a JPEG under public/, for og:image:width/height.
// Returns undefined for anything else, so the tags are left out rather than wrong.
export function ogImageSize(pathname) {
  let buf;
  try {
    // The build runs from the project root; import.meta.url points into the bundle.
    buf = readFileSync(join(process.cwd(), "public", decodeURIComponent(pathname)));
  } catch {
    return undefined;
  }
  if (buf[0] !== 0xff || buf[1] !== 0xd8) return undefined;
  let i = 2;
  while (i + 9 < buf.length) {
    if (buf[i] !== 0xff) return undefined;
    const marker = buf[i + 1];
    // SOF0–SOF15 hold the frame size; C4, C8 and CC are other segments.
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
      return { height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7) };
    }
    i += 2 + buf.readUInt16BE(i + 2);
  }
  return undefined;
}
