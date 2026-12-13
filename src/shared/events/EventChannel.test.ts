import { EventChannel } from './EventChannel';

it('notifies subscribers until they unsubscribe', () => {
  const channel = new EventChannel<number>();
  const seen: number[] = [];
  const unsubscribe = channel.subscribe((value) => seen.push(value));
  channel.publish(1);
  unsubscribe();
  channel.publish(2);
  expect(seen).toEqual([1]);
});
