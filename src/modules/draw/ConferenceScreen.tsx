import { Component } from 'react';
import type { AppServices } from '../../app/AppServices';
import { Route } from '../../app/Route';
import { Screen } from '../../app/Screen';
import { Avatar, Button, Panel, ScreenHeader, Tooltip } from '../../shared/ui';
import type { MoviePool } from '../pool/domain/MoviePool';
import { DrawShow } from './DrawShow';
import { DrawText } from './DrawText';

export class ConferenceScreen extends Component<{ services: AppServices; pool: MoviePool }, { confirmed: boolean }> {
  override state = { confirmed: false };

  private readonly roll = () => {
    const { services, pool } = this.props;
    const candidates = pool.activeMovies();
    // Leave this screen first: the draw empties a slot that it would otherwise re-render.
    services.navigator.go(new Route(Screen.Urn, pool.id));
    // The result is persisted before the animation, so reloading cannot re-roll it.
    const record = services.store.draw(pool.id);
    services.navigator.go(new Route(Screen.Draw, pool.id, new DrawShow(candidates, record)));
  };

  override render() {
    const { services, pool } = this.props;
    const back = () => services.navigator.go(new Route(Screen.Urn, pool.id));
    return (
      <>
        <ScreenHeader title={DrawText.conferenceTitle} onBack={back}>
          <Tooltip text={DrawText.conferenceHint} />
        </ScreenHeader>
        {pool.rulesText && <p className="story mb-4">{pool.rulesText}</p>}
        <ul className="grid gap-3 sm:grid-cols-2">
          {pool.activeMovies().map((movie, index) => {
            const person = pool.participant(movie.participantId);
            return (
              <li key={movie.id}>
                <Panel accent={person.color} delay={index} className="flex items-center gap-3">
                  <Avatar name={person.name} color={person.color} type={person.avatarType} value={person.avatarValue} />
                  <span className="min-w-0 break-words">{movie.title}</span>
                </Panel>
              </li>
            );
          })}
        </ul>
        <label className="story mt-5 flex cursor-pointer items-center gap-3">
          <input
            type="checkbox"
            className="size-5 accent-gold"
            checked={this.state.confirmed}
            onChange={(event) => this.setState({ confirmed: event.target.checked })}
          />
          {DrawText.confirm}
        </label>
        <Button className="glow mt-4 w-full text-lg" disabled={!this.state.confirmed} onClick={this.roll}>
          {DrawText.roll}
        </Button>
      </>
    );
  }
}
