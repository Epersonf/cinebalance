import { ImageFrame } from './ImageFrame';

export class ImageCompressor {
  private static readonly maxSize = 160;
  private static readonly quality = 0.82;
  private static readonly mimeType = 'image/jpeg';

  static frame(width: number, height: number): ImageFrame {
    const side = Math.min(width, height);
    const size = Math.min(side, ImageCompressor.maxSize);
    return new ImageFrame((width - side) / 2, (height - side) / 2, side, size);
  }

  static async compress(file: Blob): Promise<string> {
    const bitmap = await createImageBitmap(file);
    const { x, y, side, size } = ImageCompressor.frame(bitmap.width, bitmap.height);
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = size;
    canvas.getContext('2d')!.drawImage(bitmap, x, y, side, side, 0, 0, size, size);
    bitmap.close();
    return canvas.toDataURL(ImageCompressor.mimeType, ImageCompressor.quality);
  }
}
