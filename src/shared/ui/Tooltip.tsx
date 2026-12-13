import { Component, type ReactNode } from 'react';
import { CommonText } from '../constants/CommonText';

interface Props {
  text: string;
  children?: ReactNode;
}

export class Tooltip extends Component<Props, { open: boolean }> {
  override state = { open: false };

  private readonly show = () => this.setState({ open: true });
  private readonly hide = () => this.setState({ open: false });

  override render() {
    return (
      <span className="relative inline-flex" onMouseEnter={this.show} onMouseLeave={this.hide}>
        <button
          type="button"
          className="hint"
          aria-label={CommonText.hint}
          onClick={this.show}
          onBlur={this.hide}
        >
          {this.props.children ?? '?'}
        </button>
        {this.state.open && (
          <span role="tooltip" className="bubble">
            {this.props.text}
          </span>
        )}
      </span>
    );
  }
}
