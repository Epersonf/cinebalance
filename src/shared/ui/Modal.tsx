import { Component, createRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { CommonText } from '../constants/CommonText';
import { Button } from './Button';
import { ButtonVariant } from './ButtonVariant';

interface Props {
  title: string;
  children: ReactNode;
  onClose: () => void;
}

export class Modal extends Component<Props> {
  private static readonly closeKey = 'Escape';
  private readonly dialog = createRef<HTMLDivElement>();

  private readonly onKey = (event: KeyboardEvent) => {
    if (event.key === Modal.closeKey) this.props.onClose();
  };

  override componentDidMount() {
    document.addEventListener('keydown', this.onKey);
    this.dialog.current?.focus();
  }

  override componentWillUnmount() {
    document.removeEventListener('keydown', this.onKey);
  }

  override render() {
    const { title, children, onClose } = this.props;
    return createPortal(
      <div className="backdrop" onClick={onClose}>
        <div
          ref={this.dialog}
          role="dialog"
          aria-modal="true"
          aria-label={title}
          tabIndex={-1}
          className="ticket pop max-h-[85vh] w-full max-w-lg overflow-y-auto"
          onClick={(event) => event.stopPropagation()}
        >
          <h2 className="title mb-4 text-2xl">{title}</h2>
          {children}
          <Button variant={ButtonVariant.Ghost} className="mt-5 w-full" onClick={onClose}>
            {CommonText.close}
          </Button>
        </div>
      </div>,
      document.body,
    );
  }
}
