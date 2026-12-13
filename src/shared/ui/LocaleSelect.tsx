import { Component } from 'react';
import { CommonText } from '../constants/CommonText';
import { Locale } from '../i18n/Locale';
import { LocaleCatalog } from '../i18n/LocaleCatalog';
import type { LocaleStore } from '../i18n/LocaleStore';

export class LocaleSelect extends Component<{ store: LocaleStore }> {
  override render() {
    const { store } = this.props;
    return (
      <label className="locale-select">
        <span aria-hidden="true">🌐</span>
        <select
          aria-label={CommonText.language}
          value={store.current}
          onChange={(event) => store.select(event.target.value as Locale)}
        >
          {Object.values(Locale).map((locale) => (
            <option key={locale} value={locale}>
              {LocaleCatalog.messages(locale).language.name}
            </option>
          ))}
        </select>
      </label>
    );
  }
}
