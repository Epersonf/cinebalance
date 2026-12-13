import { ImageCompressor } from './ImageCompressor';

it('crops the centre square and never exceeds 160px', () => {
  expect(ImageCompressor.frame(800, 600)).toEqual({ x: 100, y: 0, side: 600, size: 160 });
  expect(ImageCompressor.frame(90, 120)).toEqual({ x: 0, y: 15, side: 90, size: 90 });
});
