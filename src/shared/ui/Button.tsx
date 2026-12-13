import { Component, type ButtonHTMLAttributes } from 'react';
import { ButtonVariant } from './ButtonVariant';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant };

export class Button extends Component<Props> {
  override render() {
    const { variant = ButtonVariant.Primary, className = '', ...rest } = this.props;
    return <button type="button" className={`btn ${variant} ${className}`} {...rest} />;
  }
}
