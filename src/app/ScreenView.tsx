import { Component } from 'react';
import { ConferenceScreen } from '../modules/draw';
import { DrawScreen } from '../modules/draw';
import { HistoryScreen } from '../modules/history';
import { HomeScreen } from '../modules/pools';
import { UrnScreen } from '../modules/urn';
import { WizardScreen } from '../modules/wizard';
import type { AppServices } from './AppServices';
import { Route } from './Route';
import { Screen } from './Screen';

export class ScreenView extends Component<{ services: AppServices }> {
  override render() {
    const { services } = this.props;
    const { navigator, store } = services;
    const { screen, poolId, show } = navigator.route;
    const home = () => navigator.go(new Route());
    const open = (next: Screen, id = poolId) => navigator.go(new Route(next, id));
    if (screen === Screen.Wizard) {
      return <WizardScreen store={store} onBack={home} onCreated={(id) => open(Screen.Urn, id)} />;
    }
    const pool = store.find(poolId);
    if (!pool) return <HomeScreen services={services} />;
    const toUrn = () => open(Screen.Urn);
    switch (screen) {
      case Screen.Conference:
        return <ConferenceScreen services={services} pool={pool} />;
      case Screen.Draw:
        return <DrawScreen pool={pool} show={show!} duration={services.reelDuration} onDone={toUrn} />;
      case Screen.History:
        return <HistoryScreen pool={pool} onBack={toUrn} />;
      default:
        return (
          <UrnScreen
            store={store}
            pool={pool}
            onBack={home}
            onHistory={() => open(Screen.History)}
            onConfer={() => open(Screen.Conference)}
          />
        );
    }
  }
}
