import { Component } from 'react';
import type { DrawRecord } from '../pool/domain/DrawRecord';
import type { MoviePool } from '../pool/domain/MoviePool';

export class QuotaBoard extends Component<{ pool: MoviePool; record: DrawRecord }> {
  override render() {
    const { pool, record } = this.props;
    return (
      <dl className="flex flex-col gap-2">
        {pool.participants.map((person) => (
          <div key={person.id} className="flex justify-between gap-3">
            <dt style={{ color: person.color }}>{person.name}</dt>
            <dd>
              <span dir="ltr">
                {record.quotasBefore[person.id]} → <strong>{record.quotasAfter[person.id]}</strong> 🎟️
              </span>
            </dd>
          </div>
        ))}
      </dl>
    );
  }
}
