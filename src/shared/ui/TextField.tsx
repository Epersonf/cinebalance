import { Component, type InputHTMLAttributes } from 'react';

type Props = InputHTMLAttributes<HTMLInputElement> & { label: string; hideLabel?: boolean };

export class TextField extends Component<Props> {
  override render() {
    const { label, hideLabel, ...input } = this.props;
    return (
      <label className="flex w-full flex-col gap-1 text-sm text-cream/70">
        <span className={hideLabel ? 'sr-only' : ''}>{label}</span>
        <input className="field" {...input} />
      </label>
    );
  }
}
