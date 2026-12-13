import { Component, type CSSProperties } from 'react';
import type { Choice } from './Choice';

interface Props<T> {
  label: string;
  choices: Choice<T>[];
  value: T;
  onChange: (value: T) => void;
  swatches?: boolean;
}

export class ChoiceGroup<T extends string | number> extends Component<Props<T>> {
  override render() {
    const { label, choices, value, onChange, swatches } = this.props;
    return (
      <div role="radiogroup" aria-label={label} className="flex flex-col gap-2">
        <span className="text-sm text-cream/70">{label}</span>
        <div className="flex flex-wrap gap-2">
          {choices.map((choice) => (
            <button
              key={choice.value}
              type="button"
              role="radio"
              aria-label={choice.label}
              aria-checked={choice.value === value}
              className={swatches ? 'swatch' : 'chip'}
              style={swatches ? ({ background: choice.value } as CSSProperties) : undefined}
              onClick={() => onChange(choice.value)}
            >
              {swatches ? null : choice.content}
            </button>
          ))}
        </div>
      </div>
    );
  }
}
