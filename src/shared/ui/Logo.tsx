import { Component } from 'react';
import { CommonText } from '../constants/CommonText';

export class Logo extends Component {
  override render() {
    return (
      <span className="logo-halo">
        <span role="img" aria-label={CommonText.appName} className="logo" />
      </span>
    );
  }
}
