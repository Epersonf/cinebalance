import { Component } from 'react';
import { Button } from './Button';
import { ButtonVariant } from './ButtonVariant';

interface Props {
  label: string;
  confirmLabel: string;
  onConfirm: () => void;
}

export class ConfirmButton extends Component<Props, { armed: boolean }> {
  override state = { armed: false };

  override render() {
    const { label, confirmLabel, onConfirm } = this.props;
    const { armed } = this.state;
    return (
      <Button
        variant={armed ? ButtonVariant.Danger : ButtonVariant.Ghost}
        onClick={() => (armed ? onConfirm() : this.setState({ armed: true }))}
        onBlur={() => this.setState({ armed: false })}
      >
        {armed ? confirmLabel : label}
      </Button>
    );
  }
}
