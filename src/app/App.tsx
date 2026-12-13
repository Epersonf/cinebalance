import { Component } from 'react';
import { CommonText } from '../shared/constants/CommonText';
import { Alert } from '../shared/ui/Alert';
import { LocaleSelect } from '../shared/ui/LocaleSelect';
import { Observe } from '../shared/ui/Observe';
import type { AppServices } from './AppServices';
import { ScreenView } from './ScreenView';

export class App extends Component<{ services: AppServices }, { saveFailed: boolean }> {
  override state = { saveFailed: false };
  private unsubscribe = () => {};

  override componentDidMount() {
    this.unsubscribe = this.props.services.persister.failures.subscribe(() =>
      this.setState({ saveFailed: true }),
    );
  }

  override componentWillUnmount() {
    this.unsubscribe();
  }

  override render() {
    const { services } = this.props;
    return (
      <Observe channels={[services.locale.changes]}>
        {() => (
          <main className="mx-auto max-w-4xl px-4 py-6">
            <div className="mb-3 flex justify-end">
              <LocaleSelect store={services.locale} />
            </div>
            <Alert message={this.state.saveFailed ? CommonText.saveFailed : null} />
            <Observe channels={[services.store.changes, services.navigator.changes]}>
              {() => <ScreenView services={services} />}
            </Observe>
          </main>
        )}
      </Observe>
    );
  }
}
