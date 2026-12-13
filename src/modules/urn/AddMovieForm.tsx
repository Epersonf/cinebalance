import { Component, type FormEvent } from 'react';
import { Alert, Button, TextField } from '../../shared/ui';
import type { PoolStore } from '../pool/application/PoolStore';
import type { MoviePool } from '../pool/domain/MoviePool';
import { PoolLimits } from '../pool/domain/PoolLimits';
import { UrnText } from './UrnText';

interface Props {
  store: PoolStore;
  pool: MoviePool;
  participantId: string;
}

export class AddMovieForm extends Component<Props, { title: string }> {
  override state = { title: '' };

  private readonly submit = (event: FormEvent) => {
    event.preventDefault();
    const { store, pool, participantId } = this.props;
    if (!this.state.title.trim()) return;
    store.addMovie(pool.id, participantId, this.state.title);
    this.setState({ title: '' });
  };

  override render() {
    const { title } = this.state;
    return (
      <form className="mt-3" onSubmit={this.submit}>
        <div className="flex items-end gap-2">
          <TextField
            hideLabel
            label={UrnText.movie}
            placeholder={UrnText.movie}
            maxLength={PoolLimits.maxTitleLength}
            value={title}
            onChange={(event) => this.setState({ title: event.target.value })}
          />
          <Button type="submit" aria-label={UrnText.add}>
            ＋
          </Button>
        </div>
        <Alert message={this.props.pool.wasDrawn(title) ? UrnText.alreadyDrawn : null} />
      </form>
    );
  }
}
