import { Component } from 'react';
import type { MoviePool } from '../pool/domain/MoviePool';
import { Celebration } from './Celebration';
import type { DrawShow } from './DrawShow';
import { FilmReel } from './FilmReel';

interface Props {
  pool: MoviePool;
  show: DrawShow;
  duration: number;
  onDone: () => void;
}

export class DrawScreen extends Component<Props, { revealed: boolean }> {
  override state = { revealed: false };

  override render() {
    const { pool, show, duration, onDone } = this.props;
    return this.state.revealed ? (
      <Celebration pool={pool} show={show} onDone={onDone} />
    ) : (
      <FilmReel pool={pool} show={show} duration={duration} onDone={() => this.setState({ revealed: true })} />
    );
  }
}
