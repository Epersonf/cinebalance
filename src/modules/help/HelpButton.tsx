import { Component } from 'react';
import { CommonText } from '../../shared/constants/CommonText';
import { Button } from '../../shared/ui/Button';
import { ButtonVariant } from '../../shared/ui/ButtonVariant';
import { Modal } from '../../shared/ui/Modal';
import { Tabs } from '../../shared/ui/Tabs';
import { ExampleTab } from './ExampleTab';
import { HelpText } from './HelpText';

export class HelpButton extends Component<object, { open: boolean }> {
  override state = { open: false };

  override render() {
    return (
      <>
        <Button variant={ButtonVariant.Ghost} onClick={() => this.setState({ open: true })}>
          {CommonText.howItWorks}
        </Button>
        {this.state.open && (
          <Modal title={HelpText.title} onClose={() => this.setState({ open: false })}>
            <Tabs titles={HelpText.tabs} panels={[this.spirit(), <ExampleTab />, this.transparency()]} />
          </Modal>
        )}
      </>
    );
  }

  private spirit() {
    return HelpText.spirit.map(([icon, text], index) => (
      <p key={text} className="story rise mb-3 flex gap-3" style={{ animationDelay: `${index * 0.2}s` }}>
        <span className="text-3xl">{icon}</span>
        {text}
      </p>
    ));
  }

  private transparency() {
    return HelpText.transparency.map((text) => (
      <p key={text} className="story mb-3">
        {text}
      </p>
    ));
  }
}
