import { Component, type CSSProperties } from 'react';
import { Button, ButtonVariant } from '../../shared/ui';
import type { MovieEntry } from '../pool/domain/MovieEntry';
import type { MoviePool } from '../pool/domain/MoviePool';
import type { DrawShow } from './DrawShow';
import { DrawText } from './DrawText';
import { ReelPlan } from './ReelPlan';

interface Props {
  pool: MoviePool;
  show: DrawShow;
  duration: number;
  onDone: () => void;
}

export class FilmReel extends Component<Props, { position: number }> {
  override state = { position: 0 };
  private readonly plan = ReelPlan.build<MovieEntry>(this.props.show.candidates, this.props.show.winner);
  private frame = 0;
  private start: number | null = null;

  private readonly tick = (now: number) => {
    this.start ??= now;
    const { duration, onDone } = this.props;
    const progress = duration ? Math.min(1, (now - this.start) / duration) : 1;
    this.setState({ position: ReelPlan.ease(progress) * this.plan.target });
    if (progress < 1) this.frame = requestAnimationFrame(this.tick);
    else onDone();
  };

  override componentDidMount() {
    this.frame = requestAnimationFrame(this.tick);
  }

  override componentWillUnmount() {
    cancelAnimationFrame(this.frame);
  }

  override render() {
    const { pool, show, onDone } = this.props;
    const { position } = this.state;
    const current = this.plan.frames[Math.round(position)];
    return (
      <div className="flex flex-col items-center gap-5">
        <p className="title neon text-2xl">{DrawText.rolling}</p>
        <div className="projector">
          <div className="strip" style={{ '--position': position } as CSSProperties}>
            {this.plan.frames.map((movie, index) => (
              <div key={index} className="cell" style={{ borderColor: pool.participant(movie.participantId).color }}>
                {movie.title}
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap justify-center gap-1" aria-hidden>
          {show.candidates.map((movie) => (
            <span key={movie.id} className={`progress w-3 flex-none ${movie === current ? 'progress-on' : ''}`} />
          ))}
        </div>
        <Button variant={ButtonVariant.Ghost} onClick={onDone}>
          {DrawText.skip}
        </Button>
      </div>
    );
  }
}
