import { Component, type CSSProperties, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
  accent?: string;
  className?: string;
  delay?: number;
}

export class Panel extends Component<Props> {
  private static readonly staggerMs = 90;

  override render() {
    const { children, accent, className = '', delay = 0 } = this.props;
    const style = {
      '--accent': accent,
      animationDelay: `${delay * Panel.staggerMs}ms`,
    } as CSSProperties;
    return (
      <section className={`ticket rise ${className}`} style={style}>
        {children}
      </section>
    );
  }
}
