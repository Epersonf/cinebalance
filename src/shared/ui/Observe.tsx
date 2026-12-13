import { Component, type ReactNode } from 'react';
import type { Subscribable } from '../events/Subscribable';

interface Props {
  channels: Subscribable[];
  children: () => ReactNode;
}

export class Observe extends Component<Props> {
  private subscriptions: (() => void)[] = [];

  override componentDidMount() {
    this.subscriptions = this.props.channels.map((channel) =>
      channel.subscribe(() => this.forceUpdate()),
    );
  }

  override componentWillUnmount() {
    this.subscriptions.forEach((unsubscribe) => unsubscribe());
  }

  override render() {
    return this.props.children();
  }
}
