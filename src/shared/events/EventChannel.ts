export class EventChannel<T> {
  private readonly listeners = new Set<(value: T) => void>();

  subscribe(listener: (value: T) => void): () => void {
    this.listeners.add(listener);
    return () => void this.listeners.delete(listener);
  }

  publish(value: T): void {
    this.listeners.forEach((listener) => listener(value));
  }
}
