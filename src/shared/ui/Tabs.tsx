import { Component, type ReactNode } from 'react';

interface Props {
  titles: string[];
  panels: ReactNode[];
}

export class Tabs extends Component<Props, { active: number }> {
  override state = { active: 0 };

  override render() {
    const { titles, panels } = this.props;
    const { active } = this.state;
    return (
      <>
        <div role="tablist" className="mb-4 flex flex-wrap gap-2">
          {titles.map((title, index) => (
            <button
              key={title}
              type="button"
              role="tab"
              aria-selected={index === active}
              className="chip text-sm"
              onClick={() => this.setState({ active: index })}
            >
              {title}
            </button>
          ))}
        </div>
        <div role="tabpanel" key={active} className="rise">
          {panels[active]}
        </div>
      </>
    );
  }
}
