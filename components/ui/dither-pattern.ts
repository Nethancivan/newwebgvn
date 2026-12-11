const ink = [18, 15, 23];
const paper = [244, 241, 234];
const contrast = 1.4;
const pixelSize = 4;

export function makeDitherPattern(source: HTMLImageElement, displayWidth: number, displayHeight: number) {
  const pattern = document.createElement('canvas');
  const width = pattern.width = Math.max(1, Math.round(displayWidth / pixelSize));
  const height = pattern.height = Math.max(1, Math.round(displayHeight / pixelSize));
  const context = pattern.getContext('2d', { willReadFrequently: true });
  if (!context) return null;

  context.drawImage(source, 0, 0, width, height);
  const frame = context.getImageData(0, 0, width, height);
  const pixels = frame.data;
  const lightness = new Float32Array(width * height);

  for (let i = 0; i < lightness.length; i += 1) {
    const pixel = i * 4;
    const luma = .2126 * pixels[pixel] + .7152 * pixels[pixel + 1] + .0722 * pixels[pixel + 2];
    lightness[i] = Math.max(0, Math.min(255, (luma - 127.5) * contrast + 127.5));
  }

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const i = y * width + x;
      const pixel = i * 4;
      if (pixels[pixel + 3] === 0) continue;

      const white = lightness[i] >= 127.5;
      const [red, green, blue] = white ? paper : ink;
      pixels[pixel] = red;
      pixels[pixel + 1] = green;
      pixels[pixel + 2] = blue;

      // Floyd–Steinberg error diffusion, with transparency kept from the supplied art.
      const error = (lightness[i] - (white ? 255 : 0)) * pixels[pixel + 3] / (255 * 16);
      if (x + 1 < width) lightness[i + 1] += error * 7;
      if (y + 1 === height) continue;
      if (x > 0) lightness[i + width - 1] += error * 3;
      lightness[i + width] += error * 5;
      if (x + 1 < width) lightness[i + width + 1] += error;
    }
  }

  context.putImageData(frame, 0, 0);
  return pattern;
}
