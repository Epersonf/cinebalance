import { Component } from 'react';
import { UrnText } from './UrnText';

export class MovieStub extends Component<{ title: string; onRemove: () => void }> {
  override render() {
    const { title, onRemove } = this.props;
    return (
      <li className="stub pop">
        <span className="min-w-0 flex-1 break-words">🎞️ {title}</span>
        <button type="button" className="cursor-pointer px-2" aria-label={`${UrnText.remove}: ${title}`} onClick={onRemove}>
          ✕
        </button>
      </li>
    );
  }
}
