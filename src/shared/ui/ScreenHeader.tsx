import { Component, type ReactNode } from 'react';
import { CommonText } from '../constants/CommonText';
import { Button } from './Button';
import { ButtonVariant } from './ButtonVariant';

interface Props {
  title: string;
  onBack: () => void;
  children?: ReactNode;
}

export class ScreenHeader extends Component<Props> {
  override render() {
    const { title, onBack, children } = this.props;
    return (
      <header className="mb-6 flex flex-wrap items-center gap-3">
        <Button variant={ButtonVariant.Ghost} onClick={onBack} aria-label={CommonText.back}>
          <span className="inline-block rtl:-scale-x-100">←</span>
        </Button>
        <h1 className="title min-w-48 flex-1 text-2xl break-words sm:text-3xl">{title}</h1>
        {children}
      </header>
    );
  }
}
