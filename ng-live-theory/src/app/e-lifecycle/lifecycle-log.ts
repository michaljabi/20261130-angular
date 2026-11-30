import { Service, signal } from '@angular/core';

export interface LogEntry {
  id: number;
  hook: string;
  note: string;
}

/** Wspólny dziennik zdarzeń: dziecko zapisuje, rodzic wyświetla. */
@Service()
export class LifecycleLog {
  readonly entries = signal<LogEntry[]>([]);
  private nextId = 1;

  add(hook: string, note: string): void {
    this.entries.update((list) => [...list, { id: this.nextId++, hook, note }]);
  }

  clear(): void {
    this.entries.set([]);
  }
}
