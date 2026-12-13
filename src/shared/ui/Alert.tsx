import { Component } from 'react';

export class Alert extends Component<{ message: string | null }> {
  override render() {
    const { message } = this.props;
    return message ? (
      <p role="alert" className="alert rise">
        {message}
      </p>
    ) : null;
  }
}
