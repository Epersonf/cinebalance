import { EventChannel } from '../shared/events/EventChannel';
import { Route } from './Route';

export class Navigator {
  readonly changes = new EventChannel<Route>();
  private current = new Route();

  get route(): Route {
    return this.current;
  }

  go(route: Route): void {
    this.current = route;
    this.changes.publish(route);
    window.scrollTo?.({ top: 0 });
  }
}
