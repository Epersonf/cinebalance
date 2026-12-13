import { Component } from 'react';
import { Palette } from '../constants/Palette';

export class Confetti extends Component {
  private static readonly pieces = 70;

  override render() {
    return (
      <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
        {Array.from({ length: Confetti.pieces }, (_, index) => (
          <i
            key={index}
            className="confetti"
            style={{
              left: `${(index * 37) % 100}%`,
              background: Palette.accents[index % Palette.accents.length],
              animationDelay: `${(index % 14) * 0.12}s`,
              animationDuration: `${2.4 + (index % 5) * 0.4}s`,
            }}
          />
        ))}
      </div>
    );
  }
}
