import { Component } from 'react';
import { Choice } from '../../shared/ui/Choice';
import { ChoiceGroup } from '../../shared/ui/ChoiceGroup';
import { HelpScenarios } from './HelpScenarios';
import { HelpText } from './HelpText';
import { StoryTimeline } from './StoryTimeline';

export class ExampleTab extends Component<object, { selected: number }> {
  override state = { selected: 0 };

  override render() {
    const { selected } = this.state;
    const scenario = HelpScenarios.all[selected]!;
    return (
      <div className="flex flex-col gap-4">
        <ChoiceGroup
          label={HelpText.tabs[1]!}
          choices={HelpScenarios.all.map((item, index) => new Choice(index, item.label))}
          value={selected}
          onChange={(value) => this.setState({ selected: value })}
        />
        <StoryTimeline key={selected} {...scenario} />
      </div>
    );
  }
}
