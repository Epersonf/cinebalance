import { Component } from 'react';
import { ActiveLocale } from '../../shared/i18n/ActiveLocale';
import { Avatar, Panel, ScreenHeader } from '../../shared/ui';
import type { MoviePool } from '../pool/domain/MoviePool';
import { HistoryText } from './HistoryText';

export class HistoryScreen extends Component<{ pool: MoviePool; onBack: () => void }> {
  override render() {
    const { pool, onBack } = this.props;
    const dates = new Intl.DateTimeFormat(ActiveLocale.messages.language.tag, { dateStyle: 'medium' });
    return (
      <>
        <ScreenHeader title={HistoryText.title} onBack={onBack} />
        {pool.history.length === 0 && <p className="story">{HistoryText.empty}</p>}
        <ol className="flex flex-col gap-3">
          {pool.history.map((record, index) => {
            const person = pool.participant(record.winnerId);
            return (
              <li key={record.id}>
                <Panel accent={person.color} delay={index} className="flex items-center gap-3">
                  <Avatar name={person.name} color={person.color} type={person.avatarType} value={person.avatarValue} />
                  <div className="min-w-0">
                    <p className="title text-xl break-words">{record.movieTitle}</p>
                    <p className="text-sm text-cream/60">
                      {dates.format(new Date(record.drawnAt))} · {person.name}
                    </p>
                  </div>
                </Panel>
              </li>
            );
          })}
        </ol>
      </>
    );
  }
}
